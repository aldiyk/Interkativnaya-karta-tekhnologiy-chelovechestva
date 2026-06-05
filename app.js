const categories = [
  { id: "materials", name: "Материалы", color: "#d64b3a" },
  { id: "energy", name: "Энергия", color: "#d18b00" },
  { id: "information", name: "Информация", color: "#2f68b7" },
  { id: "life", name: "Жизнь", color: "#2f8b57" },
  { id: "transport", name: "Движение", color: "#7357c8" },
  { id: "society", name: "Общество", color: "#8a5f2d" }
];

const eras = [
  { label: "Доистория", range: "2,6 млн - 10 тыс. до н. э.", x1: 40, x2: 285 },
  { label: "Неолит", range: "10 тыс. - 4 тыс. до н. э.", x1: 285, x2: 455 },
  { label: "Древний мир", range: "4 тыс. до н. э. - 500 г.", x1: 455, x2: 710 },
  { label: "Средневековье", range: "500 - 1500", x1: 710, x2: 845 },
  { label: "Индустриальная эра", range: "1500 - 1945", x1: 845, x2: 1120 },
  { label: "Цифровая эра", range: "1945 - сегодня", x1: 1120, x2: 1520 }
];

const technologies = [
  {
    id: "stone-tools",
    title: "Каменные орудия",
    year: -2600000,
    category: "materials",
    x: 6,
    y: 18,
    summary: "Первый большой технологический слой: внешние инструменты расширяют силу, точность и доступ к пище.",
    impact: ["резка, охота и обработка материалов", "передача навыков через изготовление", "основа для всех последующих инструментов"]
  },
  {
    id: "fire",
    title: "Управление огнем",
    year: -400000,
    category: "energy",
    x: 10,
    y: 36,
    summary: "Огонь дал тепло, свет, защиту, приготовление пищи и первый управляемый источник энергии.",
    impact: ["готовка и рост доступной энергии из еды", "обжиг, плавка и химические превращения", "ночные стоянки и социальные ритуалы"]
  },
  {
    id: "language",
    title: "Речь и символы",
    year: -100000,
    category: "information",
    x: 15,
    y: 54,
    summary: "Символическая коммуникация превращает опыт группы в накапливаемое знание.",
    impact: ["обучение сложным приемам", "координация больших групп", "мифы, планы и абстрактные правила"]
  },
  {
    id: "agriculture",
    title: "Земледелие",
    year: -10000,
    category: "life",
    x: 22,
    y: 78,
    summary: "Переход к выращиванию растений создал избытки, поселения и плотные общества.",
    impact: ["пищевой surplus и специализация", "рост поселений", "новые формы собственности и управления"]
  },
  {
    id: "domestication",
    title: "Одомашнивание",
    year: -9000,
    category: "life",
    x: 24,
    y: 66,
    summary: "Животные становятся источником пищи, тяги, транспорта, материалов и совместной работы.",
    impact: ["молоко, шерсть, мясо и кожа", "тяговая сила", "ускорение обмена между регионами"]
  },
  {
    id: "pottery",
    title: "Керамика",
    year: -7000,
    category: "materials",
    x: 26,
    y: 28,
    summary: "Обожженная глина сделала хранение, приготовление и химические процессы намного надежнее.",
    impact: ["долгое хранение зерна и воды", "термическая обработка веществ", "массовые стандартизируемые емкости"]
  },
  {
    id: "irrigation",
    title: "Ирригация",
    year: -6000,
    category: "society",
    x: 29,
    y: 86,
    summary: "Управление водой связало инженерные работы с календарем, властью и коллективной организацией.",
    impact: ["устойчивые урожаи", "крупные общественные работы", "администрация и учет ресурсов"]
  },
  {
    id: "bronze",
    title: "Бронзовая металлургия",
    year: -3300,
    category: "materials",
    x: 35,
    y: 20,
    summary: "Сплавы меди и олова дали более прочные инструменты, оружие и ремесленные стандарты.",
    impact: ["литейное производство", "торговля рудой на дальние расстояния", "профессиональные мастерские"]
  },
  {
    id: "wheel",
    title: "Колесо и ось",
    year: -3500,
    category: "transport",
    x: 36,
    y: 60,
    summary: "Колесо резко снизило стоимость перевозки грузов по суше и стало базой для механизмов.",
    impact: ["повозки и логистика", "гончарный круг", "вращательные механизмы"]
  },
  {
    id: "writing",
    title: "Письменность",
    year: -3200,
    category: "information",
    x: 39,
    y: 46,
    summary: "Письмо отделило память общества от человеческой памяти и создало долговременный учет.",
    impact: ["налоги, законы и договоры", "передача знаний через поколения", "математика и архивы"]
  },
  {
    id: "sailing",
    title: "Парусное судно",
    year: -3000,
    category: "transport",
    x: 41,
    y: 70,
    summary: "Парус использует ветер как двигатель и открывает морские торговые сети.",
    impact: ["дальняя торговля", "карты побережий и навигация", "обмен культурами и технологиями"]
  },
  {
    id: "iron",
    title: "Железная металлургия",
    year: -1200,
    category: "materials",
    x: 46,
    y: 24,
    summary: "Железо стало доступной прочной основой для орудий, оружия, сельского хозяйства и строительства.",
    impact: ["массовые металлические инструменты", "плуги и обработка тяжелых почв", "рост военной и строительной мощности"]
  },
  {
    id: "coinage",
    title: "Монеты и рынки",
    year: -600,
    category: "society",
    x: 50,
    y: 84,
    summary: "Стандартизированные деньги ускорили обмен, налоги, цены и сложные экономические связи.",
    impact: ["сравнимые цены", "дальняя торговля", "финансовый учет и налогообложение"]
  },
  {
    id: "paper",
    title: "Бумага",
    year: 105,
    category: "information",
    x: 55,
    y: 44,
    summary: "Дешевый легкий носитель сделал знания, бюрократию и образование намного масштабнее.",
    impact: ["доступные книги и документы", "административные системы", "накопление научных записей"]
  },
  {
    id: "compass",
    title: "Компас",
    year: 1100,
    category: "transport",
    x: 61,
    y: 63,
    summary: "Магнитная навигация уменьшила зависимость от видимых ориентиров и звезд.",
    impact: ["морские маршруты вне береговой линии", "глобальная торговля", "точнее картография"]
  },
  {
    id: "printing",
    title: "Печатный станок",
    year: 1450,
    category: "information",
    x: 66,
    y: 42,
    summary: "Массовое тиражирование текста резко снизило цену знаний и ускорило научные споры.",
    impact: ["распространение грамотности", "стандартизация текстов", "ускорение науки и реформ"]
  },
  {
    id: "steam",
    title: "Паровая машина",
    year: 1712,
    category: "energy",
    x: 73,
    y: 34,
    summary: "Тепловая энергия превращается в механическую работу независимо от ветра, воды и мышц.",
    impact: ["фабрики и шахты", "железные дороги и пароходы", "индустриальная урбанизация"]
  },
  {
    id: "vaccination",
    title: "Вакцинация",
    year: 1796,
    category: "life",
    x: 74,
    y: 77,
    summary: "Профилактическая медицина начинает управлять рисками болезней до их массового распространения.",
    impact: ["снижение смертности", "общественное здравоохранение", "биомедицинские исследования иммунитета"]
  },
  {
    id: "telegraph",
    title: "Телеграф",
    year: 1837,
    category: "information",
    x: 78,
    y: 49,
    summary: "Сообщения впервые движутся быстрее транспорта и связывают рынки, государства и прессу.",
    impact: ["мгновенные новости", "координация железных дорог", "глобальные кабельные сети"]
  },
  {
    id: "combustion",
    title: "Двигатель внутреннего сгорания",
    year: 1876,
    category: "transport",
    x: 80,
    y: 62,
    summary: "Компактный двигатель дал автономную тягу автомобилям, самолетам и мобильным машинам.",
    impact: ["автомобильная мобильность", "авиация", "механизация сельского хозяйства"]
  },
  {
    id: "electric-grid",
    title: "Электросеть",
    year: 1882,
    category: "energy",
    x: 81,
    y: 31,
    summary: "Централизованное производство и распределение электричества создали универсальную инфраструктуру энергии.",
    impact: ["освещение и электропривод", "городская инфраструктура", "база для электроники"]
  },
  {
    id: "assembly-line",
    title: "Конвейер",
    year: 1913,
    category: "society",
    x: 84,
    y: 18,
    summary: "Поточное производство соединяет стандартизацию, разделение труда и массовый рынок.",
    impact: ["дешевые массовые товары", "новая организация труда", "масштабирование качества"]
  },
  {
    id: "antibiotics",
    title: "Антибиотики",
    year: 1928,
    category: "life",
    x: 86,
    y: 76,
    summary: "Лекарства против бактериальных инфекций меняют хирургию, продолжительность жизни и демографию.",
    impact: ["контроль инфекций", "безопаснее операции", "индустрия фармацевтики"]
  },
  {
    id: "computer",
    title: "Электронный компьютер",
    year: 1945,
    category: "information",
    x: 87,
    y: 43,
    summary: "Автоматическое вычисление превращает математику, управление и моделирование в промышленную силу.",
    impact: ["расчеты и симуляции", "автоматизация управления", "новые профессии и отрасли"]
  },
  {
    id: "transistor",
    title: "Транзистор",
    year: 1947,
    category: "materials",
    x: 89,
    y: 34,
    summary: "Полупроводниковый переключатель сделал электронику компактной, надежной и массовой.",
    impact: ["микросхемы", "портативная электроника", "экспоненциальное удешевление вычислений"]
  },
  {
    id: "satellites",
    title: "Спутники и GPS",
    year: 1957,
    category: "transport",
    x: 91,
    y: 64,
    summary: "Космическая инфраструктура дала глобальную связь, наблюдение Земли и точное позиционирование.",
    impact: ["навигация и логистика", "метеорология", "глобальные телекоммуникации"]
  },
  {
    id: "internet",
    title: "Интернет",
    year: 1969,
    category: "information",
    x: 93,
    y: 49,
    summary: "Сеть сетей связывает компьютеры, людей, сервисы и данные в единую информационную среду.",
    impact: ["глобальная коммуникация", "цифровая экономика", "распределенное знание"]
  },
  {
    id: "renewables",
    title: "ВИЭ и накопители",
    year: 2000,
    category: "energy",
    x: 95,
    y: 28,
    summary: "Солнечная, ветровая генерация и батареи меняют энергосистемы в сторону распределенности.",
    impact: ["низкоуглеродная энергия", "электромобильность", "устойчивость локальных сетей"]
  },
  {
    id: "crispr",
    title: "CRISPR",
    year: 2012,
    category: "life",
    x: 96,
    y: 78,
    summary: "Точный инструмент редактирования генома сделал биотехнологии быстрее, дешевле и доступнее.",
    impact: ["генная терапия", "агробиотехнологии", "исследование функций генов"]
  },
  {
    id: "ai",
    title: "Современный ИИ",
    year: 2012,
    category: "information",
    x: 98,
    y: 42,
    summary: "Глубокое обучение и большие модели переводят данные, вычисления и язык в новый слой автоматизации.",
    impact: ["распознавание образов и речи", "генеративные инструменты", "ускорение исследований и разработки"]
  }
];

