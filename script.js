

const CONFIG = {
  friendName: 'Кристина',
  nickname: 'Солнышко',          
  age: 25,
  from: 'Твоя любовь',                  

  typingSpeed: 35,               
  typingJitter: 40,              

  secretWord: 'выпусти меня',    

  confettiColors: ['#15b015', '#3012b2', '#055848', '#d6a317', '#ffffff', '#d3421d'],

  starTitle: 'Ты нашла секрет! ⭐',
  starText: 'Ты самая лучшая подруга на свете.\nЯ безумно рада, что судьба свела нас вместе',

  flipDefault: 'Секретная шутка:\n[Лиза, выпусти меня]',

  couponTitle: '🎟 Купон на подарок',
  couponText: 'Один поход в кафе за мой счёт.\nДействует всегда, срок годности — наша дружба.',

  finalSecretTitle: 'Выпустила! 🗝',
  finalSecretText: 'Если ты это читаешь, значит, ты нашла самый далёкий секрет.\nСпасибо, что ты есть.\n',

  finalWish:
    'Кристина, тебе 25! Желаю, чтобы жизнь приносила только счастливые и радостные моменты.\n' +
    'Чтобы рядом всегда были люди, с которыми можно молчать, болтать и снова ждать кого-нибудь целый час.\n' +
    'Чтобы все твои планы сбывались, а лишние сомнения оставались за дверью.\n' +
    'Я очень тебя люблю и всегда рядом. 💙\n' +
    'Надеюсь, мы начнём видеться почаще (камень в мой огород).',
};

