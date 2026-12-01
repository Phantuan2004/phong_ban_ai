import http from 'node:http';
import { chromium } from 'playwright-core';

const PORT = Number(process.env.BRIDGE_PORT || 3456);
const CDP_URL = process.env.CDP_URL || 'http://127.0.0.1:9222';

const PROVIDERS = {
  gemini_web: {
    name: 'Gemini Web',
    url: 'https://gemini.google.com/app',
    hostMatch: 'gemini.google.com',
    inputSelectors: [
      'rich-textarea div[contenteditable="true"]',
      'div[role="textbox"][contenteditable="true"]',
      'textarea[aria-label]',
    ],
    responseSelectors: ['model-response .markdown', 'model-response', 'message-content .markdown'],
    sendSelectors: ['button[aria-label*="Send" i]', 'button[aria-label*="Gửi" i]', 'button.send-button'],
    stopSelectors: ['button[aria-label*="Stop" i]', 'button[aria-label*="Dừng" i]'],
  },
  chatgpt_web: {
    name: 'ChatGPT Web',
    url: 'https://chatgpt.com/',
    hostMatch: 'chatgpt.com',
    inputSelectors: [
      '#prompt-textarea',
      'div[contenteditable="true"][id="prompt-textarea"]',
      'textarea[name="prompt-textarea"]',
    ],
    responseSelectors: ['[data-message-author-role="assistant"] .markdown', '[data-message-author-role="assistant"]'],
    sendSelectors: ['button[data-testid="send-button"]', 'button[aria-label*="Send" i]'],
    stopSelectors: ['button[data-testid="stop-button"]', 'button[aria-label*="Stop" i]'],
  },
};

let browser = null;
let context = null;
const pages = new Map();
let queue = Promise.resolve();

async function ensureContext() {
  if (context && browser?.isConnected()) return context;
  try {
    browser = await chromium.connectOverCDP(CDP_URL);
  } catch {
    throw new Error(
      `Chưa kết nối được Chrome tại ${CDP_URL}. Hãy chạy file open-chrome.bat (hoặc mở Chrome với --remote-debugging-port=9222) trước.`
    );
  }
  browser.on('disconnected', () => {
    browser = null;
    context = null;
    pages.clear();
  });
  context = browser.contexts()[0];
  if (!context) {
    throw new Error('Không tìm thấy context trình duyệt trong Chrome CDP.');
  }
  return context;
}

async function ensurePage(providerKey) {
  const cfg = PROVIDERS[providerKey];
  if (!cfg) throw new Error('Provider web chưa hỗ trợ: ' + providerKey);

  const ctx = await ensureContext();
  let p = pages.get(providerKey);
  if (!p || p.isClosed()) {
    p = ctx.pages().find(x => !x.isClosed() && x.url().includes(cfg.hostMatch)) || (await ctx.newPage());
    pages.set(providerKey, p);
  }
  if (!p.url().includes(cfg.hostMatch)) {
    await p.goto(cfg.url, { waitUntil: 'domcontentloaded' });
  }
  return { p, cfg };
}

async function findVisible(p, selectors) {
  for (const sel of selectors) {
    const loc = p.locator(sel).first();
    if (await loc.isVisible().catch(() => false)) return loc;
  }
  return null;
}

async function waitForInput(p, selectors, timeoutMs = 10000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const inp = await findVisible(p, selectors);
    if (inp) return inp;
    await p.waitForTimeout(400);
  }
  return null;
}

async function getResponses(p, selectors) {
  for (const sel of selectors) {
    const count = await p.locator(sel).count();
    if (count > 0) return p.locator(sel).allInnerTexts();
  }
  return [];
}

async function askWebChat(providerKey, systemPrompt, userPrompt) {
  const { p, cfg } = await ensurePage(providerKey);
  await p.bringToFront();

  const inp = await waitForInput(p, cfg.inputSelectors, 10000);
  if (!inp) {
    throw new Error(
      `Chưa thấy ô chat ${cfg.name}. Hãy đăng nhập hoặc hoàn tất xác minh trên cửa sổ Chrome vừa mở rồi thử lại.`
    );
  }

  const beforeCount = (await getResponses(p, cfg.responseSelectors)).length;
  const fullPrompt = `${systemPrompt ? `[Vai trò của bạn]\n${systemPrompt}\n\n` : ''}[Yêu cầu]\n${userPrompt}`;

  await inp.click();
  await p.keyboard.insertText(fullPrompt);
  await p.waitForTimeout(350);

  const sendBtn = await findVisible(p, cfg.sendSelectors);
  if (sendBtn) {
    await sendBtn.click();
  } else {
    await p.keyboard.press('Enter');
  }

  const deadline = Date.now() + 120000;
  let lastText = '';
  let stableTicks = 0;

  while (Date.now() < deadline) {
    await p.waitForTimeout(700);
    const texts = await getResponses(p, cfg.responseSelectors);
    if (texts.length <= beforeCount) continue;

    const latest = (texts[texts.length - 1] || '').trim();
    const busy = Boolean(await findVisible(p, cfg.stopSelectors));

    if (latest && latest === lastText && !busy) {
      stableTicks++;
      if (stableTicks >= 3) return latest;
    } else {
      lastText = latest;
      stableTicks = 0;
    }
  }

  if (lastText) return lastText;
  throw new Error(`Hết thời gian chờ phản hồi từ ${cfg.name} (120s).`);
}

function sendJson(res, status, obj) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(obj));
}

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') return sendJson(res, 204, {});

  if (req.method === 'GET' && req.url === '/health') {
    return sendJson(res, 200, {
      ok: true,
      tabs: Object.fromEntries([...pages.entries()].map(([k, p]) => [k, !p.isClosed()])),
    });
  }

  if (req.method === 'POST' && req.url === '/chat') {
    let raw = '';
    req.on('data', chunk => (raw += chunk));
    req.on('end', () => {
      queue = queue
        .then(async () => {
          const body = JSON.parse(raw || '{}');
          const provider = body.provider || 'gemini_web';
          const text = await askWebChat(provider, body.systemPrompt || '', body.userPrompt || '');
          sendJson(res, 200, { ok: true, text });
        })
        .catch(err => {
          sendJson(res, 500, { ok: false, error: err.message || String(err) });
        });
    });
    return;
  }

  sendJson(res, 404, { ok: false, error: 'Not found' });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Playwright Bridge (CDP) đang chạy tại http://127.0.0.1:${PORT}`);
  console.log('Kết nối Chrome CDP tại:', CDP_URL);
  console.log('Hỗ trợ: gemini_web, chatgpt_web');
});
