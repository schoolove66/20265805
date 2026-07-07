// 뼈를 위한 노력 - Core Game Logic

// 1. Food Dataset (calcium values in mg per 100g, Unsplash real photo URLs)
const foodDataset = [
  {
    id: "seaweed",
    name: "미역 (건조)",
    calcium: 959,
    img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&q=80",
    desc: "바다의 채소 미역은 멸치만큼 칼슘이 매우 풍부한 뼈 건강의 최고 동반자입니다."
  },
  {
    id: "anchovy",
    name: "멸치",
    calcium: 902,
    img: "https://images.unsplash.com/photo-1626200419199-391ae4be7a40?w=400&q=80",
    desc: "칼슘하면 가장 먼저 생각나는 음식! 통째로 먹어 칼슘 흡수율도 뛰어납니다."
  },
  {
    id: "cheese",
    name: "치즈 (체다)",
    calcium: 800,
    img: "https://images.unsplash.com/photo-1486299267070-8382e214434b?w=400&q=80",
    desc: "치즈는 우유보다 칼슘이 약 7배 이상 농축되어 있는 고농축 칼슘 공급원입니다."
  },
  {
    id: "tofu",
    name: "두부",
    calcium: 350,
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
    desc: "식물성 단백질뿐만 아니라 칼슘도 아주 풍부하여 근육과 뼈 건강에 동시에 좋습니다."
  },
  {
    id: "almond",
    name: "아몬드",
    calcium: 264,
    img: "https://images.unsplash.com/photo-1508061253366-f7da158b6d96?w=400&q=80",
    desc: "견과류 중 칼슘 함유량이 매우 높은 편으로, 뼈를 보호하고 세포 건강을 돕습니다."
  },
  {
    id: "spinach",
    name: "시금치",
    calcium: 130,
    img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=80",
    desc: "비타민과 철분, 칼슘이 골고루 들어있는 영양 가득 초록 잎채소입니다."
  },
  {
    id: "yogurt",
    name: "요거트",
    calcium: 120,
    img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80",
    desc: "유산균과 함께 칼슘이 가득 들어있어 성장기 어린이 뼈 발달에 최고입니다."
  },
  {
    id: "milk",
    name: "우유",
    calcium: 110,
    img: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80",
    desc: "가장 대중적인 칼슘 음식! 흡수가 잘 되는 유당과 단백질이 함유되어 있습니다."
  },
  {
    id: "oyster",
    name: "굴",
    calcium: 84,
    img: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=400&q=80",
    desc: "바다의 인삼 굴에는 칼슘과 함께 아연도 풍부하여 면역과 뼈 성장에 좋습니다."
  },
  {
    id: "egg",
    name: "계란",
    calcium: 50,
    img: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&q=80",
    desc: "완전식품 계란은 뼈 성장을 돕는 비타민 D와 양질의 단백질을 공급합니다."
  },
  {
    id: "broccoli",
    name: "브로콜리",
    calcium: 47,
    img: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=400&q=80",
    desc: "비타민 C가 풍부하며 칼슘도 함께 섭취할 수 있어 뼈 형성을 적극 돕습니다."
  },
  {
    id: "chicken",
    name: "닭가슴살",
    calcium: 15,
    img: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=80",
    desc: "단백질은 최고지만 칼슘 함량은 낮으므로 뼈 건강을 위해 야채와 곁들여야 합니다."
  },
  {
    id: "pork",
    name: "삼겹살",
    calcium: 10,
    img: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&q=80",
    desc: "맛있는 고기지만 칼슘이 매우 적으므로 쌈 채소와 함께 드세요!"
  },
  {
    id: "apple",
    name: "사과",
    calcium: 6,
    img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&q=80",
    desc: "비타민과 식이섬유가 풍부해 건강에 좋지만, 칼슘 함량 자체는 매우 적은 과일입니다."
  }
];