const PHOTOS = [
  {
    file: 'photo1.jpg',
    title: 'Наше почти первое фото...',
    text: 'Мы сидим и ждём битый час Вику и начинаем понимать, что мы те самые родственные души, да-да. Жаль, нет фотки того ключевого момента нашей дружбы, где мы играли в слепой бадминтон, а потом ты пыталась выбраться из моего дома.',
    secret: 'Побег из дома: попытка №1 😄',
  },
  { file: 'photo2.jpg',  title: 'Просто мы и мало времени', text: 'Прям целая миссия невыполнима, но я считаю, что мы справились по максимуму. У нас было всего 1,5 дня побыть вместе, но мы сделали это время максимально насыщенным. Так сказать, впихнули невпихуемое.' },
  { file: 'photo3.jpg',  title: 'Мой первый поход и сразу с тобой', text: 'Просто незабываемое время, особенно то, как мы ночью друг друга пугали, а дурдом по соседству добавил своих красок.' },
  { file: 'photo4.jpg',  title: 'Тот самый день', text: 'Я требую ещё такого времяпрепровождения.' },
  { file: 'photo5.jpg',  title: 'Приключение горных козликов', text: 'По-моему, это уже какая-то традиция: каждый раз ходить на Орлиные скалы.' },
  { file: 'photo6.jpg',  title: 'Трио', text: 'Лучшие кадры у нас всегда получаются случайно. Первый раз в гостях у тебя, готовим вкусные пельмени.' },
  { file: 'photo7.jpg',  title: 'Ночь, костёр, мы и дурдом', text: 'А ещё эта женщина, которая пыталась нас перепить.' },
  { file: 'photo8.jpg',  title: 'Лучшие подружки', text: 'Мы понимаем друг друга почти без слов.' },
  { file: 'photo9.jpg',  title: 'Смешной кадр', text: 'Я, ты и дядя Гена.' },
  { file: 'photo10.jpg', title: 'Самое важное', text: 'То, зачем ты действительно приезжаешь ко мне... Правильно, и это косички :)' },
  { file: 'photo11.jpg', title: 'Любофь', text: 'Ладно, 1,5 дня — это ещё много, у нас был и только один вечер...' },
  { file: 'photo12.jpg', title: 'Мы всегда красивые', text: 'Скромность — не наше. Красота — наше.' },
  { file: 'photo13.jpg', title: 'Проводы', text: 'Каждый раз хочется плакать.' },
  { file: 'photo14.jpg', title: 'Вдвоём лучше', text: 'Даже когда всё сложно, с тобой становится проще.' },
  { file: 'photo15.jpg', title: 'Твои глаза', text: 'Такие чистые, как небо...' },
  { file: 'photo16.jpg', title: 'Киновечер', text: 'Самый короткий в моей жизни :)' },
  { file: 'photo17.jpg', title: 'Дурачимся', text: 'Если мы вдвоём, то серьёзность уходит курить куда подальше.' },
  { file: 'photo18.jpg', title: 'Особенный день', text: 'Напитываемся этими девичьими слезами, чтобы выйти замуж.' },
  { file: 'photo19.jpg', title: 'Море, солнце, два ствола', text: 'А на море белый песок... (что-то там)... Буду очень-очень скучать, буду о тебе вспоминать.' },
  { file: 'photo20.jpg', title: 'Всё только начинается', text: 'У нас впереди ещё столько кадров, историй и поводов для смеха. Мы почти знаменитая картина.' },
  { file: 'photo21.jpg', title: 'Хе-хе', text: 'Танец в тот день был просто шикарен.' },
  { file: 'photo22.jpg', title: 'Кристина в мусоре', text: 'Шучу, всего лишь кучи барахла.' },
  { file: 'photo23.jpg', title: 'Мы бандито, гангстерито', text: 'Оу ес.' },
  { file: 'photo24.jpg', title: 'Ыыы', text: '«А ты зачем улыбаешься? Лиц же не видно».' },
  { file: 'photo25.jpg', title: 'Мы маленькие дети, нам хочется гулять', text: 'У нас было всё общее: интересы, помада, краска для волос...' },
  { file: 'photo26.jpg', title: 'Молодость', text: 'А сейчас вы уже такие большие...' },
  { file: 'photo27.jpg', title: 'Нас фоткал маньяк', text: 'Который уносил мусор домой и махал нам из окна...' },
  { file: 'photo28.jpg', title: 'Макияж — наше всё', text: 'Мы просто прекрасны.' },
  { file: 'photo29.jpg', title: 'Путешествие', text: 'Жаль, было мало времени.' },
  { file: 'photo30.jpg', title: '«Смотри, я в дупле»', text: 'Ничего интереснее вы уже не увидите.' },
];

const $ = (id) => document.getElementById(id);

function setText(id, text) {
  const el = $(id);
  if (el) el.textContent = text;
}

const music = $('music');
const soundBtn = $('soundBtn');

setText('heroTitle', `${CONFIG.friendName}, тебе ${CONFIG.age}!`);
setText('heroSub', 'Я собрала для тебя нашу маленькую историю. Листай и читай.');
setText('finalTitle', `С днём рождения, ${CONFIG.nickname}!`);
setText('cakeAge', CONFIG.age);
setText('fromLine', `С любовью, ${CONFIG.from}`);

function burst(opts = {}) {
  if (typeof confetti !== 'function') return;
  try {
    confetti(Object.assign({
      particleCount: 90, spread: 80, origin: { y: 0.6 },
      colors: CONFIG.confettiColors, scalar: 1.05,
    }, opts));
  } catch (err) {
    console.warn('Конфетти не сработало:', err);
  }
}

function fireworks(seconds = 4) {
  const end = Date.now() + seconds * 1000;
  const timer = setInterval(() => {
    if (Date.now() > end) return clearInterval(timer);
    burst({ particleCount: 60, spread: 360, startVelocity: 30, ticks: 70,
            origin: { x: Math.random(), y: Math.random() * 0.5 } });
  }, 250);
}


