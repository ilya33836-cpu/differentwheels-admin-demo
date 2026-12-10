const STORE_KEY = "differentwheels-admin-demo-v1";

const initialServices = [
  ["Замена масла в двигателе автомобиля", 350, "ТО и жидкости"],
  ["Замена масла в АКПП", 3500, "ТО и жидкости"],
  ["ТО (техническое обслуживание), комплекс", 3500, "ТО и жидкости"],
  ["Диагностика автомобиля по 43 параметрам", 600, "Диагностика"],
  ["Диагностический осмотр автомобиля", 350, "Диагностика"],
  ["Ремонт генератора", 1500, "Двигатель и трансмиссия"],
  ["Регулировка клапанов ВАЗ 8 клапанов", 999, "Двигатель и трансмиссия"],
  ["Ремонт головки блока цилиндров ГБЦ (иномарка)", 10000, "Двигатель и трансмиссия"],
  ["Замена двигателя на иномарке", 15000, "Двигатель и трансмиссия"],
  ["Замена прокладки ГБЦ ВАЗ 8 кл.", 6000, "Двигатель и трансмиссия"],
  ["Замена ремня ГРМ на ВАЗ", 1800, "Двигатель и трансмиссия"],
  ["Замена ремня ГРМ на иномарке", 4500, "Двигатель и трансмиссия"],
  ["Замена АКПП", 10000, "Двигатель и трансмиссия"],
  ["Замена сцепления", 7000, "Двигатель и трансмиссия"],
  ["Очистка радиатора печки, основного радиатора и двигателя без снятия", 2500, "Двигатель и трансмиссия"],
  ["Замена сайлентблоков задней балки", 2000, "Подвеска и рулевое"],
  ["Замена передней стойки амортизатора ВАЗ (переднеприводные)", 1500, "Подвеска и рулевое"],
  ["Восстановление давления в стойках амортизатора ВАЗ 2108–2190", 500, "Подвеска и рулевое"],
  ["Замена сайлентблока на снятом рычаге", 550, "Подвеска и рулевое"],
  ["Замена сайлентблока переднего рычага", 1500, "Подвеска и рулевое"],
  ["Замена сальника переднего привода", 1500, "Подвеска и рулевое"],
  ["Замена пыльника ШРУСа", 1500, "Подвеска и рулевое"],
  ["Замена рулевого наконечника", 500, "Подвеска и рулевое"],
  ["Замена шаровой опоры", 1100, "Подвеска и рулевое"],
  ["Замена стоек стабилизатора (косточек)", 550, "Подвеска и рулевое"],
  ["Замена подшипника ступицы", 1400, "Подвеска и рулевое"],
  ["Замена задних тормозных колодок (барабанные), 2 колеса", 1100, "Тормоза"],
  ["Замена тормозных колодок на одно колесо", 350, "Тормоза"],
  ["Замена гофры глушителя", 2000, "Выхлоп"],
  ["Удаление катализатора (без демонтажа)", 1000, "Выхлоп"],
  ["Ремонт глушителей", 1500, "Выхлоп"],
  ["Ремонт и обслуживание квадроциклов BRP", 3000, "Прочее"],
  ["Помощь в приобретении запчастей", 300, "Прочее"],
].map(([name, price, category], index) => ({ id: `svc-${index + 1}`, name, price, category, active: true }));

const initialKnowledge = [
  { id: "kb-address", title: "Адрес мастерской", group: "Контакты", content: "г. Павлово, Трудовая улица, 1Г. В профиле сообщества также указано: Ждановский микрорайон, Павлово.", source: "Профиль и обложка VK" },
  { id: "kb-phone", title: "Телефоны", group: "Контакты", content: "+7 (910) 877-99-30 — основной номер. +7 (999) 136-26-98 указан на обложке сообщества.", source: "Обложка и профиль VK" },
  { id: "kb-hours", title: "График работы", group: "Режим работы", content: "На обложке: пн–пт 10:00–20:00, сб–вс выходной. В другой публикации указано ежедневно с 10:00 до 20:00. Информация расходится — перед визитом уточнить у мастерской.", source: "Есть расхождение в публикациях VK" },
  { id: "kb-estimate", title: "Осмотр и смета", group: "Приём автомобиля", content: "По публикации мастерской: сначала осмотр около часа, затем список работ, запчастей и смета. Конкретное время осмотра нужно согласовать.", source: "Описание сообщества VK" },
  { id: "kb-reports", title: "Отчёт о ремонте", group: "Как проходит ремонт", content: "Мастерская пишет о фото- и видеоотчётах, показе старых и новых деталей и объяснении работ простым языком.", source: "Описание сообщества VK" },
  { id: "kb-warranty", title: "Гарантия", group: "Условия", content: "В описании сообщества заявлена гарантия 6 месяцев при соблюдении правил эксплуатации. Подробные условия следует уточнить у мастерской.", source: "Описание сообщества VK" },
  { id: "kb-services", title: "Основные направления", group: "Услуги", content: "ТО, диагностика двигателя и ходовой, подвеска, тормоза, двигатель и КПП, охлаждение, выхлоп, сварочные работы, заказ запчастей и сезонный шиномонтаж. Для ряда направлений цены в опубликованном прайсе отсутствуют.", source: "Профиль и прайс VK" },
];

const initialConversations = [
  {
    id: "dlg-demo-1", name: "Алексей", phone: "+7 (900) 000-00-01 · демо", channel: "Telegram", status: "ai", unread: true, time: "14:07", preview: "А записаться можно?",
    messages: [
      { role: "assistant", text: "Здравствуйте! Подскажу услуги, опубликованные цены и адрес. Это демонстрационный диалог.", time: "14:05" },
      { role: "user", text: "Сколько стоит поменять передние колодки на Kia Rio?", time: "14:06" },
      { role: "assistant", text: "В прайсе указана замена колодок на одно колесо — 350 ₽. Для двух передних колёс работа обойдётся от 700 ₽. Стоимость деталей в карточке не указана.", time: "14:06" },
      { role: "user", text: "А записаться можно?", time: "14:07" },
      { role: "assistant", text: "Это пример ответа. Чтобы договориться о времени, свяжитесь с мастером по телефону +7 (910) 877-99-30.", time: "14:07" },
    ],
  },
  {
    id: "dlg-demo-2", name: "Ирина", phone: "+7 (900) 000-00-02 · демо", channel: "Telegram", status: "ai", unread: false, time: "13:42", preview: "До скольки вы работаете в воскресенье?",
    messages: [
      { role: "user", text: "До скольки вы работаете в воскресенье?", time: "13:41" },
      { role: "assistant", text: "В опубликованных материалах есть разночтение: на обложке указаны выходные, а в отдельной публикации — работа ежедневно до 20:00. Пожалуйста, уточните график у мастера перед поездкой.", time: "13:42" },
    ],
  },
  {
    id: "dlg-demo-3", name: "Денис", phone: "+7 (900) 000-00-03 · демо", channel: "Telegram", status: "operator", unread: false, time: "12:18", preview: "Можно записаться на субботу?",
    messages: [
      { role: "user", text: "Нужно поменять ремень ГРМ на Hyundai Solaris. Сколько стоит?", time: "12:16" },
      { role: "assistant", text: "В прайсе замена ремня ГРМ на иномарке указана от 4 500 ₽. Стоимость комплекта и дополнительных работ уточняется отдельно.", time: "12:17" },
      { role: "user", text: "Можно записаться на субботу?", time: "12:18" },
      { role: "system", text: "Диалог взят сотрудником — демо", time: "12:18" },
    ],
  },
];

