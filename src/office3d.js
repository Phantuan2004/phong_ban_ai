const T = THREE, V3 = T.Vector3, S = new T.Scene(), R = new T.WebGLRenderer({ antialias: true });
R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.outputEncoding = T.sRGBEncoding;
document.body.prepend(R.domElement);
const C = new T.PerspectiveCamera(45, 1, .1, 300);
const M = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .75, metalness: .05 }, o || {}));
const B = (w, h, d, m, x, y, z, p) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x || 0, y || 0, z || 0); o.castShadow = o.receiveShadow = true; (p || S).add(o); return o };
const Cy = (r, h, m, x, y, z, p, n) => { const o = new T.Mesh(new T.CylinderGeometry(r, r, h, n || 20), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; (p || S).add(o); return o };
const Sp = (r, m, x, y, z, p) => { const o = new T.Mesh(new T.SphereGeometry(r, 16, 12), m); o.position.set(x, y, z); o.castShadow = true; (p || S).add(o); return o };
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')] };
const CT = c => { const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t };
const rnd = (a, b) => a + Math.random() * (b - a), one = a => a[Math.random() * a.length | 0], hex = c => '#' + c.toString(16).padStart(6, '0');
const wood = M(0xc9a27a), metal = M(0x3b4250, { metalness: .5, roughness: .4 }), dark = M(0x1b1e26), white = M(0xf3f4f6), skinC = [0xf1c9a5, 0xe0a97f, 0xc68a5e, 0x8d5a3a];
const glass = new T.MeshStandardMaterial({ color: 0xaadcff, transparent: true, opacity: .2, roughness: .05, depthWrite: false });
const G = (w, h, d, x, y, z) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), glass); o.position.set(x, y, z); S.add(o) };
const plane = (w, h, m, x, y, z, ry) => { const o = new T.Mesh(new T.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.rotation.y = ry || 0; S.add(o); return o };
const lab = (t, col, w, h, fs) => { const [c, x] = cv(512, Math.round(512 * h / w)); x.fillStyle = col; x.fillRect(0, 0, 512, c.height); x.fillStyle = '#fff'; x.font = 'bold ' + fs + 'px system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 256, c.height / 2); return new T.MeshBasicMaterial({ map: CT(c), side: T.DoubleSide }) };

// Sàn, tường, trần
{
    const [c, x] = cv(128, 128); x.fillStyle = '#98a2b3'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#8a94a7'; x.fillRect(0, 0, 64, 64); x.fillRect(64, 64, 64, 64); x.strokeStyle = 'rgba(0,0,0,.16)'; x.strokeRect(0, 0, 128, 128);
    const t = CT(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(22, 16); const f = plane(44, 32, new T.MeshStandardMaterial({ map: t, roughness: .95 }), 0, 0, 0); f.rotation.x = -Math.PI / 2; f.receiveShadow = true
}
const wallM = M(0xf0ebe3);
[[0, 2, -16, 0, 44], [-22, 2, -4.5, Math.PI / 2, 23], [-22, 2, 13, Math.PI / 2, 6], [22, 2, -9.25, -Math.PI / 2, 13.5], [22, 2, 8.25, -Math.PI / 2, 15.5]].forEach(a => { plane(a[4], 4, wallM, a[0], a[1], a[2], a[3]).receiveShadow = true });
plane(44, 32, M(0xffffff), 0, 4, 0).rotation.x = Math.PI / 2;
const panelM = new T.MeshBasicMaterial({ color: 0xffffff });
[-14, 0, 14].forEach(x => [-8, 2, 10].forEach(z => { plane(5, 1.1, panelM, x, 3.98, z).rotation.x = Math.PI / 2 }));

// Cửa sổ
function sky(n) {
    const [c, x] = cv(512, 256), g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, n ? '#080d26' : '#7fb8f5'); g.addColorStop(1, n ? '#26345f' : '#e8f4ff'); x.fillStyle = g; x.fillRect(0, 0, 512, 256);
    if (n) for (let i = 0; i < 50; i++) { x.fillStyle = '#fff'; x.fillRect(rnd(0, 512), rnd(0, 120), 1.5, 1.5) }
    for (let i = 0; i < 14; i++) { const w = rnd(24, 56), h = rnd(60, 170), px = i * 38 - 10; x.fillStyle = n ? '#10172e' : '#9fb4cc'; x.fillRect(px, 256 - h, w, h); if (n) for (let a = 0; a < 14; a++) { x.fillStyle = Math.random() < .5 ? '#ffd37a' : '#27325a'; x.fillRect(px + rnd(3, w - 7), 256 - h + rnd(4, h - 8), 4, 5) } } return CT(c)
}
const skyD = sky(0), skyN = sky(1), winM = new T.MeshBasicMaterial({ map: skyD }), frame = M(0xffffff);
[-19, -13.5, -8, 8, 13.5, 19].forEach(x => { B(4.8, 2.6, .06, frame, x, 2.3, -15.97); plane(4.6, 2.4, winM, x, 2.3, -15.935); B(.06, 2.4, .04, frame, x, 2.3, -15.92); B(4.9, .06, .25, frame, x, 1.02, -15.85) });
plane(6, 1, lab('PRODUCT HQ', '#1d2a4a', 6, 1, 70), 0, 3.1, -15.94);

// Màn hình
function scr(k) {
    const [c, x] = cv(256, 256); x.fillStyle = k == 1 ? '#06120a' : k == 2 ? '#0f1b2d' : '#13151d'; x.fillRect(0, 0, 256, 256); const cols = ['#7aa2ff', '#8be28b', '#ffb86b', '#e58bd6', '#9aa6bb'];
    if (k == 2) { for (let i = 0; i < 9; i++) { x.fillStyle = cols[i % 4]; const h = rnd(30, 140); x.fillRect(16 + i * 26, 236 - h, 18, h) } x.strokeStyle = '#fff'; x.lineWidth = 2; x.beginPath(); for (let i = 0; i < 9; i++)x.lineTo(24 + i * 26, rnd(60, 150)); x.stroke() }
    else if (k == 3) { x.fillStyle = '#232a3d'; x.fillRect(0, 0, 50, 256); for (let i = 0; i < 6; i++) { x.fillStyle = cols[i % 5]; x.fillRect(64 + (i % 3) * 62, 20 + (i >> 1) * 70, 52, 56) } }
    else for (let y = 6; y < 256; y += 11) { x.fillStyle = k == 1 ? '#5fe07a' : one(cols); x.fillRect(10 + (Math.random() * 4 | 0) * 14, y, rnd(30, 150), 5) }
    const t = CT(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1, .55); return t
}
const tex = [0, 1, 2, 3].map(scr), screenM = tex.map(t => new T.MeshBasicMaterial({ map: t, toneMapped: false }));

// Ghế + người
function chair(p, x, z, ry, c) { const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = ry; p.add(g); const m = M(c); B(.56, .08, .56, m, 0, .5, 0, g); B(.56, .6, .07, m, 0, .88, .27, g); Cy(.04, .4, dark, 0, .3, 0, g, 8); B(.55, .04, .06, dark, 0, .1, 0, g); B(.06, .04, .55, dark, 0, .1, 0, g) }
const ico = ['', '📥', '💻', '📤', '🔍', '✅', '💬', '📅'].map(e => { const [c, x] = cv(64, 64); x.font = '46px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(e, 32, 36); return CT(c) });
const shirts = [0x3b6cf6, 0xe5634d, 0x2fa58a, 0xf2b84b, 0x8a63d2, 0x4a5568, 0xd9577f, 0x39a0c9, 0x6b8e3d, 0xc7743a], P = [], pick = [], leds = [], LB = []; let cnt = 0;
function person(g, name, role, sh, boss) {
    const i = P.length, Q = new T.Group(); Q.position.set(0, 0, .98); g.add(Q);
    const sk = M(skinC[i * 7 % 4]), sm = M(sh), pa = M(boss ? 0x1b2236 : i % 2 ? 0x2d3447 : 0x4a4f5c), hr = M(one([0x1a1410, 0x3a2a1c, 0x6b4a2b, 0x111111, 0x8a6a3a]));
    B(.42, .16, .3, pa, 0, .62, 0, Q); const torso = B(.44, .58, .24, sm, 0, .98, .03, Q); if (boss) B(.07, .32, .02, M(0xc0392b), 0, 1.05, -.1, Q);
    const sl = [], lg = [-1, 1].map(s => { sl.push(B(.15, .14, .5, pa, s * .12, .62, -.25, Q), B(.13, .5, .13, pa, s * .12, .33, -.5, Q), B(.14, .08, .24, dark, s * .12, .05, -.55, Q)); const p = new T.Group(); p.position.set(s * .12, .62, 0); p.visible = false; Q.add(p); B(.14, .92, .14, pa, 0, -.46, 0, p); B(.15, .08, .25, dark, 0, -.95, -.05, p); return p });
    const head = new T.Group(); head.position.set(0, 1.43, .02); Q.add(head); Sp(.15, sk, 0, 0, 0, head); Sp(.16, hr, 0, .04, .03, head).scale.set(1, .82, 1); Sp(.02, dark, -.055, .02, -.135, head); Sp(.02, dark, .055, .02, -.135, head); if (i % 3 == 0) B(.3, .32, .1, hr, 0, -.08, .12, head);
    const arms = [-1, 1].map(s => { const a = new T.Group(); a.position.set(s * .27, 1.18, .02); a.rotation.x = 1; Q.add(a); B(.1, .66, .1, sm, 0, -.33, 0, a); Sp(.055, sk, 0, -.68, 0, a); return a });
    const sp = new T.Sprite(new T.SpriteMaterial({ transparent: true, depthTest: false })); sp.scale.set(.55, .55, 1); sp.position.y = 1.95; sp.renderOrder = 9; sp.visible = false; Q.add(sp);
    const [lc, lx] = cv(320, 84); lx.fillStyle = 'rgba(20,24,34,.78)'; lx.fillRect(0, 0, 320, 84); lx.fillStyle = '#fff'; lx.font = 'bold 30px system-ui,sans-serif'; lx.textAlign = 'center'; lx.fillText(name, 160, 38); lx.fillStyle = '#b8c2d6'; lx.font = '22px system-ui,sans-serif'; lx.fillText(role, 160, 68);
    const lb = new T.Sprite(new T.SpriteMaterial({ map: CT(lc), transparent: true })); lb.scale.set(1.7, .45, 1); lb.position.y = 2.5; lb.renderOrder = 8; Q.add(lb); LB.push(lb);
    const dm = new T.MeshBasicMaterial({ color: 0xffc83d, toneMapped: false }), doc = new T.Group(); B(.4, .05, .28, dm, 0, 0, 0, doc).castShadow = false; B(.46, .01, .34, new T.MeshBasicMaterial({ color: 0xffffff }), 0, -.03, 0, doc); doc.position.set(0, 1.1, -.38); doc.visible = false; Q.add(doc);
    Q.traverse(o => { if (o.isMesh) { o.userData.i = i; pick.push(o) } });
    const r = {
        name, role, g, head, arms, torso, Q, sl, lg, doc, dm, i, out: 0, yaw: 0, ph2: 0, wq: [], lk: 0, ph: rnd(0, 6), sp: rnd(.7, 1.3), work: .4,
        st(k) { this.k = k; if (k == 3 || k == 5) this.n = (this.n || 0) + 1; sp.visible = k > 0; sp.material.map = ico[k]; sp.material.needsUpdate = true }, pos() { g.updateMatrixWorld(true); return g.localToWorld(new V3(0, 1.5, .3)) }
    }; P.push(r); return r
}
function ws(x, z, ry, name, role, col, o) {
    o = o || {}; const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = ry; S.add(g); const dm = o.boss ? M(0x6b4a2b) : wood;
    B(o.boss ? 3 : 2.4, .06, 1.1, dm, 0, .76, 0, g);[-1, 1].forEach(s => B(.06, .74, 1, metal, s * (o.boss ? 1.47 : 1.12), .37, 0, g)); B(2.2, .4, .04, metal, 0, .5, -.45, g); B(.22, .45, .45, dark, .85, .25, -.1, g);
    [-.5, .5].forEach((mx, k) => {
        const m = new T.Group(); m.position.set(mx, .79, -.3); m.rotation.y = (k ? -1 : 1) * .12; g.add(m); B(.25, .02, .18, dark, 0, .01, 0, m); B(.04, .2, .04, dark, 0, .11, 0, m); B(.92, .54, .04, dark, 0, .5, 0, m);
        const s = new T.Mesh(new T.PlaneGeometry(.85, .47), screenM[(cnt + k * 2) % 4]); s.position.set(0, .5, .022); m.add(s)
    }); cnt++;
    B(.5, .02, .16, dark, 0, .8, .4, g); B(.07, .025, .11, dark, .42, .8, .4, g); Cy(.045, .1, white, .9, .85, .15, g, 12); B(.36, .07, .03, M(col), -.85, .82, .5, g);
    if (o.mgr || o.boss) { Cy(.03, .35, metal, -.95, .95, -.2, g, 8); Sp(.1, M(0xffe08a, { emissive: 0xffc83d, emissiveIntensity: .6 }), -.95, 1.15, -.2, g) }
    chair(g, 0, .98, 0, o.boss ? 0x7a4a2a : col); return person(g, name, role, o.boss ? 0x1f2b4d : one(shirts), o.boss)
}

// Dữ liệu & bố cục
const teams = [{ name: 'Team Frontend', col: 0x3b6cf6, px: -14, m: ['Trần Thu Trang', 'Quản lý Frontend'], mem: [['Nguyễn Minh Anh', 'Frontend dev'], ['Lê Thu Hà', 'UI/UX designer'], ['Phạm Đức Huy', 'Frontend dev']] },
{ name: 'Team Backend', col: 0x2fa58a, px: 0, m: ['Vũ Quốc Bảo', 'Quản lý Backend'], mem: [['Hoàng Gia Linh', 'Backend dev'], ['Đặng Mai Phương', 'Backend dev'], ['Bùi Việt Anh', 'DevOps']] },
{ name: 'Team Mobile', col: 0xe5834d, px: 14, m: ['Ngô Khánh Vy', 'Quản lý Mobile'], mem: [['Đỗ Hải Nam', 'iOS dev'], ['Lý Anh Tuấn', 'Android dev']] }];
const rug = (x, z, w, d, c) => { plane(w, d, M(c, { roughness: 1 }), x, .015, z).rotation.x = -Math.PI / 2 };
const bulbM = new T.MeshBasicMaterial({ color: 0xffffff });
function pend(x, z, c) { Cy(.01, 1, dark, x, 3.5, z, null, 4); const o = new T.Mesh(new T.CylinderGeometry(.15, .55, .35, 24, 1, true), M(c, { side: T.DoubleSide })); o.position.set(x, 3, z); S.add(o); const b = new T.Mesh(new T.SphereGeometry(.12, 12, 8), bulbM); b.position.set(x, 2.92, z); S.add(b) }
function sign(x, z, t, c) { plane(3.6, .9, lab(t, hex(c), 3.6, .9, 60), x, 3.05, z);[-1.6, 1.6].forEach(d => Cy(.01, .95, dark, x + d, 3.52, z, null, 4)) }
const bossR = (() => {
    rug(0, -12.5, 9, 7, 0x24304d); G(3.6, 3, .06, -2.7, 1.5, -9); G(3.6, 3, .06, 2.7, 1.5, -9); G(.06, 3, 7, -4.5, 1.5, -12.5); G(.06, 3, 7, 4.5, 1.5, -12.5); B(9, .08, .08, metal, 0, 3, -9); sign(0, -9.05, 'Trưởng phòng', 0x8a6a1a); pend(0, -12.5, 0xc9a227);
    [-3.1, 3.1].forEach(x => shelf(x, -15.75)); return ws(0, -13.6, Math.PI, 'Nguyễn Hoàng Long', 'Trưởng phòng Sản phẩm', 0xc9a227, { boss: 1 })
})();
function shelf(x, z) { B(2.4, 2.4, .4, M(0x5a4030), x, 1.2, z); for (let s = 0; s < 3; s++) { B(2.3, .04, .38, wood, x, .5 + s * .7, z + .01); for (let k = 0; k < 9; k++) { const h = rnd(.35, .6); B(.12, h, .28, M(one([0xc0392b, 0x2f5bd8, 0x2fa58a, 0xf2b84b, 0x8a63d2, 0xeeeeee])), x - 1 + k * .25, .52 + s * .7 + h / 2, z + .04) } } }
teams.forEach(t => {
    const px = t.px; rug(px, -4.6, 10, 9.6, t.col); sign(px, -4.6, t.name, t.col);[-3.2, 3.2].forEach(d => pend(px + d, -4.6, t.col));
    const m = t.m; t.mgr = ws(px, -6, Math.PI, m[0], m[1], t.col, { mgr: 1 }); const xs = t.mem.length == 3 ? [-3.2, 0, 3.2] : [-1.7, 1.7]; t.mem = t.mem.map((a, i) => ws(px + xs[i], -2.8, 0, a[0], a[1], t.col))
});
[-7, 7].forEach(x => { G(.05, 1.3, 6.5, x, .65, -3.6); B(.08, .08, 6.5, metal, x, .04, -3.6) });
rug(0, 10, 12, 5, 0x8a63d2); sign(0, 10, 'QA & Test', 0x6f4cc0); pend(-3.4, 10, 0x8a63d2); pend(3.4, 10, 0x8a63d2);
const qa = [['Trịnh Bảo Châu', 'QA lead'], ['Phan Thị Lan', 'Tester'], ['Mai Văn Đạt', 'Tester']].map((a, i) => ws(-3.4 + i * 3.4, 10, 0, a[0], a[1], 0x8a63d2));
B(2.6, .06, .9, wood, 8.5, .76, 11);[-1.1, 1.1].forEach(s => B(.06, .74, .8, metal, 8.5 + s, .37, 11)); for (let i = 0; i < 6; i++)B(.09, .01, .17, M(one([0x222, 0x2f5bd8, 0xe5634d])), 7.6 + i * .35, .8, 11);

// Trang trí
const tb = new T.Group(); tb.position.set(-15, 0, 10); S.add(tb); rug(-15, 10, 6, 6, 0xd9c9a8); Cy(1.3, .06, wood, 0, .76, 0, tb, 32); Cy(.1, .74, metal, 0, .37, 0, tb); Cy(.5, .04, metal, 0, .03, 0, tb);
for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5; chair(tb, Math.sin(a) * 1.9, Math.cos(a) * 1.9, a + Math.PI, 0x39a0c9) }
const sofa = new T.Group(); sofa.position.set(12, 0, 13.4); S.add(sofa); const sm = M(0x4a5a7a); rug(12, 12.1, 5, 3.6, 0xc2cde0);
B(3.2, .45, 1.1, sm, 0, .3, 0, sofa); B(3.2, .7, .25, sm, 0, .75, .45, sofa); B(.25, .6, 1.1, sm, -1.6, .55, 0, sofa); B(.25, .6, 1.1, sm, 1.6, .55, 0, sofa); B(1.4, .06, .7, wood, 0, .4, -1.3, sofa);
function plant(x, z, s) { const g = new T.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); S.add(g); Cy(.3, .5, M(0xe8e2d6), 0, .25, 0, g, 16); for (let i = 0; i < 7; i++) { const l = new T.Mesh(new T.IcosahedronGeometry(rnd(.22, .38), 1), M(one([0x2f8f4a, 0x3da35d, 0x267a3f]))); l.position.set(rnd(-.25, .25), rnd(.7, 1.5), rnd(-.25, .25)); l.castShadow = true; g.add(l) } }
[[-21, -15, 1.4], [21, -15, 1.4], [-21, 15, 1.2], [21, 15, 1.2], [-7, -9.4, 1.1], [7, -9.4, 1.1], [-7, 2.2, 1], [7, 2.2, 1], [-5.5, 14.5, 1.1], [16, -9, 1]].forEach(a => plant(...a));
B(.8, 1, 4, M(0x6b4a2b), 21.2, .5, 11); B(.9, .06, 4.1, white, 21.2, 1.02, 11); B(.4, .5, .5, dark, 21.2, 1.3, 10.3); for (let i = 0; i < 3; i++) { Cy(.2, .6, metal, 19.9, .3, 9.5 + i * 1.5, null, 12); Cy(.25, .06, M(0xd9577f), 19.9, .63, 9.5 + i * 1.5, null, 12) }
plane(1.6, .7, lab('Cà phê', '#6b4a2b', 1.6, .7, 90), 21.9, 2.2, 11, -Math.PI / 2);
B(.4, 1, .4, white, 21.5, .5, 5); Cy(.18, .5, M(0x9fd0ff, { transparent: true, opacity: .7 }), 21.5, 1.25, 5);
{
    const [c, x] = cv(512, 256); x.fillStyle = '#fafafa'; x.fillRect(0, 0, 512, 256); x.fillStyle = '#1d2433'; x.font = 'bold 22px sans-serif'; x.fillText('Sprint 24', 16, 32);['#ffd966', '#9fd8a6', '#9cc5ff'].forEach((col, k) => { x.fillStyle = '#d0d5de'; x.fillRect(16 + k * 165, 48, 150, 3); for (let n = 0; n < 3; n++) { x.fillStyle = col; x.fillRect(20 + k * 165, 64 + n * 60, 138, 48) } });
    plane(5, 2.5, new T.MeshBasicMaterial({ map: CT(c) }), -21.95, 2.1, -8, Math.PI / 2); B(.04, 2.6, 5.1, metal, -21.97, 2.1, -8)
}
plane(3.6, 2, screenM[2], 21.95, 2.1, -6, -Math.PI / 2); B(.05, 2.2, 3.8, dark, 21.97, 2.1, -6);
for (let i = 0; i < 5; i++) {
    const [c, x] = cv(128, 180); x.fillStyle = one(['#f4d9c6', '#cfe3f2', '#e1d8f0', '#f7e8a8']); x.fillRect(0, 0, 128, 180); for (let k = 0; k < 4; k++) { x.fillStyle = one(['#2f5bd8', '#e5634d', '#2fa58a', '#1d2433', '#f2b84b']); x.beginPath(); x.arc(rnd(20, 108), rnd(20, 160), rnd(14, 36), 0, 7); x.fill() }
    const m = new T.MeshBasicMaterial({ map: CT(c) }); plane(1.2, 1.7, m, i < 3 ? -21.95 : 21.95, 2.2, i < 3 ? -1 + i * 3 : i * 3 - 6, i < 3 ? Math.PI / 2 : -Math.PI / 2)
}
const rack = new T.Group(); rack.position.set(21.3, 0, -12); S.add(rack); B(.9, 2.2, 1.1, M(0x20242d, { metalness: .5 }), 0, 1.1, 0, rack);
for (let i = 0; i < 10; i++) { B(.02, .12, .95, M(0x343a47), -.46, .3 + i * .19, 0, rack); for (let k = 0; k < 2; k++) { const l = plane(.05, .05, new T.MeshBasicMaterial({ color: 0x22ff77 }), 0, 0, 0, -Math.PI / 2); rack.add(l); l.position.set(-.47, .3 + i * .19, -.3 + k * .1); leds.push(l) } }

// ===== Phòng nội dung YouTube (x từ 22 đến 62) =====
const YT = {}, rd = 0xff3b3b; let subs = 1248900, vids = 0, views = 48200, lastD = 0;
{
    const [c, x] = cv(128, 128); x.fillStyle = '#b98a5c'; x.fillRect(0, 0, 128, 128); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#a97b4f' : '#c29566'; x.fillRect(0, i * 16, 128, 15); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(rnd(0, 128), i * 16, 2, 16) }
    const t = CT(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(10, 8); const f = plane(40, 32, new T.MeshStandardMaterial({ map: t, roughness: .6 }), 42, 0, 0); f.rotation.x = -Math.PI / 2; f.receiveShadow = true
}
const wm2 = M(0x3a4052);
[[42, 2, -16, 0, 40], [62, 2, 0, -Math.PI / 2, 32], [22.02, 2, -9.25, Math.PI / 2, 13.5], [22.02, 2, 8.25, Math.PI / 2, 15.5]].forEach(a => { plane(a[4], 4, wm2, a[0], a[1], a[2], a[3]).receiveShadow = true });
B(.3, .5, 3, wallM, 22, 3.75, -1); plane(40, 32, M(0xffffff), 42, 4, 0).rotation.x = Math.PI / 2;
[30, 42, 54].forEach(x => [-8, 2, 10].forEach(z => { plane(5, 1.1, panelM, x, 3.98, z).rotation.x = Math.PI / 2 }));
[26.5, 32.5, 38.5, 44.5].forEach(x => { B(4.8, 2.6, .06, frame, x, 2.3, -15.97); plane(4.6, 2.4, winM, x, 2.3, -15.935); B(.06, 2.4, .04, frame, x, 2.3, -15.92); B(4.9, .06, .25, frame, x, 1.02, -15.85) });
// Màn hình dựng phim & màn hình live
const mat = f => { const [c, x] = cv(256, 256); f(x); return new T.MeshBasicMaterial({ map: CT(c), toneMapped: false }) };
const tl = mat(x => {
    x.fillStyle = '#14161c'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#262b38'; x.fillRect(10, 10, 110, 80); x.fillStyle = '#e53935'; x.fillRect(130, 10, 116, 80); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(178, 32); x.lineTo(178, 68); x.lineTo(206, 50); x.fill();
    for (let k = 0; k < 5; k++) { let p = 10; while (p < 240) { const w = rnd(20, 60); x.fillStyle = one(['#4d8dff', '#8be28b', '#ffb86b', '#e58bd6']); x.fillRect(p, 110 + k * 26, w, 18); p += w + 3 } } x.fillStyle = '#fff'; x.fillRect(120, 100, 2, 150)
});
const lv = mat(x => { x.fillStyle = '#b3261e'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#f1c9a5'; x.beginPath(); x.arc(128, 100, 36, 0, 7); x.fill(); x.fillStyle = '#fff'; x.fillRect(84, 140, 88, 116); x.fillStyle = '#000'; x.fillRect(10, 10, 64, 26); x.fillStyle = '#ff3b3b'; x.font = 'bold 20px sans-serif'; x.fillText('● LIVE', 16, 30) });
const vid = (r, m) => r.g.traverse(o => { if (o.geometry && o.geometry.type == 'PlaneGeometry') o.material = m });
// Nhân viên
const mk = (x, z, n, r, c) => ws(x, z, 0, n, r, c);
YT.head = mk(28, -11, 'Phạm Hà My', 'Trưởng phòng Content', 0xe53935);
YT.wr = [mk(33.5, -11, 'Lê Minh Khôi', 'Biên kịch', 0xe53935), mk(39, -11, 'Trần Diệu Linh', 'Biên kịch', 0xe53935)];
YT.ed = [mk(28, -4.5, 'Nguyễn Tuấn Kiệt', 'Editor', 0x8a63d2), mk(33.5, -4.5, 'Vũ Hải Yến', 'Editor', 0x8a63d2), mk(39, -4.5, 'Đỗ Quang Vinh', 'Motion / VFX', 0x8a63d2)];
YT.th = mk(44.5, -4.5, 'Bùi Thảo Vy', 'Thumbnail designer', 0xf2b84b); YT.an = mk(33.5, 3, 'Ngô Đức Anh', 'SEO & Analytics', 0x39a0c9); YT.cam = mk(54, -4, 'Hoàng Bảo Long', 'Đạo diễn hình', 0x2fa58a);
YT.ed.forEach(e => vid(e, tl)); vid(YT.th, tl); vid(YT.cam, lv);
// Studio quay
B(12, .1, 9.5, M(0x15171d), 54, .05, -11.25);
{
    const [c, x] = cv(512, 176), g = x.createLinearGradient(0, 0, 512, 0); g.addColorStop(0, '#b3261e'); g.addColorStop(1, '#e53935'); x.fillStyle = g; x.fillRect(0, 0, 512, 176); x.fillStyle = '#fff'; x.fillRect(70, 50, 100, 72); x.fillStyle = '#e53935'; x.beginPath(); x.moveTo(104, 64); x.lineTo(104, 108); x.lineTo(142, 86); x.fill(); x.fillStyle = '#fff'; x.font = 'bold 44px sans-serif'; x.textBaseline = 'middle'; x.fillText('Content Studio', 195, 88);
    plane(10, 3.44, new T.MeshBasicMaterial({ map: CT(c) }), 54, 2, -15.92)
}
{ const g = new T.Group(); g.position.set(54, 0, -11.5); g.rotation.y = Math.PI; S.add(g); chair(g, 0, .98, 0, 0xe53935); YT.host = person(g, 'Đặng Khánh Ly', 'Host / Người dẫn', 0xe5834d); Cy(.35, .04, wood, 1.2, .72, .3, g); Cy(.04, .7, metal, 1.2, .36, .3, g); Cy(.05, .1, white, 1.2, .79, .3, g, 12) }
[[49.5, 2.14], [58.5, -2.14]].forEach(a => { const g = new T.Group(); g.position.set(a[0], 0, -9.6); g.rotation.y = a[1]; S.add(g); Cy(.03, 1.4, dark, 0, .7, 0, g, 8); B(1, .8, .12, dark, 0, 1.9, 0, g); const p = new T.Mesh(new T.PlaneGeometry(.88, .68), new T.MeshBasicMaterial({ color: 0xfff6e0 })); p.position.set(0, 1.9, .07); g.add(p) });
const cm = new T.Group(); cm.position.set(54, 0, -8.6); S.add(cm); for (let k = 0; k < 3; k++) { const a = k * 2.094, l = B(.04, 1.3, .04, dark, Math.sin(a) * .15, .65, Math.cos(a) * .15, cm); l.rotation.set(-Math.cos(a) * .25, 0, Math.sin(a) * .25) }
B(.5, .32, .4, dark, 0, 1.45, 0, cm); const ln = Cy(.12, .25, metal, 0, 1.45, -.3, cm, 16); ln.rotation.x = Math.PI / 2; cm.add(new T.Mesh(new T.TorusGeometry(.3, .035, 8, 32), new T.MeshBasicMaterial({ color: 0xffffff }))); cm.children[cm.children.length - 1].position.set(0, 1.45, -.43);
const recM = new T.MeshBasicMaterial({ color: 0xff2222 }); cm.add(new T.Mesh(new T.SphereGeometry(.035, 8, 8), recM)); cm.children[cm.children.length - 1].position.set(.2, 1.6, .1);
const airM = lab('ON AIR', '#c0141c', 1.6, .55, 120); plane(1.6, .55, airM, 61.9, 2.5, -9, -Math.PI / 2); sign(54, -6.6, 'Studio quay', 0x1d2a4a);
// Bảng thống kê kênh
const dc = cv(512, 256), dT = CT(dc[0]);
function dash() {
    const x = dc[1]; x.fillStyle = '#0f1115'; x.fillRect(0, 0, 512, 256); x.fillStyle = '#e53935'; x.fillRect(24, 24, 76, 52); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(53, 36); x.lineTo(53, 64); x.lineTo(76, 50); x.fill();
    x.font = 'bold 30px sans-serif'; x.fillText('YouTube Studio', 116, 62); x.font = '20px sans-serif'; x.fillStyle = '#9aa6bb'; x.fillText('Người đăng ký', 28, 120); x.fillText('Video đã đăng', 28, 180); x.fillText('Lượt xem hôm nay', 28, 236);
    x.fillStyle = '#fff'; x.font = 'bold 36px sans-serif'; x.fillText(subs.toLocaleString('vi-VN'), 250, 124); x.fillText(vids, 250, 184); x.fillText(views.toLocaleString('vi-VN'), 250, 240); dT.needsUpdate = true
} dash();
B(.06, 2.7, 5.2, dark, 22.06, 2.3, -9.2); plane(5, 2.5, new T.MeshBasicMaterial({ map: dT }), 22.1, 2.3, -9.2, Math.PI / 2);
function ytAnim(t) {
    if (t - lastD > 1) { lastD = t; subs += Math.round(rnd(1, 12)); views += Math.round(rnd(20, 150)); dash() }
    const on = YT.host.talk; airM.color.setScalar(on ? (Math.sin(t * 4) > 0 ? 1 : .6) : .25); recM.color.setScalar(on && Math.sin(t * 5) > 0 ? 1 : .2)
}
// Trang trí
rug(36, -9.5, 22, 6, 0x5a2530); rug(36, -3.5, 22, 5, 0x3a2f5a); rug(34, 3, 6, 5, 0x2f5a6a);
sign(33.5, -11, 'Biên kịch & Ý tưởng', 0xc4302b); sign(36, -4.5, 'Dựng video & Thumbnail', 0x6f4cc0); sign(42, 2, 'YouTube Content Studio', 0xc4302b);
[[30, -9.5, 0xc4302b], [42, -9.5, 0xc4302b], [30, -3.5, 0x8a63d2], [42, -3.5, 0x8a63d2], [54, -3, 0x2fa58a]].forEach(a => pend(...a));
G(.06, 2.8, 3, 54, 1.4, 2.5); G(.06, 2.8, 1.5, 54, 1.4, 7.25); G(8, 2.8, .06, 58, 1.4, 1); G(8, 2.8, .06, 58, 1.4, 8); rug(58, 4.5, 8, 7, 0x2a2f3a);
for (let i = 0; i < 6; i++)B(.12, 1.6, 1, M(one([0xe53935, 0x8a63d2, 0xf2b84b, 0x39a0c9])), 61.9, 1.5, 1.5 + i * 1.1);
B(2, .06, 1, wood, 58.5, .76, 4.5); Cy(.05, .8, metal, 58.5, .37, 4.5);[3.9, 5.1].forEach(z => { Cy(.02, .4, dark, 58.5, 1, z, null, 8); Sp(.06, dark, 58.5, 1.22, z) });
chair(S, 56.7, 4.5, -Math.PI / 2, 0x8a63d2); chair(S, 60.3, 4.5, Math.PI / 2, 0x8a63d2); plane(2.2, .6, lab('PODCAST', '#8a63d2', 2.2, .6, 70), 54.1, 2.6, 4.5, Math.PI / 2);
rug(30, 12.5, 9, 5, 0x274a5a);[[27.5, 12], [30.5, 13.5], [32.5, 11.5]].forEach((p, i) => { Sp(.7, M([0xe53935, 0xf2b84b, 0x39a0c9][i]), p[0], .45, p[1]).scale.set(1, .65, 1) }); Cy(.5, .4, wood, 30, .2, 11.4, null, 20);
plane(4, .8, lab('CREATE · SHOOT · PUBLISH', '#c2185b', 4, .8, 40), 22.06, 3.1, 8.2, Math.PI / 2);
{ const [c, x] = cv(512, 170); x.fillStyle = '#1a1d26'; x.fillRect(0, 0, 512, 170);[['#cfd5dd', '100K'], ['#e0b341', '1M'], ['#7fd6e8', '10M']].forEach((a, i) => { x.fillStyle = a[0]; x.fillRect(30 + i * 165, 25, 130, 90); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(80 + i * 165, 45); x.lineTo(80 + i * 165, 95); x.lineTo(125 + i * 165, 70); x.fill(); x.fillStyle = a[0]; x.font = 'bold 26px sans-serif'; x.textAlign = 'center'; x.fillText(a[1], 95 + i * 165, 148) }); plane(4.2, 1.4, new T.MeshBasicMaterial({ map: CT(c) }), 61.95, 2.3, -3, -Math.PI / 2) }
[[24, -14, 1.3], [60, -14, 1.2], [24, 14, 1.2], [60, 14, 1.2], [47, 7, 1.1], [50, -1, 1]].forEach(a => plant(...a));

// ===== Phòng điều hành của Sếp tổng (x từ -62 đến -22) + văn phòng kính Trưởng phòng Content =====
G(.06, 3, 6.7, 24.5, 1.5, -12.15); G(.06, 3, 6.7, 31.5, 1.5, -12.15); G(4.9, 3, .06, 26.95, 1.5, -8.8); rug(28, -12.2, 7, 6.7, 0x5a3a20); sign(28, -8.8, 'Trưởng phòng Content', 0xc4302b);
{
    const [c, x] = cv(128, 128); x.fillStyle = '#4a505e'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#434957'; x.fillRect(0, 0, 64, 64); x.fillRect(64, 64, 64, 64); x.strokeStyle = 'rgba(255,255,255,.08)'; x.strokeRect(0, 0, 128, 128);
    const t = CT(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(20, 16); const f = plane(40, 32, new T.MeshStandardMaterial({ map: t, roughness: .5 }), -42, 0, 0); f.rotation.x = -Math.PI / 2; f.receiveShadow = true
}
const wm3 = M(0x5b4636);
[[-42, 2, -16, 0, 40], [-62, 2, 0, Math.PI / 2, 32], [-22.02, 2, -4.5, -Math.PI / 2, 23], [-22.02, 2, 13, -Math.PI / 2, 6]].forEach(a => { plane(a[4], 4, wm3, a[0], a[1], a[2], a[3]).receiveShadow = true });
B(.3, .5, 3, wallM, -22, 3.75, 8.5); plane(40, 32, M(0xffffff), -42, 4, 0).rotation.x = Math.PI / 2;
[-52, -42, -32].forEach(x => [-8, 2, 10].forEach(z => { plane(5, 1.1, panelM, x, 3.98, z).rotation.x = Math.PI / 2 }));
[-46, -39.5, -33, -27].forEach(x => { B(4.8, 2.6, .06, frame, x, 2.3, -15.97); plane(4.6, 2.4, winM, x, 2.3, -15.935); B(.06, 2.4, .04, frame, x, 2.3, -15.92); B(4.9, .06, .25, frame, x, 1.02, -15.85) });
// Văn phòng kính Sếp tổng
rug(-54.5, -12.5, 9, 7, 0x3a2a22); G(3.6, 3, .06, -57.2, 1.5, -9); G(3.6, 3, .06, -51.8, 1.5, -9); G(.06, 3, 7, -59, 1.5, -12.5); G(.06, 3, 7, -50, 1.5, -12.5); B(9, .08, .08, metal, -54.5, 3, -9); sign(-54.5, -9.05, 'Sếp tổng', 0x8a6a1a); pend(-54.5, -12.5, 0xc9a227); shelf(-57.6, -15.75); shelf(-51.4, -15.75);
const CEO = ws(-54.5, -13.6, Math.PI, 'Lương Quốc Dũng', 'Tổng giám đốc (Sếp tổng)', 0xc9a227, { boss: 1 });
// Phòng họp giao ban
rug(-36, 6, 16, 8, 0x4a2430); { const g = new T.Group(); g.position.set(-36, 0, 6); S.add(g); B(12, .08, 2.6, M(0x3a2a1f, { roughness: .35 }), 0, .76, 0, g); B(.5, .72, 2, metal, -3.5, .36, 0, g); B(.5, .72, 2, metal, 3.5, .36, 0, g);[-3.5, -.5, 2.5].forEach(x => B(.32, .02, .22, dark, x, .81, -.9, g)) }
for (let k = 0; k < 4; k++) [-1, 1].forEach(s => chair(S, -39.5 + k * 3, 6 + s * 1.9, s < 0 ? Math.PI : 0, 0x2a3140)); chair(S, -43.2, 6, -Math.PI / 2, 0xc9a227); chair(S, -28.8, 6, Math.PI / 2, 0x2a3140);
sign(-36, 6, 'Phòng họp giao ban', 0x1d2a4a);[-40, -32].forEach(x => pend(x, 6, 0xc9a227));
const mc = cv(512, 256), mT = CT(mc[0]); let mLast = -9;
function mtg() {
    const x = mc[1], a = Math.round(teams.reduce((s, t) => s + (t.pr || 0), 0) / teams.length * 100); x.fillStyle = '#10131a'; x.fillRect(0, 0, 512, 256); x.fillStyle = '#fff'; x.font = 'bold 30px sans-serif'; x.fillText('Họp giao ban', 24, 48); x.font = '20px sans-serif'; x.fillStyle = '#9aa6bb'; x.fillText('Phòng Sản phẩm', 24, 96); x.fillText('Studio YouTube', 270, 96);
    x.fillStyle = '#fff'; x.font = 'bold 40px sans-serif'; x.fillText(done + ' dự án', 24, 150); x.fillText(vids + ' video', 270, 150); x.font = '20px sans-serif'; x.fillStyle = '#9aa6bb'; x.fillText('Tiến độ team: ' + a + '%', 24, 196); x.fillText('Đăng ký: ' + subs.toLocaleString('vi-VN'), 270, 196); mT.needsUpdate = true
}
function exAnim() { if (now - mLast > 1) { mLast = now; mtg() } }
B(.06, 2.7, 5.2, dark, -22.06, 2.3, 1.5); plane(5, 2.5, new T.MeshBasicMaterial({ map: mT }), -22.1, 2.3, 1.5, -Math.PI / 2);
plane(4.4, 1, lab('Tầm nhìn · Sứ mệnh · Giá trị', '#2a2f3a', 4.4, 1, 34), -61.95, 2.4, -2, Math.PI / 2);
{ const g = new T.Group(); g.position.set(-52, 0, 13.4); S.add(g); const m = M(0x2f3a52); rug(-52, 12.1, 5, 3.6, 0x6b4a2b); B(3.2, .45, 1.1, m, 0, .3, 0, g); B(3.2, .7, .25, m, 0, .75, .45, g); B(.25, .6, 1.1, m, -1.6, .55, 0, g); B(.25, .6, 1.1, m, 1.6, .55, 0, g); B(1.4, .06, .7, wood, 0, .4, -1.3, g) }
[[-60, -14, 1.4], [-24, -14, 1.3], [-60, 14, 1.3], [-24, 14, 1.2], [-46, 13, 1.1]].forEach(a => plant(...a));

// Ánh sáng
const hemi = new T.HemisphereLight(0xffffff, 0x8a93a6, .8), sun = new T.DirectionalLight(0xfff2dd, .9), pl = [-44, -14, 0, 14, 34, 50].map(x => { const p = new T.PointLight(0xffffff, .5, 24); p.position.set(x, 3.5, -3); return p });
sun.position.set(8, 24, 16); sun.target.position.set(0, 0, 0); S.add(sun.target); sun.castShadow = true; const hi = Math.min(innerWidth, innerHeight) > 600; sun.shadow.mapSize.set(hi ? 4096 : 2048, hi ? 4096 : 2048); Object.assign(sun.shadow.camera, { left: -72, right: 72, top: 32, bottom: -32, near: 1, far: 130 }); sun.shadow.bias = -.0005; S.add(hemi, sun, ...pl);
function mode(n) { S.background = new T.Color(n ? 0x0b1020 : 0xcfdcec); winM.map = n ? skyN : skyD; hemi.intensity = n ? .35 : .8; sun.intensity = n ? .12 : .9; sun.color.set(n ? 0x8fa8ff : 0xfff2dd); pl.forEach(p => p.intensity = n ? 1.2 : .5); bulbM.color.set(n ? 0xffd38a : 0xffffff); panelM.color.set(n ? 0xfff3d6 : 0xffffff); document.documentElement.style.setProperty('--page', n ? '#0b1020' : '#cfdcec') } mode(0);

// Quy trình
const q = [], fly = []; let now = 0, done = 0; const after = (s, f) => q.push([now + s, f]), lg = document.getElementById('lg'), v = (x, z) => new V3(x, 0, z);
function log(m, c) { const d = document.createElement('div'); d.className = 'r'; d.innerHTML = '<i style="background:' + hex(c) + '"></i>'; d.append(m); lg.prepend(d); while (lg.children.length > 6) lg.lastChild.remove() }
P.forEach(r => { r.g.updateMatrixWorld(true); r.seat = r.g.localToWorld(v(0, .98)); r.ap = r.g.localToWorld(v(1.5, .98)) });
bossR.ap = v(2.3, -14.6); bossR.ln = 0; bossR.up = [bossR.ap, v(2.3, -11), v(0, -9.8), v(0, -8)];
teams.forEach(t => { const m = t.mgr; m.ln = 0; m.tm = t; m.up = [m.ap, v(m.ap.x, -8)]; t.mem.forEach(e => { e.ln = 1; e.tm = t; e.up = [e.ap, v(e.ap.x, 4)] }) });
qa.forEach(e => { e.ln = 1; e.up = [e.ap, v(e.ap.x, 12.9), v(-6.2, 12.9), v(-6.2, 4)] });
// Đường đi: hành lang A (sau các team), hành lang B (trước các team), 2 lối dọc x=±8.2, lối vào QA x=-6.2
function route(a, b) {
    if (a.tm && a.tm === b.tm) return [a.ap, v(a.ap.x, -1), v(b.ap.x, -1), b.ap];
    const u = a.up, w = b.up, pa = u[u.length - 1], pb = w[w.length - 1], r = [...u];
    if (a.ln != b.ln) { const lx = Math.abs(pa.x + 8.2) < Math.abs(pa.x - 8.2) ? -8.2 : 8.2; r.push(v(lx, pa.z), v(lx, pb.z)) }
    r.push(pb); for (let i = w.length - 2; i >= 0; i--)r.push(w[i]); return r
}
function stand(r) { if (r.out) return; const w = r.Q.getWorldPosition(new V3()); S.add(r.Q); r.Q.position.set(w.x, .3, w.z); const y0 = r.sy != null ? r.sy : r.g.rotation.y; r.Q.rotation.set(0, y0, 0); r.sl.forEach(m => m.visible = false); r.lg.forEach(p => p.visible = true); r.out = 1; r.yaw = y0; r.ph2 = 0 }
function sit(r) { r.sy = null; r.g.add(r.Q); r.Q.position.set(0, 0, .98); r.Q.rotation.set(0, 0, 0); r.sl.forEach(m => m.visible = true); r.lg.forEach(p => p.visible = false); r.out = 0; r.w = null }
const walk = (r, pts, cb) => { stand(r); r.w = { pts, i: 0, cb } }, face = (r, p) => { r.yaw = Math.atan2(-(p.x - r.Q.position.x), -(p.z - r.Q.position.z)) };
function mv(a, dt) {
    const Q = a.Q, w = a.w; let go = false;
    if (w) {
        const p = w.pts[w.i], dx = p.x - Q.position.x, dz = p.z - Q.position.z, d = Math.hypot(dx, dz), s = 3.2 * dt;
        if (d <= s) { Q.position.x = p.x; Q.position.z = p.z; if (++w.i >= w.pts.length) { a.w = null; w.cb() } } else { Q.position.x += dx / d * s; Q.position.z += dz / d * s; a.yaw = Math.atan2(-dx, -dz); a.ph2 += s * 2.6; go = true }
    }
    Q.rotation.y += ((((a.yaw - Q.rotation.y) % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) * Math.min(1, dt * 10);
    const sw = go ? Math.sin(a.ph2) * .6 : 0, c = a.doc.visible; a.lg[0].rotation.x = sw; a.lg[1].rotation.x = -sw; Q.position.y = .3 + (go ? Math.abs(Math.sin(a.ph2)) * .03 : 0);
    a.arms[0].rotation.x = c ? .95 : -sw * .8; a.arms[1].rotation.x = c ? .95 : sw * .8; a.head.rotation.y *= .9; a.head.rotation.x = .02
}
// Khóa theo thứ tự chỉ số để các chuyến đi không tranh nhau hoặc kẹt
const lock = (r, f) => { if (r.lk) r.wq.push(f); else { r.lk = 1; f() } }, unlock = r => { const f = r.wq.shift(); if (f) f(); else r.lk = 0 };
function trip(a, b, col, arr, back) {
    const [x, y] = a.i < b.i ? [a, b] : [b, a]; lock(x, () => lock(y, () => {
        a.dm.color.set(col); a.doc.visible = true;
        walk(a, route(a, b), () => { face(a, b.seat); a.doc.visible = false; arr(); after(1.3, () => walk(a, route(b, a).concat([a.seat]), () => { sit(a); unlock(y); unlock(x); back && back() })) })
    }))
}
const gold = 0xffc83d, blue = 0x4d8dff, green = 0x35d07f, purple = 0xb07cff;
function run(k) {
    const t = teams[k], m = t.mgr; t.pr = .05; bossR.st(3); log('Sếp đi giao việc cho ' + m.name + ' (' + t.name + ')', gold);
    trip(bossR, m, gold, () => {
        bossR.st(0); m.st(1); log(m.name + ' nhận việc, bắt đầu chia task', blue); t.pr = .2;
        after(1.8, () => {
            m.st(0); let left = t.mem.length;
            t.mem.forEach((e, i) => after(i * .5, () => trip(m, e, blue, () => {
                log(m.name + ' giao task cho ' + e.name, blue); e.st(2); e.work = 1; t.pr = Math.max(t.pr, .35);
                after(5 + i * 1.2, () => {
                    e.work = .4; e.st(3); const x = qa[(k + i) % 3]; trip(e, x, green, () => {
                        e.st(0); x.st(4); x.work = 1; log(x.name + ' test sản phẩm của ' + e.name, green); t.pr = Math.max(t.pr, .6);
                        after(3.2, () => {
                            x.work = .4; x.st(5); after(1.2, () => x.st(0));
                            t.pr = .6 + .3 * (t.mem.length - left + 1) / t.mem.length; if (--left == 0) { log(x.name + ' mang báo cáo test về cho sếp', purple); trip(x, bossR, purple, () => { bossR.st(5); t.pr = 1; done++; document.getElementById('n').textContent = done; log(t.name + ' hoàn tất, sếp duyệt', purple); after(2.5, () => { bossR.st(0); after(3, () => run(k)) }) }) }
                        })
                    })
                })
            })))
        })
    })
}
teams.forEach((t, k) => after(1 + k * 7, () => run(k)));

// Studio YouTube chạy theo lệnh AI (không tự lặp để tránh tốn quota API)
{
    const L = -7;[YT.head, ...YT.wr, ...YT.ed, YT.th, YT.an, YT.cam].forEach(r => { r.ap = r.g.localToWorld(v(2.2, .98)); r.ln = 2; r.up = [r.ap, v(r.ap.x, L)] });
    const h = YT.host; h.ap = h.g.localToWorld(v(1.5, .98)); h.ln = 2; h.up = [h.ap, v(h.ap.x, L)]
}
let yn = 0;

// Họp giao ban: Sếp tổng + trưởng phòng
CEO.ap = v(-52.2, -14.6); CEO.ln = 3; CEO.up = [CEO.ap, v(-52.2, -11), v(-54.5, -9.8), v(-54.5, -8)];
const cL = [...CEO.up, v(-43.2, -8), v(-43.2, 6)],
    pL = [...bossR.up, v(-20.5, -8), v(-20.5, 8.5), v(-24, 8.5), v(-24, 2.3), v(-38, 2.3), v(-38, 4.1), v(-39.5, 4.1)],
    yL = [...YT.head.up, v(24, -7), v(24, -1), v(20.5, -1), v(20.5, 4), v(-20.5, 4), v(-20.5, 8.5), v(-24, 8.5), v(-24, 9.3), v(-38, 9.3), v(-38, 7.9), v(-39.5, 7.9)];
function sitAt(r, x, z, ry) { r.Q.position.set(x, 0, z); r.Q.rotation.set(0, ry, 0); r.sy = ry; r.sl.forEach(m => m.visible = true); r.lg.forEach(p => p.visible = false); r.out = 0; r.w = null }

// Camera & điều khiển
const tg = new V3(0, 1.2, 0), Vw = { th: .3, ph: 1.0, r: 108 }, ptr = new Map(), gp = new T.Plane(new V3(0, 1, 0), -1.2), ray = new T.Raycaster(), tip = document.getElementById('tip'), $ = id => document.getElementById(id), keys = new Set();
let auto = true, moved = 0, pm = null, rotMode = false, goto = null;
const cvs = R.domElement, zr = r => Math.min(160, Math.max(4, r)), clampT = () => { tg.x = Math.max(-62, Math.min(62, tg.x)); tg.z = Math.max(-16, Math.min(16, tg.z)) };
function cam() { C.position.set(tg.x + Vw.r * Math.sin(Vw.ph) * Math.sin(Vw.th), tg.y + Vw.r * Math.cos(Vw.ph), tg.z + Vw.r * Math.sin(Vw.ph) * Math.cos(Vw.th)); C.lookAt(tg) }
function flyTo(x, z, r) { unfollow(); goto = { x, z, r } }
function panBy(dx, dy) { if (!dx && !dy) return; unfollow(); goto = null; const k = Vw.r * .83 / innerHeight, kz = k / Math.max(.35, Math.sin(Vw.ph)), s = Math.sin(Vw.th), c = Math.cos(Vw.th); tg.x -= c * dx * k + s * dy * kz; tg.z += s * dx * k - c * dy * kz; clampT() }
// Zoom hướng về điểm dưới con trỏ để có thể tiến tới bất kỳ phòng nào
function zoomAt(f, cx, cy) {
    if (fol) { zoomA = false; Vw.r = zr(Vw.r * f); return } const nd = new T.Vector2(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1), a = new V3(), b = new V3();
    cam(); C.updateMatrixWorld(); ray.setFromCamera(nd, C); const ok = ray.ray.intersectPlane(gp, a); Vw.r = zr(Vw.r * f); cam(); C.updateMatrixWorld();
    if (ok) { ray.setFromCamera(nd, C); if (ray.ray.intersectPlane(gp, b)) { tg.x += a.x - b.x; tg.z += a.z - b.z; clampT() } }
}
cvs.oncontextmenu = e => e.preventDefault(); cvs.addEventListener('mousedown', e => { if (e.button == 1) e.preventDefault() });
const mid = () => { const q = [...ptr.values()]; return { x: (q[0].clientX + q[1].clientX) / 2, y: (q[0].clientY + q[1].clientY) / 2, d: Math.hypot(q[0].clientX - q[1].clientX, q[0].clientY - q[1].clientY) } };
cvs.addEventListener('pointerdown', e => { cvs.setPointerCapture(e.pointerId); ptr.set(e.pointerId, e); moved = 0; goto = null; if (ptr.size == 2) pm = mid() });
cvs.addEventListener('pointermove', e => {
    const p = ptr.get(e.pointerId); if (!p) { hover(e); return } const dx = e.clientX - p.clientX, dy = e.clientY - p.clientY; moved += Math.abs(dx) + Math.abs(dy); ptr.set(e.pointerId, e);
    if (ptr.size == 2 && pm) { const m = mid(); zoomAt(pm.d / Math.max(m.d, 1), m.x, m.y); panBy(m.x - pm.x, m.y - pm.y); pm = m }
    else if (ptr.size == 1) { if (e.buttons & 6 || e.shiftKey || e.ctrlKey || e.altKey || rotMode) { Vw.th -= dx * .006; Vw.ph = Math.min(1.5, Math.max(.12, Vw.ph - dy * .006)) } else panBy(dx, dy) }
});
const up = e => { if (ptr.has(e.pointerId) && moved < 6 && ptr.size == 1) hover(e, 1); ptr.delete(e.pointerId); pm = null }; cvs.addEventListener('pointerup', up); cvs.addEventListener('pointercancel', up);
cvs.addEventListener('wheel', e => { e.preventDefault(); goto = null; const d = e.deltaY * (e.deltaMode == 1 ? 33 : 1); zoomAt(Math.exp(d * (e.ctrlKey ? .01 : .0012)), e.clientX, e.clientY) }, { passive: false });
cvs.addEventListener('dblclick', e => { const nd = new T.Vector2(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1), p = new V3(); cam(); C.updateMatrixWorld(); ray.setFromCamera(nd, C); if (ray.intersectObjects(pick)[0]) return; if (ray.ray.intersectPlane(gp, p)) flyTo(p.x, p.z, Math.min(Vw.r, 22)) });
addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey) return; const k = e.key.toLowerCase(); keys.add(k); if (k == 'home' || k == '0') flyTo(0, 0, 108) }); addEventListener('keyup', e => keys.delete(e.key.toLowerCase())); addEventListener('blur', () => keys.clear());
function camUpd(dt) {
    const kk = n => keys.has(n), kx = (kk('d') || kk('arrowright') ? 1 : 0) - (kk('a') || kk('arrowleft') ? 1 : 0), kz = (kk('s') || kk('arrowdown') ? 1 : 0) - (kk('w') || kk('arrowup') ? 1 : 0);
    if (kx || kz) { unfollow(); goto = null; const sp = Vw.r * (kk('shift') ? 2.2 : .8) * dt, s = Math.sin(Vw.th), c = Math.cos(Vw.th); tg.x += (c * kx + s * kz) * sp; tg.z += (-s * kx + c * kz) * sp; clampT() }
    if (kk('=') || kk('+')) Vw.r = zr(Vw.r * (1 - dt * 1.5)); if (kk('-') || kk('_')) Vw.r = zr(Vw.r * (1 + dt * 1.5));
    if (goto && !fol) { const k = 1 - Math.exp(-dt * 4); tg.x += (goto.x - tg.x) * k; tg.z += (goto.z - tg.z) * k; tg.y += (1.2 - tg.y) * k; Vw.r += (goto.r - Vw.r) * k; if (Math.abs(goto.x - tg.x) + Math.abs(goto.z - tg.z) + Math.abs(goto.r - Vw.r) < .15) goto = null }
}
function hover(e, tap) {
    ray.setFromCamera(new T.Vector2(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1), C); const h = ray.intersectObjects(pick)[0];
    if (h) { const s = P[h.object.userData.i]; if (tap) follow(s); tip.innerHTML = '<b>' + s.name + '</b><span>' + s.role + '</span>'; tip.style.cssText = 'display:block;left:' + Math.min(e.clientX + 14, innerWidth - 190) + 'px;top:' + (e.clientY + 14) + 'px'; cvs.style.cursor = 'pointer' } else { tip.style.display = 'none'; cvs.style.cursor = '' }
}
$('bRot').onclick = e => { auto = !auto; e.target.setAttribute('aria-pressed', auto) };
$('bPan').onclick = e => { rotMode = !rotMode; e.target.setAttribute('aria-pressed', rotMode) };
$('bNight').onclick = e => { const n = e.target.getAttribute('aria-pressed') != 'true'; e.target.setAttribute('aria-pressed', n); mode(n ? 1 : 0) };
$('bReset').onclick = () => { Vw.th = .3; Vw.ph = 1; flyTo(0, 0, 108) };
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { const g = { ceo: [-42, 0, 54], prod: [0, 0, 54], yt: [42, 0, 54] }[b.dataset.go]; Vw.ph = Math.min(Vw.ph, 1.1); flyTo(...g) });
function size() { R.setSize(innerWidth, innerHeight); C.aspect = innerWidth / innerHeight; C.updateProjectionMatrix() } addEventListener('resize', size); size();

// Bảng nhân sự + theo dõi nhân vật
let fol = null, zoomA = false, ut = 0; const fc = $('fc'), rl = $('rl'), rows = new Map(), fv = new V3(), stT = ['Đang làm việc tại bàn', 'Vừa nhận việc, đang lên kế hoạch', 'Đang thực hiện công việc', 'Hoàn thành, chuẩn bị chuyển đi', 'Đang kiểm thử', 'Đã hoàn tất ✅', 'Đang họp giao ban', 'Đang triệu tập cuộc họp'], stI = ['', '📥', '💻', '📤', '🔍', '✅', '💬', '📅'];
teams.forEach(t => [t.mgr, ...t.mem].forEach(r => { r.pg = () => t.pr || 0; r.pl = 'Tiến độ ' + t.name }));
[bossR, ...qa].forEach(r => { r.pg = () => teams.reduce((a, t) => a + (t.pr || 0), 0) / teams.length; r.pl = 'Tiến độ chung các team' });
[YT.head, ...YT.wr, ...YT.ed, YT.th, YT.an, YT.cam, YT.host].forEach(r => { r.pg = () => YT.pr || 0; r.pl = 'Tiến độ video hiện tại' }); CEO.pg = () => (teams.reduce((a, t) => a + (t.pr || 0), 0) / teams.length + (YT.pr || 0)) / 2; CEO.pl = 'Tiến độ toàn công ty';
const status = r => r.out ? (r.doc.visible ? 'Đang cầm tài liệu đi giao' : r.w ? 'Đang đi về chỗ ngồi' : 'Đang bàn giao công việc') : r.talk ? 'Đang quay hình trước máy' : stT[r.k || 0];
[['Ban điều hành · phòng bên trái', [['Sếp tổng · văn phòng kính góc sau', 0xc9a227, [CEO]]]], ['Phòng Sản phẩm', [['Trưởng phòng · phòng kính cuối phòng', 0xc9a227, [bossR]], ...[' · khu bên trái', ' · khu giữa', ' · khu bên phải'].map((l, i) => [teams[i].name + l, teams[i].col, [teams[i].mgr, ...teams[i].mem]]), ['QA & Test · khu phía trước', 0x8a63d2, qa]]],
['Studio nội dung YouTube', [['Trưởng phòng · phòng kính góc trái sau', 0xe53935, [YT.head]], ['Biên kịch · dãy bàn sau', 0xe53935, YT.wr], ['Dựng video & thumbnail · dãy bàn giữa', 0x8a63d2, [...YT.ed, YT.th]], ['Quay & studio · góc phải phía sau', 0x2fa58a, [YT.host, YT.cam]], ['Phân tích & đăng · dãy bàn trước', 0x39a0c9, [YT.an]]]]].forEach(d => {
    const h = document.createElement('h3'); h.textContent = d[0]; rl.append(h);
    d[1].forEach(g => {
        const t = document.createElement('div'); t.className = 'g'; t.innerHTML = '<i style="background:' + hex(g[1]) + '"></i>'; t.append(g[0]); rl.append(t);
        g[2].forEach(r => { const b = document.createElement('button'); b.className = 'p'; b.innerHTML = '<span><b></b><em></em></span><u></u>'; b.querySelector('b').textContent = r.name; b.querySelector('em').textContent = r.role; b.onclick = () => follow(r); rl.append(b); rows.set(r, b) })
    })
});
function follow(r) { fol = r; zoomA = true; ut = 0; rows.forEach((b, k) => b.classList.toggle('on', k == r)); fc.style.display = 'block'; fc.innerHTML = '<h2></h2><p class="s"></p><div class="bar2"><div></div></div><p class="m"></p><button id="fx">Dừng theo dõi</button>'; $('fx').onclick = unfollow; const b = rows.get(r); b && b.scrollIntoView({ block: 'nearest' }) }
function unfollow() { fol = null; rows.forEach(b => b.classList.remove('on')); fc.style.display = 'none' }
addEventListener('keydown', e => { if (e.key == 'Escape') unfollow() });
$('bRos').onclick = e => { const o = e.target.getAttribute('aria-pressed') != 'true'; e.target.setAttribute('aria-pressed', o); $('ros').style.display = o ? 'block' : 'none' };
if (innerWidth < 760) { $('bRos').setAttribute('aria-pressed', 'false'); $('ros').style.display = 'none' }
function followUpdate(dt) {
    exAnim(); LB.forEach(l => l.visible = Vw.r < 46);
    if (fol) { fol.Q.getWorldPosition(fv); fv.y = 1.2; tg.lerp(fv, 1 - Math.exp(-dt * 6)); if (zoomA) { Vw.r += (11 - Vw.r) * Math.min(1, dt * 3); if (Math.abs(Vw.r - 11) < .3) zoomA = false } }
    ut -= dt; if (ut > 0) return; ut = .4; rows.forEach((b, r) => { b.lastChild.textContent = r.out ? '🚶' : stI[r.k || 0] });
    if (fol) { const r = fol, p = Math.round(r.pg() * 100); fc.querySelector('h2').textContent = r.name + ' · ' + r.role; fc.querySelector('.s').textContent = status(r); fc.querySelector('.bar2 div').style.width = p + '%'; fc.querySelector('.m').textContent = r.pl + ': ' + p + '% · Đã xử lý ' + (r.n || 0) + ' đầu việc' }
}

// Vòng lặp
const clk = new T.Clock(), tmp = new V3(); R.setAnimationLoop(() => {
    const dt = Math.min(clk.getDelta(), .1), t = clk.elapsedTime; now += dt;
    for (let i = q.length; i--;)if (q[i][0] <= now) { const f = q[i][1]; q.splice(i, 1); f() }
    for (let i = fly.length; i--;) { const f = fly[i]; f.t += dt / f.dur; if (f.t >= 1) { S.remove(f.m); fly.splice(i, 1); f.cb() } else { const e = f.t * f.t * (3 - 2 * f.t); f.m.position.lerpVectors(f.a, f.b, e); f.m.position.y += Math.sin(Math.PI * e) * 2.4; f.m.rotation.y += dt * 4 } }
    if (auto && !ptr.size) Vw.th += dt * .06; camUpd(dt); cam(); tex[0].offset.y -= dt * .05; tex[1].offset.y -= dt * .08;
    P.forEach(a => {
        if (a.out) { mv(a, dt); return } const ty = a.work > .9 || Math.sin(t * .4 * a.sp + a.ph) > -.5 ? 1 : 0, f = t * (8 + 5 * a.work) * a.sp + a.ph, am = .04 + .05 * a.work;
        a.arms[0].rotation.x = 1 + ty * Math.sin(f) * am; a.arms[1].rotation.x = 1 + ty * Math.sin(f + 2) * am; a.head.rotation.y = Math.sin(t * .35 * a.sp + a.ph) * (.45 - .3 * a.work); a.head.rotation.x = Math.sin(t * .8 + a.ph) * .05 + .05; a.torso.rotation.z = Math.sin(t * .5 + a.ph) * .012; if (a.talk) a.arms[1].rotation.x = .5 + Math.sin(t * 2.6) * .45
    });
    if (Math.random() < .3) one(leds).material.color.set(one([0x22ff77, 0x22ff77, 0xff9a22, 0x1b3b28]));
    ytAnim(t); followUpdate(dt); R.render(S, C)
});