function balloons(count = 14) {
  const colors = ['#9cc8ff', '#b7a6ff', '#9fe3d5', '#e3c46f', '#cfe0ff'];
  for (let i = 0; i < count; i++) {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.style.left = Math.random() * 90 + 'vw';
    b.style.background = colors[i % colors.length];
    b.style.animationDuration = 4 + Math.random() * 3 + 's';
    b.style.animationDelay = Math.random() * 0.8 + 's';
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 9000);
  }
}

function rain(count = 36) {
  const items = ['💙', '💜', '🤍', '⭐', '✨'];
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.className = 'fall';
    s.textContent = items[Math.floor(Math.random() * items.length)];
    s.style.left = Math.random() * 100 + 'vw';
    s.style.fontSize = 18 + Math.random() * 20 + 'px';
    s.style.animationDuration = 3 + Math.random() * 3 + 's';
    s.style.animationDelay = Math.random() * 1.5 + 's';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 8000);
  }
}

function typeText(typedEl, text, onDone) {
  if (!typedEl) return;
  typedEl.textContent = '';
  let i = 0;
  function step() {
    if (i < text.length) {
      const ch = text[i++];
      typedEl.textContent += ch;
      let pause = CONFIG.typingSpeed + Math.random() * CONFIG.typingJitter;
      if ('.!?…'.includes(ch)) pause += 250;
      else if (',;:'.includes(ch)) pause += 100;
      setTimeout(step, pause);
    } else if (onDone) {
      onDone();
    }
  }
  step();
}

const modal = $('modal');
const modalBox = modal ? modal.querySelector('.modal-box') : null;

function showModal(title, text, isCoupon = false) {
  if (!modal) { alert(title + '\n\n' + text); return; }
  setText('modalTitle', title);
  if (modalBox) modalBox.classList.toggle('coupon', isCoupon);
  modal.classList.add('show');
  const p = $('modalText');
  if (isCoupon) { if (p) p.textContent = text; } else { typeText(p, text); }
  burst({ particleCount: 70, origin: { y: 0.5 } });
}

function closeModal() { if (modal) modal.classList.remove('show'); }

if ($('modalClose')) $('modalClose').addEventListener('click', closeModal);
if (modal) {
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
}

(function makeSparkles() {
  const box = $('sparkles');
  if (!box) return;
  for (let i = 0; i < 40; i++) {
    const s = document.createElement('span');
    s.className = 'spark';
    s.textContent = Math.random() > 0.5 ? '✦' : '✧';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.fontSize = 8 + Math.random() * 14 + 'px';
    s.style.animationDelay = Math.random() * 3 + 's';
    s.style.animationDuration = 2.5 + Math.random() * 3 + 's';
    box.appendChild(s);
  }
})();

const timeline = $('timeline');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const item = entry.target;
    item.classList.add('visible');
    const typed = item.querySelector('.typed');
    const cursor = item.querySelector('.cursor');
    setTimeout(() => {
      typeText(typed, item.dataset.text, () => cursor.classList.add('done'));
    }, 500);
    observer.unobserve(item);
  });
}, { threshold: 0.3 });

let lastCard = null, clickCount = 0, resetTimer = null;

if (timeline) {
  PHOTOS.forEach((p, index) => {
    const item = document.createElement('article');
    item.className = 'item ' + (index % 2 === 0 ? 'from-left' : 'from-right');
    item.dataset.text = p.text;

    item.innerHTML = `
      <div class="photo-card">
        <div class="card-inner">
          <div class="face front"><img src="photos/${p.file}" alt=""></div>
          <div class="face back"><span></span></div>
        </div>
      </div>
      <div class="caption-box">
        <h3></h3>
        <p class="wish"><span class="typed"></span><span class="cursor">|</span></p>
      </div>`;

    item.querySelector('h3').textContent = p.title;
    item.querySelector('img').alt = p.title;
    item.querySelector('.back span').textContent = p.secret || CONFIG.flipDefault;

    const img = item.querySelector('img');
    img.addEventListener('error', () => {
      img.style.display = 'none';
      item.querySelector('.front').setAttribute('data-missing', `Не найдено: photos/${p.file}`);
    });


    const card = item.querySelector('.photo-card');
    card.addEventListener('click', (e) => {
      if (card.classList.contains('flipped')) { card.classList.remove('flipped'); return; }

      clickCount = (lastCard === card) ? clickCount + 1 : 1;
      lastCard = card;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => { clickCount = 0; lastCard = null; }, 2000);

      burst({
        particleCount: 35, spread: 60,
        origin: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight },
      });

      if (clickCount >= 5) {
        card.classList.add('flipped');
        burst({ particleCount: 120, spread: 100 });
        clickCount = 0;
      }
    });

    timeline.appendChild(item);
    observer.observe(item);
  });
}