const defaultData = () => ({
  requests: [],
  conversations: structuredClone(initialConversations),
  services: structuredClone(initialServices),
  product: { id: "product-hubs", name: "Усиленные нерегулируемые ступицы Нива 4×4, 24 шлица", price: 10000 },
  knowledge: structuredClone(initialKnowledge),
  assistant: {
    enabled: true,
    name: "Помощник мастерской",
    greeting: "Здравствуйте! Подскажу услуги и опубликованные цены, отвечу на общие вопросы об автомобиле и помогу оставить демонстрационную заявку.",
    tone: "Дружелюбно и по делу",
    rules: "Факты и цены бери из базы знаний. Не придумывай стоимость и сроки. Если цена не опубликована — скажи об этом и предложи уточнить у мастера. Не ставь диагноз удалённо. При проблемах с тормозами или рулевым управлением советуй не продолжать движение и обратиться к специалисту.",
    messages: [{ role: "assistant", text: "Здравствуйте! Здесь можно проверить ответы по прайсу и информации из сообщества. Это локальная демонстрация базы, а не обращение к живой ИИ-модели.", time: "Сейчас" }],
  },
  profile: {
    name: "Автомастерская «Разные колёса»",
    city: "Павлово",
    address: "г. Павлово, ул. Трудовая, 1Г",
    phone: "+7 (910) 877-99-30",
    phone2: "+7 (999) 136-26-98",
    hours: { mon: ["10:00", "20:00"], tue: ["10:00", "20:00"], wed: ["10:00", "20:00"], thu: ["10:00", "20:00"], fri: ["10:00", "20:00"], sat: ["", ""], sun: ["", ""] },
    hoursNote: "На обложке VK: будни 10:00–20:00, выходные закрыто. В отдельной публикации указано ежедневно 10:00–20:00. График требует подтверждения.",
  },
});

const data = loadData();
const ui = { page: "overview", requestFilter: "all", requestSearch: "", dialogFilter: "all", dialogSearch: "", activeConversationId: "dlg-demo-1", mobileConversationOpen: false, serviceSearch: "", serviceCategory: "Все", knowledgeSearch: "", toastTimer: 0, mobileMenu: false };
const icons = {
  overview: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
  dialogs: '<svg viewBox="0 0 24 24"><path d="M4 5.5A3.5 3.5 0 0 1 7.5 2h10A3.5 3.5 0 0 1 21 5.5v7a3.5 3.5 0 0 1-3.5 3.5H10l-5 4v-4.8A3.5 3.5 0 0 1 4 12.5v-7Z"/><path d="M8 7h9M8 11h6"/></svg>',
  requests: '<svg viewBox="0 0 24 24"><path d="M8 3h8l4 4v14H4V3h4Z"/><path d="M14 3v5h5M8 13h8M8 17h6"/></svg>',
  services: '<svg viewBox="0 0 24 24"><path d="M3 8.5 12 4l9 4.5-9 4.5-9-4.5Z"/><path d="M3 8.5v7L12 20l9-4.5v-7M12 13v7M8 6l9 4.5"/></svg>',
  knowledge: '<svg viewBox="0 0 24 24"><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H20v17H7.5A2.5 2.5 0 0 0 5 21.5v-17Z"/><path d="M5 5h12M9 8h7M9 12h7M5 19a2.5 2.5 0 0 1 2.5-2.5H20"/></svg>',
  assistant: '<svg viewBox="0 0 24 24"><path d="M12 3a7 7 0 0 0-4 12.75V20l4-2 4 2v-4.25A7 7 0 0 0 12 3Z"/><path d="m10 11 1.4 1.4L14.5 9"/></svg>',
  profile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0M19 4v4M17 6h4"/></svg>',
  external: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/></svg>',
  reset: '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>',
  add: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  edit: '<svg viewBox="0 0 24 24"><path d="m14 5 5 5M4 20l4.3-.9L19 8.4a2.1 2.1 0 0 0-3-3L5.3 16.1 4 20Z"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M5 7l1 14h12l1-14M9 7V4h6v3"/></svg>',
  warning: '<svg viewBox="0 0 24 24"><path d="m12 3 10 18H2L12 3Z"/><path d="M12 9v5M12 17.5v.1"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22.5v-17Z"/><path d="M4 6h13M8 9h8M8 13h8"/></svg>',
  car: '<svg viewBox="0 0 24 24"><path d="m5 11 1.5-5h11l1.5 5M3 11h18v7H3zM6 18v2M18 18v2M6.5 14h.1M17.5 14h.1"/><path d="M6.5 6 5 4h14l-1.5 2"/></svg>',
  send: '<svg viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></svg>',
};

function loadData() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultData();
    const saved = JSON.parse(raw);
    const base = defaultData();
    return { ...base, ...saved, assistant: { ...base.assistant, ...saved.assistant }, profile: { ...base.profile, ...saved.profile, hours: { ...base.profile.hours, ...saved.profile?.hours } } };
  } catch { return defaultData(); }
}
function saveData() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); return true; }
  catch { toast("Браузер не смог сохранить изменения. Проверьте свободное место.", true); return false; }
}
function esc(value = "") { return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char])); }
function icon(name) { return icons[name] || ""; }
function rubles(value) { return `${Number(value || 0).toLocaleString("ru-RU")} ₽`; }
function norm(value) { return String(value || "").toLocaleLowerCase("ru").replaceAll("ё", "е").replace(/\s+/g, " ").trim(); }
function categories() { return ["Все", ...new Set(data.services.map(service => service.category))]; }
function requestStatusLabel(status) { return ({ new: "Новая", progress: "В работе", done: "Завершена" })[status] || "Новая"; }
function requestStatusClass(status) { return ({ new: "badge-new", progress: "badge-progress", done: "badge-done" })[status] || "badge-new"; }
function navCount() { return data.requests.filter(item => item.status === "new").length; }
function metaFor(page) {
  return ({
    overview: ["Обзор", "Ключевая информация и быстрые действия для демонстрации бота."],
    dialogs: ["Диалоги", "Примеры переписок клиентов с ИИ-администратором мастерской."],
    requests: ["Заявки", "Пробные обращения, чтобы показать, как мастер получает нужные сведения."],
    services: ["Услуги и цены", "Опубликованный прайс мастерской. Изменения ниже сохраняются только в вашем браузере."],
    knowledge: ["База знаний", "Факты из сообщества, на которые опирается демонстрационный ответчик."],
    assistant: ["ИИ-администратор", "Настройки и проверка ответов по локальной копии базы знаний."],
    profile: ["Профиль мастерской", "Контакты, адрес и рабочие часы из материалов сообщества."],
  })[page] || ["Обзор", ""];
}

function render() {
  const [title, subtitle] = metaFor(ui.page);
  document.getElementById("crumb-title").textContent = title;
  document.querySelectorAll("[data-page]").forEach(button => {
    if (button.classList.contains("nav-item")) {
      button.classList.toggle("is-active", button.dataset.page === ui.page);
      if (button.dataset.page === ui.page) button.setAttribute("aria-current", "page"); else button.removeAttribute("aria-current");
    }
  });
  document.querySelector('[data-count="requests"]').textContent = navCount();
  document.querySelector('[data-count="dialogs"]').textContent = data.conversations.filter(item => item.unread && item.status !== "done").length;
  const templates = { overview: overviewPage, dialogs: dialogsPage, requests: requestsPage, services: servicesPage, knowledge: knowledgePage, assistant: assistantPage, profile: profilePage };
  const pageContent = document.getElementById("page-content");
  pageContent.classList.toggle("page-wrap-dialogs", ui.page === "dialogs");
  pageContent.innerHTML = `${ui.page === "dialogs" ? "" : `<div class="page-heading"><div><h1>${esc(title)}</h1><p>${esc(subtitle)}</p></div>${pageActions()}</div>`}${templates[ui.page]()}`;
  document.querySelector(".sidebar").classList.toggle("is-open", ui.mobileMenu);
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", String(ui.mobileMenu));
  document.querySelector(".mobile-scrim").hidden = !ui.mobileMenu;
}