// 2. Health Trivia Dataset
const triviaQuestions = [
  {
    q: "뼈를 구성하는 가장 대표적인 핵심 영양소로, 부족하면 골다공증 등이 생길 수 있는 영양소는?",
    a: ["칼슘", "철분", "나트륨", "지방"],
    correctIndex: 0
  },
  {
    q: "칼슘의 체내 흡수를 돕고, 뼈를 단단하게 만드는 데 꼭 필요한 영양소로 햇빛을 받으면 합성되는 것은?",
    a: ["비타민 D", "비타민 C", "비타민 A", "비타민 B"],
    correctIndex: 0
  },
  {
    q: "우리 몸에 존재하는 칼슘의 전체 양 중 뼈와 치아에 들어 있는 칼슘의 비율은?",
    a: ["약 99%", "약 50%", "약 10%", "약 30%"],
    correctIndex: 0
  },
  {
    q: "뼈 속 칼슘을 빼내어 오줌으로 배출하게 만들며, 뼈를 약하게 만드는 해로운 음료는?",
    a: ["탄산음료 (콜라 등)", "보리차", "흰우유", "생수"],
    correctIndex: 0
  },
  {
    q: "뼈와 근육을 단단하게 다지기 위해 가장 권장되는 건강한 습관은?",
    a: ["낮에 30분씩 걷거나 뛰며 햇빛 쬐기", "하루 종일 컴퓨터나 스마트폰 하기", "매일 밤 라면 같은 짠 야식 먹기", "어두운 방에서 잠 안 자고 누워있기"],
    correctIndex: 0
  },
  {
    q: "근육을 만들고 뼈의 지지대를 튼튼하게 유지하는 데 있어 꼭 섭취해야 할 주 영양소는?",
    a: ["단백질", "설탕", "포화지방", "밀가루"],
    correctIndex: 0
  }
];

// 3. SVG Designs for Bone Evolution Stages
const boneSVGs = {
  stage0: `
    <svg viewBox="0 0 160 160" width="100%" height="100%">
      <ellipse cx="80" cy="140" rx="30" ry="6" fill="rgba(255,255,255,0.08)" />
      <!-- Bone Joints (Thin, pale slate) -->
      <circle cx="68" cy="40" r="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
      <circle cx="92" cy="40" r="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
      <circle cx="68" cy="120" r="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
      <circle cx="92" cy="120" r="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
      <!-- Bone Body (Thin) -->
      <rect x="74" y="40" width="12" height="80" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
      <!-- Cracks (Fragile) -->
      <path d="M 76 65 L 84 72 L 78 80" stroke="#ef4444" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M 82 95 L 77 102" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round" fill="none"/>
      <!-- Face -->
      <circle cx="75" cy="55" r="1.5" fill="#64748b"/>
      <circle cx="85" cy="55" r="1.5" fill="#64748b"/>
      <path d="M 77 62 Q 80 59 83 62" stroke="#64748b" stroke-width="1.5" stroke-linecap="round" fill="none"/>
    </svg>
  `,
  stage1: `
    <svg viewBox="0 0 160 160" width="100%" height="100%">
      <ellipse cx="80" cy="140" rx="40" ry="8" fill="rgba(255,255,255,0.12)" />
      <!-- Bone Joints (Healthy white) -->
      <circle cx="65" cy="40" r="13" fill="#ffffff" stroke="#334155" stroke-width="4"/>
      <circle cx="95" cy="40" r="13" fill="#ffffff" stroke="#334155" stroke-width="4"/>
      <circle cx="65" cy="120" r="13" fill="#ffffff" stroke="#334155" stroke-width="4"/>
      <circle cx="95" cy="120" r="13" fill="#ffffff" stroke="#334155" stroke-width="4"/>
      <!-- Bone Body -->
      <rect x="70" y="40" width="20" height="80" fill="#ffffff" stroke="#334155" stroke-width="4"/>
      <!-- Highlights -->
      <rect x="73" y="45" width="4" height="70" fill="#f1f5f9" rx="2"/>
      <circle cx="62" cy="35" r="4" fill="#ffffff"/>
      <!-- Face -->
      <circle cx="74" cy="55" r="2.5" fill="#334155"/>
      <circle cx="86" cy="55" r="2.5" fill="#334155"/>
      <path d="M 76 63 Q 80 67 84 63" stroke="#334155" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>
  `,
  stage2: `
    <svg viewBox="0 0 160 160" width="100%" height="100%">
      <ellipse cx="80" cy="140" rx="52" ry="10" fill="rgba(255,255,255,0.18)" />
      <!-- Left Muscle -->
      <path d="M 45 45 Q 12 80 45 115 L 70 110 Q 52 80 70 50 Z" fill="#ff2a5f" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 36 65 Q 24 80 36 95" stroke="#ff85a1" stroke-width="3" stroke-linecap="round" fill="none"/>
      <!-- Right Muscle -->
      <path d="M 115 45 Q 148 80 115 115 L 90 110 Q 108 80 90 50 Z" fill="#ff2a5f" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 124 65 Q 136 80 124 95" stroke="#ff85a1" stroke-width="3" stroke-linecap="round" fill="none"/>
      
      <!-- Bone Joints -->
      <circle cx="65" cy="40" r="14" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
      <circle cx="95" cy="40" r="14" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
      <circle cx="65" cy="120" r="14" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
      <circle cx="95" cy="120" r="14" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
      <!-- Bone Body -->
      <rect x="69" y="38" width="22" height="84" fill="#ffffff" stroke="#1e293b" stroke-width="4" rx="2"/>
      <!-- Face -->
      <rect x="70" y="52" width="20" height="5" fill="#1e293b" rx="1"/>
      <path d="M 75 64 Q 80 67 85 64" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>
  `,
  stage3: `
    <svg viewBox="0 0 160 160" width="100%" height="100%">
      <defs>
        <radialGradient id="gold-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff003c" stop-opacity="0.6"/>
          <stop offset="50%" stop-color="#00f3ff" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#0f0f1b" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="80" cy="80" r="75" fill="url(#gold-glow)"/>
      <ellipse cx="80" cy="142" rx="60" ry="12" fill="rgba(0, 243, 255, 0.3)" filter="blur(4px)" />
      
      <!-- Left Muscle (Huge with cyan outline highlights) -->
      <path d="M 40 40 Q 0 80 40 120 L 70 112 Q 48 80 70 48 Z" fill="#ff003c" stroke="#0f172a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 30 60 Q 12 80 30 100" stroke="#ff7ea0" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M 45 55 Q 32 80 45 105" stroke="#00f3ff" stroke-width="2.5" stroke-linecap="round" fill="none"/>

      <!-- Right Muscle -->
      <path d="M 120 40 Q 160 80 120 120 L 90 112 Q 112 80 90 48 Z" fill="#ff003c" stroke="#0f172a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 130 60 Q 148 80 130 100" stroke="#ff7ea0" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M 115 55 Q 128 80 115 105" stroke="#00f3ff" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      
      <!-- Bone Joints (Neon Cyan Stroke) -->
      <circle cx="65" cy="40" r="16" fill="#ffffff" stroke="#00f3ff" stroke-width="4"/>
      <circle cx="95" cy="40" r="16" fill="#ffffff" stroke="#00f3ff" stroke-width="4"/>
      <circle cx="65" cy="120" r="16" fill="#ffffff" stroke="#00f3ff" stroke-width="4"/>
      <circle cx="95" cy="120" r="16" fill="#ffffff" stroke="#00f3ff" stroke-width="4"/>
      <!-- Bone Body -->
      <rect x="68" y="36" width="24" height="88" fill="#ffffff" stroke="#00f3ff" stroke-width="4" rx="3"/>
      
      <!-- Golden Crown -->
      <polygon points="65,22 80,6 95,22 88,30 72,30" fill="#ffbe0b" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="80" cy="14" r="3.5" fill="#ff003c"/>
      <circle cx="70" cy="24" r="2.5" fill="#00f3ff"/>
      <circle cx="90" cy="24" r="2.5" fill="#39ff14"/>

      <!-- Glowing Sunglasses -->
      <rect x="67" y="52" width="26" height="7" fill="#00f3ff" stroke="#0f172a" stroke-width="2" rx="1"/>
      <line x1="68" y1="55" x2="92" y2="55" stroke="#ffffff" stroke-width="1.5"/>
      <path d="M 75 66 Q 80 70 85 66" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>
  `
};