const additionalTechnologies = [
  {
    id: "clothing",
    title: "Одежда и шитье",
    year: -70000,
    category: "materials",
    x: 12,
    y: 22,
    importance: "minor",
    kind: "Технология",
    summary: "Шитье, шкуры и волокна расширили пригодные для жизни климатические зоны.",
    impact: ["защита от холода", "миграции в новые регионы", "развитие игл, нитей и текстиля"]
  },
  {
    id: "bow-arrow",
    title: "Лук и стрелы",
    year: -64000,
    category: "materials",
    x: 14,
    y: 50,
    importance: "minor",
    kind: "Технология",
    summary: "Дистанционное оружие усилило охоту, оборону и точность обработки материалов.",
    impact: ["более эффективная охота", "составные материалы", "новые формы военной организации"]
  },
  {
    id: "boats",
    title: "Первые лодки",
    year: -50000,
    category: "transport",
    x: 16,
    y: 76,
    importance: "minor",
    kind: "Технология",
    summary: "Водный транспорт сделал реки и моря путями миграции, торговли и обмена.",
    impact: ["заселение островов", "рыболовство и прибрежные сети", "предпосылка морской навигации"]
  },
  {
    id: "cave-art",
    title: "Наскальное искусство",
    year: -40000,
    category: "information",
    x: 18,
    y: 26,
    importance: "minor",
    kind: "Событие",
    summary: "Изображения и знаки стали ранним способом фиксировать смыслы вне устной речи.",
    impact: ["визуальная память группы", "ритуалы и обучение", "зачатки символических систем"]
  },
  {
    id: "textiles",
    title: "Текстиль",
    year: -27000,
    category: "materials",
    x: 20,
    y: 34,
    importance: "minor",
    kind: "Технология",
    summary: "Плетение, нити и ткани дали одежду, сети, мешки, паруса и ремесленную специализацию.",
    impact: ["легкие материалы", "рыболовные и грузовые сети", "основа будущей фабричной индустрии"]
  },
  {
    id: "settlements",
    title: "Постоянные поселения",
    year: -9500,
    category: "society",
    x: 23,
    y: 82,
    importance: "minor",
    kind: "Событие",
    summary: "Оседлая жизнь усилила накопление запасов, строительство и социальную сложность.",
    impact: ["дома и хранилища", "соседские общины", "рост управления и обмена"]
  },
  {
    id: "fermentation",
    title: "Ферментация",
    year: -7000,
    category: "life",
    x: 27,
    y: 70,
    importance: "minor",
    kind: "Биотехнология",
    summary: "Брожение стало ранним управлением микроорганизмами для еды, напитков и хранения.",
    impact: ["консервация продуктов", "хлеб, сыр и напитки", "практическая микробиология до науки"]
  },
  {
    id: "copper",
    title: "Медная металлургия",
    year: -5000,
    category: "materials",
    x: 31,
    y: 20,
    importance: "minor",
    kind: "Технология",
    summary: "Медь стала промежуточным шагом между камнем и сложными металлическими сплавами.",
    impact: ["плавка руды", "литейные навыки", "путь к бронзе"]
  },
  {
    id: "cities",
    title: "Первые города",
    year: -4000,
    category: "society",
    x: 34,
    y: 78,
    importance: "minor",
    kind: "Событие",
    summary: "Города соединили ремесла, администрацию, торговлю и плотную культурную среду.",
    impact: ["профессиональная специализация", "рынки и храмы", "управление большими общинами"]
  },
  {
    id: "plow",
    title: "Плуг",
    year: -3500,
    category: "life",
    x: 35,
    y: 70,
    importance: "minor",
    kind: "Технология",
    summary: "Плуг увеличил продуктивность земледелия и сделал возможной обработку тяжелых почв.",
    impact: ["рост урожайности", "тяговые животные", "расширение пахотных земель"]
  },
  {
    id: "mathematics",
    title: "Математика",
    year: -3000,
    category: "information",
    x: 40,
    y: 36,
    importance: "minor",
    kind: "Наука",
    summary: "Счет, геометрия и измерения связали хозяйство, астрономию и строительство.",
    impact: ["календарь и учет", "инженерия", "основа вычислений"]
  },
  {
    id: "glass",
    title: "Стекло",
    year: -1500,
    category: "materials",
    x: 44,
    y: 20,
    importance: "minor",
    kind: "Материал",
    summary: "Стекло дало прозрачные сосуды, линзы, оптику и позднее волоконную связь.",
    impact: ["химическая посуда", "линзы и приборы", "окна и оптические системы"]
  },
  {
    id: "law-code",
    title: "Писаные законы",
    year: -1750,
    category: "society",
    x: 45,
    y: 84,
    importance: "minor",
    kind: "Событие",
    summary: "Законы, зафиксированные письменно, сделали власть и договоры более устойчивыми.",
    impact: ["публичные правила", "суд и ответственность", "административная память"]
  },
  {
    id: "alphabet",
    title: "Алфавит",
    year: -1050,
    category: "information",
    x: 48,
    y: 42,
    importance: "minor",
    kind: "Информационная система",
    summary: "Алфавит резко упростил запись речи и расширил грамотность.",
    impact: ["дешевле обучение письму", "масштабирование текстов", "основа многих письменных культур"]
  },
  {
    id: "roads",
    title: "Дорожные сети",
    year: -500,
    category: "transport",
    x: 50,
    y: 62,
    importance: "minor",
    kind: "Инфраструктура",
    summary: "Дороги превратили территорию в связанную систему обмена, армии и управления.",
    impact: ["регулярная логистика", "почта и торговля", "интеграция государств"]
  },
  {
    id: "sanitation",
    title: "Канализация и санитария",
    year: -300,
    category: "society",
    x: 52,
    y: 74,
    importance: "minor",
    kind: "Инфраструктура",
    summary: "Водопровод, стоки и гигиена стали базой здоровья плотных городов.",
    impact: ["меньше эпидемий", "городская инженерия", "общественное здоровье"]
  },
  {
    id: "concrete",
    title: "Бетон",
    year: -200,
    category: "materials",
    x: 54,
    y: 20,
    importance: "minor",
    kind: "Материал",
    summary: "Бетон позволил строить прочные арки, купола, порты и массовую инфраструктуру.",
    impact: ["долговечное строительство", "мосты и акведуки", "городские масштабы"]
  },
  {
    id: "cartography",
    title: "Картография",
    year: 150,
    category: "information",
    x: 55,
    y: 52,
    importance: "minor",
    kind: "Информационная система",
    summary: "Карты превратили пространство в знание, пригодное для навигации и власти.",
    impact: ["планирование маршрутов", "география и империи", "морская навигация"]
  },
  {
    id: "zero",
    title: "Ноль",
    year: 500,
    category: "information",
    x: 58,
    y: 34,
    importance: "minor",
    kind: "Открытие",
    summary: "Позиционная запись с нулем сделала вычисления компактными и универсальными.",
    impact: ["алгебра и алгоритмы", "научные расчеты", "цифровые вычисления"]
  },
  {
    id: "gunpowder",
    title: "Порох",
    year: 900,
    category: "energy",
    x: 60,
    y: 27,
    importance: "minor",
    kind: "Технология",
    summary: "Химическая энергия пороха изменила войну, горное дело и инженерные работы.",
    impact: ["огнестрельное оружие", "взрывные работы", "путь к ракетной технике"]
  },
  {
    id: "windmill",
    title: "Ветряная мельница",
    year: 900,
    category: "energy",
    x: 61,
    y: 31,
    importance: "minor",
    kind: "Энергетика",
    summary: "Ветряные машины превратили поток воздуха в муку, воду и механическую работу.",
    impact: ["механизация до пара", "мельницы и насосы", "использование возобновляемой энергии"]
  },
  {
    id: "university",
    title: "Университеты",
    year: 1088,
    category: "society",
    x: 62,
    y: 84,
    importance: "minor",
    kind: "Институт",
    summary: "Университеты сделали знание устойчивой социальной инфраструктурой.",
    impact: ["профессиональная ученость", "дисциплины и дипломы", "долгая передача знаний"]
  },
  {
    id: "mechanical-clock",
    title: "Механические часы",
    year: 1300,
    category: "information",
    x: 64,
    y: 40,
    importance: "minor",
    kind: "Технология",
    summary: "Точное измерение времени изменило труд, навигацию, науку и городскую дисциплину.",
    impact: ["синхронизация общества", "точные эксперименты", "машинная культура"]
  },
  {
    id: "double-entry",
    title: "Двойная бухгалтерия",
    year: 1494,
    category: "society",
    x: 66,
    y: 82,
    importance: "minor",
    kind: "Информационная система",
    summary: "Бухгалтерский учет сделал капитал, прибыль и риск измеримыми.",
    impact: ["коммерческие компании", "финансовая прозрачность", "масштабирование торговли"]
  },
  {
    id: "microscope",
    title: "Микроскоп",
    year: 1590,
    category: "information",
    x: 69,
    y: 25,
    importance: "minor",
    kind: "Научный прибор",
    summary: "Микроскоп открыл невидимый мир клеток, тканей и микроорганизмов.",
    impact: ["клеточная биология", "микробиология", "точная медицина"]
  },
  {
    id: "telescope",
    title: "Телескоп",
    year: 1608,
    category: "information",
    x: 70,
    y: 18,
    importance: "minor",
    kind: "Научный прибор",
    summary: "Телескоп расширил наблюдаемую Вселенную и ускорил научную революцию.",
    impact: ["астрономия", "проверка моделей мира", "оптика и приборостроение"]
  },
  {
    id: "scientific-method",
    title: "Научный метод",
    year: 1620,
    category: "information",
    x: 70,
    y: 36,
    importance: "minor",
    kind: "Наука",
    summary: "Эксперимент, проверка и публикация сделали знание системно исправляемым.",
    impact: ["ускорение открытий", "повторяемость", "связь науки и техники"]
  },
  {
    id: "calculus",
    title: "Математический анализ",
    year: 1687,
    category: "information",
    x: 72,
    y: 42,
    importance: "minor",
    kind: "Открытие",
    summary: "Анализ движения и изменения стал языком физики, инженерии и моделирования.",
    impact: ["механика и траектории", "оптимизация", "современные вычисления"]
  },
  {
    id: "steam-locomotive",
    title: "Паровоз",
    year: 1804,
    category: "transport",
    x: 74,
    y: 64,
    importance: "minor",
    kind: "Транспорт",
    summary: "Паровоз сделал сухопутные перевозки массовыми, регулярными и быстрыми.",
    impact: ["железнодорожные сети", "единые рынки", "индустриальная урбанизация"]
  },
  {
    id: "photography",
    title: "Фотография",
    year: 1839,
    category: "information",
    x: 76,
    y: 34,
    importance: "minor",
    kind: "Медиа",
    summary: "Фотография дала механическую фиксацию изображений и новую культуру доказательства.",
    impact: ["документация", "визуальные медиа", "научная регистрация"]
  },
  {
    id: "anesthesia",
    title: "Анестезия",
    year: 1846,
    category: "life",
    x: 76,
    y: 76,
    importance: "minor",
    kind: "Медицина",
    summary: "Обезболивание сделало сложную хирургию возможной и гуманной.",
    impact: ["долгие операции", "современная хирургия", "развитие клиник"]
  },
  {
    id: "germ-theory",
    title: "Микробная теория",
    year: 1861,
    category: "life",
    x: 78,
    y: 72,
    importance: "minor",
    kind: "Открытие",
    summary: "Понимание роли микробов связало гигиену, вакцины, стерилизацию и антибиотики.",
    impact: ["антисептика", "эпидемиология", "контроль инфекций"]
  },
  {
    id: "periodic-table",
    title: "Периодическая таблица",
    year: 1869,
    category: "information",
    x: 79,
    y: 19,
    importance: "minor",
    kind: "Наука",
    summary: "Периодическая система упорядочила элементы и позволила предсказывать свойства веществ.",
    impact: ["современная химия", "материаловедение", "поиск новых веществ"]
  },
  {
    id: "telephone",
    title: "Телефон",
    year: 1876,
    category: "information",
    x: 80,
    y: 39,
    importance: "minor",
    kind: "Связь",
    summary: "Голосовая связь на расстоянии изменила бизнес, быт и координацию.",
    impact: ["мгновенные разговоры", "коммуникационные сети", "путь к мобильной связи"]
  },
  {
    id: "radio",
    title: "Радио",
    year: 1895,
    category: "information",
    x: 82,
    y: 33,
    importance: "minor",
    kind: "Связь",
    summary: "Беспроводная передача сигналов дала массовое вещание и мобильную связь.",
    impact: ["радиовещание", "морская и авиационная связь", "беспроводные сети"]
  },
  {
    id: "airplane",
    title: "Самолет",
    year: 1903,
    category: "transport",
    x: 83,
    y: 64,
    importance: "minor",
    kind: "Транспорт",
    summary: "Управляемый полет резко сократил расстояния между странами и континентами.",
    impact: ["глобальная мобильность", "авиационная логистика", "воздушная разведка и наука"]
  },
  {
    id: "plastics",
    title: "Пластмассы",
    year: 1907,
    category: "materials",
    x: 84,
    y: 22,
    importance: "minor",
    kind: "Материал",
    summary: "Синтетические полимеры дали дешевые, легкие и формуемые материалы.",
    impact: ["массовые товары", "изоляция и упаковка", "новая химическая индустрия"]
  },
  {
    id: "haber-bosch",
    title: "Процесс Габера-Боша",
    year: 1909,
    category: "life",
    x: 85,
    y: 80,
    importance: "minor",
    kind: "Промышленная биосфера",
    summary: "Синтез аммиака сделал удобрения массовыми и изменил питание планеты.",
    impact: ["рост урожайности", "азотная химия", "поддержка миллиардов людей"]
  },
  {
    id: "rockets",
    title: "Жидкостные ракеты",
    year: 1926,
    category: "transport",
    x: 86,
    y: 58,
    importance: "minor",
    kind: "Транспорт",
    summary: "Ракетные двигатели открыли путь к космосу, спутникам и межпланетным миссиям.",
    impact: ["космонавтика", "спутниковая инфраструктура", "высокоэнергетические двигатели"]
  },
  {
    id: "nuclear-energy",
    title: "Ядерная энергия",
    year: 1942,
    category: "energy",
    x: 87,
    y: 27,
    importance: "minor",
    kind: "Энергетика",
    summary: "Управляемая цепная реакция дала новый источник энергии и новую геополитическую силу.",
    impact: ["атомные станции", "радиоизотопы", "ядерная эпоха"]
  },
  {
    id: "dna",
    title: "Структура ДНК",
    year: 1953,
    category: "life",
    x: 89,
    y: 73,
    importance: "minor",
    kind: "Открытие",
    summary: "Двойная спираль объяснила молекулярную основу наследственности.",
    impact: ["молекулярная биология", "генетическая диагностика", "редактирование генома"]
  },
  {
    id: "integrated-circuit",
    title: "Интегральная схема",
    year: 1958,
    category: "materials",
    x: 90,
    y: 22,
    importance: "minor",
    kind: "Технология",
    summary: "Микросхемы объединили множество транзисторов в компактные электронные системы.",
    impact: ["миниатюризация", "массовая электроника", "компьютеры и связь"]
  },
  {
    id: "laser",
    title: "Лазер",
    year: 1960,
    category: "energy",
    x: 91,
    y: 31,
    importance: "minor",
    kind: "Технология",
    summary: "Управляемый когерентный свет стал инструментом измерений, связи, медицины и производства.",
    impact: ["оптоволоконная связь", "точная резка", "медицина и сканирование"]
  },
  {
    id: "moon-landing",
    title: "Высадка на Луну",
    year: 1969,
    category: "transport",
    x: 93,
    y: 62,
    importance: "minor",
    kind: "Событие",
    summary: "Пилотируемая посадка на Луну стала символом зрелости ракетной, вычислительной и системной инженерии.",
    impact: ["космические программы", "надежная системная инженерия", "новые материалы и приборы"]
  },
  {
    id: "microprocessor",
    title: "Микропроцессор",
    year: 1971,
    category: "information",
    x: 94,
    y: 47,
    importance: "minor",
    kind: "Технология",
    summary: "Процессор на одной микросхеме сделал вычисления встраиваемыми и массовыми.",
    impact: ["персональные компьютеры", "встроенные системы", "мобильная электроника"]
  },
  {
    id: "personal-computer",
    title: "Персональный компьютер",
    year: 1977,
    category: "information",
    x: 95,
    y: 51,
    importance: "minor",
    kind: "Технология",
    summary: "Компьютеры вышли из лабораторий и корпораций в дома, школы и малый бизнес.",
    impact: ["личная продуктивность", "массовое программирование", "цифровая грамотность"]
  },
  {
    id: "mobile-phone",
    title: "Мобильный телефон",
    year: 1983,
    category: "information",
    x: 96,
    y: 42,
    importance: "minor",
    kind: "Связь",
    summary: "Мобильная связь отвязала коммуникацию от места и изменила повседневную координацию.",
    impact: ["связь в движении", "сотовые сети", "предпосылка смартфонов"]
  },
  {
    id: "world-wide-web",
    title: "World Wide Web",
    year: 1989,
    category: "information",
    x: 97,
    y: 37,
    importance: "minor",
    kind: "Информационная система",
    summary: "Веб сделал интернет пространством документов, ссылок, сервисов и массовой публикации.",
    impact: ["сайты и браузеры", "поиск и онлайн-сервисы", "глобальная публикация"]
  },
  {
    id: "human-genome",
    title: "Проект генома человека",
    year: 2003,
    category: "life",
    x: 98,
    y: 78,
    importance: "minor",
    kind: "Событие",
    summary: "Секвенирование генома человека сделало биологию масштабной информационной наукой.",
    impact: ["геномная медицина", "биоинформатика", "персонализированные исследования"]
  },
  {
    id: "smartphone",
    title: "Смартфон",
    year: 2007,
    category: "information",
    x: 98,
    y: 52,
    importance: "minor",
    kind: "Технология",
    summary: "Смартфон объединил компьютер, камеру, навигацию и интернет в карманном устройстве.",
    impact: ["постоянный доступ к сети", "мобильные приложения", "платформенная экономика"]
  },
  {
    id: "blockchain",
    title: "Блокчейн",
    year: 2009,
    category: "society",
    x: 99,
    y: 84,
    importance: "minor",
    kind: "Информационная система",
    summary: "Распределенный реестр предложил новый способ согласовывать записи без центрального оператора.",
    impact: ["криптовалюты", "цифровая собственность", "эксперименты с доверенными системами"]
  },
  {
    id: "quantum-computing",
    title: "Квантовые вычисления",
    year: 2019,
    category: "information",
    x: 99,
    y: 25,
    importance: "minor",
    kind: "Исследовательская технология",
    summary: "Квантовые компьютеры используют свойства квантовых систем для новых классов вычислений.",
    impact: ["моделирование материалов", "криптография", "новые вычислительные архитектуры"]
  },
  {
    id: "mrna-vaccines",
    title: "мРНК-вакцины",
    year: 2020,
    category: "life",
    x: 99,
    y: 70,
    importance: "minor",
    kind: "Биотехнология",
    summary: "Платформы мРНК показали, как быстро проектировать и производить новые вакцины.",
    impact: ["быстрая разработка вакцин", "платформенная биомедицина", "новые терапии"]
  }
];