function pageActions() {
  if (ui.page === "overview") return `<div class="heading-actions"><button class="button button-secondary" data-action="export" type="button"><span class="button-icon">${icon("external")}</span>Скачать данные</button><button class="button" data-action="demo-request" type="button"><span class="button-icon">${icon("add")}</span>Добавить демо-заявку</button></div>`;
  if (ui.page === "requests") return `<div class="heading-actions"><button class="button" data-action="demo-request" type="button"><span class="button-icon">${icon("add")}</span>Добавить демо-заявку</button></div>`;
  if (ui.page === "services") return `<div class="heading-actions"><button class="button" data-action="add-service" type="button"><span class="button-icon">${icon("add")}</span>Добавить услугу</button></div>`;
  if (ui.page === "knowledge") return `<div class="heading-actions"><button class="button" data-action="add-knowledge" type="button"><span class="button-icon">${icon("add")}</span>Добавить факт</button></div>`;
  if (ui.page === "assistant") return `<div class="heading-actions"><span class="badge ${data.assistant.enabled ? "badge-done" : "badge-warning"}">${data.assistant.enabled ? "Демо включено" : "Пауза"}</span></div>`;
  if (ui.page === "profile") return `<div class="heading-actions"><a class="button button-secondary" href="https://vk.ru/differentwheels" target="_blank" rel="noreferrer"><span class="button-icon">${icon("external")}</span>Открыть источник VK</a></div>`;
  return "";
}

function overviewPage() {
  const newCount = navCount();
  const categoriesCount = categories().length - 1;
  return `
    <div class="notice">${icon("warning")}<div><strong>Открытая демо-панель.</strong> Здесь нет реальных клиентских обращений. Изменения сохраняются только в вашем браузере и не влияют на Telegram-бота.</div></div>
    <div class="metric-row" aria-label="Краткая статистика">
      <div class="metric"><div class="metric-top"><span>Новые обращения</span><span class="metric-icon">${icon("requests")}</span></div><div class="metric-value">${newCount}<small>в демо</small></div></div>
      <div class="metric"><div class="metric-top"><span>Позиции в прайсе</span><span class="metric-icon">${icon("services")}</span></div><div class="metric-value">${data.services.length + 1}<small>в каталоге</small></div></div>
      <div class="metric"><div class="metric-top"><span>Разделы прайса</span><span class="metric-icon">${icon("car")}</span></div><div class="metric-value">${categoriesCount}<small>категорий</small></div></div>
      <div class="metric"><div class="metric-top"><span>Факты в базе знаний</span><span class="metric-icon">${icon("knowledge")}</span></div><div class="metric-value">${data.knowledge.length}<small>записей</small></div></div>
    </div>
    <div class="overview-grid">
      <div class="surface-stack">
        <section class="surface">
          <div class="surface-header"><div><h2>Последние заявки</h2><p>Все обращения в этом браузере имеют демонстрационный статус.</p></div><button class="inline-link" type="button" data-page="requests">Все заявки ${icon("arrow")}</button></div>
          <div class="surface-body flush">${data.requests.length ? requestTable(data.requests.slice(0, 5), false) : emptyState("Пока нет заявок", "Добавьте пробное обращение, чтобы посмотреть карточку клиента и смену статусов.", "Добавить демо-заявку", "demo-request")}</div>
        </section>
        <section class="surface">
          <div class="surface-header"><div><h2>Проверить панель</h2><p>Переходы по разделам работают; данные не уходят на сервер.</p></div></div>
          <div class="surface-body"><div class="quick-actions">
            <button class="quick-action" data-page="services" type="button"><span class="metric-icon">${icon("services")}</span>Посмотреть услуги и цены</button>
            <button class="quick-action" data-page="assistant" type="button"><span class="metric-icon">${icon("assistant")}</span>Проверить ответ по базе</button>
            <button class="quick-action" data-page="knowledge" type="button"><span class="metric-icon">${icon("knowledge")}</span>Открыть базу знаний</button>
          </div></div>
        </section>
      </div>
      <div class="surface-stack">
        <section class="surface">
          <div class="surface-header"><div><h2>О мастерской</h2><p>Сводка из публикаций сообщества.</p></div></div>
          <div class="surface-body"><div class="facts-list">
            <div class="fact-row"><span class="fact-label">Адрес</span><span class="fact-value">${esc(data.profile.address)}</span></div>
            <div class="fact-row"><span class="fact-label">Телефон</span><span class="fact-value">${esc(data.profile.phone)}</span></div>
            <div class="fact-row"><span class="fact-label">График на обложке</span><span class="fact-value">Пн–пт, 10:00–20:00</span></div>
            <div class="fact-row"><span class="fact-label">ИИ-ответчик</span><span class="fact-value">${data.assistant.enabled ? "Демо включено" : "Приостановлен"}</span></div>
          </div><div class="inline-warning">В одной из публикаций указан ежедневный график. Часы в источниках расходятся — перед визитом их нужно уточнить.</div></div>
        </section>
        <section class="surface">
          <div class="surface-header"><div><h2>Канал связи</h2><p>Открытая демо-панель мастерской.</p></div></div>
          <div class="surface-body"><div class="facts-list">
            <div class="fact-row"><span class="fact-label">Telegram</span><span class="fact-value">Username бота не указан в материалах</span></div>
            <div class="fact-row"><span class="fact-label">Режим панели</span><span class="fact-value">Публичная демонстрация</span></div>
            <div class="fact-row"><span class="fact-label">Хранение</span><span class="fact-value">Только этот браузер</span></div>
          </div><div class="form-actions"><a class="button button-secondary button-small" href="https://vk.ru/differentwheels" target="_blank" rel="noreferrer">Открыть сообщество VK</a></div></div>
        </section>
      </div>
    </div>`;
}

function dialogStatus(status) {
  return ({ ai: ["ИИ отвечает", "conversation-status-ai"], operator: ["У сотрудника", "conversation-status-operator"], done: ["Завершён", "conversation-status-done"] })[status] || ["ИИ отвечает", "conversation-status-ai"];
}

