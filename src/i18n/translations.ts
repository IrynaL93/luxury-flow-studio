export type Lang = "ua" | "en";

export const translations = {
  nav: {
    about: { ua: "Про мене", en: "About" },
    services: { ua: "Послуги", en: "Services" },
    work: { ua: "Кейси", en: "Work" },
    process: { ua: "Процес", en: "Process" },
    stack: { ua: "Технології", en: "Stack" },
    contact: { ua: "Контакти", en: "Contact" },
    cta: { ua: "Обговорити проєкт", en: "Start a project" },
  },
  hero: {
    eyebrow: { ua: "Веб-агенція · CRM · Автоматизація", en: "Web · CRM · Automation Agency" },
    title1: { ua: "Сайти, що", en: "Websites that" },
    titleAccent: { ua: "конвертують.", en: "convert." },
    title2: { ua: "Системи, що", en: "Systems that" },
    titleAccent2: { ua: "масштабують.", en: "scale." },
    subtitle: {
      ua: "LBN Flow — преміальна агенція повного циклу. Розробляємо сайти, інтегруємо CRM та автоматизуємо процеси для брендів, які прагнуть рости швидше.",
      en: "LBN Flow is a full-cycle premium agency. We build websites, integrate CRMs and automate operations for brands that want to grow faster.",
    },
    ctaPrimary: { ua: "Обговорити проєкт", en: "Start a project" },
    ctaSecondary: { ua: "Подивитись кейси", en: "View case studies" },
  },
  stats: {
    projects: { ua: "Реалізованих проєктів", en: "Projects delivered" },
    years: { ua: "Років у digital", en: "Years in digital" },
    clients: { ua: "Задоволених клієнтів", en: "Happy clients" },
    nps: { ua: "Повторні звернення", en: "Repeat clients" },
  },
  about: {
    tag: { ua: "Про засновницю", en: "About the founder" },
    title: { ua: "Ірина Любинецька", en: "Iryna Liubynetska" },
    role: { ua: "Засновниця LBN Flow", en: "Founder of LBN Flow" },
    p1: {
      ua: "Я займаюся веброзробкою та створенням сайтів для бізнесів, яким потрібна зрозуміла цифрова система: від структури й дизайну до запуску.",
      en: "I work on web development and website creation for businesses that need a clear digital system: from structure and design to launch.",
    },
    p2: {
      ua: "Фокус LBN Flow — сайти, CRM та автоматизація процесів, щоб заявки, сервіси й комунікації працювали як одна система.",
      en: "LBN Flow focuses on websites, CRM and process automation so leads, tools and communication work as one system.",
    },
    tags: { ua: ["Стратегія", "Дизайн", "Розробка", "CRM", "Автоматизація"], en: ["Strategy", "Design", "Development", "CRM", "Automation"] },
  },
  services: {
    tag: { ua: "Послуги", en: "Services" },
    title: { ua: "Все, що потрібно вашому бізнесу", en: "Everything your business needs" },
    subtitle: { ua: "Чотири напрямки. Один підрядник. Узгоджений результат.", en: "Four disciplines. One partner. One coherent result." },
    items: {
      ua: [
        { t: "Сайти", d: "Корпоративні сайти, лендінги, e-commerce. WordPress, Framer, Nicepage, custom-рішення.", f: ["UX/UI дизайн", "Адаптивна верстка", "SEO-оптимізація", "Швидкість 90+"] },
        { t: "CRM інтеграції", d: "Налаштування KeyCRM, AmoCRM, HubSpot, Pipedrive. Імпорт даних, воронки, права доступу.", f: ["Налаштування воронок", "Імпорт контактів", "Інтеграція пошти", "Звітність"] },
        { t: "Автоматизація", d: "Зв'язуємо сайт, CRM, месенджери та сервіси через Make, Zapier, n8n та API.", f: ["Make / Zapier / n8n", "Чат-боти", "Email-сценарії", "Webhook-інтеграції"] },
        { t: "Підтримка", d: "Щомісячна технічна підтримка, оновлення, аналітика та розвиток продукту.", f: ["SLA-підтримка", "Резервні копії", "Аналітика GA4", "Розвиток фіч"] },
      ],
      en: [
        { t: "Websites", d: "Corporate sites, landings, e-commerce. WordPress, Framer, Nicepage, custom builds.", f: ["UX/UI design", "Responsive build", "SEO ready", "90+ PageSpeed"] },
        { t: "CRM integrations", d: "Setup of KeyCRM, AmoCRM, HubSpot, Pipedrive. Data import, pipelines, access control.", f: ["Pipeline setup", "Contact import", "Email sync", "Reporting"] },
        { t: "Automation", d: "Wire your site, CRM, messengers and tools via Make, Zapier, n8n and APIs.", f: ["Make / Zapier / n8n", "Chatbots", "Email flows", "Webhook integrations"] },
        { t: "Support", d: "Monthly tech support, updates, analytics and continuous product growth.", f: ["SLA support", "Backups", "GA4 analytics", "Feature growth"] },
      ],
    },
  },
  work: {
    tag: { ua: "Портфоліо", en: "Selected work" },
    title: { ua: "Кейси, що говорять самі за себе", en: "Case studies that speak for themselves" },
    subtitle: { ua: "Бренди різних масштабів — від локальних компаній до міжнародних.", en: "Brands across industries — from local studios to international companies." },
    view: { ua: "Деталі кейсу", en: "View case" },
    items: {
      ua: [
        { name: "MCAST", cat: "WordPress · Corporate", desc: "Корпоративний сайт для технологічної компанії з каталогом послуг та формами лідогенерації." },
        { name: "UNEK Energy", cat: "WordPress · Energy", desc: "Веб-сайт енергетичної компанії з калькулятором, інтеграцією форм та мультимовністю." },
        { name: "Imperial Drive", cat: "WordPress + Nicepage · Automotive", desc: "Преміальний сайт для автодилера з каталогом та системою бронювання тест-драйвів." },
        { name: "UGC Creator", cat: "Framer · Portfolio", desc: "Сучасне портфоліо UGC-креатора з анімаціями, відеогалереєю та формою співпраці." },
        { name: "Sofia Dembitska", cat: "Custom · Personal Brand", desc: "Кастомний сайт особистого бренду з елегантною типографікою та редакторським стилем." },
        { name: "PowerHub", cat: "WordPress · Fitness", desc: "Динамічний сайт фітнес-клубу з розкладом, бронюванням тренувань та підпискою." },
      ],
      en: [
        { name: "MCAST", cat: "WordPress · Corporate", desc: "Corporate website for a technology company with service catalog and lead-gen forms." },
        { name: "UNEK Energy", cat: "WordPress · Energy", desc: "Energy company website with calculator, integrated forms and multi-language support." },
        { name: "Imperial Drive", cat: "WordPress + Nicepage · Automotive", desc: "Premium dealership website with catalog and test-drive booking system." },
        { name: "UGC Creator", cat: "Framer · Portfolio", desc: "Modern UGC creator portfolio with animations, video gallery and collaboration form." },
        { name: "Sofia Dembitska", cat: "Custom · Personal Brand", desc: "Custom personal brand site with elegant typography and editorial styling." },
        { name: "PowerHub", cat: "WordPress · Fitness", desc: "Dynamic fitness club site with schedule, class booking and membership signup." },
      ],
    },
  },
  process: {
    tag: { ua: "Процес", en: "Process" },
    title: { ua: "Як ми працюємо", en: "How we work" },
    steps: {
      ua: [
        { t: "Брифінг", d: "Глибоко занурюємось у ваш бізнес, цілі та аудиторію." },
        { t: "Стратегія та дизайн", d: "Структура, прототип і візуальна концепція під вашу мету." },
        { t: "Розробка", d: "Адаптивна, швидка, SEO-готова реалізація під ключ." },
        { t: "Інтеграції", d: "CRM, аналітика, автоматизації та сервіси у єдиній екосистемі." },
        { t: "Запуск і ріст", d: "Тестування, навчання команди та подальша підтримка." },
      ],
      en: [
        { t: "Discovery", d: "We dive deep into your business, goals and audience." },
        { t: "Strategy & design", d: "Structure, prototype and visual concept aligned with your goal." },
        { t: "Development", d: "Responsive, fast, SEO-ready end-to-end build." },
        { t: "Integrations", d: "CRM, analytics, automations and tools in one ecosystem." },
        { t: "Launch & growth", d: "Testing, team onboarding and ongoing support." },
      ],
    },
  },
  stack: {
    tag: { ua: "Стек", en: "Stack" },
    title: { ua: "Інструменти, яким ми довіряємо", en: "Tools we trust" },
  },
  testimonials: {
 tag: { ua: "Відгуки", en: "Testimonials" },
 title: { ua: "Що кажуть клієнти", en: "What clients say" },
 items: { ua: [{"q":"Ірина чудово виконала запитані зміни до шаблону сайту. Фінальний результат відповідав вимогам і покращив загальну зручність використання шаблону.","a":"vyshnevetskiy · Framer"},{"q":"Робота виконаний на вищому рівня. Чудова і швидка комунікація. Правки і корегування вносилися дуже швидко. Рекомендую до співпраці!","a":"Кирилл Горобченко · Хорошоп"},{"q":"Чудово виконана робота. Всі правки враховано, комунікація приємна, швидка і професійна. Рекомендую виконавця!","a":"Ihor Syniuk · KeyCRM / UTM"},{"q":"Все зробила чітко по тз вчасно. Рекомендую даного фрілансера до співпраці.","a":"Микола Смірнов · UNEK Energy"},{"q":"Ірина постійно була на зв’язку, швидко реагувала на запити. У процесі роботи в мене з’являлися додаткові правки, які вона уважно врахувала і якісно виконала.","a":"Антон С. · Weblium"},{"q":"Результат перевершив очікування — сайт вийшов теплим, продуманим і дуже “живим”. Рекомендую щиро!","a":"Маргарита Пауль-Веригина · Landing Page"}], en: [{"q":"Iryna did a great job implementing the requested modifications to the website template. The final result aligned well with the requirements and improved the overall usability of the template. Well done!","a":"vyshnevetskiy · Framer"},{"q":"The work was completed to a high standard. Excellent and quick communication. Revisions and adjustments were made very quickly. Highly recommended!","a":"Kirill Horobchenko · Horoshop"},{"q":"Excellent work. All revisions were addressed, and communication was pleasant, fast and professional. Highly recommended!","a":"Ihor Syniuk · KeyCRM / UTM"},{"q":"Everything was completed according to the specifications and on time. I recommend working with this freelancer.","a":"Mykola Smirnov · UNEK Energy"},{"q":"Iryna stayed in touch and responded quickly to requests. Additional revisions came up during the project, and she carefully addressed and implemented them.","a":"Anton S. · Weblium"},{"q":"The result exceeded expectations — the website turned out warm, thoughtful and very lively. I sincerely recommend her!","a":"Margarita Paul-Verigina · Landing Page"}] },
 },
  contact: {
    tag: { ua: "Контакти", en: "Contact" },
    title: { ua: "Готові обговорити ваш проєкт?", en: "Ready to discuss your project?" },
    subtitle: { ua: "Розкажіть про задачу — повернемось з пропозицією протягом 24 годин.", en: "Tell us about your task — we'll get back with a proposal within 24 hours." },
    email: { ua: "Написати на email", en: "Email us" },
    telegram: { ua: "Telegram: @lbn_flow", en: "Telegram: @lbn_flow" },
    form: {
      name: { ua: "Ім'я", en: "Name" },
      email: { ua: "Email", en: "Email" },
      message: { ua: "Повідомлення", en: "Message" },
      submit: { ua: "Надіслати запит", en: "Send request" },
    },
  },
  footer: {
    rights: { ua: "Всі права захищені.", en: "All rights reserved." },
    tagline: { ua: "Сайти · CRM · Автоматизація", en: "Websites · CRM · Automation" },
  },
} as const;

export function t(lang: Lang, value: { ua: string; en: string }) {
  return value[lang];
}