technologies.push(...additionalTechnologies);

const links = [
  ["stone-tools", "fire"],
  ["stone-tools", "pottery"],
  ["fire", "bronze"],
  ["fire", "iron"],
  ["language", "writing"],
  ["agriculture", "domestication"],
  ["agriculture", "irrigation"],
  ["agriculture", "wheel"],
  ["agriculture", "writing"],
  ["domestication", "wheel"],
  ["pottery", "bronze"],
  ["bronze", "iron"],
  ["writing", "coinage"],
  ["writing", "paper"],
  ["sailing", "compass"],
  ["paper", "printing"],
  ["compass", "satellites"],
  ["printing", "telegraph"],
  ["steam", "electric-grid"],
  ["steam", "combustion"],
  ["steam", "assembly-line"],
  ["vaccination", "antibiotics"],
  ["telegraph", "internet"],
  ["combustion", "satellites"],
  ["electric-grid", "transistor"],
  ["electric-grid", "computer"],
  ["assembly-line", "transistor"],
  ["computer", "internet"],
  ["transistor", "computer"],
  ["transistor", "renewables"],
  ["satellites", "internet"],
  ["internet", "ai"],
  ["computer", "ai"],
  ["antibiotics", "crispr"],
  ["internet", "crispr"]
];

const additionalLinks = [
  ["stone-tools", "clothing"],
  ["stone-tools", "bow-arrow"],
  ["stone-tools", "boats"],
  ["language", "cave-art"],
  ["clothing", "textiles"],
  ["textiles", "sailing"],
  ["textiles", "assembly-line"],
  ["boats", "sailing"],
  ["bow-arrow", "domestication"],
  ["agriculture", "settlements"],
  ["agriculture", "fermentation"],
  ["agriculture", "plow"],
  ["settlements", "cities"],
  ["cities", "writing"],
  ["cities", "law-code"],
  ["cities", "roads"],
  ["cities", "sanitation"],
  ["fire", "copper"],
  ["copper", "bronze"],
  ["domestication", "plow"],
  ["writing", "mathematics"],
  ["writing", "law-code"],
  ["writing", "alphabet"],
  ["writing", "cartography"],
  ["mathematics", "zero"],
  ["mathematics", "calculus"],
  ["zero", "computer"],
  ["fire", "glass"],
  ["glass", "microscope"],
  ["glass", "telescope"],
  ["wheel", "roads"],
  ["roads", "compass"],
  ["sanitation", "vaccination"],
  ["concrete", "roads"],
  ["cartography", "compass"],
  ["cartography", "satellites"],
  ["alphabet", "paper"],
  ["alphabet", "printing"],
  ["gunpowder", "rockets"],
  ["windmill", "steam"],
  ["university", "scientific-method"],
  ["mechanical-clock", "scientific-method"],
  ["mechanical-clock", "printing"],
  ["coinage", "double-entry"],
  ["double-entry", "assembly-line"],
  ["paper", "university"],
  ["printing", "scientific-method"],
  ["microscope", "germ-theory"],
  ["microscope", "dna"],
  ["telescope", "scientific-method"],
  ["telescope", "satellites"],
  ["scientific-method", "calculus"],
  ["scientific-method", "vaccination"],
  ["calculus", "steam"],
  ["calculus", "computer"],
  ["steam", "steam-locomotive"],
  ["steam-locomotive", "combustion"],
  ["photography", "computer"],
  ["photography", "ai"],
  ["anesthesia", "antibiotics"],
  ["germ-theory", "vaccination"],
  ["germ-theory", "antibiotics"],
  ["periodic-table", "plastics"],
  ["periodic-table", "transistor"],
  ["telegraph", "telephone"],
  ["telephone", "radio"],
  ["radio", "satellites"],
  ["combustion", "airplane"],
  ["airplane", "rockets"],
  ["plastics", "assembly-line"],
  ["plastics", "computer"],
  ["agriculture", "haber-bosch"],
  ["haber-bosch", "renewables"],
  ["rockets", "satellites"],
  ["rockets", "moon-landing"],
  ["electric-grid", "nuclear-energy"],
  ["nuclear-energy", "electric-grid"],
  ["dna", "human-genome"],
  ["dna", "crispr"],
  ["transistor", "integrated-circuit"],
  ["integrated-circuit", "microprocessor"],
  ["integrated-circuit", "computer"],
  ["laser", "internet"],
  ["laser", "satellites"],
  ["satellites", "moon-landing"],
  ["computer", "microprocessor"],
  ["microprocessor", "personal-computer"],
  ["microprocessor", "mobile-phone"],
  ["microprocessor", "ai"],
  ["personal-computer", "world-wide-web"],
  ["internet", "world-wide-web"],
  ["world-wide-web", "smartphone"],
  ["mobile-phone", "smartphone"],
  ["human-genome", "crispr"],
  ["smartphone", "ai"],
  ["internet", "blockchain"],
  ["computer", "quantum-computing"],
  ["transistor", "quantum-computing"],
  ["vaccination", "mrna-vaccines"],
  ["crispr", "mrna-vaccines"]
];