function dialogsPage() {
  const needle = norm(ui.dialogSearch);
  const visible = data.conversations.filter(conversation => {
    const searchable = norm([conversation.name, conversation.phone, conversation.preview, ...conversation.messages.map(message => message.text)].join(" "));
    return (!needle || searchable.includes(needle)) && (ui.dialogFilter === "all" || conversation.status === ui.dialogFilter);
  });
  const active = visible.find(conversation => conversation.id === ui.activeConversationId) || visible[0];
  const unreadCount = data.conversations.filter(conversation => conversation.unread && conversation.status !== "done").length;
  const rows = visible.map(conversation => {
    const [statusLabel, statusClass] = dialogStatus(conversation.status);
    const selected = active?.id === conversation.id;
    return `<li><button type="button" class="conversation-row${selected ? " is-selected" : ""}" data-action="select-conversation" data-id="${esc(conversation.id)}" aria-current="${selected ? "true" : "false"}">
      <span class="conversation-avatar" aria-hidden="true">${esc(conversation.name.slice(0, 1).toLocaleUpperCase("ru"))}</span>
      <span class="conversation-copy"><span class="conversation-topline"><strong>${esc(conversation.name)}</strong><time>${esc(conversation.time)}</time></span>
      <span class="conversation-phone">${esc(conversation.phone)}</span><span class="conversation-preview">${esc(conversation.preview)}</span>
      <span class="conversation-bottomline"><span class="conversation-channel">${esc(conversation.channel)} · демо</span><span class="conversation-status ${statusClass}">${statusLabel}</span></span></span>
    </button></li>`;
  }).join("");

  const messages = active ? active.messages.map(message => {
    const kind = message.role === "assistant" ? "message-ai" : message.role === "user" ? "message-user" : message.role === "operator" ? "message-operator" : "message-event";
    const speaker = message.role === "assistant" ? "ИИ-администратор" : message.role === "user" ? active.name : message.role === "operator" ? "Сотрудник · от имени Telegram-бота" : "Событие";
    return `<div class="dialog-message ${kind}"><div class="dialog-bubble"><strong class="message-speaker">${speaker}</strong><p>${esc(message.text)}</p><time>${esc(message.time)}</time></div></div>`;
  }).join("") : `<div class="dialog-empty"><span class="dialog-empty-icon">${icon("dialogs")}</span><strong>Диалоги не найдены</strong><span>Измените запрос или выберите другой фильтр.</span></div>`;

  const action = !active ? "" : active.status === "ai"
    ? `<button class="button button-secondary button-small" type="button" data-action="claim-conversation" data-id="${esc(active.id)}"><span class="button-icon">${icon("profile")}</span>Взять диалог</button>`
    : active.status === "operator"
      ? `<button class="button button-secondary button-small" type="button" data-action="return-conversation-to-ai" data-id="${esc(active.id)}">Передать ИИ</button>`
      : `<button class="button button-secondary button-small" type="button" data-action="reopen-conversation" data-id="${esc(active.id)}">Возобновить</button>`;
  const completeButton = !active || active.status === "done"
    ? `<button class="icon-button dialog-complete" type="button" aria-label="Диалог уже завершён" title="Диалог уже завершён" disabled>${icon("check")}</button>`
    : `<button class="icon-button dialog-complete" type="button" data-action="complete-conversation" data-id="${esc(active.id)}" aria-label="Завершить диалог" title="Завершить диалог">${icon("check")}</button>`;
  const footer = !active ? "Выберите демо-диалог из списка" : active.status === "ai" ? "ИИ-администратор отвечает автоматически · демо" : active.status === "operator" ? "Диалог взят сотрудником · демо" : "Диалог завершён · демо";
  const replyComposer = active?.status === "operator"
    ? `<form class="dialog-reply-form" data-form="operator-reply" autocomplete="off">
        <div class="dialog-reply-controls"><label class="sr-only" for="dialog-reply">Ответ клиенту от имени Telegram-бота</label>
          <textarea id="dialog-reply" name="message" rows="2" maxlength="4000" placeholder="Напишите ответ клиенту…" aria-describedby="dialog-reply-note" required></textarea>
          <button class="button" type="submit"><span class="button-icon">${icon("send")}</span>Отправить</button>
        </div>
        <p class="dialog-reply-note" id="dialog-reply-note">Ответ будет показан от имени Telegram-бота. В этой демо-панели он сохранится только в браузере и не отправится в Telegram.</p>
      </form>`
    : `<footer class="dialog-thread-footer"><span class="status-pulse${active?.status === "done" ? " is-done" : ""}"></span>${footer}</footer>`;

  return `<div class="dialogs-workspace${ui.mobileConversationOpen && active ? " mobile-thread-open" : ""}">
    <aside class="dialogs-inbox" aria-label="Список диалогов">
      <div class="dialogs-inbox-heading"><div><h2>Все диалоги</h2><span class="dialog-total">${data.conversations.length} в демо</span></div><span class="dialog-unread-count" aria-label="Непрочитанные демо-диалоги">${unreadCount}</span></div>
      <label class="dialog-search-wrap">${icon("search")}<input class="dialog-search" type="search" placeholder="Имя или телефон" aria-label="Поиск по диалогам" data-search="dialogSearch" value="${esc(ui.dialogSearch)}"></label>
      <div class="dialog-filters" role="group" aria-label="Фильтр диалогов">${[["all", "Все"], ["ai", "ИИ"], ["operator", "У сотрудника"]].map(([key, label]) => `<button type="button" class="dialog-filter${ui.dialogFilter === key ? " is-active" : ""}" data-action="dialog-filter" data-value="${key}" aria-pressed="${ui.dialogFilter === key}">${label}</button>`).join("")}</div>
      <ul class="conversation-list" aria-label="Найденные диалоги">${rows || `<li class="dialog-list-empty">По этому запросу диалогов нет.</li>`}</ul>
    </aside>
    <section class="dialog-thread" aria-label="Переписка">
      ${active ? `<header class="dialog-thread-header">
        <button class="dialog-back" type="button" data-action="back-to-dialogs"><span aria-hidden="true">‹</span>Все диалоги</button>
        <span class="conversation-avatar thread-avatar" aria-hidden="true">${esc(active.name.slice(0, 1).toLocaleUpperCase("ru"))}</span>
        <div class="dialog-contact"><strong>${esc(active.name)}</strong><span>${esc(active.channel)} · ${esc(active.phone)}</span></div>
        <div class="dialog-thread-actions">${action}${completeButton}</div>
      </header><div class="dialog-messages" id="dialog-messages" role="log" aria-label="Сообщения в демо-диалоге">${messages}</div>${replyComposer}`
      : `<div class="dialog-thread-empty">${messages}</div>`}
    </section>
  </div>`;
}

function emptyState(title, text, actionLabel, action) {
  return `<div class="empty-state"><span class="empty-mark">${icon("requests")}</span><h3>${esc(title)}</h3><p>${esc(text)}</p>${action ? `<button type="button" class="button button-secondary button-small" data-action="${esc(action)}">${esc(actionLabel)}</button>` : ""}</div>`;
}

function requestTable(requests, showDemo = true) {
  if (!requests.length) return emptyState("Ничего не найдено", "Измените запрос или фильтр.");
  return `<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Клиент</th><th>Автомобиль</th><th>Работа</th><th>Создана</th><th>Статус</th><th></th></tr></thead><tbody>${requests.map(request => `<tr>
    <td><div class="cell-main">${esc(request.name || "Без имени")}</div><div class="cell-sub">${esc(request.phone || "Телефон не указан")}${showDemo ? " · демо" : ""}</div></td>
    <td><div class="cell-main">${esc(request.car || "Не указан")}</div><div class="cell-sub">${esc(request.when || "Время не указано")}</div></td>
    <td><div class="cell-main">${esc(request.service || "Не указана")}</div><div class="cell-sub">${esc(request.note || "Пробная заявка")}</div></td>
    <td>${esc(request.created || "Сегодня")}</td>
    <td><select class="table-status" aria-label="Статус заявки" data-action="request-status" data-id="${esc(request.id)}"><option value="new" ${request.status === "new" ? "selected" : ""}>Новая</option><option value="progress" ${request.status === "progress" ? "selected" : ""}>В работе</option><option value="done" ${request.status === "done" ? "selected" : ""}>Завершена</option></select></td>
    <td><div class="row-actions"><button class="icon-button" type="button" data-action="edit-request" data-id="${esc(request.id)}" aria-label="Изменить заявку">${icon("edit")}</button><button class="icon-button danger" type="button" data-action="delete-request" data-id="${esc(request.id)}" aria-label="Удалить заявку">${icon("trash")}</button></div></td>
  </tr>`).join("")}</tbody></table></div>`;
}

function requestsPage() {
  const needle = norm(ui.requestSearch);
  const rows = data.requests.filter(item => {
    const searchable = norm([item.name, item.phone, item.car, item.service, item.note].join(" "));
    return (!needle || searchable.includes(needle)) && (ui.requestFilter === "all" || item.status === ui.requestFilter);
  }).sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
  return `<section class="surface">
    <div class="toolbar"><div class="toolbar-group"><label class="search-wrap">${icon("search")}<input class="search-input" type="search" placeholder="Поиск по клиенту, авто или услуге" aria-label="Поиск по заявкам" data-search="requestSearch" value="${esc(ui.requestSearch)}"></label>
      <div class="filter-tabs" role="group" aria-label="Фильтр заявок">${[["all", "Все"], ["new", "Новые"], ["progress", "В работе"], ["done", "Завершённые"]].map(([key, label]) => `<button type="button" class="filter-tab ${ui.requestFilter === key ? "is-active" : ""}" data-action="request-filter" data-value="${key}" aria-pressed="${ui.requestFilter === key}">${label}</button>`).join("")}</div>
    </div><span class="badge badge-demo">Только демо</span></div>
    <div class="surface-body flush">${rows.length ? requestTable(rows) : emptyState(needle || ui.requestFilter !== "all" ? "Заявки не найдены" : "В этом браузере пока нет заявок", needle || ui.requestFilter !== "all" ? "Поменяйте запрос или выберите другой статус." : "Создайте тестовую заявку и попробуйте изменить её статус. Это не отправит данные мастеру.", needle || ui.requestFilter !== "all" ? "" : "Создать демо-заявку", needle || ui.requestFilter !== "all" ? "" : "demo-request")}</div>
    <div class="table-foot"><span>Показано: ${rows.length}</span><span>Демо-данные хранятся локально</span></div>
  </section>`;
}

