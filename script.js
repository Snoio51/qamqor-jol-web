const I18N = {
  ru: {
    pageTitle: 'Qamqor Jol — Социальная помощь в Казахстане',
    fontBtn: 'A+ Крупный текст',
    contrastBtn: 'Контраст',
    heroTitle: 'Понятный маршрут социальной помощи для людей 50+',
    heroSubtitle: 'Выберите тему или напишите свой вопрос простыми словами. Помощник задаст по одному уточняющему вопросу и подскажет шаги, документы и куда обратиться.',
    chatTitle: 'Помощник Qamqor Jol',
    resetBtn: 'Начать заново',
    privacyNote: 'Не пишите в чат ИИН, номер телефона и точный домашний адрес.',
    placeholder: 'Напишите ваш вопрос, например: как оформить пенсию...',
    sendBtn: 'Отправить',
    sendingBtn: 'Думаю...',
    retryBtn: 'Повторить',
    errorText: 'Не удалось получить ответ от сервера. Попробуйте ещё раз или позвоните по номеру 1414.',
    footerInfo: 'Справочный помощник Qamqor Jol не является государственным органом и не собирает личные данные. Официальная консультация: 1414, egov.kz, ЦОН.',
    botLabel: 'Qamqor Jol',
    userLabel: 'Вы',
    greeting: 'Здравствуйте! Я помогу составить простой маршрут получения социальной помощи в Казахстане.\n\nС какой темой вам нужно разобраться?',
    topicPromptPrefix: 'Мне нужна помощь по теме: ',
    topics: [
      { label: 'Пенсия и выплаты', query: 'Пенсия и пенсионные выплаты' },
      { label: 'Пособия и АСП', query: 'Государственные пособия и АСП' },
      { label: 'Инвалидность и ТСР', query: 'Инвалидность и средства реабилитации' },
      { label: 'Жильё и очередь', query: 'Постановка в очередь на жильё' },
      { label: 'Потеря работы', query: 'Помощь при потере работы и занятость' },
      { label: 'Семья и опека', query: 'Помощь семьям и опекунам' }
    ],
    quickReplies: [
      'Для себя',
      'Для близкого человека',
      'Есть eGov / ЭЦП',
      'Нет eGov, пойду в ЦОН'
    ]
  },
  kz: {
    pageTitle: 'Qamqor Jol — Қазақстандағы әлеуметтік көмек',
    fontBtn: 'A+ Мәтінді үлкейту',
    contrastBtn: 'Жоғары контраст',
    heroTitle: '50+ жастағы азаматтарға әлеуметтік көмектің түсінікті бағыты',
    heroSubtitle: 'Тақырыпты таңдаңыз немесе сұрағыңызды қарапайым сөзбен жазыңыз. Көмекші бір-бірден нақтылау сұрағын қойып, қадамдарды, құжаттарды және қайда бару керегін көрсетеді.',
    chatTitle: 'Qamqor Jol көмекшісі',
    resetBtn: 'Қайта бастау',
    privacyNote: 'Чатқа ЖСН (ИИН), телефон нөмірін және нақты мекенжайды жазбаңыз.',
    placeholder: 'Сұрағыңызды жазыңыз, мысалы: зейнетақыны қалай рәсімдейді...',
    sendBtn: 'Жіберу',
    sendingBtn: 'Жауап дайындалуда...',
    retryBtn: 'Қайталау',
    errorText: 'Серверден жауап алу мүмкін болмады. Қайта көріңіз немесе 1414 нөміріне хабарласыңыз.',
    footerInfo: 'Qamqor Jol анықтамалық көмекшісі мемлекеттік орган емес және жеке деректерді жинамайды. Ресми кеңес: 1414, egov.kz, ХҚКО (ЦОН).',
    botLabel: 'Qamqor Jol',
    userLabel: 'Сіз',
    greeting: 'Сәлеметсіз бе! Қазақстанда әлеуметтік көмек алудың қарапайым бағытын құруға көмектесемін.\n\nҚандай тақырып бойынша көмек керек?',
    topicPromptPrefix: 'Маған мына тақырып бойынша көмек керек: ',
    topics: [
      { label: 'Зейнетақы және төлемдер', query: 'Зейнетақы және зейнетақы төлемдері' },
      { label: 'Жәрдемақы және АӘК', query: 'Мемлекеттік жәрдемақылар және АӘК' },
      { label: 'Мүгедектік және ОҚ', query: 'Мүгедектік және оңалту құралдары' },
      { label: 'Тұрғын үй кезегі', query: 'Тұрғын үй кезегіне тұру' },
      { label: 'Жұмыссыздық және жұмыс', query: 'Жұмыстан айырылғандағы көмек және жұмыспен қамту' },
      { label: 'Отбасы және қамқорлық', query: 'Отбасыларға және қамқоршыларға көмек' }
    ],
    quickReplies: [
      'Өзім үшін',
      'Жақын адамым үшін',
      'eGov / ЭЦҚ бар',
      'eGov жоқ, ХҚКО-ға барамын'
    ]
  }
};

