// Quy trình AI 3D: CEO -> Họp giao ban -> Trưởng phòng YouTube -> Chia việc từng nhân sự
const walkP = (r, pts) => new Promise(res => walk(r, pts, res));
const tripP = (a, b, col, onArr) => new Promise(res => trip(a, b, col, () => { onArr && onArr(); }, res));

const aiPanelEl = document.getElementById('aiPanel');
const aiCardsEl = document.getElementById('aiCards');
const aiOutEl = document.getElementById('aiOut');
const aiStatusEl = document.getElementById('aiStatus');

document.getElementById('tAi').onclick = e => {
    const o = !aiPanelEl.classList.contains('show');
    aiPanelEl.classList.toggle('show', o);
    e.currentTarget.setAttribute('aria-pressed', o);
};

function toggleAiOut(show) {
    const v = show !== undefined ? show : aiOutEl.style.display !== 'block';
    aiOutEl.style.display = v ? 'block' : 'none';
    document.getElementById('bAiOut').setAttribute('aria-pressed', v);
}

function setCard(id, title, sub, state, text) {
    let el = document.getElementById('card_' + id);
    if (!el) {
        el = document.createElement('div');
        el.className = 'ai-card';
        el.id = 'card_' + id;
        el.innerHTML = '<div class="ai-card-h"><span></span><u class="ai-tag" style="text-decoration:none"></u></div><pre></pre>';
        aiCardsEl.append(el);
    }
    const rc = aiCfg.roles[id];
    el.querySelector('span').textContent = title + (rc ? ` · ${rc.provider}/${rc.model}` : '');
    const tag = el.querySelector('.ai-tag');
    tag.className = 'ai-tag ' + (state === 'ok' ? 'ok' : state === 'run' ? 'run' : state === 'err' ? 'err' : '');
    tag.textContent = sub;
    el.querySelector('pre').textContent = text || '';
}

let aiBusy = false;