links.push(...additionalLinks);

// ============================================================
// RENDERING ENGINE — optimized for zero-repaint pan/zoom
// ============================================================

// --- DOM refs ---
const svg       = document.querySelector("#techMap");
const viewport  = document.querySelector("#viewport");
const erasLayer = document.querySelector("#erasLayer");
const linksLayer= document.querySelector("#linksLayer");
const nodesLayer= document.querySelector("#nodesLayer");
const searchInput      = document.querySelector("#searchInput");
const categoryFilters  = document.querySelector("#categoryFilters");
const resetFilters     = document.querySelector("#resetFilters");
const yearRange        = document.querySelector("#yearRange");
const yearLabel        = document.querySelector("#yearLabel");
const visibleCount     = document.querySelector("#visibleCount");
const edgeCount        = document.querySelector("#edgeCount");
const details          = document.querySelector("#details");
const detailModeButtons= document.querySelectorAll("#detailMode button");
const mapSizeButtons   = document.querySelectorAll("#mapSize button");
const showMinorNodesInput  = document.querySelector("#showMinorNodes");
const showNodeLabelsInput = document.querySelector("#showNodeLabels");
const zoomIn   = document.querySelector("#zoomIn");
const zoomOut  = document.querySelector("#zoomOut");
const zoomReset= document.querySelector("#zoomReset");
const mapFrame = document.querySelector(".map-frame");

// --- Indexes ---
const categoryById  = new Map(categories.map(c => [c.id, c]));
const technologyById= new Map(technologies.map(t => [t.id, t]));

// --- Layout ---
const timeline = { x1: 82, x2: 1498, y: 760, stripY: 802, stripHeight: 54 };

const layoutById = new Map([
  ["stone-tools",  { x: 118,  y: 392, label: "right"  }],
  ["fire",         { x: 180,  y: 520, label: "below"  }],
  ["language",     { x: 270,  y: 310, label: "above"  }],
  ["agriculture",  { x: 350,  y: 610, label: "below"  }],
  ["domestication",{ x: 430,  y: 500, label: "above"  }],
  ["pottery",      { x: 430,  y: 245, label: "above"  }],
  ["irrigation",   { x: 505,  y: 688, label: "below"  }],
  ["bronze",       { x: 570,  y: 245, label: "above"  }],
  ["wheel",        { x: 590,  y: 535, label: "below"  }],
  ["writing",      { x: 610,  y: 375, label: "above"  }],
  ["sailing",      { x: 715,  y: 590, label: "below"  }],
  ["iron",         { x: 735,  y: 232, label: "above"  }],
  ["coinage",      { x: 755,  y: 682, label: "below"  }],
  ["paper",        { x: 800,  y: 365, label: "above"  }],
  ["compass",      { x: 870,  y: 535, label: "below"  }],
  ["printing",     { x: 885,  y: 410, label: "above"  }],
  ["steam",        { x: 935,  y: 285, label: "above"  }],
  ["vaccination",  { x: 965,  y: 630, label: "below"  }],
  ["telegraph",    { x: 1025, y: 378, label: "above"  }],
  ["combustion",   { x: 1065, y: 545, label: "below"  }],
  ["electric-grid",{ x: 1105, y: 260, label: "above"  }],
  ["assembly-line",{ x: 1130, y: 694, label: "below"  }],
  ["antibiotics",  { x: 1168, y: 635, label: "below"  }],
  ["computer",     { x: 1185, y: 420, label: "above"  }],
  ["transistor",   { x: 1235, y: 250, label: "above"  }],
  ["satellites",   { x: 1295, y: 540, label: "below"  }],
  ["internet",     { x: 1335, y: 378, label: "above"  }],
  ["renewables",   { x: 1400, y: 235, label: "above"  }],
  ["crispr",       { x: 1410, y: 615, label: "below"  }],
  ["ai",           { x: 1462, y: 350, label: "right"  }]
]);

