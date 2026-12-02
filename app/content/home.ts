import type { Lang, PageKey } from "../i18n";

// All homepage text, one object per language. The layout is in app/components/HomePage.tsx.

export type HomeContent = {
  hero: {
    eyebrow: string;
    // The headline is `titleBefore` + a rotating word + `titleAfter`.
    titleBefore: string;
    titleAfter: string;
    words: string[];
    text: string;
    logAria: string;
    logTitle: string;
    logTag: string;
    // Illustrative automation events in the live log: [what happened, outcome].
    events: [string, string][];
  };
  marquee: { aria: string; items: string[]; highlight: string };
  // Headline figures. These are illustrative until replaced with measured results.
  stats: { aria: string; label: string; items: { to: number; prefix?: string; suffix: string; label: string }[] };
  automations: { label: string; title: string; text: string; columns: [string, string, string]; rows: [string, string, string][] };
  // `page` turns the service name into a link to that service page.
  services: { title: string; text: string; aiLink: string; items: { title: string; text: string; page?: PageKey }[] };
  integration: { label: string; title: string; text: string; aria: string; sources: string[]; hubLabel: string; hubTitle: string; outcomes: string[] };
  training: { label: string; title: string; text: string; link: string; items: { title: string; text: string }[] };
  // Exactly four steps: the roadmap animation is built for four.
  method: { label: string; steps: [Step, Step, Step, Step] };
  caseStudy: {
    label: string;
    title: string;
    text: string;
    aria: string;
    flow: { tag: string; title: string }[];
    caption: string;
    // Client quote and figures. Leave out until the real quote and numbers are available.
    testimonial?: { quote: string; author: string; figures: { label: string; value: string }[] };
  };
  contact: { title: string; text: string };
};

type Step = { title: string; text: string };