// 4. Sound Effects Synthesizer (Web Audio API)
const soundEffects = {
  ctx: null,
  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    // Resume context if suspended (browser security autoplays)
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  },
  playCorrect() {
    this.init();
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    const now = ctx.currentTime;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.exponentialRampToValueAtTime(1046.50, now + 0.12); // C6
    
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);
    
    osc.start(now);
    osc.stop(now + 0.18);
  },
  playWrong() {
    this.init();
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    const now = ctx.currentTime;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.linearRampToValueAtTime(90, now + 0.22);
    
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
    
    osc.start(now);
    osc.stop(now + 0.25);
  },
  playGameOver() {
    this.init();
    const ctx = this.ctx;
    const now = ctx.currentTime;
    
    const freqs = [329.63, 261.63, 220.00]; // Descending E4 -> C4 -> A3
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      osc.frequency.exponentialRampToValueAtTime(f * 0.4, now + idx * 0.08 + 0.4);
      
      gain.gain.setValueAtTime(0.1, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.5);
      
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.5);
    });
  },
  playShield() {
    this.init();
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    const now = ctx.currentTime;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, now); // D5
    osc.frequency.setValueAtTime(698.46, now + 0.06); // F5
    osc.frequency.setValueAtTime(880.00, now + 0.12); // A5
    osc.frequency.exponentialRampToValueAtTime(1760.00, now + 0.22); // A6
    
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);
    
    osc.start(now);
    osc.stop(now + 0.28);
  },
  playStageUp() {
    this.init();
    const ctx = this.ctx;
    const now = ctx.currentTime;
    
    const freqs = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99]; // Major arpeggio
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.06);
      osc.frequency.exponentialRampToValueAtTime(f * 1.2, now + idx * 0.06 + 0.25);
      
      gain.gain.setValueAtTime(0.12, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.35);
      
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.35);
    });
  }
};

