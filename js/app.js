const i18n = {
  ru: {
    nav_home: "Главная", nav_project: "О проекте", nav_landings: "Лендинги",
    nav_team: "О нас", nav_news: "Новости", nav_gallery: "Галерея", nav_contacts: "Контакты",
    hero_badge: "KBTU INCUBATION • 2026",
    hero_title: "AI-администратор 24/7 для сферы услуг",
    hero_sub: "Каждое обращение — шанс на запись. Голос + WhatsApp + автоматическая запись в CRM и календарь.",
    cta_pilot: "Запросить бесплатный пилот", cta_segments: "Решения по нишам",
    stat_custdev: "интервью с владельцами салонов", stat_pilots: "потенциальных пилотных площадок",
    stat_latency: "задержка ответа прототипа", stat_work: "приём звонков и WhatsApp",
    project_title: "О проекте",
    project_desc: "JAUAPSHII закрывает 3 главные боли бизнеса: пропущенные звонки, медленные ответы в WhatsApp и ошибки ручной записи.",
    ent_limits: "Индивидуальные лимиты",
    roi_title: "Калькулятор окупаемости (тариф PRO — 45 000 ₸)",
    roi_label: "Маржинальный доход с 1 визита (₸):",
    roi_need: "Для окупаемости нужно:", roi_visits: "дополнительных визитов в месяц",
    video_title: "Демо-видео о стартапе", video_note: "Замените ссылку ниже на ваш ролик с YouTube:",
    landings_title: "Лендинги под клиентские сегменты",
    team_title: "Команда, которая строит продукт",
    ceo_desc: "Продуктовая стратегия, интервью с бизнесом, продажи и пилоты.",
    cto_desc: "AI/ML, голосовой стек, архитектура интеграций и техническое качество.",
    news_title: "Новости и трекшн (7 вех)",
    gallery_title: "Галерея", contacts_title: "Контакты", cta_send: "Оставить заявку"
  },
  en: {
    nav_home: "Home", nav_project: "Project", nav_landings: "Landings",
    nav_team: "Team", nav_news: "News", nav_gallery: "Gallery", nav_contacts: "Contacts",
    hero_badge: "KBTU INCUBATION • 2026",
    hero_title: "24/7 AI Receptionist for Service Businesses",
    hero_sub: "Every inquiry is a booking opportunity. Voice + WhatsApp + automated CRM & calendar booking.",
    cta_pilot: "Request a free pilot", cta_segments: "Industry solutions",
    stat_custdev: "interviews with salon owners", stat_pilots: "potential pilot locations",
    stat_latency: "prototype response latency", stat_work: "calls & WhatsApp handling",
    project_title: "About the Project",
    project_desc: "JAUAPSHII solves 3 key business pains: missed calls, slow WhatsApp replies, and manual booking errors.",
    ent_limits: "Custom limits",
    roi_title: "ROI Calculator (PRO plan — 45,000 ₸)",
    roi_label: "Margin per single visit (₸):",
    roi_need: "Break-even requires:", roi_visits: "extra visits per month",
    video_title: "Startup Demo Video", video_note: "Replace the link below with your YouTube video:",
    landings_title: "Segment Landing Pages",
    team_title: "The Team Building the Product",
    ceo_desc: "Product strategy, customer discovery, sales, and pilots.",
    cto_desc: "AI/ML, voice stack, integration architecture, and technical quality.",
    news_title: "News & Traction (7 Milestones)",
    gallery_title: "Gallery", contacts_title: "Contacts", cta_send: "Submit request"
  },
  kz: {
    nav_home: "Басты бет", nav_project: "Жоба туралы", nav_landings: "Лендингтер",
    nav_team: "Біз туралы", nav_news: "Жаңалықтар", nav_gallery: "Галерея", nav_contacts: "Байланыс",
    hero_badge: "KBTU INCUBATION • 2026",
    hero_title: "Қызмет көрсету бизнесіне арналған 24/7 AI-әкімші",
    hero_sub: "Әрбір өтініш — жазылуға мүмкіндік. Дауыс + WhatsApp + CRM және күнтізбеге автожазу.",
    cta_pilot: "Тегін пилот сұрау", cta_segments: "Сала бойынша шешімдер",
    stat_custdev: "салон иелерімен сұхбат", stat_pilots: "әлеуетті пилот алаңдары",
    stat_latency: "прототиптің жауап кідірісі", stat_work: "қоңыраулар мен WhatsApp қабылдау",
    project_title: "Жоба туралы",
    project_desc: "JAUAPSHII бизнестің 3 негізгі мәселесін шешеді: жауапсыз қоңыраулар, баяу WhatsApp және қолмен жазу қателері.",
    ent_limits: "Жеке лимиттер",
    roi_title: "Өзін-өзі ақтау калькуляторы (PRO тарифі — 45 000 ₸)",
    roi_label: "1 келуден түсетін маржа (₸):",
    roi_need: "Ақтау үшін қажет:", roi_visits: "айына қосымша келу",
    video_title: "Стартап туралы демо-видео", video_note: "Төмендегі сілтемені өзіңіздің YouTube видеоңызға ауыстырыңыз:",
    landings_title: "Сегменттерге арналған лендингтер",
    team_title: "Өнімді жасап жатқан команда",
    ceo_desc: "Өнім стратегиясы, бизнеспен сұхбат, сатылым және пилоттар.",
    cto_desc: "AI/ML, дауыстық стек, интеграция архитектурасы және техникалық сапа.",
    news_title: "Жаңалықтар мен трекшн (7 кезең)",
    gallery_title: "Галерея", contacts_title: "Байланыс", cta_send: "Өтініш қалдыру"
  }
};