const bg: HomeContent = {
  hero: {
    eyebrow: "Автоматизация на бизнес процеси с изкуствен интелект",
    titleBefore: "Умни системи, които поемат ",
    titleAfter: " вместо екипа ви.",
    words: ["рутината", "фактурите", "отчетите", "запитванията", "договорите"],
    text: "Премахнете рутината. Фокусирайте се върху това, което е наистина важно.",
    logAria: "Пример за автоматизации в реално време",
    logTitle: "Автоматизациите работят",
    logTag: "пример",
    events: [
      ["Фактура от доставчик разчетена", "за одобрение"],
      ["Ново запитване от сайта", "контакт в CRM"],
      ["Телефонен разговор обобщен", "2 задачи"],
      ["Договор генериран по шаблон", "за подпис"],
      ["Напомняне за плащане", "изпратено"],
      ["Наличност под минимум в склада", "поръчка"],
      ["Седмичен отчет обновен", "готов"],
      ["AI асистент отговори на клиент", "решено"],
    ],
  },
  marquee: {
    aria: "Принципи",
    items: ["Без двойно въвеждане", "Без ръчно копиране", "Без чакане за одобрение"],
    highlight: "Повече време за важното",
  },
  stats: {
    aria: "Резултати",
    label: "Какво печелите",
    items: [
      { to: 70, prefix: "до", suffix: "%", label: "по-малко ръчна работа" },
      { to: 10, suffix: " ч.", label: "спестени на човек седмично" },
      { to: 3, suffix: "×", label: "по-бърз отговор на клиенти" },
      { to: 4, suffix: " седм.", label: "до първата работеща автоматизация" },
    ],
  },
  automations: {
    label: "Автоматизация на бизнес процеси · примери",
    title: "Часове работа днес. Минути утре.",
    text: "Нещо се случва, системата го поема, вие получавате готов резултат.",
    columns: ["Когато…", "системата…", "и резултатът е"],
    rows: [
      ["Пристигне фактура", "я разчита, проверява и праща за одобрение", "Осчетоводена за минути, не за дни"],
      ["Клиент пише в 23:00", "отговаря и записва запитването", "Сутринта ви чака готов контакт"],
      ["Приключи разговор", "записва резюме и следващи стъпки", "Нищо не се губи"],
      ["Спечелите сделка", "подготвя договора и задачите", "Договорът е готов веднага"],
      ["Дойде понеделник", "събира данните в отчет", "Виждате цялата картина без ръчна работа"],
    ],
  },
  services: {
    title: "AI решения за бизнеса",
    text: "Избираме според нуждите на фирмата ви.",
    aiLink: "Изкуствен интелект за бизнеса →",
    items: [
      { title: "CRM и ERP системи", text: "Поръчки, склад, клиенти и продажби в една CRM и ERP система." },
      { title: "AI асистенти и чатбот за сайт", text: "Отговарят на клиенти и служители денонощно, на български." },
      { title: "Автоматизация на бизнес процеси", text: "Одобрения, документи и известия без ръчна работа." },
      { title: "Интеграция на системи", text: "Програмите ви обменят данни сами." },
      { title: "Обучение по изкуствен интелект", text: "Екипът работи по-бързо с AI още на следващия ден.", page: "training" },
      { title: "Оптимизация за AI търсачки (GEO)", text: "ChatGPT, Gemini и Perplexity да препоръчват вашата фирма, когато клиентите питат.", page: "geo" },
      { title: "Отчети и анализи", text: "Печалба по проект и клиент, винаги актуална." },
      { title: "Документи и знания", text: "Намирате нужния договор за секунди." },
    ],
  },
  integration: {
    label: "Интеграция",
    title: "Внедряваме, без да спирате работа",
    text: "Екипът работи с познатите програми. Ние ги свързваме и внедряваме AI там, където спестява време.",
    aria: "Схема на интеграцията",
    sources: ["Имейл", "Excel и таблици", "Счетоводен софтуер", "Телефония", "Viber и чат", "Облачни документи", "Уебсайт и форми"],
    hubLabel: "Всичко свързано",
    hubTitle: "Данни и автоматизации на едно място",
    outcomes: ["По-малко ръчна работа", "По-бързи решения", "Едни и същи данни навсякъде"],
  },
  training: {
    label: "Обучение",
    title: "Екип, който знае как да ползва изкуствен интелект",
    text: "Обучаваме с примери от вашата работа, не от учебник.",
    link: "Обучение по изкуствен интелект за екипи →",
    items: [
      { title: "Работилници за екипи", text: "Упражнения върху реални задачи." },
      { title: "Обучение по роли", text: "Отделно за продажби, финанси и ръководство." },
      { title: "Вътрешни експерти", text: "Ваши хора, които помагат на останалите." },
      { title: "Правила и сигурност", text: "Ясно е кои данни къде се ползват." },
    ],
  },
  method: {
    label: "Как работим",
    steps: [
      { title: "Анализ", text: "Намираме къде се губи време." },
      { title: "План и цена", text: "Ясен план с цена по етапи." },
      { title: "Внедряване", text: "Пускаме на етапи, без да спирате работа." },
      { title: "Обучение и развитие", text: "Обучаваме екипа и добавяме нови автоматизации." },
    ],
  },
  caseStudy: {
    label: "Казус · Строителство и имоти",
    title: "Шест таблици, заменени от една система",
    text: "Продажби, договори и строителство се водеха в отделни файлове. Сега всичко е в една CRM система за недвижими имоти.",
    aria: "Автоматизираният процес на продажба",
    flow: [
      { tag: "AI асистент", title: "Запитване" },
      { tag: "Продажби", title: "Оглед и резервация" },
      { tag: "Автоматично", title: "Договор по шаблон" },
      { tag: "Автоматично", title: "Напомняния за плащане" },
      { tag: "Строителство", title: "Предаване на имота" },
      { tag: "Ръководство", title: "Отчет в реално време" },
    ],
    caption: "Един запис за клиент, от запитването до ключа.",
  },
  contact: {
    title: "Кой процес ви отнема най-много време?",
    text: "Разкажете ни. Ще ви покажем как изглежда автоматизиран.",
  },
};