const state = {
  lang: 'ru',
  messages: [],
  isLoading: false,
  lastFailedPayload: null
};

const els = {
  btnKz: document.getElementById('btn-kz'),
  btnRu: document.getElementById('btn-ru'),
  btnFont: document.getElementById('btn-font'),
  btnContrast: document.getElementById('btn-contrast'),
  heroTitle: document.getElementById('hero-title'),
  heroSubtitle: document.getElementById('hero-subtitle'),
  topics: document.getElementById('topics'),
  chatTitle: document.getElementById('chat-title'),
  btnReset: document.getElementById('btn-reset'),
  privacyNote: document.getElementById('privacy-note'),
  messages: document.getElementById('messages'),
  quickReplies: document.getElementById('quick-replies'),
  errorBanner: document.getElementById('error-banner'),
  errorText: document.getElementById('error-text'),
  btnRetry: document.getElementById('btn-retry'),
  form: document.getElementById('chat-form'),
  input: document.getElementById('user-input'),
  btnSend: document.getElementById('btn-send'),
  footerInfo: document.getElementById('footer-info')
};

function getApiBaseUrl() {
  const raw = window.QAMQOR_CONFIG && typeof window.QAMQOR_CONFIG.API_URL === 'string'
    ? window.QAMQOR_CONFIG.API_URL.trim()
    : '';
  return raw.replace(/\/+$/, '');
}

function applyTranslations() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang === 'kz' ? 'kk' : 'ru';
  document.title = t.pageTitle;

  els.btnKz.classList.toggle('active', state.lang === 'kz');
  els.btnRu.classList.toggle('active', state.lang === 'ru');

  els.btnFont.textContent = t.fontBtn;
  els.btnContrast.textContent = t.contrastBtn;
  els.heroTitle.textContent = t.heroTitle;
  els.heroSubtitle.textContent = t.heroSubtitle;
  els.chatTitle.textContent = t.chatTitle;
  els.btnReset.textContent = t.resetBtn;
  els.privacyNote.textContent = t.privacyNote;
  els.input.placeholder = t.placeholder;
  els.btnSend.textContent = state.isLoading ? t.sendingBtn : t.sendBtn;
  els.errorText.textContent = t.errorText;
  els.btnRetry.textContent = t.retryBtn;
  els.footerInfo.textContent = t.footerInfo;

  renderTopics();
  renderQuickReplies();
  renderMessages();
}

function renderTopics() {
  const t = I18N[state.lang];
  els.topics.innerHTML = '';

  t.topics.forEach((topic) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'topic-btn';
    btn.textContent = topic.label;
    btn.addEventListener('click', () => {
      sendUserMessage(`${t.topicPromptPrefix}${topic.query}`);
    });
    els.topics.appendChild(btn);
  });
}