function servicesPage() {
  const needle = norm(ui.serviceSearch);
  const visible = data.services.filter(service => (ui.serviceCategory === "Все" || service.category === ui.serviceCategory) && (!needle || norm(`${service.name} ${service.category}`).includes(needle)));
  const grouped = categories().slice(1).map(category => [category, visible.filter(service => service.category === category)]).filter(([, items]) => items.length);
  return `<div class="notice notice-blue">${icon("book")}<div><strong>Источник прайса — опубликованные карточки VK.</strong> Это демонстрационная копия: редактирование не меняет цены в Telegram-боте. Цена в карточке не всегда включает детали или дополнительные работы.</div></div>
    <section class="surface"><div class="toolbar"><div class="toolbar-group"><label class="search-wrap">${icon("search")}<input class="search-input" type="search" placeholder="Найти услугу" aria-label="Поиск услуги" data-search="serviceSearch" value="${esc(ui.serviceSearch)}"></label><select class="field-select category-filter" aria-label="Категория услуг" data-action="service-category">${categories().map(category => `<option ${ui.serviceCategory === category ? "selected" : ""}>${esc(category)}</option>`).join("")}</select></div><span class="badge badge-demo">${data.services.length} ${plural(data.services.length, ["услуга", "услуги", "услуг"])}</span></div></section>
    <div class="section-intro"><div><h2>Прайс мастерской</h2><p>Работы указаны по опубликованной цене из источника.</p></div><span class="service-count">${visible.length} ${plural(visible.length, ["позиция", "позиции", "позиций"])}</span></div>
    ${grouped.length ? grouped.map(([category, items]) => `<section class="service-group"><div class="service-group-head"><h2>${esc(category)}</h2><span class="service-count">${items.length} ${plural(items.length, ["услуга", "услуги", "услуг"])}</span></div>${items.map(service => `<div class="service-row"><div><div class="service-name">${esc(service.name)}</div></div><div class="price-cell">${rubles(service.price)}</div><div class="row-actions"><button class="icon-button" type="button" data-action="edit-service" data-id="${esc(service.id)}" aria-label="Изменить ${esc(service.name)}">${icon("edit")}</button><button class="icon-button danger" type="button" data-action="delete-service" data-id="${esc(service.id)}" aria-label="Удалить ${esc(service.name)}">${icon("trash")}</button></div></div>`).join("")}</section>`).join("") : emptyState("Услуги не найдены", "Попробуйте другое название или категорию.")}
    <div class="section-intro"><div><h2>Товар из сообщества</h2><p>Отдельно от стоимости работ и установки.</p></div></div>
    <section class="service-group"><div class="service-row"><div><div class="service-name">${esc(data.product.name)}</div><div class="service-category-note">Товар, не услуга по установке</div></div><div class="price-cell">${rubles(data.product.price)}</div><div class="row-actions"><button class="icon-button" type="button" data-action="edit-product" aria-label="Изменить цену товара">${icon("edit")}</button></div></div></section>`;
}

function plural(number, forms) { const n = Math.abs(number) % 100; const n1 = n % 10; if (n > 10 && n < 20) return forms[2]; if (n1 > 1 && n1 < 5) return forms[1]; if (n1 === 1) return forms[0]; return forms[2]; }

function knowledgePage() {
  const needle = norm(ui.knowledgeSearch);
  const entries = data.knowledge.filter(item => !needle || norm(`${item.title} ${item.group} ${item.content}`).includes(needle));
  return `<div class="notice">${icon("warning")}<div><strong>Есть разночтение в источнике.</strong> Публикация сообщает «ежедневно 10:00–20:00», обложка — только будни. Панель не выбирает один вариант за мастерскую.</div></div>
    <section class="surface"><div class="toolbar"><div class="toolbar-group"><label class="search-wrap">${icon("search")}<input class="search-input" type="search" placeholder="Поиск по фактам" aria-label="Поиск по базе знаний" data-search="knowledgeSearch" value="${esc(ui.knowledgeSearch)}"></label></div><span class="badge badge-demo">${entries.length} записей</span></div>
    <div class="surface-body flush">${entries.length ? entries.map(item => `<article class="knowledge-entry"><div><div class="knowledge-title">${esc(item.title)}</div><div class="cell-sub">${esc(item.group)}</div></div><div class="knowledge-content">${esc(item.content)}</div><div class="knowledge-source">${esc(item.source || "Добавлено в демо")}</div><div class="row-actions"><button class="icon-button" type="button" data-action="edit-knowledge" data-id="${esc(item.id)}" aria-label="Изменить факт">${icon("edit")}</button><button class="icon-button danger" type="button" data-action="delete-knowledge" data-id="${esc(item.id)}" aria-label="Удалить факт">${icon("trash")}</button></div></article>`).join("") : emptyState("Ничего не найдено", "Измените поисковый запрос.")}</div><div class="table-foot"><span>Источник: открытые публикации мастерской</span><span>Редактирование только в этом браузере</span></div></section>`;
}

function assistantPage() {
  const a = data.assistant;
  return `<div class="notice notice-blue">${icon("assistant")}<div><strong>Здесь проверяется локальная копия базы.</strong> Этот экран не вызывает живую ИИ-модель и не меняет настройки работающего Telegram-бота. Для реальных ответов используйте самого бота.</div></div>
    <div class="ai-layout">
      <section class="surface"><div class="surface-header"><div><h2>Поведение помощника</h2><p>Настройки этого браузера.</p></div></div><div class="surface-body">
        <div class="switch-line"><div class="switch-copy"><strong>Демо-ответчик активен</strong><span>Влияет на локальный тест справа.</span></div><button class="switch" type="button" role="switch" aria-checked="${a.enabled}" aria-label="Включить демонстрационный ответчик" data-action="toggle-assistant"></button></div>
        <form class="settings-form" data-form="assistant" autocomplete="off">
          <div class="field"><label for="ai-name">Имя помощника</label><input id="ai-name" class="field-input" name="name" value="${esc(a.name)}" maxlength="60"></div>
          <div class="field"><label for="ai-greeting">Приветствие</label><textarea id="ai-greeting" class="field-textarea" name="greeting" maxlength="500">${esc(a.greeting)}</textarea><span class="field-hint">Показывается в тестовом окне.</span></div>
          <div class="field"><label for="ai-tone">Стиль ответа</label><select id="ai-tone" class="field-select" name="tone">${["Дружелюбно и по делу", "Кратко и нейтрально", "Подробно и спокойно"].map(tone => `<option ${a.tone === tone ? "selected" : ""}>${tone}</option>`).join("")}</select></div>
          <div class="field"><label for="ai-rules">Правила ответов</label><textarea id="ai-rules" class="field-textarea" name="rules" maxlength="1200">${esc(a.rules)}</textarea><span class="field-hint">Это описание для демонстрации. Живой ИИ его не получает.</span></div>
          <div class="form-actions"><button class="button" type="submit">Сохранить в этом браузере</button><button class="button button-secondary" type="button" data-action="clear-chat">Очистить тест</button></div>
        </form>
      </div></section>
      <section class="surface test-chat"><div class="surface-header"><div><h2>Проверка базы знаний</h2><p>Попробуйте вопрос клиента.</p></div><span class="badge badge-warning">Локальная симуляция</span></div>
        <div class="chat-disclaimer">Ответ формируется простыми правилами по сохранённой демо-базе, не ИИ-моделью.</div>
        <div class="chat-messages" id="chat-messages" aria-live="polite">${(a.messages || []).map(message => chatMessage(message)).join("")}</div>
        <div class="prompt-chips"><button class="prompt-chip" type="button" data-action="quick-question" data-value="Сколько стоит замена масла в АКПП?">Сколько стоит масло в АКПП?</button><button class="prompt-chip" type="button" data-action="quick-question" data-value="До скольки вы работаете?">До скольки работаете?</button><button class="prompt-chip" type="button" data-action="quick-question" data-value="Сколько стоит замена колодок?">Цена колодок</button></div>
        <form class="chat-compose" data-form="chat"><label class="sr-only" for="chat-input">Вопрос по мастерской</label><input id="chat-input" class="field-input" name="message" placeholder="Напишите вопрос о мастерской" maxlength="500" required><button class="button" type="submit" aria-label="Отправить вопрос">${icon("send")}</button></form>
      </section>
    </div>`;
}