const en: HomeContent = {
  hero: {
    eyebrow: "Business process automation with artificial intelligence",
    titleBefore: "Smart systems that take over ",
    titleAfter: " for your team.",
    words: ["the routine", "invoices", "reports", "enquiries", "contracts"],
    text: "Remove the routine. Focus on what really matters.",
    logAria: "Example of automations in real time",
    logTitle: "Automations running",
    logTag: "example",
    events: [
      ["Supplier invoice read", "for approval"],
      ["New enquiry from the website", "contact in CRM"],
      ["Phone call summarised", "2 tasks"],
      ["Contract generated from template", "for signature"],
      ["Payment reminder", "sent"],
      ["Stock below minimum", "order"],
      ["Weekly report updated", "ready"],
      ["AI assistant replied to a customer", "resolved"],
    ],
  },
  marquee: {
    aria: "Principles",
    items: ["No double entry", "No manual copying", "No waiting for approval"],
    highlight: "More time for what matters",
  },
  stats: {
    aria: "Results",
    label: "What you gain",
    items: [
      { to: 70, prefix: "up to", suffix: "%", label: "less manual work" },
      { to: 10, suffix: " h", label: "saved per person each week" },
      { to: 3, suffix: "×", label: "faster replies to customers" },
      { to: 4, suffix: " wks", label: "to the first working automation" },
    ],
  },
  automations: {
    label: "Business process automation · examples",
    title: "Hours of work today. Minutes tomorrow.",
    text: "Something happens, the system handles it, you get the finished result.",
    columns: ["When…", "the system…", "and the result is"],
    rows: [
      ["An invoice arrives", "reads it, checks it and sends it for approval", "Booked in minutes, not days"],
      ["A customer writes at 11 pm", "replies and logs the enquiry", "A ready lead is waiting in the morning"],
      ["A call ends", "records a summary and the next steps", "Nothing gets lost"],
      ["You win a deal", "prepares the contract and the tasks", "The contract is ready at once"],
      ["Monday comes", "gathers the data into a report", "You see the full picture with no manual work"],
    ],
  },
  services: {
    title: "AI solutions for business",
    text: "We choose what fits your company.",
    aiLink: "AI for business →",
    items: [
      { title: "CRM and ERP systems", text: "Orders, stock, customers and sales in one CRM and ERP system." },
      { title: "AI assistants and website chatbot", text: "They answer customers and staff around the clock." },
      { title: "Business process automation", text: "Approvals, documents and notifications with no manual work." },
      { title: "System integration", text: "Your software exchanges data by itself." },
      { title: "AI training for teams", text: "Your team works faster with AI from the next day.", page: "training" },
      { title: "AI search optimization (GEO)", text: "So ChatGPT, Gemini and Perplexity recommend your company when customers ask.", page: "geo" },
      { title: "Reports and analytics", text: "Profit by project and customer, always up to date." },
      { title: "Documents and knowledge", text: "Find the contract you need in seconds." },
    ],
  },
  integration: {
    label: "Integration",
    title: "We roll out without stopping your work",
    text: "Your team keeps the tools it knows. We connect them and add AI where it saves time.",
    aria: "Integration diagram",
    sources: ["Email", "Excel and spreadsheets", "Accounting software", "Telephony", "Viber and chat", "Cloud documents", "Website and forms"],
    hubLabel: "Everything connected",
    hubTitle: "Data and automations in one place",
    outcomes: ["Less manual work", "Faster decisions", "The same data everywhere"],
  },
  training: {
    label: "Training",
    title: "A team that knows how to use AI",
    text: "We train with examples from your own work, not from a textbook.",
    link: "AI training for teams →",
    items: [
      { title: "Team workshops", text: "Exercises on real tasks." },
      { title: "Training by role", text: "Separate tracks for sales, finance and management." },
      { title: "In-house experts", text: "Your own people who help the rest." },
      { title: "Rules and security", text: "It is clear which data is used where." },
    ],
  },
  method: {
    label: "How we work",
    steps: [
      { title: "Analysis", text: "We find where time is lost." },
      { title: "Plan and price", text: "A clear plan with a price for each stage." },
      { title: "Rollout", text: "We launch in stages, without stopping your work." },
      { title: "Training and growth", text: "We train the team and add new automations." },
    ],
  },
  caseStudy: {
    label: "Case study · Construction and real estate",
    title: "Six spreadsheets replaced by one system",
    text: "Sales, contracts and construction were tracked in separate files. Now everything is in one real estate CRM system.",
    aria: "The automated sales process",
    flow: [
      { tag: "AI assistant", title: "Enquiry" },
      { tag: "Sales", title: "Viewing and reservation" },
      { tag: "Automatic", title: "Contract from a template" },
      { tag: "Automatic", title: "Payment reminders" },
      { tag: "Construction", title: "Property handover" },
      { tag: "Management", title: "Real-time report" },
    ],
    caption: "One record per customer, from the first enquiry to the keys.",
  },
  contact: {
    title: "Which process takes most of your time?",
    text: "Tell us. We will show you what it looks like automated.",
  },
};

export const HOME: Record<Lang, HomeContent> = { bg, en };