const additionalLayoutById = new Map([
  ["clothing",         { x: 150,  y: 245, label: "above" }],
  ["bow-arrow",        { x: 230,  y: 450, label: "below" }],
  ["boats",            { x: 260,  y: 655, label: "below" }],
  ["cave-art",         { x: 320,  y: 210, label: "above" }],
  ["textiles",         { x: 340,  y: 325, label: "above" }],
  ["settlements",      { x: 355,  y: 690, label: "below" }],
  ["fermentation",     { x: 475,  y: 625, label: "below" }],
  ["copper",           { x: 505,  y: 190, label: "above" }],
  ["cities",           { x: 545,  y: 720, label: "below" }],
  ["plow",             { x: 545,  y: 625, label: "below" }],
  ["mathematics",      { x: 650,  y: 315, label: "above" }],
  ["glass",            { x: 780,  y: 205, label: "above" }],
  ["law-code",         { x: 720,  y: 715, label: "below" }],
  ["alphabet",         { x: 710,  y: 410, label: "above" }],
  ["roads",            { x: 780,  y: 565, label: "below" }],
  ["sanitation",       { x: 835,  y: 690, label: "below" }],
  ["concrete",         { x: 850,  y: 205, label: "above" }],
  ["cartography",      { x: 780,  y: 470, label: "above" }],
  ["zero",             { x: 815,  y: 292, label: "above" }],
  ["gunpowder",        { x: 800,  y: 255, label: "above" }],
  ["windmill",         { x: 885,  y: 172, label: "above" }],
  ["university",       { x: 790,  y: 735, label: "below" }],
  ["mechanical-clock", { x: 880,  y: 335, label: "above" }],
  ["double-entry",     { x: 900,  y: 700, label: "below" }],
  ["microscope",       { x: 935,  y: 210, label: "above" }],
  ["telescope",        { x: 985,  y: 182, label: "above" }],
  ["scientific-method",{ x: 930,  y: 365, label: "above" }],
  ["calculus",         { x: 960,  y: 450, label: "above" }],
  ["steam-locomotive", { x: 990,  y: 585, label: "below" }],
  ["photography",      { x: 1040, y: 330, label: "above" }],
  ["anesthesia",       { x: 1010, y: 705, label: "below" }],
  ["germ-theory",      { x: 1080, y: 665, label: "below" }],
  ["periodic-table",   { x: 1080, y: 205, label: "above" }],
  ["telephone",        { x: 1100, y: 365, label: "above" }],
  ["radio",            { x: 1140, y: 325, label: "above" }],
  ["airplane",         { x: 1122, y: 558, label: "below" }],
  ["plastics",         { x: 1160, y: 200, label: "above" }],
  ["haber-bosch",      { x: 1252, y: 735, label: "below" }],
  ["rockets",          { x: 1210, y: 570, label: "below" }],
  ["nuclear-energy",   { x: 1210, y: 305, label: "above" }],
  ["dna",              { x: 1218, y: 648, label: "below" }],
  ["integrated-circuit",{x: 1275, y: 200, label: "above" }],
  ["laser",            { x: 1285, y: 285, label: "above" }],
  ["moon-landing",     { x: 1330, y: 585, label: "below" }],
  ["microprocessor",   { x: 1320, y: 440, label: "above" }],
  ["personal-computer",{ x: 1370, y: 475, label: "below" }],
  ["mobile-phone",     { x: 1390, y: 410, label: "above" }],
  ["world-wide-web",   { x: 1410, y: 345, label: "above" }],
  ["human-genome",     { x: 1385, y: 705, label: "below" }],
  ["smartphone",       { x: 1450, y: 470, label: "below" }],
  ["blockchain",       { x: 1460, y: 715, label: "below" }],
  ["quantum-computing",{ x: 1465, y: 220, label: "above" }],
  ["mrna-vaccines",    { x: 1465, y: 670, label: "below" }]
]);

additionalLayoutById.forEach((pos, id) => layoutById.set(id, pos));

const shortTitleById = new Map([
  ["stone-tools","Орудия"],["fire","Огонь"],["language","Речь"],
  ["agriculture","Земледелие"],["domestication","Одомашнивание"],
  ["pottery","Керамика"],["irrigation","Ирригация"],["bronze","Бронза"],
  ["wheel","Колесо"],["writing","Письменность"],["sailing","Парус"],
  ["iron","Железо"],["coinage","Монеты"],["paper","Бумага"],
  ["compass","Компас"],["printing","Печать"],["steam","Пар"],
  ["vaccination","Вакцинация"],["telegraph","Телеграф"],["combustion","ДВС"],
  ["electric-grid","Электросеть"],["assembly-line","Конвейер"],
  ["antibiotics","Антибиотики"],["computer","Компьютер"],
  ["transistor","Транзистор"],["satellites","Спутники"],
  ["internet","Интернет"],["renewables","ВИЭ"],["crispr","CRISPR"],["ai","ИИ"],
  ["clothing","Одежда"],["bow-arrow","Лук"],["boats","Лодки"],
  ["cave-art","Искусство"],["textiles","Текстиль"],["settlements","Поселения"],
  ["fermentation","Ферментация"],["copper","Медь"],["cities","Города"],
  ["plow","Плуг"],["mathematics","Математика"],["glass","Стекло"],
  ["law-code","Законы"],["alphabet","Алфавит"],["roads","Дороги"],
  ["sanitation","Санитария"],["concrete","Бетон"],["cartography","Карты"],
  ["zero","Ноль"],["gunpowder","Порох"],["windmill","Мельница"],
  ["university","Университеты"],["mechanical-clock","Часы"],
  ["double-entry","Бухгалтерия"],["microscope","Микроскоп"],
  ["telescope","Телескоп"],["scientific-method","Научный метод"],
  ["calculus","Анализ"],["steam-locomotive","Паровоз"],
  ["photography","Фото"],["anesthesia","Анестезия"],
  ["germ-theory","Микробы"],["periodic-table","Элементы"],
  ["telephone","Телефон"],["radio","Радио"],["airplane","Самолет"],
  ["plastics","Пластмассы"],["haber-bosch","Аммиак"],["rockets","Ракеты"],
  ["nuclear-energy","Атом"],["dna","ДНК"],["integrated-circuit","Микросхема"],
  ["laser","Лазер"],["moon-landing","Луна"],["microprocessor","Микропроцессор"],
  ["personal-computer","ПК"],["mobile-phone","Мобильная связь"],
  ["world-wide-web","Веб"],["human-genome","Геном"],["smartphone","Смартфон"],
  ["blockchain","Блокчейн"],["quantum-computing","Квантовые ЭВМ"],["mrna-vaccines","мРНК"]
]);

const NODE_RADIUS = 13;
const SVG_SIZE = { width: 1560, height: 900 };

// ============================================================
// STATE
// ============================================================
let selectedId    = "fire";
let activeCategories = new Set(categories.map(c => c.id));
let searchTerm    = "";
let maxYear       = Number(yearRange.value);
let transform     = { x: 0, y: 0, scale: 1 };
let dragState     = null;
let mapDetailMode = "overview";
let mapSize       = "compact";
let showMinorNodes  = true;
let showNodeLabels = false;

// Camera motion state
let isMoving        = false;
let moveEndTimer    = null;
let pendingTransformFrame = null;
let transformAnimation = null;

// ============================================================
// CARD SCALE REGISTRY
// Maps node id → { el: SVGGElement, ox: number, oy: number }
//   el  — the <g class="card-scale-root"> element
//   ox/oy — SVG-space pivot point (card edge nearest to node dot)
// Populated by renderNodes(); consumed by applyTransform().
// We never touch the DOM structure — only update one transform
// attribute per card per frame. Zero re-render cost.
// ============================================================
const _cardScaleGroups = new Map(); // id → { el, ox, oy }

// Scale math:
//   apparent screen size  = card_world_scale × viewport_scale
//   Target: clamp(CARD_MIN_SCR, s^CARD_POWER, CARD_MAX_SCR)
//
//   CARD_POWER = 0.65 — cards grow clearly when zooming in
//   (81% at 0.72× → 100% at 1× → 162% at 2.1×)
//   This is perceptible and feels "alive" without overwhelming neighbors.
const CARD_POWER    = 0.65;
const CARD_MIN_SCR  = 0.62;  // floor: cards never shrink below 62% screen size
const CARD_MAX_SCR  = 1.72;  // ceiling: cards never exceed 172% (prevents neighbor overlap)

function computeCardWorldScale(viewportScale) {
  const targetScreenScale = Math.min(
    CARD_MAX_SCR,
    Math.max(CARD_MIN_SCR, Math.pow(viewportScale, CARD_POWER))
  );
  return targetScreenScale / viewportScale;
}