async function runAiYoutubeProject(topic) {
    if (aiBusy || !topic.trim()) return;
    aiBusy = true;
    const btn = document.getElementById('bAiRun');
    btn.disabled = true;
    btn.textContent = 'Đang chạy quy trình...';
    aiCardsEl.innerHTML = '';
    toggleAiOut(true);
    aiStatusEl.textContent = 'Đang chạy: Bước 1/4 · Sếp tổng phân tích yêu cầu...';
    YT.pr = .05;
    YT.t0 = now;
    yn++;

    try {
        // Nếu đang ở chế độ nhập vai CEO, chuyển về chế độ bản đồ để CEO tự di chuyển theo quy trình
        if (typeof setView === 'function' && CEO.ctl) {
            setView('map');
        }
        if (CEO.out && !CEO.w) sit(CEO);

        // Bước 1: CEO nhận đề bài & định hướng
        CEO.st(1);
        CEO.work = 1;
        log('Giao việc cho Sếp tổng ' + CEO.name, gold);
        setCard('ceo', '1. Sếp tổng · ' + CEO.name, 'Đang nghĩ...', 'run', 'Đang phân tích đề bài...');
        const ceoBrief = await callAI(
            'ceo',
            'Bạn là Tổng giám đốc (CEO) điều hành công ty nội dung số. Trả lời ngắn gọn, súc tích bằng tiếng Việt (tối đa 6 gạch đầu dòng): Mục tiêu, Đối tượng khán giả, Thông điệp cốt lõi, và KPI kỳ vọng để giao cho Trưởng phòng YouTube.',
            'Đề bài từ chủ tịch: ' + topic
        );
        CEO.work = .4;
        CEO.st(3);
        setCard('ceo', '1. Sếp tổng · ' + CEO.name, 'Xong', 'ok', ceoBrief);

        // Bước 2: CEO họp với Trưởng phòng YouTube tại Phòng họp giao ban
        aiStatusEl.textContent = 'Đang chạy: Bước 2/4 · CEO họp giao ban với Trưởng phòng YouTube...';
        const pair = [CEO, YT.head].sort((a, b) => a.i - b.i);
        await new Promise(res => lock(pair[0], () => lock(pair[1], res)));
        CEO.st(7);
        log(CEO.name + ' triệu tập ' + YT.head.name + ' vào phòng họp giao ban', gold);
        await Promise.all([
            walkP(CEO, cL).then(() => { sitAt(CEO, -43.2, 6, -Math.PI / 2); CEO.st(6); }),
            walkP(YT.head, yL).then(() => { sitAt(YT.head, -39.5, 7.9, 0); YT.head.st(6); })
        ]);
        if (typeof mtN !== 'undefined') { mtN++; hist.push([now, 'meet', 'Họp AI #' + mtN + ': CEO → YouTube']); }
        if (typeof tvOn !== 'undefined') { tvOn = true; mtg(); }
        log('Họp 1-1 tại phòng họp: CEO giao việc cho ' + YT.head.name, purple);
        setCard('yt_head', '2. Trưởng phòng YT · ' + YT.head.name, 'Đang họp...', 'run', 'Đang tiếp nhận chỉ đạo từ CEO và lập kế hoạch chia việc...');
        const headPlan = await callAI(
            'yt_head',
            'Bạn là Trưởng phòng Content YouTube. Dựa trên chỉ đạo của CEO, hãy lập bản phân công ngắn gọn bằng tiếng Việt cho 4 vị trí: (1) Biên kịch, (2) Thumbnail Designer, (3) Editor, (4) SEO & Analytics.',
            `Yêu cầu gốc: ${topic}\n\nChỉ đạo của CEO:\n${ceoBrief}`
        );
        setCard('yt_head', '2. Trưởng phòng YT · ' + YT.head.name, 'Đã chốt plan', 'ok', headPlan);
        YT.pr = .25;

        // Cả 2 về lại phòng làm việc
        if (typeof tvOn !== 'undefined') { tvOn = false; mtg(); }
        CEO.st(0);
        YT.head.st(0);
        await Promise.all([
            walkP(CEO, [...cL].reverse().concat([CEO.seat])).then(() => sit(CEO)),
            walkP(YT.head, [...yL].reverse().concat([YT.head.seat])).then(() => sit(YT.head))
        ]);
        pair.forEach(unlock);

        // Bước 3: Trưởng phòng YouTube đi chia đầu việc cho từng người
        aiStatusEl.textContent = 'Đang chạy: Bước 3/4 · Trưởng phòng YouTube chia việc cho nhân sự...';
        const wr = YT.wr[0], th = YT.th, ed = YT.ed[0], an = YT.an;

        setCard('yt_wr', '3a. Biên kịch · ' + wr.name, 'Đang nhận việc...', 'run', 'Trưởng phòng đang mang brief tới bàn...');
        await tripP(YT.head, wr, gold, () => {
            log(YT.head.name + ' giao task viết kịch bản cho ' + wr.name, gold);
            wr.st(2);
            wr.work = 1;
        });
        const wrRes = await callAI(
            'yt_wr',
            'Bạn là Biên kịch YouTube sáng tạo. Hãy đề xuất 1 ý tưởng video nổi bật nhất + dàn ý kịch bản (Hook 15s đầu, Thân bài 3 ý chính, Call-to-action) bằng tiếng Việt.',
            `Đề bài: ${topic}\n\nPhân công từ Trưởng phòng:\n${headPlan}`
        );
        wr.work = .4;
        wr.st(5);
        YT.pr = .48;
        setCard('yt_wr', '3a. Biên kịch · ' + wr.name, 'Xong', 'ok', wrRes);

        const others = [
            { id: 'yt_th', r: th, label: '3b. Thumbnail · ' + th.name, sys: 'Bạn là Thumbnail Designer YouTube. Đề xuất 2 concept ảnh bìa thu hút click (bố cục, biểu cảm, màu sắc, và text ngắn <= 5 từ trên ảnh) bằng tiếng Việt.' },
            { id: 'yt_ed', r: ed, label: '3c. Editor · ' + ed.name, sys: 'Bạn là Video Editor YouTube. Lên checklist dựng video (nhịp cắt, B-roll cần có, hiệu ứng âm thanh/motion) ngắn gọn bằng tiếng Việt.' },
            { id: 'yt_an', r: an, label: '3d. SEO & Analytics · ' + an.name, sys: 'Bạn là chuyên gia SEO YouTube. Viết 3 gợi ý Tiêu đề CTR cao, 1 đoạn Mô tả chuẩn SEO, và 8 từ khóa/hashtag bằng tiếng Việt.' }
        ];
        for (let i = 0; i < others.length; i++) {
            const o = others[i];
            setCard(o.id, o.label, 'Đang nhận việc...', 'run', 'Trưởng phòng đang tới bàn giao task...');
            await tripP(YT.head, o.r, rd, () => {
                log(YT.head.name + ' giao task cho ' + o.r.name, rd);
                o.r.st(2);
                o.r.work = 1;
            });
            const out = await callAI(o.id, o.sys, `Đề bài: ${topic}\n\nKế hoạch Trưởng phòng:\n${headPlan}\n\nKịch bản từ Biên kịch:\n${wrRes}`);
            o.r.work = .4;
            o.r.st(5);
            YT.pr = .62 + i * .12;
            setCard(o.id, o.label, 'Xong', 'ok', out);
        }

        // Bước 4: Hoàn tất & ghi nhận vào Dashboard
        YT.pr = 1;
        vids++;
        subs += Math.round(rnd(800, 2500));
        dash();
        if (typeof hist !== 'undefined') {
            hist.push([now, 'yt', 'Video AI #' + vids + ': ' + topic.slice(0, 36), now - (YT.t0 || now)]);
        }
        YT.head.st(5);
        log('Hoàn tất dự án AI YouTube #' + vids + '!', rd);
        aiStatusEl.textContent = 'Hoàn tất quy trình CEO → Trưởng phòng YouTube → Nhân sự!';
    } catch (err) {
        log('Lỗi AI: ' + err.message, rd);
        aiStatusEl.textContent = 'Lỗi: ' + err.message;
        setCard('err', 'Thông báo lỗi', 'Lỗi', 'err', err.message + '\n\nGợi ý: Kiểm tra lại API key, Ollama, hoặc đảm bảo bridge.mjs + open-chrome.bat đang chạy.');
    } finally {
        aiBusy = false;
        btn.disabled = false;
        btn.textContent = 'Giao việc CEO → YouTube';
    }
}

document.getElementById('bAiRun').onclick = () => runAiYoutubeProject(document.getElementById('aiTopic').value);
document.getElementById('bAiOut').onclick = () => toggleAiOut();
document.getElementById('bAiClose').onclick = () => toggleAiOut(false);