// 5. Rain Particle System for Game Over Screen
const rainEffect = {
  canvas: null,
  ctx: null,
  animationId: null,
  drops: [],
  initialized: false,
  
  init() {
    this.canvas = document.getElementById('rain-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.initialized = true;
  },
  
  resize() {
    if (this.canvas) {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }
  },
  
  start() {
    if (!this.initialized) this.init();
    this.canvas.style.display = 'block';
    
    this.drops = [];
    const maxDrops = 140;
    for (let i = 0; i < maxDrops; i++) {
      this.drops.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height - this.canvas.height,
        len: Math.random() * 25 + 8,
        speed: Math.random() * 8 + 4,
        opacity: Math.random() * 0.25 + 0.08
      });
    }
    
    const draw = () => {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      
      for (let i = 0; i < this.drops.length; i++) {
        const d = this.drops[i];
        this.ctx.strokeStyle = `rgba(165, 185, 220, ${d.opacity})`;
        this.ctx.lineWidth = 1.2;
        this.ctx.beginPath();
        this.ctx.moveTo(d.x, d.y);
        this.ctx.lineTo(d.x + d.speed * 0.05, d.y + d.len);
        this.ctx.stroke();
        
        d.y += d.speed;
        d.x += d.speed * 0.05;
        
        if (d.y > this.canvas.height) {
          d.y = -d.len;
          d.x = Math.random() * this.canvas.width;
          d.speed = Math.random() * 8 + 4;
        }
      }
      this.animationId = requestAnimationFrame(draw);
    };
    
    draw();
  },
  
  stop() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    if (this.canvas) {
      this.canvas.style.display = 'none';
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
};