// Apply the computed world-scale to every registered card group.
// Called from applyTransform() — runs on every RAF frame during zoom.
// Each card uses its own pivot point (ox, oy) so it grows away from
// the node dot rather than drifting unpredictably.
function updateCardScales() {
  const ws = computeCardWorldScale(transform.scale);
  _cardScaleGroups.forEach(({ el, ox, oy }) => {
    // SVG transform: translate to pivot, scale, translate back
    el.setAttribute("transform",
      `translate(${ox} ${oy}) scale(${ws}) translate(${-ox} ${-oy})`);
  });
}

// ============================================================
// VIEWPORT CULLING — SVG coordinate bounds
// ============================================================
function getViewportBounds() {
  // SVG viewBox is 1560x900. When scale/translate applied we need
  // to know which SVG-space rect is visible.
  // inverse transform: svgPoint = (screenPoint - translate) / scale
  const margin = 60; // extra margin to avoid pop-in
  return {
    x1: (-transform.x - margin) / transform.scale,
    y1: (-transform.y - margin) / transform.scale,
    x2: (-transform.x + SVG_SIZE.width + margin) / transform.scale,
    y2: (-transform.y + SVG_SIZE.height + margin) / transform.scale,
  };
}

function isInViewport(x, y) {
  const b = getViewportBounds();
  return x >= b.x1 && x <= b.x2 && y >= b.y1 && y <= b.y2;
}

function isLinkInViewport(x1, y1, x2, y2) {
  const b = getViewportBounds();
  // Cheap AABB check - links are bezier curves but AABB is fine here
  const lx1 = Math.min(x1, x2), lx2 = Math.max(x1, x2);
  const ly1 = Math.min(y1, y2), ly2 = Math.max(y1, y2);
  return lx2 >= b.x1 && lx1 <= b.x2 && ly2 >= b.y1 && ly1 <= b.y2;
}

// ============================================================
// HELPERS
// ============================================================
function mapX(p) { return timeline.x1 + (p / 100) * (timeline.x2 - timeline.x1); }
function mapY(p) { return 120 + (p / 100) * 560; }
function getPosition(t) { return layoutById.get(t.id) || { x: mapX(t.x), y: mapY(t.y) }; }

function formatYear(year) {
  if (year < 0) return `${Math.abs(year).toLocaleString("ru-RU")} до н. э.`;
  return `${year} г.`;
}
function normalizeText(v) { return v.toLowerCase().replaceAll("ё","е"); }

function isVisible(t) {
  const text = normalizeText(`${t.title} ${t.summary} ${t.impact.join(" ")}`);
  return activeCategories.has(t.category) && t.year <= maxYear &&
         text.includes(searchTerm) && (showMinorNodes || t.importance !== "minor");
}
function isSearchMatch(t) {
  if (!searchTerm) return false;
  return normalizeText(`${t.title} ${t.summary} ${t.impact.join(" ")}`).includes(searchTerm);
}
function getNodeRadius(t) { return t.importance === "minor" ? 7 : NODE_RADIUS; }

function createSvgElement(name, attrs) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [k,v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function createHtmlElement(name, attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/1999/xhtml", name);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function createLinkPath(src, tgt) {
  const sp = getPosition(src), tp = getPosition(tgt);
  const x1=sp.x, y1=sp.y, x2=tp.x, y2=tp.y;
  const distance = Math.abs(x2-x1);
  const curve = Math.max(52, distance * 0.35);
  const lift  = y1 < timeline.y/2 || y2 < timeline.y/2 ? -36 : 36;
  return `M ${x1} ${y1} C ${x1+curve} ${y1+lift}, ${x2-curve} ${y2+lift}, ${x2} ${y2}`;
}

// ============================================================
// CAMERA — transform-only, NO layout recalc
// ============================================================
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function clampAxis(value, size, scale) {
  const padding = 130;
  const scaledSize = size * scale;
  if (scaledSize <= size) {
    const center = (size - scaledSize) / 2;
    return clamp(value, center - padding * 0.35, center + padding * 0.35);
  }
  return clamp(value, size - scaledSize - padding, padding);
}

function constrainTransform(next) {
  const scale = clamp(next.scale, 0.72, 2.1);
  return {
    x: clampAxis(next.x, SVG_SIZE.width, scale),
    y: clampAxis(next.y, SVG_SIZE.height, scale),
    scale
  };
}

function applyTransform() {
  viewport.setAttribute("transform",
    `translate(${transform.x} ${transform.y}) scale(${transform.scale})`);
  // Update all card label scales in the same RAF tick — no extra frame needed
  updateCardScales();
}

function scheduleTransform() {
  if (pendingTransformFrame) return;
  pendingTransformFrame = requestAnimationFrame(() => {
      pendingTransformFrame = null;
    applyTransform();
  });
}

function clientToSvgPoint(clientX, clientY) {
  const rect = svg.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * SVG_SIZE.width,
    y: ((clientY - rect.top) / rect.height) * SVG_SIZE.height
  };
}

function getSvgCenterPoint() {
  const rect = svg.getBoundingClientRect();
  return clientToSvgPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
}