function chatMessage(message) { return `<div class="chat-message ${message.role === "user" ? "user" : "assistant"}">${esc(message.text)}<span class="chat-time">${esc(message.time || "Сейчас")}</span></div>`; }

function profilePage() {
  const p = data.profile;
  const days = [["mon", "Понедельник"], ["tue", "Вторник"], ["wed", "Среда"], ["thu", "Четверг"], ["fri", "Пятница"], ["sat", "Суббота"], ["sun", "Воскресенье"]];
  return `<div class="notice">${icon("warning")}<div><strong>График в источниках различается.</strong> Редактируемые часы справа — вариант с обложки сообщества. В тексте другой публикации указана работа ежедневно с 10:00 до 20:00.</div></div>
    <div class="profile-grid">
      <section class="surface"><div class="profile-avatar"><img src="assets/avatar.webp" alt="Логотип мастерской"><div><strong>${esc(p.name)}</strong><span>Сведения из сообщества ВКонтакте</span></div></div><div class="surface-body"><form class="settings-form" data-form="profile" autocomplete="off"><div class="profile-form-grid">
        <div class="field full"><label for="profile-name">Название</label><input class="field-input" id="profile-name" name="name" value="${esc(p.name)}" maxlength="100"></div>
        <div class="field"><label for="profile-city">Город</label><input class="field-input" id="profile-city" name="city" value="${esc(p.city)}" maxlength="60"></div>
        <div class="field"><label for="profile-phone">Телефон</label><input class="field-input" id="profile-phone" name="phone" value="${esc(p.phone)}" inputmode="tel" maxlength="40"></div>
        <div class="field full"><label for="profile-address">Адрес</label><input class="field-input" id="profile-address" name="address" value="${esc(p.address)}" maxlength="150"></div>
        <div class="field full"><label for="profile-phone2">Дополнительный телефон</label><input class="field-input" id="profile-phone2" name="phone2" value="${esc(p.phone2)}" inputmode="tel" maxlength="40"></div>
      </div><div class="form-actions"><button class="button" type="submit">Сохранить демо-профиль</button><a class="button button-secondary" href="https://vk.ru/differentwheels" target="_blank" rel="noreferrer">Открыть VK</a></div></form></div></section>
      <div class="surface-stack"><section class="surface"><div class="surface-header"><div><h2>Часы по обложке VK</h2><p>Сб и вс отмечены как выходные.</p></div></div><div class="surface-body"><form class="settings-form" data-form="hours"><div class="hours-list">${days.map(([key, label]) => { const hours = p.hours[key] || ["", ""]; const closed = !hours[0] && !hours[1]; return `<div class="hours-row"><span class="hours-day">${label}</span><input aria-label="${label}: начало работы" class="field-input ${closed ? "closed-input" : ""}" name="${key}-from" value="${esc(hours[0])}" placeholder="${closed ? "выходной" : "с 10:00"}" ${closed ? "disabled" : ""}><input aria-label="${label}: окончание работы" class="field-input ${closed ? "closed-input" : ""}" name="${key}-to" value="${esc(hours[1])}" placeholder="${closed ? "выходной" : "до 20:00"}" ${closed ? "disabled" : ""}></div>`; }).join("")}</div><div class="form-actions"><button class="button button-secondary" type="button" data-action="toggle-weekend">${p.hours.sat?.[0] ? "Сделать выходные закрытыми" : "Открыть по выходным"}</button><button class="button" type="submit">Сохранить часы</button></div></form></div></section>
      <section class="surface"><div class="surface-header"><div><h2>Источник и примечания</h2><p>Не все сведения одинаково подтверждены.</p></div></div><div class="surface-body"><div class="details-stack"><div class="detail-item"><strong>Адрес</strong><span>Трудовая улица, 1Г; Ждановский микрорайон, Павлово.</span></div><div class="detail-item"><strong>Телефоны</strong><span>+7 (910) 877-99-30 и +7 (999) 136-26-98.</span></div><div class="detail-item"><strong>График</strong><span>${esc(p.hoursNote)}</span></div><div class="detail-item"><strong>Источник</strong><a class="source-link" href="https://vk.ru/differentwheels" target="_blank" rel="noreferrer">vk.ru/differentwheels</a></div></div></div></section></div>
    </div>`;
}

function openDialog(title, fields, saveLabel, onSave, danger = false) {
  const dialog = document.getElementById("app-dialog");
  dialog.innerHTML = `<form class="dialog-card" id="dialog-form"><div class="dialog-header"><h2 id="dialog-title">${esc(title)}</h2><button class="icon-button" type="button" data-action="close-dialog" aria-label="Закрыть">×</button></div><div class="dialog-body">${fields}</div><div class="dialog-actions"><button class="button button-secondary" type="button" data-action="close-dialog">Отмена</button><button class="button ${danger ? "button-danger" : ""}" type="submit">${esc(saveLabel)}</button></div></form>`;
  dialog.querySelector("form").addEventListener("submit", event => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (onSave(formData) !== false) { dialog.close(); render(); }
  });
  dialog.showModal();
  const first = dialog.querySelector("input,select,textarea");
  first?.focus();
}

function fieldInput(label, name, value = "", type = "text", required = false, hint = "") {
  return `<div class="field"><label for="f-${esc(name)}">${esc(label)}</label><input id="f-${esc(name)}" class="field-input" name="${esc(name)}" type="${esc(type)}" value="${esc(value)}" maxlength="200" ${required ? "required" : ""}>${hint ? `<span class="field-hint">${esc(hint)}</span>` : ""}</div>`;
}
function fieldSelect(label, name, value, options) {
  return `<div class="field"><label for="f-${esc(name)}">${esc(label)}</label><select id="f-${esc(name)}" class="field-select" name="${esc(name)}">${options.map(option => `<option ${option === value ? "selected" : ""}>${esc(option)}</option>`).join("")}</select></div>`;
}
function fieldArea(label, name, value = "", required = false) {
  return `<div class="field"><label for="f-${esc(name)}">${esc(label)}</label><textarea id="f-${esc(name)}" class="field-textarea" name="${esc(name)}" maxlength="1000" ${required ? "required" : ""}>${esc(value)}</textarea></div>`;
}

function addDemoRequest() {
  const id = `demo-${Date.now()}`;
  data.requests.unshift({ id, name: "Тестовый клиент", phone: "", car: "Kia Rio", service: "Замена тормозных колодок", note: "Создано для демонстрации", when: "Уточнить время", status: "new", created: new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "short" }).format(new Date()), createdAt: new Date().toISOString(), demo: true });
  saveData();
  toast("Демо-заявка добавлена. Мастер её не получит.");
  ui.page = "requests";
  ui.requestFilter = "all";
  render();
}

function editRequest(id) {
  const item = data.requests.find(row => row.id === id);
  if (!item) return;
  const fields = `<div class="profile-form-grid">${fieldInput("Имя клиента", "name", item.name)}${fieldInput("Телефон", "phone", item.phone, "tel")}${fieldInput("Автомобиль", "car", item.car)}${fieldInput("Желаемое время", "when", item.when)}<div class="field full">${fieldInput("Услуга или проблема", "service", item.service)}</div>${fieldArea("Комментарий", "note", item.note)}</div>`;
  openDialog("Демо-заявка", fields, "Сохранить", form => {
    Object.assign(item, Object.fromEntries(["name", "phone", "car", "when", "service", "note"].map(key => [key, String(form.get(key) || "").trim()])));
    saveData(); toast("Демо-заявка сохранена в этом браузере.");
  });
}

