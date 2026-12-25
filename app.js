/**
 * Merry Christmas · TO: 阿依则巴老师
 * 纯净无代码电影画卷版：
 *   1. 纯黑深空飘雪 + 3D 银白粉带发光小礼盒（轻触开盖涌出螺旋星光）
 *   2. 星尘散落成海 -> 自下而上凝聚为 7 层蓬松绒毛松针体积感白粉雪松
 *   3. 亮樱花粉柔焦发光丝带顺着松裙凹槽一笔螺旋缠绕至树顶
 *   4. 树尖绽放饱满立体的 3D 粉色粒子爱心（随音乐轻柔呼吸）
 *   5. 同屏逐字手写浮现 Merry Christmas / TO: 阿依则巴老师 / 5 行冬日寄语
 *   6. 支持 360° 拖拽旋转、划过留粉白星尘、点击绽放星花、后续内置/试挂照片与高清海报保存
 */
(() => {
  'use strict';

  /* ========================================================================
   * 0. 专属定制配置区（改文字或后面加固定照片直接改这里即可）
   * ======================================================================== */
  const GIFT_CONFIG = {
    recipient: '阿依则巴老师',
    enTitle: 'Merry Christmas',
    blessingLines: [
      '圣诞快乐！',
      '但愿这个冬天，温暖与好运同在，',
      '在忙忙碌碌的日子里，',
      '愿你岁岁平安，常有欢喜。',
      '祝眉目舒展，顺问冬安。'
    ],
    /**
     * 已内置 12 张专属回忆照片（氛围大片与鲜活抓拍奇偶交替编排，高定 4:5 竖版拍立得）
     */
    builtInPhotos: [
      { src: './photos/photo-1.jpg', caption: '' },
      { src: './photos/photo-7.jpg', caption: '' },
      { src: './photos/photo-2.jpg', caption: '' },
      { src: './photos/photo-11.jpg', caption: '' },
      { src: './photos/photo-3.jpg', caption: '' },
      { src: './photos/photo-9.jpg', caption: '' },
      { src: './photos/photo-4.jpg', caption: '' },
      { src: './photos/photo-8.jpg', caption: '' },
      { src: './photos/photo-5.jpg', caption: '' },
      { src: './photos/photo-10.jpg', caption: '' },
      { src: './photos/photo-6.jpg', caption: '' },
      { src: './photos/photo-12.jpg', caption: '' }
    ]
  };

  // 视觉艺术礼物网页始终完整呈现全套转场与流光书写动画，不因 Windows 系统关闭窗口动画(MinAnimate=0)而误跳过转场
  const prefersReducedMotion = false;
  const isTouchDevice =
    /iPad|iPhone|iPod|Android/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  /* ========================================================================
   * 1. 初始化 DOM 文案与同屏逐字打字机引擎
   * ======================================================================== */
  const promptRecipientEl = document.getElementById('prompt-recipient');
  const blessingRecipientEl = document.getElementById('blessing-recipient');
  const blessingEnEl = document.getElementById('blessing-en');
  const blessingStageEl = document.getElementById('blessing-stage');
  const blessingLinesEl = document.getElementById('blessing-lines');
  const stageToast = document.getElementById('stage-toast');

  if (promptRecipientEl) promptRecipientEl.textContent = GIFT_CONFIG.recipient;
  if (blessingRecipientEl) blessingRecipientEl.textContent = GIFT_CONFIG.recipient;
  if (blessingEnEl) blessingEnEl.textContent = GIFT_CONFIG.enTitle;

  let toastTimer = 0;
  function showToast(msg, ms = 3000) {
    if (!stageToast) return;
    stageToast.textContent = msg;
    stageToast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      stageToast.hidden = true;
    }, ms);
  }

  let typingTimers = [];
  function clearBlessingTyping() {
    typingTimers.forEach((id) => window.clearTimeout(id));
    typingTimers = [];
    blessingStageEl?.classList.remove('show-en', 'show-to');
    if (blessingLinesEl) blessingLinesEl.textContent = '';
  }

  function startBlessingWriteSequence(instant = false) {
    clearBlessingTyping();
    if (!blessingStageEl || !blessingLinesEl) return;

    const lineEls = GIFT_CONFIG.blessingLines.map(() => {
      const p = document.createElement('p');
      p.className = 'blessing-line';
      blessingLinesEl.appendChild(p);
      return p;
    });

    if (instant) {
      blessingStageEl.classList.add('show-en', 'show-to');
      GIFT_CONFIG.blessingLines.forEach((txt, i) => {
        lineEls[i].textContent = txt;
      });
      return;
    }

    // 1) 花体 Merry Christmas 温柔浮现
    blessingStageEl.classList.add('show-en');

    // 2) TO: 阿依则巴老师 浮现
    typingTimers.push(window.setTimeout(() => {
      blessingStageEl.classList.add('show-to');
    }, 650));

    // 3) 5 行冬日祝福带粉色微光光标逐字写出
    const caret = document.createElement('span');
    caret.className = 'typing-caret';
    let delay = 1350;

    GIFT_CONFIG.blessingLines.forEach((line, lineIdx) => {
      const chars = Array.from(line);
      chars.forEach((_, charIdx) => {
        const d = delay;
        typingTimers.push(window.setTimeout(() => {
          const el = lineEls[lineIdx];
          el.textContent = chars.slice(0, charIdx + 1).join('');
          el.appendChild(caret);
        }, d));
        delay += 68;
      });
      delay += 260;
    });

    // 全部写完 1.6s 后温柔收起闪烁光标，保持纯净书信定格
    typingTimers.push(window.setTimeout(() => {
      caret.remove();
    }, delay + 1600));
  }

  /* ========================================================================
   * 2. 离线温暖八音盒 + 弦乐音频合成引擎（点击礼盒瞬间无感播放）
   * ======================================================================== */
  const FREQ = {
    C3: 130.81, F3: 174.61, G3: 196.0, A3: 220.0,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77,
    C6: 1046.5, D6: 1174.66, E6: 1318.51
  };

  function buildMusicBoxWavUrl() {
    const sr = 22050;
    const beatSec = 0.58;
    const score = [
      ['G4', 'C3', 1.5], ['A4', null, 0.5], ['G4', null, 1.0], ['E4', 'G3', 3.0],
      ['G4', 'C3', 1.5], ['A4', null, 0.5], ['G4', null, 1.0], ['E4', 'G3', 3.0],
      ['D5', 'G3', 2.0], ['D5', null, 1.0], ['B4', 'G3', 3.0],
      ['C5', 'C3', 2.0], ['C5', null, 1.0], ['G4', 'E4', 3.0],
      ['A4', 'F3', 2.0], ['A4', null, 1.0], ['C5', 'A3', 1.5], ['B4', null, 0.5], ['A4', null, 1.0],
      ['G4', 'C3', 1.5], ['A4', null, 0.5], ['G4', null, 1.0], ['E4', 'G3', 3.0],
      ['A4', 'F3', 2.0], ['A4', null, 1.0], ['C5', 'A3', 1.5], ['B4', null, 0.5], ['A4', null, 1.0],
      ['G4', 'C3', 1.5], ['A4', null, 0.5], ['G4', null, 1.0], ['E4', 'G3', 3.0],
      ['D5', 'G3', 2.0], ['D5', null, 1.0], ['F5', 'G3', 1.5], ['D5', null, 0.5], ['B4', null, 1.0],
      ['C5', 'C3', 3.0], ['E5', 'G3', 3.0],
      ['C5', 'A3', 1.0], ['G4', null, 1.0], ['E4', 'C3', 1.0], ['G4', 'G3', 1.5], ['F4', null, 0.5], ['D4', null, 1.0],
      ['C4', 'C3', 5.0], [null, null, 1.0]
    ];

    let totalBeats = 0;
    for (let i = 0; i < score.length; i++) totalBeats += score[i][2];
    const totalSamples = Math.floor((totalBeats * beatSec + 1.8) * sr);
    const buf = new Float32Array(totalSamples);

    let cb = 0;
    for (let s = 0; s < score.length; s++) {
      const [mel, pad, beats] = score[s];
      const start = Math.floor(cb * beatSec * sr);
      if (mel && FREQ[mel]) {
        const f = FREQ[mel];
        const len = Math.min(totalSamples - start, Math.floor(Math.min(2.5, beats * beatSec * 1.4) * sr));
        for (let i = 0; i < len; i++) {
          const t = i / sr;
          const env = Math.min(1, t / 0.012) * Math.exp(-t * 2.2);
          const sig =
            Math.sin(2 * Math.PI * f * t) * 0.74 +
            Math.sin(2 * Math.PI * f * 2 * t) * 0.18 * Math.exp(-t * 4.2) +
            Math.sin(2 * Math.PI * f * 3 * t) * 0.06 * Math.exp(-t * 6.5);
          buf[start + i] += sig * env * 0.25;
        }
      }
      if (pad && FREQ[pad]) {
        const fp = FREQ[pad];
        const lenP = Math.min(totalSamples - start, Math.floor(Math.min(3.8, beats * beatSec * 1.5) * sr));
        for (let i = 0; i < lenP; i++) {
          const t = i / sr;
          const envP = Math.min(1, t / 0.45) * Math.exp(-Math.max(0, t - 0.42) * 1.05);
          const sigP = Math.sin(2 * Math.PI * fp * t) * 0.6 + Math.sin(2 * Math.PI * fp * 2.002 * t) * 0.22;
          buf[start + i] += sigP * envP * 0.13;
        }
      }
      cb += beats;
    }

    const d1 = Math.floor(0.31 * sr);
    const d2 = Math.floor(0.49 * sr);
    for (let i = d1; i < totalSamples; i++) {
      buf[i] += buf[i - d1] * 0.24;
      if (i >= d2) buf[i] += buf[i - d2] * 0.13;
    }

    const wav = new ArrayBuffer(44 + totalSamples * 2);
    const v = new DataView(wav);
    const str = (o, txt) => { for (let i = 0; i < txt.length; i++) v.setUint8(o + i, txt.charCodeAt(i)); };
    str(0, 'RIFF'); v.setUint32(4, 36 + totalSamples * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    str(36, 'data'); v.setUint32(40, totalSamples * 2, true);
    let off = 44;
    for (let i = 0; i < totalSamples; i++) {
      const x = Math.max(-0.96, Math.min(0.96, buf[i]));
      v.setInt16(off, x < 0 ? x * 0x8000 : x * 0x7FFF, true);
      off += 2;
    }
    return URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }));
  }

  class MusicEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.bgm = null;
      this.isPlaying = false;
      this.energy = 0;
    }

    init() {
      try {
        if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
          navigator.audioSession.type = 'playback';
        }
      } catch {}
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        return this.ctx;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.86;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 2600;
      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.value = 0.30;
      const fb = this.ctx.createGain();
      fb.gain.value = 0.28;
      this.master.connect(this.ctx.destination);
      this.master.connect(delay);
      delay.connect(lp);
      lp.connect(fb);
      fb.connect(delay);
      lp.connect(this.ctx.destination);
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return this.ctx;
    }

    chime(freq, dur = 1.6, vol = 0.16) {
      const ctx = this.init();
      if (!ctx || !freq) return;
      const now = ctx.currentTime;
      const o1 = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      const g = ctx.createGain();
      const g2 = ctx.createGain();
      o1.type = 'sine'; o1.frequency.setValueAtTime(freq, now);
      o2.type = 'triangle'; o2.frequency.setValueAtTime(freq * 2, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(vol, now + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      g2.gain.setValueAtTime(0.0001, now);
      g2.gain.exponentialRampToValueAtTime(vol * 0.22, now + 0.01);
      g2.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.35);
      o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(this.master);
      o1.start(now); o2.start(now);
      o1.stop(now + dur + 0.05); o2.stop(now + dur + 0.05);
      this.energy = Math.min(1, this.energy + 0.45);
    }

    playSparkle(normY = 0.5) {
      if (!this.ctx && !this.isPlaying) return;
      const sets = [
        ['C5', 'G5', 'C6'],
        ['D5', 'A5', 'D6'],
        ['E5', 'B5', 'E6'],
        ['G5', 'C6', 'E6']
      ];
      const idx = Math.max(0, Math.min(sets.length - 1, Math.floor((1 - normY) * sets.length)));
      sets[idx].forEach((n, i) => {
        window.setTimeout(() => this.chime(FREQ[n], 1.65 - i * 0.12, 0.13 - i * 0.015), i * 64);
      });
    }

    playGiftUnwrapSound() {
      this.init();
      ['C5', 'E5', 'G5', 'B5', 'C6', 'E6'].forEach((n, i) => {
        window.setTimeout(() => this.chime(FREQ[n], 2.2, 0.14), i * 56);
      });
    }

    start() {
      this.init();
      if (!this.bgm) {
        this.bgm = new Audio(buildMusicBoxWavUrl());
        this.bgm.loop = true;
        this.bgm.volume = 0.88;
        this.bgm.setAttribute('playsinline', '');
        this.bgm.setAttribute('webkit-playsinline', '');
      }
      this.isPlaying = true;
      this.bgm.play().catch(() => {});
    }

    stop() {
      this.isPlaying = false;
      if (this.bgm) this.bgm.pause();
    }

    tickEnergy() {
      if (this.isPlaying && this.bgm && !this.bgm.paused) {
        const beat = 0.18 + 0.14 * Math.sin(this.bgm.currentTime * (Math.PI / 0.58));
        this.energy = Math.max(this.energy * 0.94, beat);
      } else {
        this.energy *= 0.93;
      }
      return this.energy;
    }
  }

  const music = new MusicEngine();

  /* ========================================================================
   * 3. 原生 WebGL 1.0 渲染管线：
   *    - 真实体积阴影层（暗玫瑰粉深层树芯 + 银白粉带 3D 礼盒实体）
   *    - 梦幻辉光层（定向绒毛珍珠白松针 + 亮樱花粉螺旋丝带 + 3D 粉色粒子爱心 + 同心星尘地面）
   * ======================================================================== */
  const canvas = document.getElementById('webgl-stage');
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false
  });

  if (!gl) {
    const fb = document.getElementById('webgl-fallback');
    if (fb) fb.hidden = false;
    return;
  }

  const TREE_BOTTOM = -2.05;
  const TREE_HEIGHT = 4.95;
  const TREE_TOP = TREE_BOTTOM + TREE_HEIGHT;
  const HEART_CENTER_Y = TREE_TOP + 0.38;
  const FLOOR_Y = TREE_BOTTOM - 0.18;
  const RIBBON_TURNS = 4.25;

  // ---------- 纯正丝绒深空与树底柔粉环境微光底幕 ----------
  const BG_VERT = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const BG_FRAG = `
    precision mediump float;
    varying vec2 vUv;
    uniform float uTime;
    uniform float uTreeXNorm;
    uniform float uGlowStrength;
    uniform float uExplodeGlow;

    void main() {
      vec2 uv = vUv;
      // 极简纯净深黑丝绒夜空（把超大发光礼盒、白粉雪松与粉色爱心的辉光衬托到极致）
      vec3 col = mix(vec3(0.012, 0.008, 0.016), vec3(0.006, 0.005, 0.010), smoothstep(0.0, 0.75, uv.y));

      // 树底星尘散射在地面上的柔和玫瑰粉雾光晕
      vec2 dGift = vec2((uv.x - uTreeXNorm) * 1.4, (uv.y - 0.16) * 3.2);
      float floorHalo = exp(-dot(dGift, dGift) * 5.2);
      col += vec3(0.32, 0.13, 0.22) * floorHalo * (0.24 + 0.52 * uGlowStrength) * (1.0 - 0.55 * uExplodeGlow);

      // 主体背后极克制的微弱冷紫粉空气感柔光
      vec2 dTree = vec2((uv.x - uTreeXNorm) * 1.65, (uv.y - 0.48) * 1.35);
      float treeAir = exp(-dot(dTree, dTree) * 3.6);
      col += vec3(0.12, 0.048, 0.09) * treeAir * (0.35 + uGlowStrength * 0.55);

      // 星爆终章：纯黑夜空缓缓涌起两道流动玫瑰粉紫星云极光薄雾，托举漫天漂浮记忆照片
      if (uExplodeGlow > 0.005) {
        float wave1 = sin(uv.x * 3.4 + uTime * 0.24 + sin(uv.y * 2.2 - uTime * 0.16)) * 0.5 + 0.5;
        float wave2 = cos(uv.x * 2.6 - uTime * 0.18 + uv.y * 3.1) * 0.5 + 0.5;
        float band1 = exp(-pow((uv.y - (0.58 + 0.08 * sin(uv.x * 2.5 + uTime * 0.2))) * 3.2, 2.0));
        float band2 = exp(-pow((uv.y - (0.34 + 0.06 * cos(uv.x * 3.0 - uTime * 0.15))) * 3.6, 2.0));
        vec3 nebulaA = vec3(0.24, 0.075, 0.17) * band1 * (0.55 + 0.45 * wave1);
        vec3 nebulaB = vec3(0.14, 0.055, 0.20) * band2 * (0.50 + 0.50 * wave2);
        col += (nebulaA + nebulaB) * uExplodeGlow * 0.72;
      }

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  // ---------- 主 3D 粒子着色器（方案 B：超大发光礼盒掀盖解体 -> 漫天星尘云 -> 流光一笔盘旋飘写圣诞树与爱心） ----------
  const TREE_VERT = `
    precision highp float;

    attribute vec3 aPos;
    attribute vec3 aBoxPos;
    attribute float aBoxRole; // <2 为盒身(0.15盒面/0.45棱边/0.85丝带)，>=2 为盒盖与立体大蝴蝶结(2.15盖面/2.45盖棱/2.85盖丝带/2.95大蝴蝶结)
    attribute float aKind;
    attribute float aSeed;
    attribute float aSize;
    attribute float aParam;   // 螺旋飘写笔顺进度 [0..1] 或心形双瓣笔顺 [0..1]

    uniform float uTime;
    uniform float uBoxOpen;        // 超大礼盒掀盖进度 [0..1]
    uniform float uBoxScatter;     // 超大礼盒解体化作漫天旋转星尘云进度 [0..1]
    uniform float uFloorReveal;    // 地面同心星尘漩涡沉降展开 [0..1]
    uniform float uWriteProgress;  // 流光画笔自下而上一圈圈飘写圣诞树进度 [0..1]
    uniform float uHeartReveal;    // 树顶双流光勾勒 3D 粉色粒子爱心进度 [0..1]
    uniform float uExplodeCharge;  // 星爆前 0.45s 向心蓄力收拢与炽亮 [0..1]
    uniform float uTreeExplode;    // 终章圣诞树星爆化作漫天流动粉白星海进度 [0..1]
    uniform float uPassMode;       // 0.0 = 体积阴影实体层，1.0 = 发光辉光层
    uniform float uExtraBokeh;
    uniform float uAudioEnergy;
    uniform float uPixelRatio;
    uniform float uFocusDist;
    uniform vec3 uPulsePos;
    uniform float uPulseAge;
    uniform mat4 uProj;
    uniform mat4 uView;

    varying vec3 vColor;
    varying float vAlpha;
    varying float vKind;
    varying float vCoc;
    varying float vSeed;
    varying vec2 vStreakDir;
    varying float vTreeMorph;

    vec2 rot2(vec2 p, float a) {
      float c = cos(a);
      float s = sin(a);
      return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
    }

    void main() {
      // 分层裁剪：Pass 0 只画深层体积内衬粒子 (kind == 0 && aSeed < 0.30，在礼盒态充当丝绒立体内盒，在成树态充当松树暗粉阴影内芯)
      bool isVolumePart = (aKind < 0.5 && aSeed < 0.30);
      if ((uPassMode < 0.5 && !isVolumePart) || (uPassMode > 0.5 && isVolumePart)) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        vAlpha = 0.0;
        return;
      }

      float twinkle = 0.55 + 0.45 * sin(uTime * (1.6 + aSeed * 3.2) + aSeed * 62.8318);
      vKind = aKind;
      vSeed = aSeed;
      vStreakDir = vec2(0.0, 1.0);

      vec3 treePos = aPos;
      vec3 pos = treePos;
      float revealAlpha = 1.0;
      float wakeGlow = 0.0;
      float treeMorph = 1.0; // 0 = 礼盒/星尘云态，1 = 已被流光画笔飘写落定在圣诞树上

      // ---------- 1. 深空飘雪全程自然降落，其余 36,000+ 粒子执行「超大礼盒 -> 解体星云 -> 流光飘写圣诞树」 ----------
      if (aKind > 4.5 && aKind < 5.5) {
        float fall = 0.28 + aSeed * 0.46;
        pos.y = mod(treePos.y - uTime * fall + 7.2, 14.4) - 7.2;
        pos.x += sin(uTime * 0.36 + aSeed * 19.0) * 0.32;
        pos.z += cos(uTime * 0.32 + aSeed * 23.0) * 0.32;
        treeMorph = 1.0;
      } else {
        // (A) 超大 3D 发光粒子礼盒坐标（含待机轻柔悬浮呼吸 + 轻触瞬间掀盖微倾动作）
        vec3 boxP = aBoxPos;
        float boxBob = sin(uTime * 1.65) * 0.042 * (1.0 - uBoxScatter);
        boxP.y += boxBob;

        if (aBoxRole >= 2.0 && uBoxOpen > 0.001) {
          // 盒盖与顶部超大粉色蝴蝶结绕后侧边缘优雅向上仰掀
          float lift = uBoxOpen * 0.38;
          float tilt = uBoxOpen * 0.44;
          float pivotY = 0.88;
          float pivotZ = -0.92;
          float dy = boxP.y - pivotY;
          float dz = boxP.z - pivotZ;
          float c = cos(tilt), s = sin(tilt);
          boxP.y = pivotY + dy * c + dz * s + lift;
          boxP.z = pivotZ - dy * s + dz * c;
        }

        // (B) 礼盒轰然炸散并沿螺旋抛物线旋落地面，化作壮观旋转的「粉白银河星尘漩涡大圆盘」
        float scatterE = uBoxScatter * uBoxScatter * (3.0 - 2.0 * uBoxScatter);
        float baseAng = atan(boxP.z, boxP.x);
        float baseRad = length(boxP.xz);

        // 银河漩涡大圆盘上的极坐标（内密外疏 + 差速旋转旋臂）
        float rHash = fract(aSeed * 37.19 + aParam * 0.53);
        float aHash = fract(aSeed * 19.73 + boxP.x * 0.29) * 6.2831853;
        float galR = 0.22 + pow(rHash, 0.76) * 3.65;
        float galSpin = uTime * (0.58 / (0.45 + galR * 0.38));
        float galArm = aHash + (1.0 - galR / 4.2) * 3.6 + galSpin;
        float galY = ${FLOOR_Y.toFixed(3)} + (fract(aSeed * 53.1) - 0.5) * 0.12 * (1.0 - galR / 4.6);

        // 从大礼盒向外上方炸开一道抛物弧线再旋落汇入地面银河圆盘
        float burstArc = sin(scatterE * 3.14159);
        float flyAng = baseAng + scatterE * (2.8 + aSeed * 2.2) + galSpin * scatterE;
        float flyRad = mix(baseRad, galR, scatterE) + burstArc * (0.48 + aSeed * 0.55);
        float flyY = mix(boxP.y, galY, pow(scatterE, 1.12)) + burstArc * (0.45 + aSeed * 0.42);
        vec3 galaxyP = mix(
          vec3(cos(flyAng) * flyRad, flyY, sin(flyAng) * flyRad),
          vec3(cos(galArm) * galR, galY, sin(galArm) * galR),
          scatterE * scatterE
        );

        // (C) 流光画笔从银河中心腾空盘旋 4.25 圈，将地面银河星尘一圈一圈向上席卷抽升“飘写”成圣诞树与 3D 爱心
        if (aKind > 3.5 && aKind < 4.5) {
          // kind 4: 留在树底继续优雅旋转的同心星尘漩涡底座
          float rFloor = length(treePos.xz);
          float spd = 0.24 / (0.55 + rFloor * 0.35);
          treePos.xz = rot2(treePos.xz, uTime * spd);
          float localF = clamp((uFloorReveal * 1.22 - aParam) / 0.24, 0.0, 1.0);
          treeMorph = localF * localF * (3.0 - 2.0 * localF);
          wakeGlow = sin(treeMorph * 3.14159) * 0.55 * step(0.01, uFloorReveal);
          pos = mix(galaxyP, treePos, treeMorph);
        } else if (aKind > 2.5 && aKind < 3.5) {
          // kind 3: 树顶双流光对称勾勒出的 3D 粉色粒子爱心
          vec3 hc = vec3(0.0, ${HEART_CENTER_Y.toFixed(3)}, 0.0);
          float localH = clamp((uHeartReveal * 1.16 - aParam) / 0.16, 0.0, 1.0);
          treeMorph = localH * localH * (3.0 - 2.0 * localH);
          float beat = 1.0 + (0.042 * sin(uTime * 2.8) + uAudioEnergy * 0.04) * treeMorph;
          treePos = hc + (treePos - hc) * beat;
          wakeGlow = sin(treeMorph * 3.14159) * 1.55 * step(0.01, uHeartReveal);
          vec2 xzH = rot2(mix(galaxyP.xz * 0.35, treePos.xz, pow(treeMorph, 0.72)), (1.0 - treeMorph) * 3.1);
          float yH = mix(galaxyP.y, treePos.y, pow(treeMorph, 0.78));
          pos = (treeMorph <= 0.001) ? galaxyP : vec3(xzH.x, yH, xzH.y);
        } else {
          // kind 0 (蓬松白粉松针) / kind 1 (亮樱花粉螺旋丝带) / kind 2 (柔粉光晕) / kind 9 (十字星芒)：
          // 严格沿 4.25 圈螺旋笔顺 aParam 从地面银河漩涡向上螺旋抽升，汇入流光画笔实时“飘写”成树！
          if (aKind > 0.5 && aKind < 1.5) {
            treePos.y += sin(uTime * 1.8 + aParam * 18.0) * 0.014;
          }
          float bandW = (aKind > 0.5 && aKind < 1.5) ? 0.085 : 0.135;
          float localW = clamp((uWriteProgress * (1.0 + bandW) - aParam) / bandW, 0.0, 1.0);
          treeMorph = localW * localW * (3.0 - 2.0 * localW);
          wakeGlow = sin(treeMorph * 3.14159) * ((aKind > 0.5 && aKind < 1.5) ? 1.75 : 1.25) * step(0.005, uWriteProgress);

          // 螺旋龙卷风抽升轨迹：从地面银河圆盘带着旋转气流向上收拢飞入流光笔迹
          vec2 xzMix = mix(galaxyP.xz, treePos.xz, pow(treeMorph, 0.72));
          xzMix = rot2(xzMix, (1.0 - treeMorph) * 2.6 * step(0.002, treeMorph));
          float yMix = mix(galaxyP.y, treePos.y, pow(treeMorph, 0.82)) + sin(treeMorph * 3.14159) * 0.16;
          pos = (treeMorph <= 0.001) ? galaxyP : vec3(xzMix.x, yMix, xzMix.y);
        }

        // 在地面银河漩涡盘状态保持晶莹柔粉星河亮度（防 3 万粒子堆叠死白），被流光抽升写上圣诞树瞬间璀璨点亮
        float galaxyFade = isVolumePart ? (1.0 - 0.78 * scatterE) : (1.0 - 0.52 * scatterE);
        revealAlpha = mix(galaxyFade, 1.0, treeMorph);

        // (D0) 星爆前 0.45s 电影级向心蓄力收拢：全树微缩蓄能并骤然炽亮，拉满一收一放的震撼反差
        if (uExplodeCharge > 0.001 && uTreeExplode < 0.05) {
          float ch = uExplodeCharge * uExplodeCharge;
          vec3 coreC = vec3(0.0, 0.35, 0.0);
          pos = coreC + (pos - coreC) * (1.0 - ch * 0.14);
          wakeGlow = max(wakeGlow, ch * 1.05);
        }

        // (D) 终章星爆：照片挂树转完一圈后，整棵圣诞树轰然绽放炸散成一片漫天旋转的粉白星云海！
        if (uTreeExplode > 0.001) {
          float exE = 1.0 - pow(1.0 - clamp(uTreeExplode, 0.0, 1.0), 2.5);
          float exAz = aSeed * 6.2831853 + aParam * 23.17;
          float exEl = (fract(aSeed * 31.7 + aParam * 7.13) * 2.0 - 1.0) * 0.90;
          float exCosEl = sqrt(max(0.06, 1.0 - exEl * exEl));
          vec3 exDir = vec3(cos(exAz) * exCosEl, exEl * 0.76, sin(exAz) * exCosEl);
          float exDist = 1.75 + pow(fract(aSeed * 13.7 + aParam * 3.17), 0.72) * 5.85;
          vec3 explodedPos = vec3(0.0, 0.35, 0.0) + exDir * exDist;
          explodedPos.xz = rot2(explodedPos.xz, uTime * (0.14 + aSeed * 0.13) * exE);
          explodedPos.y += sin(uTime * 0.78 + aSeed * 25.0) * 0.24 * exE;

          pos = mix(pos, explodedPos, exE);
          float exBurst = sin(clamp(uTreeExplode * 1.45, 0.0, 1.0) * 3.14159);
          wakeGlow = max(wakeGlow, exBurst * 1.55);
          // 爆炸后散去深色体积内衬并柔化星海粒子，把前景略微放大的照片烘托得如电影画卷
          if (isVolumePart) {
            revealAlpha *= (1.0 - exE * 0.95);
          } else {
            revealAlpha *= mix(1.0, 0.72, exE);
          }
          treeMorph *= (1.0 - exE * 0.85);
        }
      }

      vTreeMorph = treeMorph;

      if (revealAlpha <= 0.003) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        vAlpha = 0.0;
        return;
      }

      // ---------- 2. 点击星光涟漪轻柔波动 ----------
      float pulseFlash = 0.0;
      if (uPulseAge > 0.0 && uPulseAge < 2.5 && aKind < 4.5 && treeMorph > 0.5) {
        float waveR = uPulseAge * 5.8;
        vec3 diff = pos - uPulsePos;
        float dist = length(diff) + 0.001;
        float band = exp(-pow((dist - waveR) * 1.15, 2.0));
        float decay = max(0.0, 1.0 - uPulseAge / 2.5);
        pos += (diff / dist) * band * 0.38 * decay;
        pulseFlash = band * decay * 1.25;
      }

      vec4 viewPos = uView * vec4(pos, 1.0);
      gl_Position = uProj * viewPos;

      // 计算松针粒子沿松枝向外下垂的 2D 屏幕笔触朝向，营造毛茸茸厚雪松枝体积感
      if (aKind < 0.5 && treeMorph > 0.35) {
        vec3 branchOut = normalize(vec3(pos.x, -0.62 * length(pos.xz), pos.z) + vec3(0.0001));
        vec4 vpTip = uProj * (uView * vec4(pos + branchOut * 0.16, 1.0));
        vec2 ndc0 = gl_Position.xy / max(0.001, gl_Position.w);
        vec2 ndc1 = vpTip.xy / max(0.001, vpTip.w);
        vec2 dir = ndc1 - ndc0;
        dir.y = -dir.y;
        float dl = length(dir);
        vStreakDir = dl > 0.0001 ? (dir / dl) : vec2(0.0, 1.0);
      }

      float depth = max(0.8, -viewPos.z);
      float rawCoc = clamp(abs(depth - uFocusDist) * 0.105, 0.0, 1.0);
      float explodeBokeh = (aKind < 4.8 || aKind > 5.2) ? (uTreeExplode * 0.24) : 0.0;
      float coc = clamp(max(max(rawCoc, uExtraBokeh), explodeBokeh), 0.0, 1.0);
      vCoc = coc;

      // 礼盒态粒子更致密，适度收敛点径呈现精致星砂缎带纹理；成树态舒展为蓬松厚雪松枝
      float roleFrac = fract(aBoxRole);
      float boxSizeScale = isVolumePart ? 0.85 : ((roleFrac > 0.7) ? 0.74 : 0.62);
      float morphSizeScale = mix(boxSizeScale, 1.0, treeMorph);

      float basePx = aSize * morphSizeScale * uPixelRatio * (11.5 / depth);
      float expand = 1.0 + coc * ((aKind > 4.5 && aKind < 5.5) ? 1.55 : 1.25);
      if (aKind > 8.5 && aKind < 9.5) {
        expand = mix(1.0, 0.72 + 0.62 * twinkle, treeMorph);
      }
      float maxPx = (aKind > 8.5 && aKind < 9.5 && treeMorph > 0.6) ? 68.0 : 46.0;
      gl_PointSize = clamp(basePx * expand * (1.0 + pulseFlash * 0.35 + wakeGlow * 0.38), 1.1, maxPx * uPixelRatio);

      // ---------- 3. 双形态色彩无缝渐变：开场「珍珠银白 + 樱花粉十字丝带大礼盒」 -> 成树「白粉雪松 + 霓虹粉丝带 + 3D 粉色爱心」 ----------
      vec3 snowWhite  = vec3(1.00, 0.98, 0.99);
      vec3 sakuraSoft = vec3(1.00, 0.76, 0.88);
      vec3 roseNeon   = vec3(1.00, 0.38, 0.68);
      vec3 deepMauve  = vec3(0.42, 0.18, 0.30);

      // (1) 成树态目标颜色与透明度
      vec3 treeCol = snowWhite;
      float treeAlpha = 0.5;

      if (aKind < 0.5) {
        if (aSeed < 0.30) {
          treeCol = mix(deepMauve * 1.15, vec3(0.76, 0.44, 0.60), aSeed / 0.30);
          treeAlpha = 0.68 * (1.0 - coc * 0.3);
        } else {
          float tOut = (aSeed - 0.30) / 0.70;
          float tipGuard = 1.0 - 0.36 * smoothstep(0.68, 0.99, aParam);
          treeCol = mix(sakuraSoft, snowWhite, pow(tOut, 0.55));
          treeAlpha = (0.28 + 0.26 * twinkle) * tipGuard * (1.0 - coc * 0.28);
        }
      } else if (aKind < 1.5) {
        float coreBand = 1.0 - abs(aSeed - 0.5) * 2.0;
        treeCol = mix(roseNeon, vec3(1.0, 0.84, 0.93), pow(max(0.0, coreBand), 1.7));
        treeAlpha = (0.22 + 0.26 * coreBand) * (1.0 - coc * 0.24);
      } else if (aKind < 2.5) {
        treeCol = mix(roseNeon, sakuraSoft, aSeed);
        treeAlpha = (0.16 + 0.14 * twinkle) * (1.0 - aParam * 0.45);
      } else if (aKind < 3.5) {
        treeCol = mix(vec3(1.0, 0.36, 0.66), vec3(1.0, 0.86, 0.94), pow(aSeed, 0.8));
        treeAlpha = (0.34 + 0.28 * twinkle) * (1.0 - coc * 0.25);
      } else if (aKind < 4.5) {
        treeCol = mix(vec3(0.76, 0.44, 0.60), vec3(1.0, 0.92, 0.96), pow(aSeed, 1.3));
        treeAlpha = (0.22 + 0.24 * twinkle) * (1.0 - coc * 0.38);
      } else if (aKind < 5.5) {
        treeCol = mix(vec3(0.94, 0.95, 1.0), sakuraSoft, step(0.82, aSeed) * 0.45);
        treeAlpha = (0.28 + 0.34 * aSeed) * (1.0 - coc * 0.38);
      } else {
        treeCol = (aSeed < 0.65) ? snowWhite : sakuraSoft;
        treeAlpha = (0.56 + 0.42 * twinkle) * (1.0 - aParam * 0.25) * (1.0 - coc * 0.2);
      }

      // (2) 开场超大 3D 礼盒态颜色与防过曝晶莹透明度
      vec3 boxCol = treeCol;
      float boxAlpha = treeAlpha;
      if (aKind < 4.8 || aKind > 5.2) {
        if (isVolumePart) {
          // 礼盒内部不透光丝绒玫瑰银暗衬底，赋予立方体厚重 3D 遮挡立体感
          boxCol = (roleFrac > 0.7)
            ? vec3(0.46, 0.16, 0.30)
            : vec3(0.24, 0.20, 0.28);
          boxAlpha = 0.74;
        } else if (roleFrac > 0.90) {
          // 盒顶超大立体四瓣粉色丝带蝴蝶结
          boxCol = mix(vec3(1.0, 0.38, 0.68), vec3(1.0, 0.88, 0.95), pow(aSeed, 0.85));
          boxAlpha = 0.19 + 0.11 * twinkle;
        } else if (roleFrac > 0.70) {
          // 盒身与盒盖上的十字樱花粉发光宽缎带
          boxCol = mix(vec3(0.98, 0.36, 0.66), vec3(1.0, 0.78, 0.90), aSeed);
          boxAlpha = 0.18 + 0.09 * twinkle;
        } else if (roleFrac > 0.35) {
          // 礼盒 12 条立体高光棱边（勾勒出清晰精致的 3D 礼盒轮廓）
          boxCol = vec3(1.0, 0.94, 0.98);
          boxAlpha = 0.24 + 0.10 * twinkle;
        } else {
          // 珍珠银白星砂盒壁
          boxCol = mix(vec3(0.76, 0.75, 0.84), vec3(0.99, 0.96, 1.0), aSeed);
          boxAlpha = 0.10 + 0.07 * twinkle;
        }
      }

      float colorMix = clamp(uBoxScatter * 0.45 + treeMorph * 0.65, 0.0, 1.0);
      vec3 col = mix(boxCol, treeCol, colorMix);
      float alpha = mix(boxAlpha, treeAlpha, treeMorph);

      float flash = clamp(pulseFlash * 0.6 + wakeGlow * 0.82, 0.0, 1.0);
      col = mix(col, vec3(1.0, 0.93, 0.98), flash * 0.62);
      vColor = col;
      vAlpha = clamp((alpha + flash * 0.30) * revealAlpha, 0.0, 0.94);
    }
  `;

  const TREE_FRAG = `
    precision highp float;

    uniform float uPassMode;
    varying vec3 vColor;
    varying float vAlpha;
    varying float vKind;
    varying float vCoc;
    varying float vSeed;
    varying vec2 vStreakDir;
    varying float vTreeMorph;

    void main() {
      if (vAlpha <= 0.004) discard;
      vec2 uv = gl_PointCoord * 2.0 - 1.0;

      // Pass 0: 体积阴影层与超大礼盒丝绒内盒（预乘 Alpha 输出，柔和边缘）
      if (uPassMode < 0.5) {
        float r = length(uv);
        if (r > 1.0) discard;
        float soft = exp(-r * r * 3.8) * smoothstep(1.0, 0.65, r);
        float a = soft * vAlpha;
        gl_FragColor = vec4(vColor * a, a);
        return;
      }

      // Pass 1: 发光辉光层
      // 1) AE 级锐利细十字星芒 (kind == 9，在落笔成树后绽放十字光芒)
      if (vKind > 8.5 && vKind < 9.5 && vCoc < 0.45 && vTreeMorph > 0.65) {
        float r = length(uv);
        if (r > 1.0) discard;
        float core = exp(-r * r * 28.0);
        float halo = exp(-r * r * 5.0) * 0.30;
        float rayH = exp(-abs(uv.y) * 30.0) * exp(-abs(uv.x) * 2.2);
        float rayV = exp(-abs(uv.x) * 30.0) * exp(-abs(uv.y) * 2.2);
        float flare = core * 1.2 + halo + (rayH + rayV) * 0.95;
        gl_FragColor = vec4((vColor + vec3(0.35) * core) * flare * vAlpha, 1.0);
        return;
      }

      // 2) 定向绒毛松针笔触 (kind == 0 && vCoc < 0.42 && 已落笔成树)：沿松枝下垂方向拉出细腻松针绒毛感
      if (vKind < 0.5 && vCoc < 0.42 && vTreeMorph > 0.55) {
        vec2 perp = vec2(-vStreakDir.y, vStreakDir.x);
        float along = dot(uv, vStreakDir);
        float across = dot(uv, perp) * 2.25;
        float d2 = along * along + across * across;
        if (d2 > 1.0) discard;
        float needle = exp(-d2 * 4.8);
        vec3 finalNeedle = vColor / (1.0 + vColor * 0.30);
        gl_FragColor = vec4(finalNeedle * needle * vAlpha, 1.0);
        return;
      }

      // 3) 晶莹礼盒粒子、柔焦丝带、3D 粒子爱心、雪花与光学散景圆斑
      float r = length(uv);
      if (r > 1.0) discard;
      float core = exp(-r * r * (5.2 - vCoc * 2.6));
      float bokehDisc = smoothstep(1.0, 0.72, r);
      float bokehRim = smoothstep(0.56, 0.86, r) * smoothstep(1.0, 0.84, r);
      float shape = mix(core, (bokehDisc * 0.38 + bokehRim * 0.62) * (1.0 - vCoc * 0.45), vCoc * 0.84);

      vec3 rawCol = vColor + vec3(0.14, 0.10, 0.13) * pow(core, 3.2);
      vec3 finalCol = rawCol / (1.0 + rawCol * 0.36);
      gl_FragColor = vec4(finalCol * shape * vAlpha, 1.0);
    }
  `;

  // ---------- 动态魔法光粒子着色器（支持水平安娜变形镜头眩光超亮光球 aSize < 0 + 亚帧连贯丝滑螺旋光带 + 星花） ----------
  const DYN_VERT = `
    precision highp float;
    attribute vec3 aPos;
    attribute vec3 aColor;
    attribute float aLife;
    attribute float aSize;
    uniform mat4 uProj;
    uniform mat4 uView;
    uniform float uPixelRatio;
    varying vec3 vColor;
    varying float vLife;
    varying float vIsFlare;
    void main() {
      vColor = aColor;
      vLife = aLife;
      vIsFlare = aSize < 0.0 ? 1.0 : 0.0;
      float rawSz = abs(aSize);
      vec4 vp = uView * vec4(aPos, 1.0);
      gl_Position = uProj * vp;
      float depth = max(0.8, -vp.z);
      float maxCap = vIsFlare > 0.5 ? 220.0 : 96.0;
      gl_PointSize = clamp(rawSz * uPixelRatio * (11.5 / depth) * (0.45 + 0.55 * aLife), 1.0, maxCap * uPixelRatio);
    }
  `;

  const DYN_FRAG = `
    precision highp float;
    varying vec3 vColor;
    varying float vLife;
    varying float vIsFlare;
    void main() {
      if (vLife <= 0.01) discard;
      vec2 uv = gl_PointCoord * 2.0 - 1.0;
      float r = length(uv);
      if (r > 1.0) discard;

      // 原视频 00:01 同款超亮粉白光球笔尖（带水平电影安娜变形镜头眩光拉丝）
      if (vIsFlare > 0.5) {
        float core = exp(-r * r * 18.0);
        float halo = exp(-r * r * 3.8) * 0.52;
        float hStreak = exp(-abs(uv.y) * 26.0) * exp(-abs(uv.x) * 2.3) * 0.96;
        float vStreak = exp(-abs(uv.x) * 34.0) * exp(-abs(uv.y) * 4.6) * 0.32;
        vec3 flareCol = mix(vColor, vec3(1.0, 0.99, 1.0), clamp(core * 1.4 + hStreak * 0.55, 0.0, 1.0));
        gl_FragColor = vec4(flareCol * (core * 1.38 + halo + hStreak + vStreak) * vLife, 1.0);
        return;
      }

      float core = exp(-r * r * 6.5);
      float halo = exp(-r * r * 2.2) * 0.38;
      vec3 col = mix(vColor, vec3(1.0, 0.98, 0.99), core * 0.72);
      gl_FragColor = vec4(col * (core + halo) * vLife * 1.18, 1.0);
    }
  `;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(s) || 'Shader compile error');
    }
    return s;
  }

  function linkProg(vs, fs) {
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(p) || 'Link error');
    }
    return p;
  }

  const bgProg = linkProg(BG_VERT, BG_FRAG);
  const treeProg = linkProg(TREE_VERT, TREE_FRAG);
  const dynProg = linkProg(DYN_VERT, DYN_FRAG);

  /* ========================================================================
   * 4. 生成双形态高精 3D 几何粒子：
   *    形态一（首屏主角）：超大 3D 发光银白粉带礼盒 + 立体四瓣蓬松大蝴蝶结
   *    形态二（流光飘写成片）：7 层蓬松白粉雪松 + 亮樱花粉螺旋丝带 + 3D 饱满粒子爱心 + 同心漩涡星尘地面
   * ======================================================================== */
  const DENSITY = isTouchDevice ? 0.82 : 1.0;
  const PARTICLE_COUNT = Math.round(42000 * DENSITY);
  const scaleN = (n) => Math.max(18, Math.round(n * DENSITY));

  const posArr = new Float32Array(PARTICLE_COUNT * 3);
  const boxPosArr = new Float32Array(PARTICLE_COUNT * 3);
  const boxRoleArr = new Float32Array(PARTICLE_COUNT);
  const kindArr = new Float32Array(PARTICLE_COUNT);
  const seedArr = new Float32Array(PARTICLE_COUNT);
  const sizeArr = new Float32Array(PARTICLE_COUNT);
  const paramArr = new Float32Array(PARTICLE_COUNT);

  function clamp01(v) {
    return v < 0 ? 0 : (v > 1 ? 1 : v);
  }

  /**
   * 为每一颗树粒子生成它在首屏「超大 3D 发光粒子礼盒」上的精确坐标与部位角色
   * isVolumeCore=true 的粒子分配在礼盒丝绒内衬面（Pass 0 遮挡立体感），其余分配在外表面、棱边、十字宽缎带与超大立体蝴蝶结
   */
  const BIG_BOX_Y0 = -0.82;
  const BIG_BOX_W = 1.72;
  const BIG_BOX_H = 1.42;
  const BIG_LID_Y0 = 0.54;
  const BIG_LID_W = 1.88;
  const BIG_LID_H = 0.34;
  const BIG_RIB_W = 0.34;

  function sampleBigGiftBox(isVolumeCore) {
    if (isVolumeCore) {
      // 丝绒内盒（略缩进 0.025，构建立体不透光暗衬）
      const hw = BIG_BOX_W * 0.485;
      const pick = Math.random();
      let x = 0, y = 0, z = 0, isRib = false;
      if (pick < 0.78) {
        const f = Math.floor(Math.random() * 4);
        const u = (Math.random() * 2 - 1) * hw;
        const v = Math.random() * (BIG_BOX_H + 0.28);
        x = f < 2 ? u : (f === 2 ? hw : -hw);
        z = f < 2 ? (f === 0 ? hw : -hw) : u;
        y = BIG_BOX_Y0 + 0.02 + v;
        isRib = Math.abs(u) < BIG_RIB_W * 0.5;
      } else {
        x = (Math.random() * 2 - 1) * (BIG_LID_W * 0.48);
        z = (Math.random() * 2 - 1) * (BIG_LID_W * 0.48);
        y = BIG_LID_Y0 + BIG_LID_H - 0.02;
        isRib = Math.abs(x) < BIG_RIB_W * 0.5 || Math.abs(z) < BIG_RIB_W * 0.5;
      }
      return [x, y, z, isRib ? 0.85 : 0.15];
    }

    const rPick = Math.random();
    // 1) 盒身四面 + 8 条盒身立体棱边高光 (50%)
    if (rPick < 0.50) {
      const hw = BIG_BOX_W * 0.5;
      if (Math.random() < 0.15) {
        // 盒身竖棱与底棱高光
        const edge = Math.floor(Math.random() * 8);
        const j = () => (Math.random() - 0.5) * 0.022;
        if (edge < 4) {
          const sx = (edge & 1) ? hw : -hw;
          const sz = (edge & 2) ? hw : -hw;
          return [sx + j(), BIG_BOX_Y0 + Math.random() * BIG_BOX_H, sz + j(), 0.45];
        }
        const u = (Math.random() * 2 - 1) * hw;
        const side = edge - 4;
        return [
          side < 2 ? u : (side === 2 ? hw : -hw) + j(),
          BIG_BOX_Y0 + j(),
          (side < 2 ? (side === 0 ? hw : -hw) : u) + j(),
          0.45
        ];
      }
      const f = Math.floor(Math.random() * 4);
      // 让十字丝带上的粒子密度更高，锻造华丽丝缎光泽
      const onRibbon = Math.random() < 0.36;
      const u = onRibbon
        ? ((Math.random() - 0.5) * BIG_RIB_W)
        : ((Math.random() * 2 - 1) * hw);
      const v = Math.random() * BIG_BOX_H;
      const thick = (Math.abs(u) < BIG_RIB_W * 0.5 ? 0.016 : 0.0) + (Math.random() - 0.5) * 0.014;
      const hOut = hw + thick;
      const x = f < 2 ? u : (f === 2 ? hOut : -hOut);
      const z = f < 2 ? (f === 0 ? hOut : -hOut) : u;
      const isRib = Math.abs(u) < BIG_RIB_W * 0.5;
      return [x, BIG_BOX_Y0 + v, z, isRib ? 0.85 : 0.15];
    }

    // 2) 盒盖顶面 + 四周包檐 + 盒盖棱边高光 (26%)
    if (rPick < 0.76) {
      const hw = BIG_LID_W * 0.5;
      const topY = BIG_LID_Y0 + BIG_LID_H;
      if (Math.random() < 0.18) {
        // 盒盖上下 8 条精致棱边
        const e = Math.floor(Math.random() * 8);
        const u = (Math.random() * 2 - 1) * hw;
        const j = () => (Math.random() - 0.5) * 0.02;
        const yEdge = e < 4 ? topY : BIG_LID_Y0;
        const s = e % 4;
        return [
          (s < 2 ? u : (s === 2 ? hw : -hw)) + j(),
          yEdge + j(),
          (s < 2 ? (s === 0 ? hw : -hw) : u) + j(),
          2.45
        ];
      }
      if (Math.random() < 0.56) {
        // 盒盖顶面（含十字交叉宽丝带）
        let x, z;
        if (Math.random() < 0.42) {
          if (Math.random() < 0.5) {
            x = (Math.random() - 0.5) * BIG_RIB_W;
            z = (Math.random() * 2 - 1) * hw;
          } else {
            x = (Math.random() * 2 - 1) * hw;
            z = (Math.random() - 0.5) * BIG_RIB_W;
          }
        } else {
          x = (Math.random() * 2 - 1) * hw;
          z = (Math.random() * 2 - 1) * hw;
        }
        const isRib = Math.abs(x) < BIG_RIB_W * 0.5 || Math.abs(z) < BIG_RIB_W * 0.5;
        return [x, topY + (isRib ? 0.015 : 0.0) + (Math.random() - 0.5) * 0.012, z, isRib ? 2.85 : 2.15];
      }
      // 盒盖四周垂檐
      const f = Math.floor(Math.random() * 4);
      const u = (Math.random() < 0.34) ? ((Math.random() - 0.5) * BIG_RIB_W) : ((Math.random() * 2 - 1) * hw);
      const isRib = Math.abs(u) < BIG_RIB_W * 0.5;
      const hOut = hw + (isRib ? 0.016 : 0.0) + (Math.random() - 0.5) * 0.012;
      const x = f < 2 ? u : (f === 2 ? hOut : -hOut);
      const z = f < 2 ? (f === 0 ? hOut : -hOut) : u;
      return [x, BIG_LID_Y0 + Math.random() * BIG_LID_H, z, isRib ? 2.85 : 2.15];
    }

    // 3) 盒盖顶端超大立体四瓣丝带蝴蝶结 + 中央缎结 + 飘逸双垂带 (24%)
    const topY = BIG_LID_Y0 + BIG_LID_H + 0.02;
    const sub = Math.random();
    if (sub < 0.12) {
      // 中央圆润缎带结球
      const a = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      const rad = 0.13 + (Math.random() - 0.5) * 0.025;
      return [
        Math.sin(p) * Math.cos(a) * rad,
        topY + 0.09 + Math.cos(p) * rad * 0.78,
        Math.sin(p) * Math.sin(a) * rad,
        2.95
      ];
    }
    if (sub < 0.80) {
      // 四瓣饱满立体拱形宽缎带蝴蝶结耳（左右各两瓣错落展开）
      const wingIdx = Math.floor(Math.random() * 4);
      const wingAngles = [0.42, 2.72, -0.42, -2.72];
      const baseA = wingAngles[wingIdx];
      const s = Math.random(); // 沿耳环弧线 [0..1]
      const w = (Math.random() - 0.5) * 0.23; // 缎带面宽
      const reach = Math.sin(s * Math.PI) * 0.74;
      const archY = Math.sin(s * Math.PI) * 0.52 * (0.45 + 0.55 * s);
      const lx = reach;
      const lz = w * (0.55 + 0.65 * Math.sin(s * Math.PI));
      const ca = Math.cos(baseA), sa = Math.sin(baseA);
      return [
        lx * ca - lz * sa,
        topY + 0.04 + archY + (Math.random() - 0.5) * 0.015,
        lx * sa + lz * ca,
        2.95
      ];
    }
    // 两条垂过礼盒前缘的自然微卷飘带尾
    const side = Math.random() < 0.5 ? -1 : 1;
    const t = Math.random();
    const w = (Math.random() - 0.5) * 0.16 * (0.8 + 0.4 * t);
    const tx = side * (0.08 + t * 0.54) + w * 0.75;
    const ty = topY + 0.04 - Math.pow(t, 1.35) * 0.62 + Math.sin(t * 5.2) * 0.035;
    const tz = 0.12 + t * 0.88 + Math.sin(t * 4.0) * 0.04 + w * 0.35;
    return [tx, ty, tz, 2.95];
  }

  /**
   * 计算高度 hNorm [0..1] 与方位角 theta 对应的 4.25 圈螺旋画笔“飘写”笔顺进度 [0..1]
   * 让流光画笔旋到哪一圈、哪一个方位角，哪里的松枝就实时顺着笔迹绽放！
   */
  function calcSpiralWriteOrder(hNorm, theta) {
    const targetTheta = hNorm * RIBBON_TURNS * Math.PI * 2 + 0.55;
    let diff = (theta - targetTheta) / (Math.PI * 2);
    diff = diff - Math.floor(diff + 0.5); // 归一化到 [-0.5, 0.5]
    return clamp01(hNorm + diff / RIBBON_TURNS);
  }

  let cursor = 0;
  function addP(x, y, z, kind, size, seed, param = 0) {
    if (cursor >= PARTICLE_COUNT) return;
    const i3 = cursor * 3;
    posArr[i3] = x;
    posArr[i3 + 1] = y;
    posArr[i3 + 2] = z;

    if (kind !== 5) {
      const isVol = (kind === 0 && seed < 0.30);
      const [bx, by, bz, bRole] = sampleBigGiftBox(isVol);
      boxPosArr[i3] = bx;
      boxPosArr[i3 + 1] = by;
      boxPosArr[i3 + 2] = bz;
      boxRoleArr[cursor] = bRole;
    } else {
      boxPosArr[i3] = x;
      boxPosArr[i3 + 1] = y;
      boxPosArr[i3 + 2] = z;
      boxRoleArr[cursor] = 0;
    }

    kindArr[cursor] = kind;
    seedArr[cursor] = seed;
    sizeArr[cursor] = size;
    paramArr[cursor] = param;
    cursor++;
  }

  /** 计算树高归一化比例 hNorm [0..1] 处的圆锥基准半径 */
  function coneBaseRadius(hNorm) {
    return Math.pow(1.0 - hNorm * 0.94, 0.92) * 2.15 + 0.06;
  }

  // 1) 7 层蓬松波浪裙摆白粉雪松（前 VOL_COUNT 颗为深层玫瑰粉体积衬底走 Pass 0，后段走 Pass 1 零冗余分段绘制）
  const FOLIAGE_N = scaleN(24800);
  const VOL_COUNT = Math.floor(FOLIAGE_N * 0.27);
  const SKIRT_TIERS = 7;
  for (let i = 0; i < FOLIAGE_N; i++) {
    const isShadowCore = i < VOL_COUNT;
    const tier = Math.floor(Math.pow(Math.random(), 0.82) * SKIRT_TIERS);
    const localU = Math.pow(Math.random(), 0.72);
    const tierTop = (tier + 0.94) / SKIRT_TIERS;
    const tierBot = Math.max(0.0, (tier - 0.18) / SKIRT_TIERS);
    const hNorm = clamp01(tierTop - localU * (tierTop - tierBot));

    const lobes = Math.max(6, Math.round(11 - tier * 0.7));
    const theta = Math.random() * Math.PI * 2;
    const lobeWave = 0.89 + 0.13 * Math.sin(theta * lobes + tier * 1.3);

    const skirtFlare = (0.36 + 0.76 * Math.pow(localU, 0.80)) * lobeWave;
    const maxR = coneBaseRadius(hNorm) * skirtFlare;
    const radialFill = isShadowCore
      ? (0.24 + Math.random() * 0.56)
      : (0.48 + Math.pow(Math.random(), 0.58) * 0.55);

    const r = maxR * radialFill;
    const droop = -Math.pow(localU, 1.65) * (0.26 * (1.0 - tier / SKIRT_TIERS * 0.45));
    const jitter = isShadowCore ? 0.12 : 0.075;

    const x = Math.cos(theta) * r + (Math.random() - 0.5) * jitter;
    const z = Math.sin(theta) * r + (Math.random() - 0.5) * jitter;
    const y = TREE_BOTTOM + hNorm * TREE_HEIGHT + droop + (Math.random() - 0.5) * jitter;

    const seed = isShadowCore
      ? Math.random() * 0.29
      : (0.31 + Math.pow(Math.max(0, radialFill - 0.45) / 0.58, 0.75) * 0.68 * (0.65 + 0.35 * Math.random()));
    const sz = isShadowCore ? (6.0 + Math.random() * 4.8) : (2.6 + Math.random() * 3.1);

    const writeOrder = calcSpiralWriteOrder(hNorm, Math.atan2(z, x));
    addP(x, y, z, 0, sz, clamp01(seed), writeOrder);
  }

  // 2) 嵌在松树裙摆上的亮樱花粉柔焦发光螺旋丝带（与流光画笔同频盘绕 4.25 圈直达树顶）
  const RIBBON_N = scaleN(5500);
  for (let i = 0; i < RIBBON_N; i++) {
    const t = i / RIBBON_N;
    const theta = t * RIBBON_TURNS * Math.PI * 2 + 0.55;
    const cross = (Math.random() + Math.random() - 1.0);
    const isHaloDust = Math.random() < 0.22;
    const widthY = isHaloDust ? 0.22 : 0.085;
    const baseR = coneBaseRadius(t) * (1.03 - t * 0.04);
    const r = baseR + cross * (isHaloDust ? 0.14 : 0.055);
    const y = TREE_BOTTOM + 0.08 + t * (TREE_HEIGHT - 0.12) + cross * widthY;
    const seed = clamp01(0.5 + cross * 0.5);
    const sz = isHaloDust ? (1.8 + Math.random() * 2.4) : (3.4 + (1.0 - Math.abs(cross)) * 3.8);
    addP(Math.cos(theta) * r, y, Math.sin(theta) * r, 1, sz, seed, t);
  }

  // 3) 树裙间柔粉体积辉光晕
  const GLOW_N = scaleN(560);
  for (let i = 0; i < GLOW_N; i++) {
    const h = Math.pow(Math.random(), 1.35) * 0.92;
    const a = Math.random() * Math.PI * 2;
    const r = coneBaseRadius(h) * (0.55 + Math.random() * 0.45);
    addP(Math.cos(a) * r, TREE_BOTTOM + h * TREE_HEIGHT, Math.sin(a) * r, 2, 7.5 + Math.random() * 7.5, Math.random(), calcSpiralWriteOrder(h, a));
  }

  // 4) 树尖饱满蓬松的 3D 粉色粒子爱心（aParam 记录从底尖沿左右双瓣对称向上合拢到心窝的笔顺 [0..1]）
  const HEART_N = scaleN(2600);
  const HEART_SCALE = 0.0245;
  for (let i = 0; i < HEART_N; i++) {
    const t = Math.random() * Math.PI * 2; // [0..2π]，t=π 为底尖，t=0/2π 为顶心窝
    const isOutline = i < HEART_N * 0.48;
    const fill = isOutline ? (0.86 + Math.random() * 0.16) : Math.pow(Math.random(), 0.52) * 0.88;
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    const bulge = Math.sqrt(Math.max(0.02, 1.0 - fill * fill * 0.82)) * 6.2;
    const hz = (Math.random() * 2 - 1) * bulge;

    const x = hx * fill * HEART_SCALE;
    const y = HEART_CENTER_Y + (hy * fill + 2.0) * HEART_SCALE;
    const z = hz * HEART_SCALE;
    const seed = isOutline ? (0.55 + Math.random() * 0.45) : (Math.random() * 0.65);
    const sz = isOutline ? (2.4 + Math.random() * 2.2) : (2.0 + Math.random() * 2.5);
    const heartOrder = clamp01(1.0 - Math.abs(t - Math.PI) / Math.PI);
    addP(x, y, z, 3, sz, seed, heartOrder);
  }

  // 5) 树底同心圆旋转星尘漩涡云海（由大礼盒底部粒子解体沉降荡开）
  const FLOOR_N = scaleN(5400);
  for (let i = 0; i < FLOOR_N; i++) {
    const ringBias = Math.random();
    let r;
    if (ringBias < 0.38) {
      const ringIdx = i % 4;
      r = 0.48 + ringIdx * 0.58 + (Math.random() - 0.5) * 0.09;
    } else {
      r = 0.25 + Math.pow(Math.random(), 0.82) * 5.6;
    }
    const a = Math.random() * Math.PI * 2;
    addP(
      Math.cos(a) * r,
      FLOOR_Y + (Math.random() - 0.5) * 0.045,
      Math.sin(a) * r,
      4,
      1.4 + Math.random() * 2.2,
      clamp01(1.0 - r / 6.2 + Math.random() * 0.35),
      clamp01(r / 5.8)
    );
  }

  // 6) 树梢细碎十字闪烁星芒（随螺旋流光扫过实时闪耀绽开）
  const STAR_FLARE_N = scaleN(420);
  for (let i = 0; i < STAR_FLARE_N; i++) {
    const h = Math.pow(Math.random(), 0.92) * 0.96;
    const a = Math.random() * Math.PI * 2;
    const r = coneBaseRadius(h) * (0.82 + Math.random() * 0.24);
    addP(
      Math.cos(a) * r,
      TREE_BOTTOM + h * TREE_HEIGHT,
      Math.sin(a) * r,
      9,
      12.0 + Math.pow(Math.random(), 1.6) * 19.0,
      Math.random(),
      calcSpiralWriteOrder(h, a)
    );
  }

  // 7) 其余粒子填充纯黑夜空漫天景深雪花
  while (cursor < PARTICLE_COUNT) {
    const isNear = Math.random() < 0.13;
    const sp = isNear ? 7.0 : 16.5;
    addP(
      (Math.random() - 0.5) * sp,
      (Math.random() - 0.5) * 14.4,
      isNear ? (3.2 + Math.random() * 4.2) : ((Math.random() - 0.5) * 15.0),
      5,
      isNear ? (4.0 + Math.random() * 4.4) : (1.5 + Math.random() * 2.6),
      Math.random(),
      0
    );
  }

  function createStaticBuf(arr) {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
    return b;
  }

  const bufPos = createStaticBuf(posArr);
  const bufBoxPos = createStaticBuf(boxPosArr);
  const bufBoxRole = createStaticBuf(boxRoleArr);
  const bufKind = createStaticBuf(kindArr);
  const bufSeed = createStaticBuf(seedArr);
  const bufSize = createStaticBuf(sizeArr);
  const bufParam = createStaticBuf(paramArr);
  const bufBg = createStaticBuf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));

  /* ========================================================================
   * 5. 动态魔法光粒子池（礼盒冲天光球 / 螺旋光轨 / 指尖星尘 / 点击粉白星花）
   * ======================================================================== */
  const DYN_MAX = 4600;
  const dynPos = new Float32Array(DYN_MAX * 3);
  const dynVel = new Float32Array(DYN_MAX * 3);
  const dynCol = new Float32Array(DYN_MAX * 3);
  const dynLife = new Float32Array(DYN_MAX);
  const dynDecay = new Float32Array(DYN_MAX);
  const dynSize = new Float32Array(DYN_MAX);
  const dynGrav = new Float32Array(DYN_MAX);
  let dynPtr = 0;

  function createDynBuf(arr) {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, arr.byteLength, gl.DYNAMIC_DRAW);
    return b;
  }

  const bufDynPos = createDynBuf(dynPos);
  const bufDynCol = createDynBuf(dynCol);
  const bufDynLife = createDynBuf(dynLife);
  const bufDynSize = createDynBuf(dynSize);

  function spawnDyn(x, y, z, vx, vy, vz, r, g, b, size, decay, grav = 0.36) {
    const i = dynPtr;
    dynPtr = (dynPtr + 1) % DYN_MAX;
    const i3 = i * 3;
    dynPos[i3] = x; dynPos[i3 + 1] = y; dynPos[i3 + 2] = z;
    dynVel[i3] = vx; dynVel[i3 + 1] = vy; dynVel[i3 + 2] = vz;
    dynCol[i3] = r; dynCol[i3 + 1] = g; dynCol[i3 + 2] = b;
    dynLife[i] = 1.0;
    dynDecay[i] = decay;
    dynSize[i] = size;
    dynGrav[i] = grav;
  }

  function burstSakuraStarbloom(cx, cy, cz, scale = 1.0) {
    const cols = [
      [1.0, 0.96, 0.99],
      [1.0, 0.72, 0.88],
      [1.0, 0.42, 0.70]
    ];
    const n = Math.round((isTouchDevice ? 58 : 84) * scale);
    for (let i = 0; i < n; i++) {
      const u = Math.random();
      const v = Math.random();
      const th = u * Math.PI * 2;
      const ph = Math.acos(2 * v - 1);
      const spd = (0.9 + Math.random() * 2.1) * scale;
      const c = cols[i % cols.length];
      spawnDyn(
        cx, cy, cz,
        Math.sin(ph) * Math.cos(th) * spd,
        Math.cos(ph) * spd + 0.38,
        Math.sin(ph) * Math.sin(th) * spd,
        c[0], c[1], c[2],
        2.6 + Math.random() * 3.4,
        0.013 + Math.random() * 0.008,
        0.42
      );
    }
    spawnDyn(cx, cy, cz, 0, 0, 0, 1.0, 0.95, 0.98, 28.0, 0.06, 0.0);
  }

  /* ========================================================================
   * 6. 电影跟拍转场相机（超大礼盒近景特写 -> 环绕拉升跟拍流光飘写圣诞树 -> 最终横竖屏黄金构图）
   * ======================================================================== */
  function isPortraitLayout() {
    return window.innerWidth <= 860;
  }

  function getTargetDist(opened) {
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    if (!opened) {
      // 未拆礼：计入近角透视放大，确保 390px 手机竖屏上大礼盒旋转至 45° 对角线时左右各留 ~45px 黄金黑色边距
      if (aspect < 0.62) return 12.4;
      if (aspect < 0.86) return 8.8;
      return 6.2;
    }
    if (aspect < 0.62) return 17.8;
    if (aspect < 0.86) return 15.4;
    return 10.55;
  }

  function getTargetLookY(opened) {
    if (!opened) {
      // 略偏下留出底部「TO: 阿依则巴老师 / 轻触这个礼盒」呼吸位，大礼盒稳居正中偏上
      return isPortraitLayout() ? -0.10 : 0.08;
    }
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    if (isPortraitLayout()) {
      return aspect < 0.65 ? -1.06 : -0.82;
    }
    return 0.36;
  }

  function getTargetNdcShiftX(opened) {
    if (!opened || isPortraitLayout()) return 0.0;
    return -0.35;
  }

  const cam = {
    yaw: 0.38,
    pitch: 0.22,
    dist: getTargetDist(false),
    lookY: getTargetLookY(false),
    ndcShiftX: 0,
    targetYaw: 0.38,
    targetPitch: 0.22,
    targetDist: getTargetDist(false),
    targetLookY: getTargetLookY(false),
    targetNdcShiftX: 0,
    userMoved: false
  };

  let giftOpened = false;
  let openStartMs = 0;
  let elapsed = 0;
  let prevLeadT = 0;
  let prevPenS = 0;
  let prevHeartP = 0;
  let heartCrownSparkled = false;
  let treeExplodeSparkled = false;
  let writingTriggered = false;
  let pulsePos = [0, 0.2, 0];
  let pulseAge = 99.0;
  let extraBokeh = 0;
  let targetExtraBokeh = 0;

  const cinemaFlash = document.getElementById('cinema-flash');
  function flashGlow(peak = 0.24) {
    if (!cinemaFlash || prefersReducedMotion) return;
    cinemaFlash.style.transition = 'opacity 160ms ease-out';
    cinemaFlash.style.opacity = String(peak);
    window.setTimeout(() => {
      cinemaFlash.style.transition = 'opacity 950ms cubic-bezier(0.22, 1, 0.36, 1)';
      cinemaFlash.style.opacity = '0';
    }, 170);
  }

  function playFullStorySequence(isReplay = false) {
    giftOpened = true;
    clearBlessingTyping();
    dynLife.fill(0);
    cam.userMoved = false;
    heartCrownSparkled = false;
    treeExplodeSparkled = false;
    document.body.classList.add('gift-awake');

    if (prefersReducedMotion) {
      elapsed = 16.0;
      heartCrownSparkled = true;
      writingTriggered = true;
      cam.targetPitch = 0.14;
      cam.targetDist = getTargetDist(true);
      cam.targetLookY = getTargetLookY(true);
      cam.targetNdcShiftX = getTargetNdcShiftX(true);
      startBlessingWriteSequence(true);
      return;
    }

    if (isReplay) {
      // 重播时先把镜头与粒子快速归位到超大礼盒近景，定格 0.35s 立即自动掀盖解体飘写
      cam.dist = getTargetDist(false);
      cam.lookY = getTargetLookY(false);
      cam.pitch = 0.22;
      cam.ndcShiftX = 0;
      cam.targetDist = cam.dist;
      cam.targetLookY = cam.lookY;
      cam.targetPitch = 0.22;
      cam.targetNdcShiftX = 0;
      openStartMs = performance.now() + 350;
      elapsed = -0.35;
    } else {
      openStartMs = performance.now();
      elapsed = 0;
    }
    prevLeadT = 0;
    prevPenS = 0;
    prevHeartP = 0;
    writingTriggered = false;
    flashGlow(0.30);
    // 超大礼盒掀盖瞬间从盒心爆出一团璀璨粉白星花
    burstSakuraStarbloom(0, 0.62, 0, 1.15);
  }

  /* ========================================================================
   * 7. 拆礼交互、空闲微控柔淡与隐藏照片试挂抽屉
   * ======================================================================== */
  const giftPromptEl = document.getElementById('gift-prompt');
  const btnOpenGift = document.getElementById('btn-open-gift');
  const btnReplay = document.getElementById('btn-replay');
  const btnAudio = document.getElementById('btn-audio');
  const blessingToEl = document.getElementById('blessing-to');
  const creatorDrawer = document.getElementById('creator-drawer');

  let idleTimer = 0;
  function wakeTopControls() {
    document.body.classList.remove('controls-dim');
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => {
      if (giftOpened && creatorDrawer?.hidden) {
        document.body.classList.add('controls-dim');
      }
    }, 4000);
  }

  function triggerUnwrapGift() {
    if (giftOpened) return;
    giftPromptEl?.classList.add('is-opened');
    music.start();
    btnAudio?.setAttribute('aria-pressed', 'true');
    music.playGiftUnwrapSound();
    playFullStorySequence();
    wakeTopControls();
  }

  btnOpenGift?.addEventListener('click', (e) => {
    e.stopPropagation();
    triggerUnwrapGift();
  });

  btnReplay?.addEventListener('click', () => {
    wakeTopControls();
    collapseHeldPhotos();
    music.playGiftUnwrapSound();
    playFullStorySequence(true);
  });

  btnAudio?.addEventListener('click', () => {
    wakeTopControls();
    if (music.isPlaying) {
      music.stop();
      btnAudio.setAttribute('aria-pressed', 'false');
    } else {
      music.start();
      btnAudio.setAttribute('aria-pressed', 'true');
    }
  });

  // 轻点「TO: 阿依则巴老师」可呼出隐藏的「试挂照片 / 保存高清海报」制作人小抽屉
  blessingToEl?.addEventListener('click', () => {
    if (!creatorDrawer) return;
    const nextHidden = !creatorDrawer.hidden;
    creatorDrawer.hidden = nextHidden;
    document.body.classList.toggle('drawer-open', !nextHidden);
    wakeTopControls();
  });

  /* ========================================================================
   * 8. 回忆照片挂树系统（支持后续内置数组 + 试挂预览 + 虚化放大 + 3 秒自动归位）
   * ======================================================================== */
  const PHOTO_MAX = 12;
  const photoLayer = document.getElementById('photo-layer');
  const photoBackdrop = document.getElementById('photo-backdrop');
  const photoInput = document.getElementById('photo-input');
  const btnAddPhoto = document.getElementById('btn-add-photo');
  const photoCards = [];
  let photoLastT = 0;
  let photoReturnTimer = 0;

  // 12 张照片 3 层错落挂树高度（下中上交错分布，饱满优雅不压树形）
  const PHOTO_H = [0.22, 0.56, 0.38, 0.70, 0.28, 0.62, 0.44, 0.20, 0.52, 0.34, 0.66, 0.46];
  // 星爆后「双环内外轨道 3D 记忆星环」高度（偶数走外环、奇数走内环，高低反相交错，100% 避开祝福文字）
  const FLOAT_Y_DESKTOP = [1.55, -0.52, -0.95, 1.15, 1.62, -0.88, -0.68, 1.42, 1.25, -1.02, -0.42, 0.78];
  const FLOAT_Y_MOBILE  = [2.15, 0.52, -0.25, 1.72, 2.38, -0.45, 0.15, 1.95, 1.38, -0.52, 0.88, 2.02];

  function calcPhotoAnchor(idx, total, baseAz) {
    const n = Math.max(1, total);
    const h = PHOTO_H[idx % PHOTO_H.length];
    const theta = baseAz + (idx / n) * Math.PI * 2;
    const r = coneBaseRadius(h) * 1.06 + 0.15;
    return {
      theta,
      h,
      pos: [Math.cos(theta) * r, TREE_BOTTOM + h * TREE_HEIGHT, Math.sin(theta) * r]
    };
  }

  function relayoutPhotos(toFront = false) {
    const n = photoCards.length;
    if (!n) return;
    if (toFront || typeof relayoutPhotos._az !== 'number') {
      relayoutPhotos._az = Math.atan2(Math.cos(cam.yaw), Math.sin(cam.yaw));
    }
    for (let i = 0; i < n; i++) {
      photoCards[i].anchor = calcPhotoAnchor(i, n, relayoutPhotos._az);
    }
  }

  function syncBokehState() {
    const anyHeld = photoCards.some((c) => c.held);
    targetExtraBokeh = anyHeld ? 0.62 : 0.0;
    if (photoBackdrop) {
      if (anyHeld) {
        photoBackdrop.hidden = false;
        void photoBackdrop.offsetWidth;
        photoBackdrop.classList.add('is-shown');
      } else {
        photoBackdrop.classList.remove('is-shown');
        window.setTimeout(() => {
          if (!photoCards.some((c) => c.held)) photoBackdrop.hidden = true;
        }, 240);
      }
    }
  }

  function collapseHeldPhotos() {
    window.clearTimeout(photoReturnTimer);
    photoReturnTimer = 0;
    let had = false;
    for (let i = 0; i < photoCards.length; i++) {
      if (photoCards[i].held) {
        photoCards[i].held = false;
        photoCards[i].el.classList.remove('is-held');
        had = true;
      }
    }
    if (had) syncBokehState();
    return had;
  }

  function holdPhotoAt(idx) {
    if (!photoCards.length) return;
    const k = ((idx % photoCards.length) + photoCards.length) % photoCards.length;
    window.clearTimeout(photoReturnTimer);
    photoCards.forEach((c, i) => {
      c.held = i === k;
      c.el.classList.toggle('is-held', c.held);
    });
    syncBokehState();
    music.playSparkle(0.45);
    photoReturnTimer = window.setTimeout(() => collapseHeldPhotos(), 2800);
  }

  photoBackdrop?.addEventListener('click', () => collapseHeldPhotos());

  function openPhotoDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) { reject(new Error('no-idb')); return; }
      const req = window.indexedDB.open('ayizeba-sakura-pine-photos', 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains('photos')) {
          req.result.createObjectStore('photos', { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbOp(mode, fn) {
    const db = await openPhotoDb();
    try {
      return await new Promise((resolve, reject) => {
        const tx = db.transaction('photos', mode);
        const r = fn(tx.objectStore('photos'));
        tx.oncomplete = () => resolve(r ? r.result : undefined);
        tx.onerror = () => reject(tx.error);
      });
    } finally {
      db.close();
    }
  }

  function createPhotoCard({ id, src, caption = '圣诞记忆', isBuiltIn = false }) {
    if (!photoLayer || photoCards.length >= PHOTO_MAX) return null;
    const slot = photoCards.length;
    const el = document.createElement('figure');
    el.className = 'photo-card';
    const img = document.createElement('img');
    img.src = src;
    img.alt = caption;
    img.draggable = false;
    const cap = document.createElement('figcaption');
    cap.textContent = caption;
    el.appendChild(img);
    el.appendChild(cap);

    if (!isBuiltIn) {
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'photo-delete';
      del.textContent = '×';
      del.addEventListener('click', (e) => {
        e.stopPropagation();
        const i = photoCards.findIndex((c) => c.id === id);
        if (i >= 0) photoCards.splice(i, 1);
        el.remove();
        if (src.startsWith('blob:')) URL.revokeObjectURL(src);
        dbOp('readwrite', (s) => s.delete(id)).catch(() => {});
        relayoutPhotos(false);
        syncBokehState();
      });
      el.appendChild(del);
    }

    const card = {
      id,
      slot,
      caption,
      anchor: calcPhotoAnchor(slot, slot + 1, 1.57),
      el,
      img,
      src,
      tilt: ((slot * 37) % 9) - 4,
      held: false,
      lift: 0,
      screen: { x: -999, y: -999, scale: 1, rotateY: 0, tilt: 0, opacity: 0, depth: 99 }
    };

    photoLayer.appendChild(el);
    photoCards.push(card);
    relayoutPhotos(false);
    return card;
  }

  btnAddPhoto?.addEventListener('click', () => photoInput?.click());
  photoInput?.addEventListener('change', async () => {
    const files = Array.from(photoInput.files || []).filter((f) => (
      (f.type && f.type.startsWith('image/')) || /\.(jpe?g|png|webp|gif|bmp)$/i.test(f.name || '')
    ));
    photoInput.value = '';
    if (!files.length) return;
    const room = PHOTO_MAX - photoCards.length;
    for (const file of files.slice(0, room)) {
      let blob = file;
      try {
        const bm = await createImageBitmap(file, { imageOrientation: 'from-image' });
        const sc = Math.min(1, 1024 / Math.max(bm.width, bm.height));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(bm.width * sc));
        c.height = Math.max(1, Math.round(bm.height * sc));
        c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height);
        if (bm.close) bm.close();
        blob = (await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.88))) || file;
      } catch {}
      const id = `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
      createPhotoCard({ id, src: URL.createObjectURL(blob), caption: '冬夜珍藏', isBuiltIn: false });
      dbOp('readwrite', (s) => s.put({ id, blob, caption: '冬夜珍藏', createdAt: Date.now() })).catch(() => {});
    }
    relayoutPhotos(true);
    if (creatorDrawer) creatorDrawer.hidden = true;
    document.body.classList.remove('drawer-open');
    showToast('照片已挂上圣诞树');
  });

  (async () => {
    if (Array.isArray(GIFT_CONFIG.builtInPhotos)) {
      GIFT_CONFIG.builtInPhotos.slice(0, PHOTO_MAX).forEach((item, idx) => {
        if (item && item.src) {
          createPhotoCard({ id: `builtin-${idx}`, src: item.src, caption: item.caption || '', isBuiltIn: true });
        }
      });
    }
    const saved = (await dbOp('readonly', (s) => s.getAll()).catch(() => [])) || [];
    saved
      .filter((r) => r && r.blob)
      .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0))
      .slice(0, Math.max(0, PHOTO_MAX - photoCards.length))
      .forEach((r) => {
        createPhotoCard({ id: r.id, src: URL.createObjectURL(r.blob), caption: r.caption || '冬夜珍藏', isBuiltIn: false });
      });
    relayoutPhotos(true);
  })();

  function projectToScreen(proj, view, px, py, pz, vw, vh) {
    const vx = view[0] * px + view[4] * py + view[8] * pz + view[12];
    const vy = view[1] * px + view[5] * py + view[9] * pz + view[13];
    const vz = view[2] * px + view[6] * py + view[10] * pz + view[14];
    const cx = proj[0] * vx + proj[4] * vy + proj[8] * vz + proj[12];
    const cy = proj[1] * vx + proj[5] * vy + proj[9] * vz + proj[13];
    const cw = proj[3] * vx + proj[7] * vy + proj[11] * vz + proj[15];
    if (cw <= 0.05) return null;
    return {
      x: ((cx / cw) * 0.5 + 0.5) * vw,
      y: (0.5 - (cy / cw) * 0.5) * vh,
      depth: cw
    };
  }

  function updatePhotoCards(proj, view, t, storyElapsed, treeExplode) {
    if (!photoCards.length) { photoLastT = t; return; }
    photoLastT = t;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobile = vw <= 860;
    const camAz = Math.atan2(Math.cos(cam.yaw), Math.sin(cam.yaw));
    const exEase = 1.0 - Math.pow(1.0 - clamp01(treeExplode), 2.4);

    for (let i = 0; i < photoCards.length; i++) {
      const card = photoCards[i];
      const a = card.anchor;

      // 9.7s 起 12 张照片按 0.16s 节奏伴着微光逐张挂上松枝，11.6s 内全员到位随树转满一圈
      const cardStart = 9.65 + i * 0.16;
      const rawIntro = giftOpened ? clamp01((storyElapsed - cardStart) / 0.78) : 0;
      const introA = rawIntro * rawIntro * (3.0 - 2.0 * rawIntro);

      if (introA < 0.008) {
        card.el.style.opacity = '0';
        card.el.classList.remove('is-floating');
        card.screen.opacity = 0;
        continue;
      }

      // 圣诞树星爆后，12 张照片舒展为「双环内外轨道 3D 记忆星环」（偶数走外环、奇数走内环，纵深错落绝不拥挤）
      const isOuterRing = (i % 2 === 0);
      const floatR = isMobile
        ? (isOuterRing ? 2.28 : 1.48)
        : (isOuterRing ? 2.86 : 1.86);
      const floatY = isMobile
        ? FLOAT_Y_MOBILE[i % FLOAT_Y_MOBILE.length]
        : FLOAT_Y_DESKTOP[i % FLOAT_Y_DESKTOP.length];
      const ringDrift = isOuterRing ? 0.28 : -0.18;
      const orbitTheta = a.theta + exEase * (ringDrift + Math.sin(t * 0.25 + i) * 0.05);
      const targetFx = Math.cos(orbitTheta) * floatR;
      const targetFz = Math.sin(orbitTheta) * floatR;
      const targetFy = floatY + Math.sin(t * 0.92 + i * 1.25) * 0.14 * exEase;

      const wx = a.pos[0] + (targetFx - a.pos[0]) * exEase;
      const wy = a.pos[1] + (targetFy - a.pos[1]) * exEase;
      const wz = a.pos[2] + (targetFz - a.pos[2]) * exEase;

      const p2 = projectToScreen(proj, view, wx, wy, wz, vw, vh);
      if (!p2) {
        card.el.style.opacity = '0';
        card.screen.opacity = 0;
        continue;
      }

      const curTheta = Math.atan2(wz, wx);
      let delta = curTheta - camAz;
      delta = Math.atan2(Math.sin(delta), Math.cos(delta));
      const front = Math.max(0, Math.min(1, (Math.cos(delta) + 0.5) / 1.5));

      // 挂树态立体透视；星海漂浮态前景清透高亮、远景微淡形成柔和电影景深层次
      const treeOp = (0.62 + 0.38 * front) * introA;
      const floatOp = (0.58 + 0.42 * front) * introA;
      const op = treeOp + (floatOp - treeOp) * exEase;

      const maxRY = 54 - 24 * exEase;
      const rotY = Math.max(-maxRY, Math.min(maxRY, -delta * 57.2958 * (1.0 - 0.40 * exEase)));

      const depth = p2.depth;
      const popIn = 0.72 + 0.28 * introA;
      const baseDepthScale = Math.max(0.54, Math.min(1.16, (isMobile ? 14.8 : 9.6) / depth));
      // 星爆后照片平滑「稍微放大一点」（约 1.46x ~ 1.50x），清晰动人又不挡祝福语
      const explodeBoost = 1.0 + exEase * (isMobile ? 0.46 : 0.50);
      const scale = baseDepthScale * popIn * explodeBoost;

      const sway = card.tilt * (1.0 - 0.35 * exEase) + Math.sin(t * (1.35 - 0.35 * exEase) + i * 1.9) * (2.2 + 1.1 * exEase);
      const bob = Math.sin(t * 1.15 + i * 1.7) * (2.6 + 3.8 * exEase);

      card.el.classList.toggle('is-floating', exEase > 0.25);
      card.el.style.transform =
        `translate3d(${p2.x.toFixed(1)}px, ${(p2.y + bob).toFixed(1)}px, 0) translate(-50%, -50%) ` +
        `perspective(780px) rotateY(${rotY.toFixed(1)}deg) rotate(${sway.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      card.el.style.opacity = op.toFixed(3);
      card.el.style.zIndex = String(Math.round(45 - depth));
      card.screen = { x: p2.x, y: p2.y + bob, scale, rotateY: rotY, tilt: sway, opacity: op, depth };
    }
  }

  /* ========================================================================
   * 9. 触屏与鼠标交互（轻触拆礼 / 360° 拖拽旋转 + 指尖粉白星带 / 点击粉白星花）
   * ======================================================================== */
  const fxLayer = document.getElementById('fx-layer');
  const ripples = [];
  let rippleIdx = 0;

  if (fxLayer) {
    for (let i = 0; i < 6; i++) {
      const n = document.createElement('div');
      n.className = 'pink-ripple';
      n.innerHTML = '<span class="pr-ring"></span><span class="pr-star"></span>';
      fxLayer.appendChild(n);
      ripples.push(n);
    }
  }

  function spawnScreenRipple(px, py) {
    if (!ripples.length || prefersReducedMotion) return;
    const node = ripples[rippleIdx];
    rippleIdx = (rippleIdx + 1) % ripples.length;
    node.classList.remove('is-playing');
    node.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
    void node.offsetWidth;
    node.classList.add('is-playing');
  }

  function screenTo3D(clientX, clientY) {
    const vw = Math.max(1, window.innerWidth);
    const vh = Math.max(1, window.innerHeight);
    const nx = (clientX / vw) * 2 - 1 - cam.ndcShiftX;
    const ny = 1 - (clientY / vh) * 2;
    const spanY = cam.dist * Math.tan(0.38);
    const spanX = spanY * (vw / vh);
    const rx = Math.cos(cam.yaw);
    const rz = -Math.sin(cam.yaw);
    return [
      nx * spanX * 0.72 * rx,
      cam.lookY + ny * spanY * 0.72,
      nx * spanX * 0.72 * rz
    ];
  }

  let dragging = false;
  let movedSum = 0;
  let lx = 0;
  let ly = 0;
  let touchCount = 0;
  let pinchD = 0;

  canvas.addEventListener('pointerdown', (e) => {
    if (!giftOpened) {
      triggerUnwrapGift();
      return;
    }
    wakeTopControls();
    dragging = true;
    cam.userMoved = true;
    movedSum = 0;
    lx = e.clientX;
    ly = e.clientY;
    try { canvas.setPointerCapture(e.pointerId); } catch {}
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!dragging || touchCount >= 2) return;
    const dx = e.clientX - lx;
    const dy = e.clientY - ly;
    const step = Math.hypot(dx, dy);
    movedSum += step;
    if (step > 1.5) {
      cam.targetYaw -= dx * 0.0068;
      cam.targetPitch = Math.max(-0.16, Math.min(0.62, cam.targetPitch + dy * 0.0048));
      if (step > 5) {
        const [wx, wy, wz] = screenTo3D(e.clientX, e.clientY);
        for (let k = 0; k < 3; k++) {
          const isPink = k % 2 === 0;
          spawnDyn(
            wx + (Math.random() - 0.5) * 0.14,
            wy + (Math.random() - 0.5) * 0.14,
            wz + (Math.random() - 0.5) * 0.14,
            (Math.random() - 0.5) * 0.42,
            0.16 + Math.random() * 0.34,
            (Math.random() - 0.5) * 0.42,
            1.0, isPink ? 0.68 : 0.96, isPink ? 0.86 : 0.99,
            2.2 + Math.random() * 2.8,
            0.016,
            0.06
          );
        }
      }
    }
    lx = e.clientX;
    ly = e.clientY;
  });

  canvas.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    try { canvas.releasePointerCapture(e.pointerId); } catch {}
    if (movedSum < 11 && touchCount < 2) {
      if (collapseHeldPhotos()) return;
      spawnScreenRipple(e.clientX, e.clientY);
      const [wx, wy, wz] = screenTo3D(e.clientX, e.clientY);
      pulsePos = [wx, wy, wz];
      pulseAge = 0.001;
      burstSakuraStarbloom(wx, wy, wz, 0.82);
      music.playSparkle(e.clientY / Math.max(1, window.innerHeight));
    }
  });

  canvas.addEventListener('wheel', (e) => {
    if (!giftOpened) return;
    e.preventDefault();
    cam.userMoved = true;
    cam.targetDist = Math.max(5.5, Math.min(17.5, cam.targetDist + e.deltaY * 0.0055));
  }, { passive: false });

  canvas.addEventListener('touchstart', (e) => {
    touchCount = e.touches.length;
    if (e.touches.length === 2) {
      pinchD = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
    }
  }, { passive: true });

  canvas.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2 && pinchD > 0) {
      const nd = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      cam.userMoved = true;
      cam.targetDist = Math.max(5.5, Math.min(17.5, cam.targetDist - (nd - pinchD) * 0.018));
      pinchD = nd;
    }
  }, { passive: true });

  canvas.addEventListener('touchend', (e) => {
    touchCount = e.touches.length;
    if (e.touches.length < 2) pinchD = 0;
  }, { passive: true });

  /* ========================================================================
   * 10. 导出 1080x1920 高清纪念壁纸（同帧同步 drawImage 零空白）
   * ======================================================================== */
  document.getElementById('btn-save-poster')?.addEventListener('click', async () => {
    if (creatorDrawer) creatorDrawer.hidden = true;
    document.body.classList.remove('drawer-open');
    try {
      const PW = 1080;
      const PH = 1920;
      const poster = document.createElement('canvas');
      poster.width = PW;
      poster.height = PH;
      const ctx = poster.getContext('2d');
      ctx.fillStyle = '#030306';
      ctx.fillRect(0, 0, PW, PH);

      const savedShift = cam.ndcShiftX;
      const savedBokeh = extraBokeh;
      cam.ndcShiftX = 0;
      extraBokeh = 0;
      renderFrame(performance.now(), false);
      gl.flush();
      cam.ndcShiftX = savedShift;
      extraBokeh = savedBokeh;

      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      const s = Math.max(PW / vw, PH / vh);
      const dw = vw * s;
      const dh = vh * s;
      const ox = (PW - dw) * 0.5;
      const oy = (PH - dh) * 0.5 - 110;
      ctx.drawImage(canvas, 0, 0, canvas.width, canvas.height, ox, oy, dw, dh);

      const botGrad = ctx.createLinearGradient(0, PH - 540, 0, PH);
      botGrad.addColorStop(0, 'rgba(3,3,6,0)');
      botGrad.addColorStop(0.38, 'rgba(3,3,6,0.78)');
      botGrad.addColorStop(1, 'rgba(3,3,6,0.96)');
      ctx.fillStyle = botGrad;
      ctx.fillRect(0, PH - 540, PW, 540);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(255, 168, 214, 0.65)';
      ctx.shadowBlur = 24;
      ctx.font = '104px "Great Vibes", cursive';
      ctx.fillText(GIFT_CONFIG.enTitle, PW / 2, PH - 370);

      ctx.font = '600 44px "Noto Serif SC", serif';
      ctx.fillStyle = '#ffd6ea';
      ctx.fillText(`TO: ${GIFT_CONFIG.recipient}`, PW / 2, PH - 292);

      ctx.shadowBlur = 10;
      ctx.font = '30px "Noto Serif SC", serif';
      ctx.fillStyle = 'rgba(252, 236, 245, 0.9)';
      GIFT_CONFIG.blessingLines.forEach((line, idx) => {
        ctx.fillText(line, PW / 2, PH - 222 + idx * 42);
      });
      ctx.shadowBlur = 0;

      const blob = await new Promise((res) => poster.toBlob(res, 'image/png'));
      if (!blob) throw new Error('blob');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `致${GIFT_CONFIG.recipient}-圣诞礼物海报.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 5000);
      showToast('专属圣诞海报已生成');
    } catch {
      showToast('可直接截图珍藏这份圣诞夜画卷');
    }
  });

  /* ========================================================================
   * 11. 矩阵构建与 60FPS 主渲染循环（精确复刻 16 秒礼盒化树全流程编排）
   * ======================================================================== */
  function makePerspective(fovRad, aspect, near, far, ndcOffsetX = 0) {
    const f = 1.0 / Math.tan(fovRad / 2);
    const nf = 1 / (near - far);
    // 注意视图空间 vz < 0 且 clip.w = -vz，因此 proj[8] = -ndcOffsetX 才能使 ndc.x = 原ndc.x + ndcOffsetX
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      -ndcOffsetX, 0, (far + near) * nf, -1,
      0, 0, (2 * far * near) * nf, 0
    ]);
  }

  function makeLookAt(eye, center, up) {
    let zx = eye[0] - center[0], zy = eye[1] - center[1], zz = eye[2] - center[2];
    const zL = Math.hypot(zx, zy, zz) || 1;
    zx /= zL; zy /= zL; zz /= zL;

    let xx = up[1] * zz - up[2] * zy;
    let xy = up[2] * zx - up[0] * zz;
    let xz = up[0] * zy - up[1] * zx;
    const xL = Math.hypot(xx, xy, xz) || 1;
    xx /= xL; xy /= xL; xz /= xL;

    const yx = zy * xz - zz * xy;
    const yy = zz * xx - zx * xz;
    const yz = zx * xy - zy * xx;

    return new Float32Array([
      xx, yx, zx, 0,
      xy, yy, zy, 0,
      xz, yz, zz, 0,
      -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
      -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
      -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
      1
    ]);
  }

  let pixelRatio = 1;
  function resize() {
    const maxDpr = isTouchDevice ? 1.55 : 1.85;
    pixelRatio = Math.min(window.devicePixelRatio || 1, maxDpr);
    const w = Math.floor(window.innerWidth * pixelRatio);
    const h = Math.floor(window.innerHeight * pixelRatio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    if (!cam.userMoved) {
      cam.targetDist = getTargetDist(giftOpened);
      cam.targetLookY = getTargetLookY(giftOpened);
    }
    cam.targetNdcShiftX = getTargetNdcShiftX(giftOpened);
  }
  resize();
  window.addEventListener('resize', resize);

  const bgLoc = {
    aPos: gl.getAttribLocation(bgProg, 'aPos'),
    uTime: gl.getUniformLocation(bgProg, 'uTime'),
    uTreeXNorm: gl.getUniformLocation(bgProg, 'uTreeXNorm'),
    uGlowStrength: gl.getUniformLocation(bgProg, 'uGlowStrength'),
    uExplodeGlow: gl.getUniformLocation(bgProg, 'uExplodeGlow')
  };

  const treeLoc = {
    aPos: gl.getAttribLocation(treeProg, 'aPos'),
    aBoxPos: gl.getAttribLocation(treeProg, 'aBoxPos'),
    aBoxRole: gl.getAttribLocation(treeProg, 'aBoxRole'),
    aKind: gl.getAttribLocation(treeProg, 'aKind'),
    aSeed: gl.getAttribLocation(treeProg, 'aSeed'),
    aSize: gl.getAttribLocation(treeProg, 'aSize'),
    aParam: gl.getAttribLocation(treeProg, 'aParam'),
    uTime: gl.getUniformLocation(treeProg, 'uTime'),
    uBoxOpen: gl.getUniformLocation(treeProg, 'uBoxOpen'),
    uBoxScatter: gl.getUniformLocation(treeProg, 'uBoxScatter'),
    uFloorReveal: gl.getUniformLocation(treeProg, 'uFloorReveal'),
    uWriteProgress: gl.getUniformLocation(treeProg, 'uWriteProgress'),
    uHeartReveal: gl.getUniformLocation(treeProg, 'uHeartReveal'),
    uExplodeCharge: gl.getUniformLocation(treeProg, 'uExplodeCharge'),
    uTreeExplode: gl.getUniformLocation(treeProg, 'uTreeExplode'),
    uPassMode: gl.getUniformLocation(treeProg, 'uPassMode'),
    uExtraBokeh: gl.getUniformLocation(treeProg, 'uExtraBokeh'),
    uAudioEnergy: gl.getUniformLocation(treeProg, 'uAudioEnergy'),
    uPixelRatio: gl.getUniformLocation(treeProg, 'uPixelRatio'),
    uFocusDist: gl.getUniformLocation(treeProg, 'uFocusDist'),
    uPulsePos: gl.getUniformLocation(treeProg, 'uPulsePos'),
    uPulseAge: gl.getUniformLocation(treeProg, 'uPulseAge'),
    uProj: gl.getUniformLocation(treeProg, 'uProj'),
    uView: gl.getUniformLocation(treeProg, 'uView')
  };

  const dynLoc = {
    aPos: gl.getAttribLocation(dynProg, 'aPos'),
    aColor: gl.getAttribLocation(dynProg, 'aColor'),
    aLife: gl.getAttribLocation(dynProg, 'aLife'),
    aSize: gl.getAttribLocation(dynProg, 'aSize'),
    uProj: gl.getUniformLocation(dynProg, 'uProj'),
    uView: gl.getUniformLocation(dynProg, 'uView'),
    uPixelRatio: gl.getUniformLocation(dynProg, 'uPixelRatio')
  };

  function bindAttr(buf, loc, size) {
    if (loc < 0) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
  }

  let prevMs = performance.now();

  function renderFrame(nowMs, scheduleNext = true) {
    const rawDt = scheduleNext ? Math.max(0.001, (nowMs - prevMs) / 1000) : 0;
    const dt = Math.min(0.18, rawDt);
    const physDt = Math.min(0.05, rawDt);
    if (scheduleNext) prevMs = nowMs;
    const t = nowMs * 0.001;

    // 先更新上一帧动态粒子的物理与衰减，确保本帧新生成的眩光光球笔尖以 100% 峰值亮度渲染
    if (scheduleNext) {
      const dt60 = physDt * 60;
      const dragPow = Math.pow(0.985, dt60);
      for (let i = 0; i < DYN_MAX; i++) {
        if (dynLife[i] > 0.008) {
          dynLife[i] -= dynDecay[i] * dt60;
          if (dynLife[i] <= 0.008) {
            dynLife[i] = 0;
          } else {
            const i3 = i * 3;
            dynVel[i3 + 1] -= dynGrav[i] * physDt;
            dynVel[i3] *= dragPow;
            dynVel[i3 + 1] *= dragPow;
            dynVel[i3 + 2] *= dragPow;
            dynPos[i3] += dynVel[i3] * physDt;
            dynPos[i3 + 1] += dynVel[i3 + 1] * physDt;
            dynPos[i3 + 2] += dynVel[i3 + 2] * physDt;
          }
        } else {
          dynLife[i] = 0;
        }
      }
    }

    // ---------- 1. 方案 B 一镜到底编排：超大粒子礼盒 -> 掀盖解体化星云转场 -> 流光一笔盘旋飘写圣诞树 -> 双流光绘心 -> 逐字写信 ----------
    let boxOpen = 0;
    let boxScatter = 0;
    let floorReveal = 0;
    let writeProgress = 0;
    let heartReveal = 0;
    let explodeCharge = 0;
    let treeExplode = 0;

    if (!giftOpened) {
      // 未拆礼：超大 3D 发光礼盒静静悬浮旋转，蝴蝶结顶端与盒缝不时逸出晶莹粉白萤火微尘
      if (scheduleNext && Math.random() < 0.48) {
        const a = Math.random() * Math.PI * 2;
        const r = 0.25 + Math.random() * 0.85;
        spawnDyn(
          Math.cos(a) * r,
          0.55 + Math.random() * 0.85,
          Math.sin(a) * r,
          (Math.random() - 0.5) * 0.22,
          0.32 + Math.random() * 0.38,
          (Math.random() - 0.5) * 0.22,
          1.0, 0.76, 0.90,
          3.4 + Math.random() * 3.4,
          0.018,
          -0.04
        );
      }
    } else {
      // 严格基于真实挂钟时间差推进叙事时间轴（任何刷新率或低配设备下均分秒不差！）
      if (scheduleNext) {
        elapsed = (nowMs - openStartMs) / 1000;
      }
      const e = Math.max(0, elapsed);

      // (0.00s ~ 0.58s) 第一幕：超大礼盒盖与四瓣粉色大蝴蝶结向上仰掀，超亮眩光光球从盒心跃出
      const openRaw = clamp01(e / 0.58);
      boxOpen = 1.0 - Math.pow(1.0 - openRaw, 2.4);

      // (0.34s ~ 1.85s) 第二幕（双重空间转场）：
      //   1. 超大礼盒 3.6 万粒子轰然炸散，沿螺旋抛物线俯冲旋落化作底部旋转的「粉白银河星尘漩涡大圆盘」；
      //   2. 超亮安娜眩光光球从盒心飞升至高空后，拖着亚帧连贯丝滑的粉白 3D 螺旋光带划破纯黑夜空（原视频 00:01 经典一幕！）扎入银河中心！
      const scatRaw = clamp01((e - 0.34) / 1.48);
      boxScatter = scatRaw * scatRaw * (3.0 - 2.0 * scatRaw);

      if (scheduleNext && e >= 0.18 && e < 1.86) {
        const leadT = clamp01((e - 0.18) / 1.65);
        const leadPosAt = (u) => {
          // u: 0->0.26 从盒心跃升至黄金视野高点 (y=1.55)，0.26->1.0 沿宽阔 2.4 圈大螺旋俯冲扎入树底银河中心
          if (u < 0.26) {
            const k = u / 0.26;
            const easeK = 1.0 - Math.pow(1.0 - k, 2.0);
            const a = easeK * 1.4;
            const r = easeK * 0.65;
            return [Math.cos(a) * r, 0.55 + easeK * 1.02, Math.sin(a) * r];
          }
          const k = (u - 0.26) / 0.74;
          const a = 1.4 + k * Math.PI * 4.6;
          const r = Math.sin(k * Math.PI * 0.82) * 2.25 + (1.0 - k) * 0.45 + 0.18;
          const y = 1.57 - Math.pow(k, 1.08) * (1.57 - (TREE_BOTTOM + 0.08));
          return [Math.cos(a) * r, y, Math.sin(a) * r];
        };

        const steps = 16;
        const startU = Math.max(0, prevLeadT);
        for (let s = 1; s <= steps; s++) {
          const u = startU + (leadT - startU) * (s / steps);
          const [lxP, lyP, lzP] = leadPosAt(u);
          // 连贯如激光丝绸的粉白 3D 螺旋光轨
          spawnDyn(lxP, lyP, lzP, 0, 0, 0, 1.0, 0.82, 0.94, 7.2, 0.022, 0.0);
          if (s % 4 === 0) {
            // 沿途洒下的晶莹小簇星花（复刻原视频 00:01 光带旁的小星簇）
            const ca = u * 38.0;
            spawnDyn(
              lxP + Math.cos(ca) * 0.12,
              lyP - 0.08 + (Math.random() - 0.5) * 0.10,
              lzP + Math.sin(ca) * 0.12,
              (Math.random() - 0.5) * 0.28, -0.18 - Math.random() * 0.2, (Math.random() - 0.5) * 0.28,
              1.0, 0.70, 0.88, 3.4 + Math.random() * 2.8, 0.020, 0.08
            );
          }
        }
        const [hxP, hyP, hzP] = leadPosAt(leadT);
        // 带水平电影镜头眩光的超亮粉白领航光球（每帧满血聚焦在螺旋最前锋，零残影）
        spawnDyn(hxP, hyP, hzP, 0, 0, 0, 1.0, 0.72, 0.90, -132.0, 1.0, 0.0);
        prevLeadT = leadT;
      }

      // (1.20s ~ 2.95s) 树底同心星尘漩涡底座成型
      const flRaw = clamp01((e - 1.20) / 1.75);
      floorReveal = 1.0 - Math.pow(1.0 - flRaw, 2.1);

      // (1.82s ~ 7.35s) 第三幕（核心高潮）：眩光光球从地面银河漩涡中心腾空而起，盘旋 4.25 圈抽起银河星尘“一圈圈飘写”出整棵白粉圣诞树！
      const wrRaw = clamp01((e - 1.82) / 5.53);
      writeProgress = wrRaw < 0.5
        ? (2.0 * wrRaw * wrRaw * 0.42 + wrRaw * 0.58)
        : (1.0 - Math.pow(1.0 - wrRaw, 1.45) * 0.50 - (1.0 - wrRaw) * 0.50);
      writeProgress = clamp01(writeProgress);

      if (scheduleNext && wrRaw > 0.002 && wrRaw < 0.998) {
        const penS = clamp01(writeProgress * 1.02);
        const startS = Math.max(0, prevPenS);
        const steps = 16;
        for (let s = 1; s <= steps; s++) {
          const u = startS + (penS - startS) * (s / steps);
          const a = u * RIBBON_TURNS * Math.PI * 2 + 0.55;
          const r = coneBaseRadius(u) * (1.03 - u * 0.04);
          const y = TREE_BOTTOM + 0.08 + u * (TREE_HEIGHT - 0.12);
          const px = Math.cos(a) * r;
          const pz = Math.sin(a) * r;
          // 亚帧无缝拼接的丝滑粉白发光螺旋光笔轨迹
          spawnDyn(px, y, pz, 0, 0, 0, 1.0, 0.72, 0.90, 7.6, 0.026, 0.0);
          if (s % 3 === 0) {
            const isWhite = s % 2 === 0;
            spawnDyn(
              px + (Math.random() - 0.5) * 0.14,
              y + (Math.random() - 0.5) * 0.14,
              pz + (Math.random() - 0.5) * 0.14,
              (Math.random() - 0.5) * 0.48,
              -0.10 + (Math.random() - 0.5) * 0.36,
              (Math.random() - 0.5) * 0.48,
              1.0,
              isWhite ? 0.95 : 0.52,
              isWhite ? 0.99 : 0.80,
              3.0 + Math.random() * 4.2,
              0.024,
              0.10
            );
          }
        }
        const headA = penS * RIBBON_TURNS * Math.PI * 2 + 0.55;
        const headR = coneBaseRadius(penS) * (1.03 - penS * 0.04);
        const headY = TREE_BOTTOM + 0.08 + penS * (TREE_HEIGHT - 0.12);
        // 超亮安娜变形眩光笔尖骑在螺旋最前端挥毫写树
        spawnDyn(
          Math.cos(headA) * headR,
          headY,
          Math.sin(headA) * headR,
          0, 0, 0,
          1.0, 0.70, 0.90,
          -118.0,
          1.0,
          0.0
        );
        prevPenS = penS;
      }

      // (7.25s ~ 8.85s) 第四幕：光球冲上树尖一分为二，左右双眩光流光凌空对称画出 3D 粉色粒子爱心！
      const htRaw = clamp01((e - 7.25) / 1.60);
      heartReveal = 1.0 - Math.pow(1.0 - htRaw, 1.85);
      if (scheduleNext && htRaw > 0.005 && htRaw < 0.99) {
        const startH = Math.max(0, prevHeartP);
        const steps = 8;
        for (let s = 1; s <= steps; s++) {
          const hp = startH + (heartReveal - startH) * (s / steps);
          for (const th of [Math.PI * (1.0 - hp), Math.PI * (1.0 + hp)]) {
            const hx = 16 * Math.pow(Math.sin(th), 3) * HEART_SCALE;
            const hy = HEART_CENTER_Y + (13 * Math.cos(th) - 5 * Math.cos(2 * th) - 2 * Math.cos(3 * th) - Math.cos(4 * th) + 2.0) * HEART_SCALE;
            spawnDyn(hx, hy, 0, 0, 0, 0, 1.0, 0.76, 0.92, 5.8, 0.032, 0.0);
          }
        }
        for (const th of [Math.PI * (1.0 - heartReveal), Math.PI * (1.0 + heartReveal)]) {
          const hx = 16 * Math.pow(Math.sin(th), 3) * HEART_SCALE;
          const hy = HEART_CENTER_Y + (13 * Math.cos(th) - 5 * Math.cos(2 * th) - 2 * Math.cos(3 * th) - Math.cos(4 * th) + 2.0) * HEART_SCALE;
          spawnDyn(hx, hy, 0, 0, 0, 0, 1.0, 0.74, 0.92, -82.0, 1.0, 0.0);
        }
        prevHeartP = heartReveal;
      }

      // 爱心双笔在顶心窝合拢瞬间：绽放星花与清脆水晶泛音
      if (!heartCrownSparkled && e >= 8.75) {
        heartCrownSparkled = true;
        burstSakuraStarbloom(0, HEART_CENTER_Y + 0.05, 0, 0.82);
        music.playSparkle(0.18);
      }

      // (9.15s) 第五幕：树成落定，同屏逐字手写浮现给阿依则巴老师的圣诞祝福
      if (!writingTriggered && e >= 9.15) {
        writingTriggered = true;
        startBlessingWriteSequence(false);
      }

      // (15.75s ~ 16.20s) 星爆前 0.45s 电影级向心蓄力收拢与全树炽亮
      if (e >= 15.75 && e < 16.25) {
        explodeCharge = clamp01((e - 15.75) / 0.45);
      }

      // (16.2s ~ 18.8s) 第六幕（电影终章高潮）：照片挂树优雅转完一整圈后，圣诞树轰然超新星爆炸化作漫天流动星海，12 张照片舒展略微放大失重漂浮！
      const exRaw = clamp01((e - 16.2) / 2.6);
      treeExplode = exRaw;
      if (!treeExplodeSparkled && e >= 16.2) {
        treeExplodeSparkled = true;
        flashGlow(0.42);
        // 中心超亮安娜变形眩光闪核 + 3 簇立体樱花粉白星花 + 90 颗径向超新星冲击波光环！
        spawnDyn(0, 0.35, 0, 0, 0, 0, 1.0, 0.85, 0.95, -210.0, 0.075, 0.0);
        for (let k = 0; k < 90; k++) {
          const ang = (k / 90) * Math.PI * 2;
          const spd = 4.2 + Math.random() * 1.4;
          const tiltY = Math.sin(ang) * 0.9;
          spawnDyn(
            Math.cos(ang) * 0.25, 0.35, Math.sin(ang) * 0.25,
            Math.cos(ang) * spd, tiltY + (Math.random() - 0.5) * 0.4, Math.sin(ang) * spd,
            1.0, k % 2 === 0 ? 0.94 : 0.62, k % 2 === 0 ? 0.98 : 0.86,
            4.2 + Math.random() * 3.6, 0.016, 0.04
          );
        }
        burstSakuraStarbloom(0, 0.35, 0, 1.55);
        burstSakuraStarbloom(-0.9, 1.5, 0.4, 1.0);
        burstSakuraStarbloom(0.9, -0.8, -0.4, 1.0);
        music.playGiftUnwrapSound();
      }
    }

    // ---------- 2. 电影级转场运镜：礼盒近景环绕拉升 -> 跟拍流光画笔写树 -> 滑入最终横竖屏黄金构图 ----------
    const eCam = Math.max(0, elapsed);
    if (!cam.userMoved) {
      if (!giftOpened || elapsed < 0) {
        cam.targetDist = getTargetDist(false);
        cam.targetLookY = getTargetLookY(false);
        cam.targetPitch = 0.22;
      } else if (eCam < 8.4) {
        // 转场与飘写期：镜头从近景拉向跟拍中远景，视线温柔跟随正在向上飘写的流光笔尖
        const finalDist = getTargetDist(true);
        const finalLookY = getTargetLookY(true);
        const zoomP = clamp01(eCam / 6.8);
        const easeZoom = 1.0 - Math.pow(1.0 - zoomP, 2.1);
        cam.targetDist = getTargetDist(false) + (finalDist - getTargetDist(false)) * easeZoom;

        const penFollowY = isPortraitLayout()
          ? (-1.65 + writeProgress * 0.62)
          : (-1.05 + writeProgress * 1.42);
        const settleP = clamp01((eCam - 6.6) / 1.8);
        cam.targetLookY = penFollowY + (finalLookY - penFollowY) * settleP;
        cam.targetPitch = 0.12 + 0.02 * settleP;
      } else {
        cam.targetDist = getTargetDist(true);
        cam.targetLookY = getTargetLookY(true);
        cam.targetPitch = 0.14;
      }
    }

    // 横屏左移偏心在流光写树期 (1.8s ~ 6.8s) 提前丝滑推入到位，确保 9.45s 提笔写字时早已 100% 留白零擦边
    if (!giftOpened || elapsed < 0) {
      cam.targetNdcShiftX = 0.0;
    } else {
      const shiftEase = clamp01((eCam - 1.8) / 5.0);
      const smoothShift = shiftEase * shiftEase * (3.0 - 2.0 * shiftEase);
      cam.targetNdcShiftX = getTargetNdcShiftX(true) * smoothShift;
    }

    if (!dragging) {
      // 1) 转场解体瞬间叠加环绕旋转；2) 10.0s ~ 16.0s 照片挂树展演期精准丝滑转完整整一圈 (360°)；3) 16.2s 星爆后转入悠闲星海漫游
      let spinBoost = 0;
      if (giftOpened && eCam > 0.15 && eCam < 3.2) {
        spinBoost = Math.sin(clamp01((eCam - 0.15) / 3.05) * Math.PI) * 0.58;
      } else if (giftOpened && eCam >= 10.0 && eCam <= 16.0) {
        spinBoost = Math.sin(clamp01((eCam - 10.0) / 6.0) * Math.PI) * 1.46;
      }
      const baseSpin = giftOpened ? (eCam > 16.4 ? 0.16 : 0.12) : 0.24;
      cam.targetYaw += dt * (baseSpin + spinBoost);
    }

    // 帧率无关指数阻尼（无论 30Hz / 60Hz / 120Hz ProMotion 均保持分毫不差的电影运镜节奏）
    const damp = (speed) => (dt <= 0 ? 1 : (1 - Math.exp(-speed * dt)));
    const camSpeed = giftOpened ? 3.8 : 5.2;
    cam.yaw += (cam.targetYaw - cam.yaw) * damp(4.5);
    cam.pitch += (cam.targetPitch - cam.pitch) * damp(4.2);
    cam.dist += (cam.targetDist - cam.dist) * damp(camSpeed);
    cam.lookY += (cam.targetLookY - cam.lookY) * damp(camSpeed);
    cam.ndcShiftX += (cam.targetNdcShiftX - cam.ndcShiftX) * damp(4.2);
    extraBokeh += (targetExtraBokeh - extraBokeh) * damp(5.6);

    if (pulseAge < 2.8) pulseAge += dt;
    const energy = music.tickEnergy();

    let hasDyn = false;
    for (let i = 0; i < DYN_MAX; i++) {
      if (dynLife[i] > 0.008) {
        hasDyn = true;
        break;
      }
    }

    const aspect = canvas.width / Math.max(1, canvas.height);
    const proj = makePerspective(0.76, aspect, 0.2, 80.0, cam.ndcShiftX);
    const eyeX = Math.sin(cam.yaw) * Math.cos(cam.pitch) * cam.dist;
    const eyeY = Math.sin(cam.pitch) * cam.dist + cam.lookY;
    const eyeZ = Math.cos(cam.yaw) * Math.cos(cam.pitch) * cam.dist;
    const view = makeLookAt([eyeX, eyeY, eyeZ], [0, cam.lookY, 0], [0, 1, 0]);

    // Pass 1: 纯黑丝绒夜空、地面粉雾柔光与星爆流动星云极光底幕
    gl.disable(gl.BLEND);
    gl.useProgram(bgProg);
    bindAttr(bufBg, bgLoc.aPos, 2);
    gl.uniform1f(bgLoc.uTime, t);
    gl.uniform1f(bgLoc.uTreeXNorm, 0.5 + cam.ndcShiftX * 0.5);
    gl.uniform1f(bgLoc.uGlowStrength, giftOpened ? (0.35 + 0.65 * writeProgress) : 0.42);
    gl.uniform1f(bgLoc.uExplodeGlow, treeExplode);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    // 绑定双形态顶点属性
    gl.useProgram(treeProg);
    bindAttr(bufPos, treeLoc.aPos, 3);
    bindAttr(bufBoxPos, treeLoc.aBoxPos, 3);
    bindAttr(bufBoxRole, treeLoc.aBoxRole, 1);
    bindAttr(bufKind, treeLoc.aKind, 1);
    bindAttr(bufSeed, treeLoc.aSeed, 1);
    bindAttr(bufSize, treeLoc.aSize, 1);
    bindAttr(bufParam, treeLoc.aParam, 1);

    gl.uniform1f(treeLoc.uTime, t);
    gl.uniform1f(treeLoc.uBoxOpen, boxOpen);
    gl.uniform1f(treeLoc.uBoxScatter, boxScatter);
    gl.uniform1f(treeLoc.uFloorReveal, floorReveal);
    gl.uniform1f(treeLoc.uWriteProgress, writeProgress);
    gl.uniform1f(treeLoc.uHeartReveal, heartReveal);
    gl.uniform1f(treeLoc.uExplodeCharge, explodeCharge);
    gl.uniform1f(treeLoc.uTreeExplode, treeExplode);
    gl.uniform1f(treeLoc.uExtraBokeh, extraBokeh);
    gl.uniform1f(treeLoc.uAudioEnergy, energy);
    gl.uniform1f(treeLoc.uPixelRatio, pixelRatio);
    gl.uniform1f(treeLoc.uFocusDist, cam.dist);
    gl.uniform3fv(treeLoc.uPulsePos, pulsePos);
    gl.uniform1f(treeLoc.uPulseAge, pulseAge);
    gl.uniformMatrix4fv(treeLoc.uProj, false, proj);
    gl.uniformMatrix4fv(treeLoc.uView, false, view);

    // Pass 2: 暗玫瑰紫粉深层体积衬底 / 超大礼盒丝绒内盒（仅绘制前 VOL_COUNT 颗体积粒子，零冗余顶点开销）
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform1f(treeLoc.uPassMode, 0.0);
    gl.drawArrays(gl.POINTS, 0, VOL_COUNT);

    // Pass 3: 发光粒子层（仅绘制 VOL_COUNT 之后的辉光粒子，GPU 顶点负载直降 50%）
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.uniform1f(treeLoc.uPassMode, 1.0);
    gl.drawArrays(gl.POINTS, VOL_COUNT, PARTICLE_COUNT - VOL_COUNT);

    // Pass 4: 动态彗星流光画笔、心形双笔尖与交互星尘
    if (hasDyn) {
      gl.useProgram(dynProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufDynPos);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, dynPos);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufDynCol);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, dynCol);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufDynLife);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, dynLife);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufDynSize);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, dynSize);

      bindAttr(bufDynPos, dynLoc.aPos, 3);
      bindAttr(bufDynCol, dynLoc.aColor, 3);
      bindAttr(bufDynLife, dynLoc.aLife, 1);
      bindAttr(bufDynSize, dynLoc.aSize, 1);

      gl.uniformMatrix4fv(dynLoc.uProj, false, proj);
      gl.uniformMatrix4fv(dynLoc.uView, false, view);
      gl.uniform1f(dynLoc.uPixelRatio, pixelRatio);
      gl.drawArrays(gl.POINTS, 0, DYN_MAX);
    }

    // Pass 5: 树上回忆照片 3D 同步投影（自动挂树转一圈 -> 星爆舒展略微放大漂浮）
    updatePhotoCards(proj, view, t, Math.max(0, elapsed), treeExplode);

    if (scheduleNext) window.requestAnimationFrame(renderFrame);
  }

  window.requestAnimationFrame(renderFrame);
})();