function setTransform(next, animated = false) {
  const target = constrainTransform(next);
  if (transformAnimation) cancelAnimationFrame(transformAnimation);

  if (!animated) {
    transform = target;
    onMoveStart();
    scheduleTransform();
    return;
  }

  const start = { ...transform };
  const startedAt = performance.now();
  const duration = 220;

  const tick = now => {
    const progress = clamp((now - startedAt) / duration, 0, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    transform = {
      x: start.x + (target.x - start.x) * eased,
      y: start.y + (target.y - start.y) * eased,
      scale: start.scale + (target.scale - start.scale) * eased
    };
    onMoveStart();
    applyTransform();
    if (progress < 1) {
      transformAnimation = requestAnimationFrame(tick);
    } else {
      transform = target;
      applyTransform();
      transformAnimation = null;
    }
  };
  transformAnimation = requestAnimationFrame(tick);
}

function setZoom(nextScale, anchorPoint = getSvgCenterPoint(), animated = true) {
  const scale = clamp(nextScale, 0.72, 2.1);
  const worldX = (anchorPoint.x - transform.x) / transform.scale;
  const worldY = (anchorPoint.y - transform.y) / transform.scale;
  const next = scale === 1
    ? { x: 0, y: 0, scale }
    : {
        x: anchorPoint.x - worldX * scale,
        y: anchorPoint.y - worldY * scale,
        scale
      };
  setTransform(next, animated);
}

// ============================================================
// MOVEMENT OPTIMIZATION
// Hides labels/glows/shadows during pan/zoom.
// Re-enables after 180 ms of inactivity.
// ============================================================
function onMoveStart() {
  if (!isMoving) {
    isMoving = true;
    svg.classList.add("is-moving");
  }
  clearTimeout(moveEndTimer);
  moveEndTimer = setTimeout(onMoveEnd, 180);
}

function onMoveEnd() {
  isMoving = false;
  svg.classList.remove("is-moving");
  // After camera settles, re-render visible set with culling
  renderVisibleOnly();
}

// ============================================================
// STATIC SCENE — rendered once, updated only on data change
// ============================================================
let _lastVisibleIds = null;

function renderVisibleOnly() {
  const visibleIds = new Set(technologies.filter(isVisible).map(t => t.id));
  _lastVisibleIds = visibleIds;
  renderLinks(visibleIds);
  renderNodes(visibleIds);
}

// ============================================================
// RENDER LINKS — with viewport culling
// ============================================================
function renderLinks(visibleIds) {
  linksLayer.innerHTML = "";
  let renderedLinks = 0;

  // Use a DocumentFragment to minimise DOM mutations
  const frag = document.createDocumentFragment();

  links.forEach(([sourceId, targetId]) => {
    if (!visibleIds.has(sourceId) || !visibleIds.has(targetId)) return;
    const source = technologyById.get(sourceId);
    const target = technologyById.get(targetId);

    // Viewport culling
    const sp = getPosition(source), tp = getPosition(target);
    if (!isLinkInViewport(sp.x, sp.y, tp.x, tp.y)) return;

    const active      = selectedId === sourceId || selectedId === targetId;
    const category    = categoryById.get(source.category);
    const minorLink   = source.importance === "minor" || target.importance === "minor";
    const searchRelated = searchTerm && (isSearchMatch(source) || isSearchMatch(target));
    const showMinorLink = mapDetailMode === "deep" || active || searchRelated;
    if (minorLink && !showMinorLink) return;

    const path = createSvgElement("path", {
      class: ["link", minorLink ? "is-minor-link" : "", active ? "is-active" : ""].filter(Boolean).join(" "),
      d: createLinkPath(source, target),
      stroke: category.color
    });
    frag.appendChild(path);
    renderedLinks++;
  });

  linksLayer.appendChild(frag);
  edgeCount.textContent = renderedLinks.toString();
}

function getLabelOffsetMap(visibleIds) {
  const items = technologies
    .filter(t => visibleIds.has(t.id))
    .map(t => ({ id: t.id, ...getPosition(t) }))
    .sort((a, b) => a.x - b.x || a.y - b.y);
  const offsets = new Map();
  const active = [];
  const lanes = [0, 1, -1, 2, -2, 3, -3];

  items.forEach(item => {
    for (let i = active.length - 1; i >= 0; i--) {
      if (item.x - active[i].x > 72) active.splice(i, 1);
    }
    const used = new Set(
      active
        .filter(prev => Math.abs(prev.y - item.y) < 150)
        .map(prev => prev.lane)
    );
    const lane = lanes.find(candidate => !used.has(candidate)) ?? 0;
    offsets.set(item.id, lane * 18);
    active.push({ ...item, lane });
  });

  return offsets;
}

// ============================================================
// RENDER NODES — with viewport culling
// ============================================================
function renderNodes(visibleIds) {
  nodesLayer.innerHTML = "";
  // Clear the registry — old elements are gone with innerHTML = ""
  _cardScaleGroups.clear();

  const frag = document.createDocumentFragment();
  const labelOffsets = getLabelOffsetMap(visibleIds);

  const ordered = [...technologies].sort((a,b) => {
    if (a.id === selectedId) return 1;
    if (b.id === selectedId) return -1;
    return 0;
  });

  let visible = 0;
  ordered.forEach(technology => {
    if (!visibleIds.has(technology.id)) return;

    const point = getPosition(technology);

    // Viewport culling — only for minor nodes to save DOM; major always rendered
    if (technology.importance === "minor" && !isInViewport(point.x, point.y)) return;

    visible++;
    const category  = categoryById.get(technology.category);
    const isMinor   = technology.importance === "minor";
    const isSelected= selectedId === technology.id;
    const isMatch   = isSearchMatch(technology);
    const nodeRadius= getNodeRadius(technology);
    const label     = getNodeLabelLayout(technology, point, nodeRadius, labelOffsets.get(technology.id) || 0);

    const group = createSvgElement("g", {
      class: [
        "node",
        isMinor ? "is-minor" : "is-major",
        showNodeLabels ? "show-label" : "",
        isSelected ? "is-active" : "",
        isMatch ? "is-search-match" : ""
      ].filter(Boolean).join(" "),
      transform: `translate(${point.x} ${point.y})`,
      tabindex: "0",
      role: "button",
      "aria-label": `${technology.title}, ${formatYear(technology.year)}`
    });

    // Halo (glow) — hidden via CSS during .is-moving, no JS needed
    const halo = createSvgElement("circle", {
      class: "node-halo",
      r: isSelected ? nodeRadius+14 : nodeRadius+8,
      fill: category.color
    });
    const ring = createSvgElement("circle", {
      class: "node-ring",
      r: isSelected ? nodeRadius+6 : nodeRadius+4,
      fill: category.color
    });
    const core = createSvgElement("circle", {
      class: "node-core",
      r: isSelected ? nodeRadius+1 : nodeRadius,
      fill: category.color
    });
    const hit = createSvgElement("circle", {
      class: "node-hit",
      r: isMinor ? 20 : 30
    });

    // ── Card scale wrapper ─────────────────────────────────────
    // Wraps the label group. Transform is updated every RAF frame
    // by updateCardScales() using the stored pivot point (ox, oy)
    // so the card grows/shrinks away from the node dot, not inward.
    const { ox, oy } = label;
    const ws0 = computeCardWorldScale(transform.scale);
    const initTransform = `translate(${ox} ${oy}) scale(${ws0}) translate(${-ox} ${-oy})`;
    const cardScaleRoot = createSvgElement("g", {
      class: "card-scale-root",
      transform: initTransform
    });

    const labelGroup = createSvgElement("g", { class: "node-label" });
    const labelBg    = createSvgElement("rect", {
      class: "node-label-bg",
      x: label.x, y: label.y,
      width: label.width, height: label.height,
      rx: 7, ry: 7
    });
    const title = createSvgElement("text", {
      class: "node-title",
      x: label.textX, y: label.textY,
      "text-anchor": label.anchor
    });
    label.lines.forEach((line, i) => {
      const tspan = createSvgElement("tspan", { x: label.textX, dy: i===0?0:13 });
      tspan.textContent = line;
      title.appendChild(tspan);
    });
    const year = createSvgElement("text", {
      class: "node-year",
      x: label.textX,
      y: label.y + label.height - 7,
      "text-anchor": label.anchor
    });
    year.textContent = formatYear(technology.year);

    const imageObject = createSvgElement("foreignObject", {
      class: "timeline-image-object",
      x: label.imageX,
      y: label.imageY,
      width: label.imageWidth,
      height: label.imageHeight
    });
    const imageWrap = createHtmlElement("div", {
      class: "timeline-image-frame",
      xmlns: "http://www.w3.org/1999/xhtml"
    });
    const image = createHtmlElement("img", {
      class: "timeline-image",
      src: technology.image || "",
      alt: technology.imageAlt || "",
      loading: "lazy",
      decoding: "async",
      "data-event-id": technology.id
    });
    imageWrap.appendChild(image);
    imageObject.appendChild(imageWrap);

    labelGroup.appendChild(labelBg);
    labelGroup.appendChild(title);
    labelGroup.appendChild(year);
    labelGroup.appendChild(imageObject);

    // Assemble: label goes inside cardScaleRoot
    cardScaleRoot.appendChild(labelGroup);

    group.appendChild(halo);
    group.appendChild(ring);
    group.appendChild(core);
    group.appendChild(cardScaleRoot);
    group.appendChild(hit);

    // Register for live scale updates — store element + pivot point
    _cardScaleGroups.set(technology.id, { el: cardScaleRoot, ox, oy });

    group.addEventListener("click", () => selectTechnology(technology.id));
    group.addEventListener("keydown", e => {
      if (e.key==="Enter" || e.key===" ") { e.preventDefault(); selectTechnology(technology.id); }
    });

    frag.appendChild(group);
  });

  nodesLayer.appendChild(frag);
  visibleCount.textContent = visible.toString();
}

// ============================================================
// RENDER ERAS — static, rebuild only on data change
// ============================================================
function renderEras(visibleIds = new Set(technologies.map(t => t.id))) {
  erasLayer.innerHTML = "";
  const frag = document.createDocumentFragment();

  frag.appendChild(createSvgElement("rect", {
    class: "map-backdrop", x:0, y:0, width:1560, height:900
  }));

  // Grid
  for (let x = 80; x <= 1500; x += 80) {
    frag.appendChild(createSvgElement("line", {
      class: "map-grid map-grid-vertical",
      x1:x, y1:58, x2:x, y2:858
    }));
  }
  for (let y = 100; y <= 740; y += 80) {
    frag.appendChild(createSvgElement("line", {
      class: "map-grid map-grid-horizontal",
      x1:56, y1:y, x2:1512, y2:y
    }));
  }

  // Era bands
  eras.forEach(era => {
    const w = era.x2 - era.x1;
    frag.appendChild(createSvgElement("rect",{
      class:"era-band", x:era.x1, y:timeline.stripY, width:w, height:timeline.stripHeight
    }));
    frag.appendChild(createSvgElement("line",{
      class:"era-line", x1:era.x1, y1:58, x2:era.x1, y2:856
    }));
    const lbl = createSvgElement("text",{
      class:"era-label", x:era.x1+w/2, y:timeline.stripY+25, "text-anchor":"middle"
    });
    lbl.textContent = era.label;
    frag.appendChild(lbl);
    const rng = createSvgElement("text",{
      class:"era-date", x:era.x1+w/2, y:timeline.stripY+43, "text-anchor":"middle"
    });
    rng.textContent = era.range;
    frag.appendChild(rng);
  });

  frag.appendChild(createSvgElement("line",{
    class:"timeline-axis",
    x1:timeline.x1, y1:timeline.y, x2:timeline.x2, y2:timeline.y
  }));

  // Timeline stems
  technologies.forEach(t => {
    if (!visibleIds.has(t.id)) return;
    const p = getPosition(t);
    const r = getNodeRadius(t);
    const stemFrag = document.createDocumentFragment();
    const stem = createSvgElement("line",{
      class:"timeline-stem",
      x1:p.x, y1:Math.min(p.y+r+6, timeline.y), x2:p.x, y2:timeline.y,
      stroke: categoryById.get(t.category).color
    });
    const tick = createSvgElement("line",{
      class:"timeline-tick",
      x1:p.x, y1:timeline.y-8, x2:p.x, y2:timeline.y+8,
      stroke: categoryById.get(t.category).color
    });
    frag.appendChild(stem);
    frag.appendChild(tick);
  });

  // Legend
  const legend = createSvgElement("g",{class:"map-legend",transform:"translate(72 80)"});
  categories.forEach((cat, i) => {
    const y = i * 24;
    legend.appendChild(createSvgElement("circle",{
      class:"legend-dot", cx:0, cy:y, r:5, fill:cat.color
    }));
    const lbl = createSvgElement("text",{ class:"legend-label", x:14, y:y+4 });
    lbl.textContent = cat.name;
    legend.appendChild(lbl);
  });
  frag.appendChild(legend);

  erasLayer.appendChild(frag);
}

// ============================================================
// LABEL LAYOUT
// ============================================================
function splitTitle(title) {
  const words = title.split(" ");
  const lines = [];
  let current = "";
  words.forEach(word => {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= 16) { current = next; return; }
    if (current) lines.push(current);
    current = word;
  });
  if (current) lines.push(current);
  if (lines.length <= 2) return lines;
  const second = `${lines[1]} ${lines.slice(2).join(" ")}`.trim();
  return [lines[0], second.length > 18 ? `${second.slice(0,15)}...` : second];
}