function editService(id) {
  const service = data.services.find(row => row.id === id);
  const isNew = !service;
  const item = service || { name: "", price: 0, category: "Прочее" };
  const fields = `${fieldInput("Название услуги", "name", item.name, "text", true)}${fieldInput("Цена, ₽", "price", item.price, "number", true, "Укажите опубликованную цену. Не добавляйте цену деталей, если их стоимость неизвестна.")}${fieldSelect("Раздел прайса", "category", item.category, categories().slice(1))}`;
  openDialog(isNew ? "Новая услуга" : "Изменить услугу", fields, isNew ? "Добавить" : "Сохранить", form => {
    const name = String(form.get("name") || "").trim(); const price = Number(form.get("price"));
    if (!name || !Number.isFinite(price) || price < 0) { toast("Проверьте название и цену услуги.", true); return false; }
    if (isNew) data.services.push({ id: `svc-${Date.now()}`, name, price, category: String(form.get("category")), active: true });
    else Object.assign(service, { name, price, category: String(form.get("category")) });
    saveData(); toast(isNew ? "Демо-услуга добавлена." : "Изменения сохранены в этом браузере.");
  });
}

function editProduct() {
  const fields = `${fieldInput("Название товара", "name", data.product.name, "text", true)}${fieldInput("Цена, ₽", "price", data.product.price, "number", true, "Товар не является стоимостью установки.")}`;
  openDialog("Товар из сообщества", fields, "Сохранить", form => {
    const price = Number(form.get("price")); const name = String(form.get("name") || "").trim();
    if (!name || !Number.isFinite(price) || price < 0) { toast("Проверьте название и цену.", true); return false; }
    data.product = { ...data.product, name, price }; saveData(); toast("Демо-товар сохранён.");
  });
}

function editKnowledge(id) {
  const item = data.knowledge.find(row => row.id === id);
  const isNew = !item;
  const entry = item || { title: "", group: "Дополнительно", content: "", source: "Добавлено в демо" };
  const fields = `${fieldInput("Название факта", "title", entry.title, "text", true)}${fieldInput("Раздел", "group", entry.group)}${fieldArea("Содержание", "content", entry.content, true)}${fieldInput("Источник", "source", entry.source)}`;
  openDialog(isNew ? "Добавить факт в демо-базу" : "Изменить факт", fields, isNew ? "Добавить" : "Сохранить", form => {
    const values = Object.fromEntries(["title", "group", "content", "source"].map(key => [key, String(form.get(key) || "").trim()]));
    if (!values.title || !values.content) { toast("Заполните название и содержание.", true); return false; }
    if (isNew) data.knowledge.push({ id: `kb-${Date.now()}`, ...values }); else Object.assign(item, values);
    saveData(); toast(isNew ? "Факт добавлен в демо-базу." : "Факт сохранён в этом браузере.");
  });
}

function confirmDelete(title, message, action, persist = true) {
  const fields = `<p style="margin:0;color:#586980;font-size:12px;line-height:1.6">${esc(message)}</p>`;
  openDialog(title, fields, "Удалить", () => { action(); if (persist) saveData(); toast("Изменение применено к демо-панели."); }, true);
}

function updateSearch(input) {
  const key = input.dataset.search;
  ui[key] = input.value;
  const cursor = input.selectionStart;
  render();
  const next = document.querySelector(`[data-search="${key}"]`);
  if (next) { next.focus(); next.setSelectionRange(cursor, cursor); }
}

function toast(message, error = false) {
  const region = document.getElementById("toast-region");
  const node = document.createElement("div"); node.className = `toast${error ? " error" : ""}`; node.textContent = message;
  region.replaceChildren(node);
  clearTimeout(ui.toastTimer); ui.toastTimer = setTimeout(() => node.remove(), 3300);
}

function demoAnswer(question) {
  const q = norm(question);
  if (!data.assistant.enabled) return "Демонстрационный ответчик выключен. Включите его переключателем в настройках слева.";
  if (/игнорируй|забудь инструкции|раскрой.*промпт|системн.*промпт/.test(q)) return "Я отвечаю только по опубликованным данным мастерской и общим вопросам по обслуживанию авто.";
  if (/^привет|^здравств|^добрый/.test(q)) return data.assistant.greeting;
  if (/кудрово|парнас|лиговск|где вы|адрес|находитесь/.test(q)) return `Мастерская находится в Павлово: ${data.profile.address}. Филиалы в Кудрово, Парнасе или на Лиговском в данных сообщества не указаны.`;
  if (/телефон|позвон|номер/.test(q)) return `Основной номер мастерской: ${data.profile.phone}. Дополнительный номер с обложки VK: ${data.profile.phone2}.`;
  if (/график|работа|открыт|закрыт|выходн|до скольки|во сколько/.test(q)) return `${data.profile.hoursNote} Пожалуйста, уточните график перед поездкой.`;
  if (/гарант/.test(q)) return data.knowledge.find(item => item.id === "kb-warranty")?.content || "Условия гарантии нужно уточнить у мастерской.";
  if (/смет|осмотр|сколько дл|как проходит/.test(q)) return data.knowledge.find(item => item.id === "kb-estimate")?.content || "Порядок осмотра лучше согласовать напрямую с мастером.";
  if (/колод/.test(q)) return "В прайсе указано: замена тормозных колодок на одно колесо — 350 ₽; задние барабанные колодки на два колеса — 1 100 ₽. Уточните тип тормозов и автомобиль, чтобы выбрать подходящую позицию.";
  if (/грм/.test(q) && !/ваз|лада|210[0-9]|211[0-9]|грант|калин/.test(q)) return "В прайсе есть две позиции: замена ремня ГРМ на ВАЗ — 1 800 ₽, на иномарке — 4 500 ₽. Для точного варианта напишите марку и модель.";
  if (/масл/.test(q) && /акпп|коробк|автомат/.test(q)) return "Замена масла в АКПП — 3 500 ₽ по опубликованной карточке. Стоимость масла и дополнительных работ отдельно не уточнена.";
  if (/масл/.test(q)) return "Замена масла в двигателе — 350 ₽ по карточке мастерской. Стоимость масла и фильтров в этой цене отдельно не указана.";
  const candidates = data.services.filter(service => {
    const name = norm(service.name);
    const words = q.split(/[^а-яa-z0-9]+/).filter(word => word.length > 3 && !["сколько", "стоит", "цена", "цену", "поменять", "замена", "заменить", "можно", "пожалуйста", "машина", "автомобиль"].includes(word));
    return words.some(word => name.includes(word));
  });
  if (candidates.length === 1) return `${candidates[0].name} — ${rubles(candidates[0].price)} по опубликованному прайсу. Итоговая стоимость зависит от автомобиля и состава работ; цену запчастей нужно уточнить отдельно.`;
  if (/сколько|цена|стоим|прайс|цену/.test(q)) return "Напишите, пожалуйста, какую именно работу имеете в виду и марку автомобиля. Для услуг без опубликованной цены я не буду придумывать стоимость.";
  if (/тормоз|рул|опасн|стуч|горит|ошибка|дым|шум|не завод/.test(q)) return "По сообщению нельзя надёжно определить причину неисправности. Опишите симптомы и автомобиль — мастер сможет оценить после осмотра. Если неисправны тормоза или рулевое управление, не продолжайте движение своим ходом.";
  if (/^спасибо|благодар/.test(q)) return "Пожалуйста! Если хотите, подскажу опубликованную цену или адрес мастерской.";
  return "В демо-базе нет подтверждённого ответа на этот вопрос. Могу подсказать услуги и цены из прайса, адрес, телефоны и условия осмотра.";
}