function renderQuickReplies() {
  const t = I18N[state.lang];
  els.quickReplies.innerHTML = '';

  t.quickReplies.forEach((text) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quick-btn';
    btn.textContent = text;
    btn.addEventListener('click', () => {
      sendUserMessage(text);
    });
    els.quickReplies.appendChild(btn);
  });
}

function renderMessages() {
  const t = I18N[state.lang];
  els.messages.innerHTML = '';

  const greetingEl = document.createElement('div');
  greetingEl.className = 'msg bot';
  const greetingRole = document.createElement('span');
  greetingRole.className = 'msg-role';
  greetingRole.textContent = t.botLabel;
  greetingEl.appendChild(greetingRole);
  greetingEl.appendChild(document.createTextNode(t.greeting));
  els.messages.appendChild(greetingEl);

  state.messages.forEach((msg) => {
    const item = document.createElement('div');
    item.className = `msg ${msg.role === 'assistant' ? 'bot' : 'user'}`;

    const roleLabel = document.createElement('span');
    roleLabel.className = 'msg-role';
    roleLabel.textContent = msg.role === 'assistant' ? t.botLabel : t.userLabel;

    item.appendChild(roleLabel);
    item.appendChild(document.createTextNode(msg.content));
    els.messages.appendChild(item);
  });

  els.messages.scrollTop = els.messages.scrollHeight;
}

function setError(visible) {
  els.errorBanner.classList.toggle('visible', Boolean(visible));
}

function setLoading(loading) {
  state.isLoading = loading;
  const t = I18N[state.lang];
  els.btnSend.disabled = loading;
  els.input.disabled = loading;
  els.btnSend.textContent = loading ? t.sendingBtn : t.sendBtn;
}

async function requestChatReply(payload) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    throw new Error('API_URL is not configured in config.js');
  }

  const response = await fetch(`${baseUrl}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  if (!data || typeof data.reply !== 'string' || !data.reply.trim()) {
    throw new Error('Empty reply');
  }

  return data.reply.trim();
}

async function sendUserMessage(rawText, isRetry = false) {
  if (state.isLoading) return;

  setError(false);

  if (!isRetry) {
    const text = String(rawText || '').trim();
    if (!text) return;

    state.messages.push({ role: 'user', content: text });
    els.input.value = '';
    renderMessages();
  }

  const payload = {
    language: state.lang,
    messages: state.messages
  };

  setLoading(true);
  try {
    const reply = await requestChatReply(payload);
    state.lastFailedPayload = null;
    state.messages.push({ role: 'assistant', content: reply });
    renderMessages();
  } catch (err) {
    console.error('Chat error:', err);
    state.lastFailedPayload = payload;
    setError(true);
  } finally {
    setLoading(false);
    els.input.focus();
  }
}

function resetChat() {
  state.messages = [];
  state.lastFailedPayload = null;
  setError(false);
  renderMessages();
  els.input.focus();
}

els.btnKz.addEventListener('click', () => {
  state.lang = 'kz';
  applyTranslations();
});

els.btnRu.addEventListener('click', () => {
  state.lang = 'ru';
  applyTranslations();
});

els.btnFont.addEventListener('click', () => {
  const enabled = document.body.classList.toggle('large-text');
  els.btnFont.setAttribute('aria-pressed', String(enabled));
});

els.btnContrast.addEventListener('click', () => {
  const enabled = document.body.classList.toggle('high-contrast');
  els.btnContrast.setAttribute('aria-pressed', String(enabled));
});

els.btnReset.addEventListener('click', resetChat);

els.btnRetry.addEventListener('click', () => {
  if (state.lastFailedPayload) {
    sendUserMessage(null, true);
  }
});

els.form.addEventListener('submit', (event) => {
  event.preventDefault();
  sendUserMessage(els.input.value, false);
});

applyTranslations();