function getNodeLabelLayout(technology, point, nodeRadius = NODE_RADIUS, laneOffset = 0) {
  let side  = point.label || "above";
  if (point.x < 160 && side === "left") side = "right";
  if (point.x > 1390 && side === "right") side = "left";

  const lines = splitTitle(shortTitleById.get(technology.id) || technology.title);
  // Wider cards with more padding — readable at base scale, impressive when scaled up
  const width  = Math.max(92, Math.min(168, Math.max(...lines.map(l => l.length)) * 8.0 + 24));
  const height = lines.length > 1 ? 50 : 36;
  const gap    = 18;
  const imageWidth  = technology.imageWidth  || 84;
  const imageHeight = technology.imageHeight || 64;
  const imageGap    = 12;
  const lane = Math.max(-54, Math.min(54, laneOffset));

  let x = -width / 2, y = -nodeRadius - gap - height - lane;
  let anchor = "middle", textX = 0;
  let imageX = x + width + imageGap, imageY = y + (height - imageHeight) / 2;
  // Pivot: the card edge that touches the node — cards grow away from the dot
  let ox = 0, oy = 0; // in node-local coords

  if (side === "above") {
    // card is above: pivot = bottom-center of card = (0, y+height)
    ox = 0;
    oy = y + height;
  } else if (side === "below") {
    y = nodeRadius + gap + lane;
    imageY = y + (height - imageHeight) / 2;
    // card is below: pivot = top-center of card = (0, y)
    ox = 0;
    oy = y;
  } else if (side === "left") {
    x = -nodeRadius - gap - width - imageGap - imageWidth;
    y = -height / 2 + lane;
    anchor = "end";
    textX = x + width - 10;
    imageX = x + width + imageGap;
    imageY = y + (height - imageHeight) / 2;
    // card is left: pivot = right edge of text box = (x+width, y+height/2)
    ox = x + width;
    oy = y + height / 2;
  } else if (side === "right") {
    imageX = nodeRadius + gap;
    x = imageX + imageWidth + imageGap;
    y = -height / 2 + lane;
    anchor = "start";
    textX = x + 10;
    imageY = y + (height - imageHeight) / 2;
    // card is right: pivot = left edge of text box = (x, y+height/2)
    ox = x;
    oy = y + height / 2;
  }

  // Clamp image position to stay inside SVG canvas
  if ((side === "above" || side === "below") && point.x + imageX + imageWidth > SVG_SIZE.width - 28) {
    imageX = x - imageGap - imageWidth;
  }
  if ((side === "above" || side === "below") && point.x + imageX < 28) {
    imageX = x + width + imageGap;
  }

  return { x, y, width, height, lines, anchor, textX, textY: y + 15, imageX, imageY, imageWidth, imageHeight, ox, oy };
}

// ============================================================
// DETAILS PANEL
// ============================================================
function getEraName(year) {
  if (year<-10000) return "Доистория";
  if (year<-4000)  return "Неолит";
  if (year<500)    return "Древний мир";
  if (year<1500)   return "Средневековье";
  if (year<1945)   return "Индустриальная эра";
  return "Цифровая эра";
}
function getWhyText(technology, incoming) {
  const category = categoryById.get(technology.category).name.toLowerCase();
  const kind     = technology.kind || "Технология";
  const foundation = incoming.length
    ? `Он связывает предыдущие достижения: ${incoming.slice(0,3).join(", ")}.`
    : "Это один из базовых узлов карты: на него опираются более поздние цепочки.";
  return `${kind} в домене «${category}» важен тем, что меняет набор доступных человеку действий. ${foundation}`;
}
function getEnabledList(outgoing) {
  if (outgoing.length) return outgoing.slice(0,5);
  return ["новые исследовательские вопросы","расширение базы карты следующими узлами"];
}

function renderDetails() {
  const technology = technologyById.get(selectedId);
  if (!technology) {
    details.innerHTML = `<p class="details__empty">Выберите узел на карте, чтобы увидеть описание, последствия и ближайшие связи.</p>`;
    return;
  }
  const category   = categoryById.get(technology.category);
  const incoming   = links.filter(([,tid])=>tid===technology.id).map(([sid])=>technologyById.get(sid).title);
  const outgoing   = links.filter(([sid])=>sid===technology.id).map(([,tid])=>technologyById.get(tid).title);
  const impact     = technology.impact.map(item=>`<li>${item}</li>`).join("");
  const incomingList = incoming.length ? incoming.map(i=>`<li>${i}</li>`).join("") : "<li>Базовый узел карты</li>";
  const outgoingList = outgoing.length ? outgoing.map(i=>`<li>${i}</li>`).join("") : "<li>Можно расширить следующими технологиями</li>";
  const enabledList= getEnabledList(outgoing).map(i=>`<li>${i}</li>`).join("");
  const whyText    = getWhyText(technology, incoming);
  const eraName    = getEraName(technology.year);
  details.innerHTML = `
    <div class="details__meta">
      <span class="badge" style="background:${category.color}">${category.name}</span>
      <span class="kind-badge">${technology.kind || "Технология"}</span>
      <span class="date-badge">${formatYear(technology.year)}</span>
    </div>
    <h3>${technology.title}</h3>
    <p>${technology.summary}</p>
    <h4>Почему важно</h4>
    <p>${whyText}</p>
    <h4>Что стало возможным</h4>
    <ul>${enabledList}</ul>
    <h4>Временной контекст</h4>
    <p>${eraName}: ${formatYear(technology.year)}. Узел расположен как событие на общей линии накопления знаний.</p>
    <h4>Ключевой эффект</h4>
    <ul>${impact}</ul>
    <h4>Опирается на</h4>
    <ul>${incomingList}</ul>
    <h4>Ведет к</h4>
    <ul>${outgoingList}</ul>`;
}

// ============================================================
// FILTERS PANEL
// ============================================================
function renderFilters() {
  categoryFilters.innerHTML = "";
  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-button";
    btn.style.color = cat.color;
    btn.setAttribute("aria-pressed", activeCategories.has(cat.id).toString());
    btn.innerHTML = `<span aria-hidden="true"></span><span>${cat.name}</span>`;
    btn.addEventListener("click", () => {
      activeCategories.has(cat.id) ? activeCategories.delete(cat.id) : activeCategories.add(cat.id);
      if (activeCategories.size === 0) activeCategories.add(cat.id);
      render();
    });
    categoryFilters.appendChild(btn);
  });
}

function renderDensityControls() {
  detailModeButtons.forEach(btn => btn.setAttribute("aria-pressed",(btn.dataset.mode===mapDetailMode).toString()));
  mapSizeButtons.forEach(btn => btn.setAttribute("aria-pressed",(btn.dataset.size===mapSize).toString()));
  mapFrame.classList.toggle("map-size-standard", mapSize==="standard");
  mapFrame.classList.toggle("map-size-focus",    mapSize==="focus");
  showMinorNodesInput.checked   = showMinorNodes;
  showNodeLabelsInput.checked  = showNodeLabels;
}

// ============================================================
// FULL RENDER (data change: filter/search/year)
// ============================================================
function render() {
  searchTerm = normalizeText(searchInput.value.trim());
  maxYear    = Number(yearRange.value);
  yearLabel.textContent = `до ${formatYear(maxYear)}`;

  const visibleIds = new Set(technologies.filter(isVisible).map(t => t.id));
  _lastVisibleIds  = visibleIds;

  if (!visibleIds.has(selectedId)) {
    const first = technologies.find(t => visibleIds.has(t.id));
    selectedId = first ? first.id : null;
  }

  renderDensityControls();
  renderFilters();
  renderEras(visibleIds);
  renderLinks(visibleIds);
  renderNodes(visibleIds);
  renderDetails();
}

function selectTechnology(id) {
  const t = technologyById.get(id);
  if (t) {
    activeCategories.add(t.category);
    if (t.importance === "minor") showMinorNodes = true;
  }
  selectedId = id;
  render();
}

// ============================================================
// EVENT WIRING
// ============================================================
searchInput.addEventListener("input", render);
yearRange.addEventListener("input", render);

detailModeButtons.forEach(btn => btn.addEventListener("click", () => {
  mapDetailMode = btn.dataset.mode; render();
}));
mapSizeButtons.forEach(btn => btn.addEventListener("click", () => {
  mapSize = btn.dataset.size; render();
}));
showMinorNodesInput.addEventListener("change", () => {
  showMinorNodes = showMinorNodesInput.checked;
  render();
});
showNodeLabelsInput.addEventListener("change", () => {
  showNodeLabels = showNodeLabelsInput.checked;
  render();
});
document.querySelectorAll("[data-node]").forEach(btn => {
  btn.addEventListener("click", () => {
    selectTechnology(btn.dataset.node);
    document.querySelector("#mapSection").scrollIntoView({ behavior:"smooth", block:"start" });
  });
});
resetFilters.addEventListener("click", () => {
  activeCategories = new Set(categories.map(c => c.id));
  searchInput.value = "";
  yearRange.value   = yearRange.max;
  mapDetailMode     = "overview";
  mapSize           = "compact";
  showMinorNodes    = true;
  showNodeLabels    = false;
  render();
});

zoomIn.addEventListener("click",    () => setZoom(transform.scale + 0.15));
zoomOut.addEventListener("click",   () => setZoom(transform.scale - 0.15));
zoomReset.addEventListener("click", () => {
  setTransform({ x:0, y:0, scale:1 }, true);
  if (_lastVisibleIds) renderVisibleOnly();
});

// --- Drag / Pan ---
svg.addEventListener("pointerdown", e => {
  if (e.target.closest(".node")) return;
  svg.setPointerCapture(e.pointerId);
  dragState = {
    pointerId: e.pointerId,
    startX: e.clientX, startY: e.clientY,
    originX: transform.x, originY: transform.y
  };
});

svg.addEventListener("pointermove", e => {
  if (!dragState || dragState.pointerId !== e.pointerId) return;
  const rect = svg.getBoundingClientRect();
  const dx = (e.clientX - dragState.startX) * (SVG_SIZE.width / rect.width);
  const dy = (e.clientY - dragState.startY) * (SVG_SIZE.height / rect.height);
  setTransform({
    x: dragState.originX + dx,
    y: dragState.originY + dy,
    scale: transform.scale
  });
});

svg.addEventListener("pointerup", e => {
  if (dragState && dragState.pointerId === e.pointerId) dragState = null;
});

svg.addEventListener("pointercancel", e => {
  if (dragState && dragState.pointerId === e.pointerId) dragState = null;
});

svg.addEventListener("wheel", e => {
  e.preventDefault();
  setZoom(transform.scale + (e.deltaY > 0 ? -0.08 : 0.08), clientToSvgPoint(e.clientX, e.clientY), true);
}, { passive: false });

// ============================================================
// BOOT
// ============================================================
applyTransform();
render();