const segments = {
  beauty: {
    ru: ["Салоны красоты", "Больше записей к мастерам даже после закрытия. Стартовый сегмент: Алматы."],
    en: ["Beauty Salons", "More bookings for stylists even after closing hours. Initial market: Almaty."],
    kz: ["Сұлулық салондары", "Жабылғаннан кейін де шеберлерге көбірек жазылу. Бастапқы нарық: Алматы."]
  },
  health: {
    ru: ["Клиники", "Запись на приём без очереди на линии; медицинские вопросы — персоналу."],
    en: ["Clinics", "Appointment booking without phone queues; medical questions go to staff."],
    kz: ["Клиникалар", "Желіде кезексіз қабылдауға жазылу; медициналық сұрақтар қызметкерге беріледі."]
  },
  auto: {
    ru: ["СТО", "Запись на диагностику и сервис, уточнение времени и типа работ."],
    en: ["Auto Service", "Booking diagnostics and maintenance, confirming time and service type."],
    kz: ["СТО", "Диагностика мен сервиске жазылу, уақыт пен жұмыс түрін нақтылау."]
  }
};

let currentLang = "ru";
let currentSeg = "beauty";

function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav a").forEach(a => a.classList.remove("active"));
  const target = document.getElementById(id) || document.getElementById("home");
  target.classList.add("active");
  const navLink = document.querySelector(`.nav a[data-nav="${id}"]`);
  if (navLink) navLink.classList.add("active");
  document.getElementById("mainNav").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function applyLang(lang) {
  currentLang = lang;
  document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (i18n[lang][key]) el.textContent = i18n[lang][key];
  });
  renderSegment();
}

function renderSegment() {
  const [title, text] = segments[currentSeg][currentLang];
  document.getElementById("segTitle").textContent = title;
  document.getElementById("segText").textContent = text;
}

document.querySelectorAll("[data-nav]").forEach(el => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    showSection(el.dataset.nav);
  });
});

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang));
});

document.querySelectorAll(".seg-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentSeg = btn.dataset.seg;
    document.querySelectorAll(".seg-btn").forEach(b => b.classList.toggle("active", b === btn));
    renderSegment();
  });
});

document.getElementById("burgerBtn").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

document.getElementById("marginInput").addEventListener("input", (e) => {
  const val = Math.max(500, Number(e.target.value) || 5000);
  document.getElementById("roiCount").textContent = Math.ceil(45000 / val);
});

document.getElementById("leadForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("formMsg").textContent =
    currentLang === "en" ? "Request sent! We will contact you soon." :
    currentLang === "kz" ? "Өтініш қабылданды! Жақында хабарласамыз." :
    "Заявка отправлена! Мы скоро свяжемся с вами.";
  e.target.reset();
});