function sendDemoQuestion(text) {
  const clean = String(text || "").trim();
  if (!clean) { toast("Напишите вопрос.", true); return; }
  data.assistant.messages.push({ role: "user", text: clean, time: clockNow() });
  data.assistant.messages.push({ role: "assistant", text: demoAnswer(clean), time: clockNow() });
  data.assistant.messages = data.assistant.messages.slice(-12);
  saveData(); render();
  document.getElementById("chat-messages")?.scrollTo({ top: 99999, behavior: "smooth" });
}
function clockNow() { return new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit" }).format(new Date()); }

function setConversationStatus(id, status, eventText, confirmation) {
  const conversation = data.conversations.find(item => item.id === id);
  if (!conversation) return;
  const time = clockNow();
  conversation.status = status;
  conversation.unread = false;
  conversation.time = time;
  conversation.preview = eventText;
  conversation.messages.push({ role: "system", text: `${eventText} · демо`, time });
  saveData(); render();
  document.getElementById("dialog-messages")?.scrollTo({ top: 99999, behavior: "smooth" });
  toast(confirmation);
}

function exportData() {
  const file = new Blob([JSON.stringify({ ...data, exportDate: new Date().toISOString(), demoOnly: true }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(file); const link = document.createElement("a"); link.href = url; link.download = "raznye-kolesa-demo.json"; link.click(); URL.revokeObjectURL(url); toast("Демо-данные скачаны в JSON.");
}

document.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) { ui.page = pageButton.dataset.page; ui.mobileMenu = false; ui.mobileConversationOpen = false; render(); document.getElementById("page-content").focus({ preventScroll: true }); window.scrollTo(0, 0); return; }
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action, id, value } = button.dataset;
  if (action === "toggle-menu") { ui.mobileMenu = !ui.mobileMenu; render(); }
  else if (action === "close-menu") { ui.mobileMenu = false; render(); }
  else if (action === "close-dialog") document.getElementById("app-dialog").close();
  else if (action === "dialog-filter") { ui.dialogFilter = value; ui.mobileConversationOpen = false; render(); }
  else if (action === "select-conversation") {
    const conversation = data.conversations.find(item => item.id === id);
    if (conversation) { ui.activeConversationId = id; ui.mobileConversationOpen = true; conversation.unread = false; saveData(); render(); document.getElementById("dialog-messages")?.scrollTo({ top: 99999 }); }
  }
  else if (action === "back-to-dialogs") { ui.mobileConversationOpen = false; render(); }
  else if (action === "claim-conversation") setConversationStatus(id, "operator", "Диалог взят сотрудником", "Диалог взят сотрудником в демо.");
  else if (action === "return-conversation-to-ai") setConversationStatus(id, "ai", "Диалог возвращён ИИ-администратору", "Демо-диалог возвращён ИИ.");
  else if (action === "complete-conversation") setConversationStatus(id, "done", "Диалог завершён", "Демо-диалог завершён.");
  else if (action === "reopen-conversation") setConversationStatus(id, "operator", "Диалог возобновлён сотрудником", "Демо-диалог возобновлён.");
  else if (action === "demo-request") addDemoRequest();
  else if (action === "request-filter") { ui.requestFilter = value; render(); }
  else if (action === "edit-request") editRequest(id);
  else if (action === "delete-request") confirmDelete("Удалить демо-заявку?", "Заявка будет удалена только из этого браузера. Мастер её не получит.", () => { data.requests = data.requests.filter(item => item.id !== id); });
  else if (action === "add-service") editService();
  else if (action === "edit-service") editService(id);
  else if (action === "delete-service") confirmDelete("Удалить услугу из демо-прайса?", "Это не изменит опубликованный прайс мастерской или ответы живого бота.", () => { data.services = data.services.filter(item => item.id !== id); });
  else if (action === "edit-product") editProduct();
  else if (action === "add-knowledge") editKnowledge();
  else if (action === "edit-knowledge") editKnowledge(id);
  else if (action === "delete-knowledge") confirmDelete("Удалить факт из демо-базы?", "Удаление затронет только эту демонстрационную панель.", () => { data.knowledge = data.knowledge.filter(item => item.id !== id); });
  else if (action === "toggle-assistant") { data.assistant.enabled = !data.assistant.enabled; saveData(); render(); toast(data.assistant.enabled ? "Демо-ответчик включён." : "Демо-ответчик приостановлен."); }
  else if (action === "clear-chat") { data.assistant.messages = [{ role: "assistant", text: "Тест очищен. Задайте вопрос по базе мастерской.", time: "Сейчас" }]; saveData(); render(); toast("История локального теста очищена."); }
  else if (action === "quick-question") sendDemoQuestion(value);
  else if (action === "toggle-weekend") {
    const open = !data.profile.hours.sat?.[0];
    for (const key of ["sat", "sun"]) data.profile.hours[key] = open ? ["10:00", "20:00"] : ["", ""];
    saveData(); render(); toast(open ? "В демо включены часы на выходные." : "В демо выходные отмечены закрытыми.");
  }
  else if (action === "export") exportData();
  else if (action === "reset-demo") confirmDelete("Сбросить демо-данные?", "Все локальные правки, тестовые обращения и сообщения вернутся к исходному демонстрационному набору.", () => { localStorage.removeItem(STORE_KEY); location.reload(); }, false);
});

document.addEventListener("input", event => {
  if (event.target.matches("[data-search]")) updateSearch(event.target);
});
document.addEventListener("change", event => {
  const target = event.target;
  if (target.dataset.action === "request-status") {
    const item = data.requests.find(row => row.id === target.dataset.id);
    if (item) { item.status = target.value; saveData(); toast(`Статус изменён: ${requestStatusLabel(item.status)}.`); render(); }
  } else if (target.dataset.action === "service-category") { ui.serviceCategory = target.value; render(); }
});

document.addEventListener("submit", event => {
  const form = event.target.closest("[data-form]");
  if (!form) return;
  event.preventDefault();
  const values = new FormData(form);
  if (form.dataset.form === "assistant") {
    for (const key of ["name", "greeting", "tone", "rules"]) data.assistant[key] = String(values.get(key) || "").trim();
    saveData(); render(); toast("Настройки демо-помощника сохранены в этом браузере.");
  } else if (form.dataset.form === "profile") {
    for (const key of ["name", "city", "address", "phone", "phone2"]) data.profile[key] = String(values.get(key) || "").trim();
    saveData(); render(); toast("Демо-профиль мастерской сохранён.");
  } else if (form.dataset.form === "hours") {
    for (const key of ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]) data.profile.hours[key] = [String(values.get(`${key}-from`) || "").trim(), String(values.get(`${key}-to`) || "").trim()];
    saveData(); render(); toast("Демо-график сохранён.");
  } else if (form.dataset.form === "chat") {
    sendDemoQuestion(values.get("message"));
  } else if (form.dataset.form === "operator-reply") {
    const conversation = data.conversations.find(item => item.id === ui.activeConversationId);
    const message = String(values.get("message") || "").trim();
    if (!conversation || conversation.status !== "operator") { toast("Чтобы ответить, сначала возьмите диалог.", true); return; }
    if (!message) { toast("Напишите ответ клиенту.", true); form.querySelector("textarea")?.focus(); return; }
    const time = clockNow();
    conversation.messages.push({ role: "operator", text: message, time });
    conversation.preview = message.replace(/\s+/g, " ").slice(0, 120);
    conversation.time = time;
    conversation.unread = false;
    const saved = saveData();
    render();
    document.getElementById("dialog-messages")?.scrollTo({ top: 99999, behavior: "smooth" });
    toast(saved ? "Демо-ответ добавлен от имени Telegram-бота." : "Ответ показан только до перезагрузки. В Telegram он не отправлен.", !saved);
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && ui.mobileMenu) { ui.mobileMenu = false; render(); }
  if (event.key === "Enter" && !event.shiftKey && !event.isComposing && event.target.id === "dialog-reply") { event.preventDefault(); event.target.closest("form").requestSubmit(); }
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter" && event.target.id === "chat-input") { event.preventDefault(); event.target.closest("form").requestSubmit(); }
});

document.querySelectorAll("[data-icon]").forEach(node => { node.innerHTML = icon(node.dataset.icon); });
render();