const giftBox = $('giftBox');
if (giftBox) {
  giftBox.addEventListener('click', () => {
    giftBox.classList.add('open');

    try {
      if (music) {
        const playing = music.play();
        if (playing && playing.catch) playing.catch(() => {});
      }
    } catch (err) { /* музыка не критична */ }

    burst({ particleCount: 160, spread: 110, origin: { y: 0.55 } });
    balloons();

    setTimeout(() => {
      const gift = $('gift');
      if (gift) gift.classList.add('hide');
      document.body.classList.remove('locked');
      if ($('story')) $('story').classList.add('show');
      if (soundBtn) soundBtn.classList.add('show');
      if ($('star')) $('star').classList.add('show');
      setTimeout(() => { if (gift) gift.remove(); }, 1100);
    }, 2200);
  }, { once: true });
}

if (soundBtn && music) {
  soundBtn.addEventListener('click', () => {
    if (music.paused) {
      const playing = music.play();
      if (playing && playing.catch) playing.catch(() => {});
      soundBtn.textContent = '🔊';
    } else {
      music.pause();
      soundBtn.textContent = '🔇';
    }
  });
}

let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? window.scrollY / max : 0;
    const h = 190 + progress * 90;
    document.documentElement.style.setProperty('--h1', h);
    document.documentElement.style.setProperty('--h2', h + 35);
    ticking = false;
  });
});


let blown = false;

function blowCandle() {
  if (blown) return;
  blown = true;

  const candle = $('candle');
  if (candle) {
    candle.classList.add('out');
    const flame = candle.querySelector('.flame');
    if (flame) flame.style.display = 'none';
  }
  const hint = $('blowHint');
  if (hint) hint.classList.add('gone');

  fireworks(4);
  balloons(10);

  const wish = $('finalWish');
  if (wish) {
    wish.classList.add('show');
    setTimeout(() => {
      typeText(wish.querySelector('.typed'), CONFIG.finalWish,
        () => wish.querySelector('.cursor').classList.add('done'));
    }, 900);
  }
}

function finalSecret() {
  showModal(CONFIG.finalSecretTitle, CONFIG.finalSecretText);
  fireworks(3);
}

document.addEventListener('click', (e) => {
  const t = e.target;
  if (!(t instanceof Element)) return;
  if (t.closest('#modal')) return;

  if (t.closest('#star'))        { showModal(CONFIG.starTitle, CONFIG.starText); return; }            // секрет №1
  if (t.closest('#secretKey'))   { finalSecret(); return; }                                            // секрет №5 (телефон)
  if (t.closest('.name-click'))  { rain(); return; }                                                   // секрет №3
  if (t.closest('#candle'))      { blowCandle(); return; }                                             // задуть свечу
  if (t.closest('#cake'))        { showModal(CONFIG.couponTitle, CONFIG.couponText, true); return; }   // секрет №4
});

let typedBuffer = '';
document.addEventListener('keydown', (e) => {
  if (e.key.length !== 1) return;
  typedBuffer = (typedBuffer + e.key.toLowerCase()).slice(-CONFIG.secretWord.length);
  if (typedBuffer === CONFIG.secretWord.toLowerCase()) {
    typedBuffer = '';
    finalSecret();
  }
});