// 6. Game State Manager
const game = {
  // Elements
  screens: {
    start: document.getElementById('start-screen'),
    game: document.getElementById('game-screen'),
    mini: document.getElementById('minigame-screen'),
    trivia: document.getElementById('trivia-screen'),
    gameover: document.getElementById('gameover-screen')
  },
  
  score: 0,
  round: 1,
  shield: 0,
  boneStage: 0, // 0, 1, 2, 3
  
  // Game state vars
  timer: {
    duration: 5000, // 5 seconds
    timeLeft: 0,
    startTime: null,
    animationId: null
  },
  
  currentLeftFood: null,
  currentRightFood: null,
  
  // Active questions/states
  miniGameFoods: [],
  currentTrivia: null,
  
  // Particle intervals
  particleInterval: null,
  
  init() {
    // Bind buttons
    document.getElementById('btn-start').addEventListener('click', () => this.startGame());
    document.getElementById('btn-restart').addEventListener('click', () => this.startGame());
    document.getElementById('btn-submit-order').addEventListener('click', () => this.submitMiniGameOrder());
    
    // Bind food card clicks
    document.getElementById('food-left').addEventListener('click', () => this.selectFoodCard(0));
    document.getElementById('food-right').addEventListener('click', () => this.selectFoodCard(1));
    
    // Render static calcium data table in game over panel
    this.renderCalciumTable();
  },
  
  switchScreen(screenName) {
    // Hide all screens
    Object.values(this.screens).forEach(scr => {
      scr.classList.remove('active');
    });
    
    // Show designated screen
    this.screens[screenName].classList.add('active');
    
    // Adjust backgrounds based on screen
    if (screenName === 'gameover') {
      rainEffect.start();
    } else {
      rainEffect.stop();
    }
  },
  
  startGame() {
    // Reset state
    this.score = 0;
    this.round = 1;
    this.shield = 0;
    this.boneStage = 0;
    
    // Reset audio context
    soundEffects.init();
    
    // Reset UI
    this.updateStats();
    this.updateBoneAvatar();
    this.stopSparkling();
    
    // Move to game screen
    this.switchScreen('game');
    
    // Start rounds loop
    this.runRound();
  },
  
  updateStats() {
    document.getElementById('txt-round').textContent = this.round;
    document.getElementById('txt-score').textContent = this.score;
    document.getElementById('txt-shield').textContent = `🛡️ ${this.shield}`;
    
    document.getElementById('txt-mini-score').textContent = this.score;
    document.getElementById('txt-trivia-shield').textContent = `🛡️ ${this.shield}`;
  },
  
  updateBoneAvatar() {
    const prevStage = this.boneStage;
    
    // Calculate new stage based on 10 point increments
    this.boneStage = Math.min(3, Math.floor(this.score / 10));
    
    // UI stage labels
    const stageBadge = document.getElementById('txt-bone-stage');
    const boneAvatar = document.getElementById('bone-avatar');
    
    let stageLabel = "";
    let svgContent = "";
    
    switch (this.boneStage) {
      case 0:
        stageLabel = "🦴 뼈 성장 단계: 0단계 (초보 칼슘뼈)";
        svgContent = boneSVGs.stage0;
        boneAvatar.className = "stage-0";
        this.stopSparkling();
        break;
      case 1:
        stageLabel = "🦴 뼈 성장 단계: 1단계 (튼튼하고 곧은 뼈)";
        svgContent = boneSVGs.stage1;
        boneAvatar.className = "stage-1";
        this.stopSparkling();
        break;
      case 2:
        stageLabel = "💪 뼈 성장 단계: 2단계 (근육 붙은 건강한 뼈)";
        svgContent = boneSVGs.stage2;
        boneAvatar.className = "stage-2";
        this.stopSparkling();
        break;
      case 3:
        stageLabel = "👑 뼈 성장 단계: 3단계 (초인적인 전설의 뼈)";
        svgContent = boneSVGs.stage3;
        boneAvatar.className = "stage-3";
        this.startSparkling();
        break;
    }
    
    stageBadge.textContent = stageLabel;
    boneAvatar.innerHTML = svgContent;
    
    // If upgraded, play level up fan fare
    if (this.boneStage > prevStage) {
      soundEffects.playStageUp();
      this.triggerStageUpEffect();
    }
  },
  
  triggerStageUpEffect() {
    const avatarWrapper = document.getElementById('avatar-wrapper');
    avatarWrapper.style.transition = 'none';
    avatarWrapper.style.transform = 'scale(1.25)';
    // Glow effect filter
    avatarWrapper.style.filter = 'drop-shadow(0 0 25px #00f3ff)';
    
    setTimeout(() => {
      avatarWrapper.style.transition = 'transform 0.5s ease, filter 0.5s ease';
      avatarWrapper.style.transform = 'scale(1)';
      avatarWrapper.style.filter = 'none';
    }, 500);
  },
  
  triggerCorrectGlow() {
    const boneAvatar = document.getElementById('bone-avatar');
    boneAvatar.style.transition = 'transform 0.1s ease, filter 0.1s ease';
    boneAvatar.style.transform = 'scale(1.1)';
    boneAvatar.style.filter = 'drop-shadow(0 0 20px #39ff14)';
    
    setTimeout(() => {
      boneAvatar.style.transition = 'transform 0.4s ease, filter 0.4s ease';
      boneAvatar.style.transform = 'scale(1)';
      boneAvatar.style.filter = '';
    }, 250);
  },
  
  startSparkling() {
    this.stopSparkling();
    const container = document.getElementById('sparkle-particles');
    this.particleInterval = setInterval(() => {
      const star = document.createElement('div');
      star.className = 'star-particle';
      star.style.left = Math.random() * 80 + 10 + '%';
      star.style.bottom = '10%';
      star.style.animationDuration = Math.random() * 0.8 + 0.8 + 's';
      star.style.backgroundColor = Math.random() > 0.5 ? '#00f3ff' : '#ffbe0b';
      container.appendChild(star);
      
      setTimeout(() => {
        star.remove();
      }, 1500);
    }, 150);
  },
  
  stopSparkling() {
    if (this.particleInterval) {
      clearInterval(this.particleInterval);
      this.particleInterval = null;
    }
    const container = document.getElementById('sparkle-particles');
    if (container) container.innerHTML = '';
  },
  
  runRound() {
    this.updateStats();
    
    // Check round to choose game screens
    // 5th round, 10th round, etc. -> Reordering Mini Game
    if (this.round > 0 && this.round % 5 === 0) {
      this.startMiniGame();
    }
    // 3rd round, 8th round, etc. -> Bonus Health Trivia
    else if (this.round % 5 === 3) {
      this.startHealthTrivia();
    }
    // Otherwise -> Normal Calcium Comparison
    else {
      this.startCalciumComparison();
    }
  },
  
  // --- A. Calcium Comparison Phase ---
  startCalciumComparison() {
    this.switchScreen('game');
    
    // Pick two random distinct foods
    const idxA = Math.floor(Math.random() * foodDataset.length);
    let idxB = Math.floor(Math.random() * foodDataset.length);
    while (idxA === idxB) {
      idxB = Math.floor(Math.random() * foodDataset.length);
    }
    
    this.currentLeftFood = foodDataset[idxA];
    this.currentRightFood = foodDataset[idxB];
    
    // Render images and names
    document.getElementById('img-food-left').src = this.currentLeftFood.img;
    document.getElementById('name-food-left').textContent = this.currentLeftFood.name;
    
    document.getElementById('img-food-right').src = this.currentRightFood.img;
    document.getElementById('name-food-right').textContent = this.currentRightFood.name;
    
    // Remove past difficulty badge if any
    const comparisonVS = document.querySelector('.comparison-vs');
    comparisonVS.innerHTML = "VS";
    comparisonVS.className = "comparison-vs";
    
    // Calculate difficulty
    const diff = Math.abs(this.currentLeftFood.calcium - this.currentRightFood.calcium);
    const maxVal = Math.max(this.currentLeftFood.calcium, this.currentRightFood.calcium);
    
    // High difficulty if difference is small (< 100mg or < 25%)
    const isHighDifficulty = (diff <= 100) || (diff / maxVal < 0.25);
    if (isHighDifficulty) {
      comparisonVS.innerHTML = "難";
      comparisonVS.classList.add('bonus-difficulty');
      // Style helper inside JS to color badge yellow
      comparisonVS.style.backgroundColor = 'var(--warning-color)';
      comparisonVS.style.color = '#000';
    } else {
      comparisonVS.style.backgroundColor = 'var(--primary-color)';
      comparisonVS.style.color = '#fff';
    }
    
    // Start countdown timer
    this.startTimer();
  },
  
  startTimer() {
    this.stopTimer();
    
    const timerBar = document.getElementById('timer-bar');
    timerBar.style.width = '100%';
    timerBar.style.backgroundColor = 'var(--accent-color)';
    
    this.timer.timeLeft = this.timer.duration;
    this.timer.startTime = performance.now();
    
    const update = (time) => {
      const elapsed = time - this.timer.startTime;
      this.timer.timeLeft = Math.max(0, this.timer.duration - elapsed);
      
      const ratio = this.timer.timeLeft / this.timer.duration;
      timerBar.style.width = `${ratio * 100}%`;
      
      // Turn red when running out of time
      if (ratio < 0.35) {
        timerBar.style.backgroundColor = 'var(--danger-color)';
      }
      
      if (this.timer.timeLeft > 0) {
        this.timer.animationId = requestAnimationFrame(update);
      } else {
        // Timer Expired -> Timeout Wrong Answer
        this.handleIncorrectAnswer(true);
      }
    };
    
    this.timer.animationId = requestAnimationFrame(update);
  },
  
  stopTimer() {
    if (this.timer.animationId) {
      cancelAnimationFrame(this.timer.animationId);
      this.timer.animationId = null;
    }
  },
  
  selectFoodCard(selectedIdx) {
    this.stopTimer();
    
    const higherFood = (this.currentLeftFood.calcium > this.currentRightFood.calcium) 
      ? this.currentLeftFood 
      : this.currentRightFood;
      
    const chosenFood = (selectedIdx === 0) ? this.currentLeftFood : this.currentRightFood;
    
    if (chosenFood.id === higherFood.id) {
      // Calculate points to add
      const diff = Math.abs(this.currentLeftFood.calcium - this.currentRightFood.calcium);
      const maxVal = Math.max(this.currentLeftFood.calcium, this.currentRightFood.calcium);
      const isHighDifficulty = (diff <= 100) || (diff / maxVal < 0.25);
      const points = isHighDifficulty ? 2 : 1;
      
      this.handleCorrectAnswer(points);
    } else {
      this.handleIncorrectAnswer(false);
    }
  },
  
  handleCorrectAnswer(points) {
    soundEffects.playCorrect();
    this.score += points;
    
    // Glowing Animation on mascot
    this.triggerCorrectGlow();
    this.updateBoneAvatar();
    
    // Display feedback overlay
    this.showFeedback({
      icon: '✔️',
      title: '정답입니다!',
      points: `+${points}점 획득`,
      mode: 'correct-glow'
    });
    
    setTimeout(() => {
      this.hideFeedback();
      this.round++;
      this.runRound();
    }, 1500);
  },
  
  handleIncorrectAnswer(isTimeout = false) {
    soundEffects.playWrong();
    
    // Determine target foods details
    const higherFood = (this.currentLeftFood.calcium > this.currentRightFood.calcium)
      ? this.currentLeftFood
      : this.currentRightFood;
    const lowerFood = (this.currentLeftFood.calcium <= this.currentRightFood.calcium)
      ? this.currentLeftFood
      : this.currentRightFood;
      
    let feedbackTitle = isTimeout ? '시간 초과!' : '틀렸습니다!';
    let subtitleMsg = `${higherFood.name}(${higherFood.calcium}mg) > ${lowerFood.name}(${lowerFood.calcium}mg)`;
    
    if (this.shield > 0) {
      // Consume extra chance
      this.shield--;
      this.showFeedback({
        icon: '🛡️',
        title: feedbackTitle,
        points: '기회(방패)를 소비하여 점수가 리셋되지 않았습니다!',
        mode: 'shield-glow'
      });
      
      setTimeout(() => {
        this.hideFeedback();
        this.round++;
        this.runRound();
      }, 2000);
    } else {
      // Score resets, end game!
      this.showFeedback({
        icon: '💥',
        title: feedbackTitle,
        points: `칼슘 수치: ${subtitleMsg}<br>점수가 전체 리셋됩니다!`,
        mode: 'wrong-glow'
      });
      
      setTimeout(() => {
        this.hideFeedback();
        this.score = 0;
        this.updateStats();
        this.endGame();
      }, 2000);
    }
  },
  
  // --- B. Mini-Game Phase ---
  startMiniGame() {
    this.switchScreen('mini');
    
    // Select 3 random foods from dataset
    const foods = [];
    const pool = [...foodDataset];
    for (let i = 0; i < 3; i++) {
      const randIdx = Math.floor(Math.random() * pool.length);
      foods.push(pool.splice(randIdx, 1)[0]);
    }
    
    this.miniGameFoods = foods;
    this.renderMiniGameCards();
  },
  
  renderMiniGameCards() {
    const container = document.getElementById('reorder-container');
    container.innerHTML = '';
    
    this.miniGameFoods.forEach((food, idx) => {
      const item = document.createElement('div');
      item.className = 'reorder-item';
      item.innerHTML = `
        <div class="reorder-index">${idx + 1}</div>
        <div class="reorder-img-wrapper">
          <img src="${food.img}" alt="${food.name}">
        </div>
        <div class="reorder-name">${food.name}</div>
        <div class="reorder-controls">
          <button class="btn-arrow" onclick="game.shiftMiniGameItem(${idx}, -1)">▲</button>
          <button class="btn-arrow" onclick="game.shiftMiniGameItem(${idx}, 1)">▼</button>
        </div>
      `;
      container.appendChild(item);
    });
  },
  
  shiftMiniGameItem(idx, direction) {
    const newIdx = idx + direction;
    if (newIdx < 0 || newIdx >= this.miniGameFoods.length) return;
    
    // Swap items in memory
    const temp = this.miniGameFoods[idx];
    this.miniGameFoods[idx] = this.miniGameFoods[newIdx];
    this.miniGameFoods[newIdx] = temp;
    
    // Sound beep
    soundEffects.init();
    const osc = soundEffects.ctx.createOscillator();
    const gain = soundEffects.ctx.createGain();
    osc.connect(gain);
    gain.connect(soundEffects.ctx.destination);
    osc.frequency.setValueAtTime(440, soundEffects.ctx.currentTime);
    gain.gain.setValueAtTime(0.05, soundEffects.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, soundEffects.ctx.currentTime + 0.1);
    osc.start();
    osc.stop(soundEffects.ctx.currentTime + 0.1);
    
    // Re-render
    this.renderMiniGameCards();
  },
  
  submitMiniGameOrder() {
    // Check if sorted ascending by calcium
    let correct = true;
    for (let i = 0; i < this.miniGameFoods.length - 1; i++) {
      if (this.miniGameFoods[i].calcium > this.miniGameFoods[i+1].calcium) {
        correct = false;
        break;
      }
    }
    
    if (correct) {
      soundEffects.playCorrect();
      this.score += 3; // +3 points reward
      this.updateBoneAvatar();
      
      this.showFeedback({
        icon: '⭐',
        title: '미니게임 완료!',
        points: '정확한 순서입니다! +3점 획득',
        mode: 'correct-glow'
      });
      
      setTimeout(() => {
        this.hideFeedback();
        this.round++;
        this.runRound();
      }, 2000);
    } else {
      soundEffects.playWrong();
      
      // Calculate correct order to display
      const correctOrderNames = [...this.miniGameFoods]
        .sort((a,b) => a.calcium - b.calcium)
        .map(f => `${f.name}(${f.calcium}mg)`)
        .join(' ➔ ');
        
      if (this.shield > 0) {
        this.shield--;
        this.showFeedback({
          icon: '🛡️',
          title: '정렬 실패!',
          points: `정답 순서: ${correctOrderNames}<br>방패를 소비해 점수가 보호되었습니다.`,
          mode: 'shield-glow'
        });
        
        setTimeout(() => {
          this.hideFeedback();
          this.round++;
          this.runRound();
        }, 2500);
      } else {
        this.showFeedback({
          icon: '💥',
          title: '정렬 실패!',
          points: `정답 순서: ${correctOrderNames}<br>점수가 전체 리셋됩니다!`,
          mode: 'wrong-glow'
        });
        
        setTimeout(() => {
          this.hideFeedback();
          this.score = 0;
          this.updateStats();
          this.endGame();
        }, 2500);
      }
    }
  },
  
  // --- C. Health Trivia Phase ---
  startHealthTrivia() {
    this.switchScreen('trivia');
    
    // Pick a random trivia question
    const qIdx = Math.floor(Math.random() * triviaQuestions.length);
    this.currentTrivia = triviaQuestions[qIdx];
    
    document.getElementById('trivia-question').textContent = this.currentTrivia.q;
    
    // Prepare answers: shuffle them but keep track of the correct one
    const originalAnswers = this.currentTrivia.a.map((ans, idx) => ({
      text: ans,
      isCorrect: idx === this.currentTrivia.correctIndex
    }));
    
    // Shuffle answers
    const shuffledAnswers = [...originalAnswers].sort(() => Math.random() - 0.5);
    
    const answersGrid = document.getElementById('trivia-answers');
    answersGrid.innerHTML = '';
    
    shuffledAnswers.forEach((ans) => {
      const btn = document.createElement('button');
      btn.className = 'btn-answer';
      btn.textContent = ans.text;
      btn.addEventListener('click', () => this.selectTriviaAnswer(ans.isCorrect));
      answersGrid.appendChild(btn);
    });
  },
  
  selectTriviaAnswer(isCorrect) {
    if (isCorrect) {
      soundEffects.playShield();
      this.shield++;
      this.updateStats();
      
      this.showFeedback({
        icon: '🛡️',
        title: '정답입니다!',
        points: '추가 기회(방패)를 1개 얻었습니다!',
        mode: 'shield-glow'
      });
    } else {
      soundEffects.playWrong();
      
      this.showFeedback({
        icon: '❌',
        title: '오답입니다!',
        points: '정답을 맞추지 못해 기회를 얻지 못했습니다.',
        mode: 'wrong-glow'
      });
    }
    
    setTimeout(() => {
      this.hideFeedback();
      this.round++;
      this.runRound();
    }, 2000);
  },
  
  // --- D. End Game / Statistics ---
  endGame() {
    soundEffects.playGameOver();
    
    document.getElementById('txt-final-score').textContent = `${this.score}점`;
    document.getElementById('txt-final-stage').textContent = `${this.boneStage}단계`;
    
    this.switchScreen('gameover');
  },
  
  renderCalciumTable() {
    const listBody = document.getElementById('calcium-info-list');
    listBody.innerHTML = '';
    
    // Sort food dataset descending by calcium for display
    const sortedDataset = [...foodDataset].sort((a,b) => b.calcium - a.calcium);
    
    sortedDataset.forEach(food => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td><strong>${food.name}</strong></td>
        <td><img class="table-img" src="${food.img}" alt="${food.name}"></td>
        <td><span class="highlight-cyan">${food.calcium} mg</span></td>
      `;
      listBody.appendChild(row);
    });
  },
  
  // --- Feedback Overlays ---
  showFeedback(options) {
    const overlay = document.getElementById('feedback-overlay');
    const content = document.getElementById('feedback-content');
    
    document.getElementById('feedback-icon').textContent = options.icon;
    document.getElementById('feedback-text').textContent = options.title;
    document.getElementById('feedback-score-added').innerHTML = options.points;
    
    // Remove previous modes
    overlay.className = 'feedback-overlay';
    overlay.classList.add('active', options.mode);
  },
  
  hideFeedback() {
    const overlay = document.getElementById('feedback-overlay');
    overlay.classList.remove('active');
  }
};

// Initialize game on window load
window.addEventListener('DOMContentLoaded', () => {
  game.init();
});
