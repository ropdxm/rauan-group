/** Every text on the page, in Russian and Kazakh. Both must have the same shape. */
export type ServiceId = "bitumen" | "polyethylene" | "agro" | "logistics" | "customs";

export type Field = { id: string; label: string; placeholder: string };

export type Service = {
  id: ServiceId;
  /** Heading of the section. */
  title: string;
  /** Short name for the request form and the message. */
  name: string;
  description: string;
  /** Text of the button that opens the request form. */
  action: string;
  /** What the buyer fills in to get a price. */
  fields: Field[];
};

export type Content = {
  lang: "ru" | "kk";
  meta: { title: string; description: string };
  nav: {
    label: string;
    language: string;
    links: { href: string; label: string }[];
    call: string;
    /** Names of the buttons that open and close the menu on phones. */
    open: string;
    close: string;
  };
  /** The second line of the title is gold. */
  hero: { title: [string, string]; text: string; action: string };
  intro: { years: string; text: string; alt: string };
  overview: {
    label: string;
    items: { image: string; title: string; links: { href: string; label: string }[] }[];
  };
  services: Record<ServiceId, Service>;
  bitumenUses: { title: string; text: string }[];
  /** What customs clearance includes. */
  customsParts: { title: string; text: string }[];
  alts: Record<ServiceId | "hero" | "request", string>;
  form: {
    title: string;
    text: string;
    direction: string;
    name: string;
    company: string;
    companyShort: string;
    whatsapp: string;
    email: string;
    greeting: string;
    subject: string;
  };
  footer: string;
};

export const serviceIds: ServiceId[] = ["bitumen", "polyethylene", "agro", "logistics", "customs"];

export const ru: Content = {
  lang: "ru",
  meta: {
    title: "Rauan Group: битум, полиэтилен, сельхозпродукция, логистика, таможня",
    description:
      "Группа компаний в Казахстане. Продажа битума и полиэтилена, производство сельхозпродукции, перевозка и перевалка грузов, таможенное оформление.",
  },
  nav: {
    label: "Основное меню",
    language: "Язык",
    links: [
      { href: "#bitumen", label: "Продаём" },
      { href: "#agro", label: "Производим" },
      { href: "#logistics", label: "Перевозим" },
      { href: "#customs", label: "Таможня" },
      { href: "#request", label: "Заявка" },
    ],
    call: "Позвонить",
    open: "Открыть меню",
    close: "Закрыть меню",
  },
  hero: {
    title: ["Битум и\u00a0логистика", "в\u00a0Казахстане"],
    text: "Rauan Group — группа компаний. Продаём битум и\u00a0полиэтилен, производим сельхозпродукцию, перевозим и\u00a0перегружаем грузы, оформляем их на\u00a0таможне.",
    action: "Запросить цену",
  },
  intro: {
    years: "лет",
    text: "Качественный товар с\u00a0доставкой",
    alt: "Тягач Rauan Group на трассе на закате, за ним горы",
  },
  overview: {
    label: "Чем мы занимаемся",
    items: [
      {
        image: "bitumen-close",
        title: "Продаём",
        links: [
          { href: "#bitumen", label: "Битум" },
          { href: "#polyethylene", label: "Полиэтилен" },
        ],
      },
      {
        image: "wheat",
        title: "Производим",
        links: [{ href: "#agro", label: "Сельхозпродукцию" }],
      },
      {
        image: "handling",
        title: "Перевозим и\u00a0перегружаем",
        links: [{ href: "#logistics", label: "Грузы по вашему маршруту" }],
      },
      {
        image: "customs-post",
        title: "Таможенное оформление",
        links: [{ href: "#customs", label: "Документы и\u00a0сопровождение" }],
      },
    ],
  },
  services: {
    bitumen: {
      id: "bitumen",
      title: "Битум",
      name: "Битум",
      action: "Запросить цену на битум",
      description:
        "Поставляем битум для дорожных и строительных работ. Назовите марку из проекта и нужный объём. Перевозку можно заказать у\u00a0нас\u00a0же.",
      fields: [
        { id: "grade", label: "Марка битума", placeholder: "Например, БНД 70/100" },
        { id: "volume", label: "Объём, тонн", placeholder: "Например, 25" },
        { id: "to", label: "Куда доставить", placeholder: "Город или объект" },
      ],
    },
    polyethylene: {
      id: "polyethylene",
      title: "Полиэтилен",
      name: "Полиэтилен",
      action: "Запросить цену на полиэтилен",
      description:
        "Продаём полиэтилен партиями. Назовите марку или вид и\u00a0нужный объём, и\u00a0мы ответим по\u00a0наличию, цене и\u00a0доставке.",
      fields: [
        { id: "polymer", label: "Марка или вид", placeholder: "Например, ПВД 15803-020" },
        { id: "volume", label: "Объём, тонн", placeholder: "Например, 5" },
        { id: "to", label: "Куда доставить", placeholder: "Город или адрес" },
      ],
    },
    agro: {
      id: "agro",
      title: "Товаропроизводитель сельхозпродукции",
      name: "Сельхозпродукция",
      action: "Узнать цену и наличие",
      description:
        "Производим сельскохозяйственную продукцию. Назовите, что вам нужно, и\u00a0объём партии, и\u00a0мы ответим по\u00a0наличию и\u00a0цене.",
      fields: [
        { id: "product", label: "Какая продукция", placeholder: "Например, пшеница" },
        { id: "volume", label: "Объём, тонн", placeholder: "Например, 20" },
        { id: "to", label: "Куда доставить", placeholder: "Город или адрес" },
      ],
    },
    logistics: {
      id: "logistics",
      title: "Перевозим и\u00a0перегружаем",
      name: "Перевозка и перевалка",
      action: "Рассчитать перевозку",
      description:
        "Перевозим грузы автомобильным транспортом, берём на\u00a0себя погрузку, выгрузку и\u00a0перевалку. Чтобы рассчитать стоимость, нам нужны маршрут, вид груза и\u00a0вес.",
      fields: [
        { id: "from", label: "Откуда", placeholder: "Город или адрес" },
        { id: "to", label: "Куда", placeholder: "Город или адрес" },
        { id: "cargo", label: "Груз и вес", placeholder: "Например, трубы, 18 тонн" },
      ],
    },
    customs: {
      id: "customs",
      title: "Таможенное оформление",
      name: "Таможенное оформление",
      action: "Узнать стоимость оформления",
      description:
        "Оформляем грузы на\u00a0таможне и\u00a0готовим документы. Напишите, что везёте, откуда и\u00a0куда, и\u00a0мы назовём стоимость.",
      fields: [
        { id: "need", label: "Что нужно", placeholder: "Например, фито" },
        { id: "cargo", label: "Груз и вес", placeholder: "Например, зерно, 20 тонн" },
        { id: "from", label: "Откуда", placeholder: "Страна или город" },
        { id: "to", label: "Куда", placeholder: "Страна или город" },
      ],
    },
  },
  bitumenUses: [
    { title: "Асфальтобетон", text: "Связывает щебень и песок в дорожном покрытии." },
    { title: "Ремонт дорог", text: "Идёт на ямочный ремонт и поверхностную обработку." },
    { title: "Кровля", text: "Служит основой рулонных материалов и мастик." },
    { title: "Гидроизоляция", text: "Защищает фундаменты и подземные конструкции от воды." },
  ],
  customsParts: [
    { title: "Оформление", text: "Готовим таможенную декларацию и\u00a0документы на\u00a0груз." },
    { title: "Сопровождение", text: "Следим за\u00a0грузом, пока он\u00a0проходит таможню." },
    { title: "Фитоконтроль", text: "Готовим фитосанитарные документы на\u00a0зерно и\u00a0другую продукцию." },
    { title: "Экспедирование", text: "Организуем перевозку и\u00a0документы по\u00a0всему маршруту." },
  ],
  alts: {
    hero: "Каток укатывает свежий асфальт на закате",
    request: "Тягач Rauan Group с включёнными фарами на мокрой дороге",
    bitumen: "Чёрный битум льётся из стальной трубы на щебень",
    polyethylene: "Горка белых гранул полиэтилена",
    agro: "Колосья пшеницы под вечерним небом",
    logistics: "Тягач с синим полуприцепом Rauan Group на трассе в степи",
    customs: "Тягач Rauan Group у шлагбаума таможенного поста вечером",
  },
  form: {
    title: "Запросить цену",
    text: "Заполните поля, и заявка откроется готовым сообщением в WhatsApp или в почте. Останется нажать «Отправить».",
    direction: "Направление",
    name: "Ваше имя",
    company: "Компания (если есть)",
    companyShort: "Компания",
    whatsapp: "Открыть в WhatsApp",
    email: "Открыть в почте",
    greeting: "Здравствуйте!",
    subject: "Заявка",
  },
  footer: "Группа компаний, Казахстан",
};

export const kz: Content = {
  lang: "kk",
  meta: {
    title: "Rauan Group: битум, полиэтилен, ауыл шаруашылығы өнімі, логистика, кеден",
    description:
      "Қазақстандағы компаниялар тобы. Битум мен полиэтилен сату, ауыл шаруашылығы өнімін өндіру, жүк тасымалдау, ауыстырып тиеу және кедендік рәсімдеу.",
  },
  nav: {
    label: "Негізгі мәзір",
    language: "Тіл",
    links: [
      { href: "#bitumen", label: "Сатамыз" },
      { href: "#agro", label: "Өндіреміз" },
      { href: "#logistics", label: "Тасымалдаймыз" },
      { href: "#customs", label: "Кеден" },
      { href: "#request", label: "Өтінім" },
    ],
    call: "Қоңырау шалу",
    open: "Мәзірді ашу",
    close: "Мәзірді жабу",
  },
  hero: {
    title: ["Қазақстандағы", "битум\u00a0мен логистика"],
    text: "Rauan Group — компаниялар тобы. Битум мен полиэтилен сатамыз, ауыл шаруашылығы өнімін өндіреміз, жүк тасымалдаймыз, ауыстырып тиейміз және кеденде рәсімдейміз.",
    action: "Бағасын сұрау",
  },
  intro: {
    years: "жыл",
    text: "Сапалы тауарды жеткізіп береміз",
    alt: "Күн батар шақта тас жолда келе жатқан Rauan Group жүк көлігі, артында таулар",
  },
  overview: {
    label: "Біз немен айналысамыз",
    items: [
      {
        image: "bitumen-close",
        title: "Сатамыз",
        links: [
          { href: "#bitumen", label: "Битум" },
          { href: "#polyethylene", label: "Полиэтилен" },
        ],
      },
      {
        image: "wheat",
        title: "Өндіреміз",
        links: [{ href: "#agro", label: "Ауыл шаруашылығы өнімі" }],
      },
      {
        image: "handling",
        title: "Тасымалдаймыз және ауыстырып тиейміз",
        links: [{ href: "#logistics", label: "Жүк тасымалы" }],
      },
      {
        image: "customs-post",
        title: "Кедендік рәсімдеу",
        links: [{ href: "#customs", label: "Құжаттар және сүйемелдеу" }],
      },
    ],
  },
  services: {
    bitumen: {
      id: "bitumen",
      title: "Битум",
      name: "Битум",
      action: "Битум бағасын сұрау",
      description:
        "Жол және құрылыс жұмыстарына битум жеткіземіз. Жобадағы маркасын және қажетті көлемін айтыңыз. Тасымалдауға да бізден тапсырыс бере аласыз.",
      fields: [
        { id: "grade", label: "Битум маркасы", placeholder: "Мысалы, БНД 70/100" },
        { id: "volume", label: "Көлемі, тонна", placeholder: "Мысалы, 25" },
        { id: "to", label: "Қайда жеткізу керек", placeholder: "Қала немесе нысан" },
      ],
    },
    polyethylene: {
      id: "polyethylene",
      title: "Полиэтилен",
      name: "Полиэтилен",
      action: "Полиэтилен бағасын сұрау",
      description:
        "Полиэтиленді партиямен сатамыз. Маркасын немесе түрін және қажетті көлемін айтыңыз, біз қолда бары, бағасы және жеткізу туралы жауап береміз.",
      fields: [
        { id: "polymer", label: "Маркасы немесе түрі", placeholder: "Мысалы, ПВД 15803-020" },
        { id: "volume", label: "Көлемі, тонна", placeholder: "Мысалы, 5" },
        { id: "to", label: "Қайда жеткізу керек", placeholder: "Қала немесе мекенжай" },
      ],
    },
    agro: {
      id: "agro",
      title: "Ауыл шаруашылығы өнімін өндіруші",
      name: "Ауыл шаруашылығы өнімі",
      action: "Бағасы мен қолда барын білу",
      description:
        "Ауыл шаруашылығы өнімін өндіреміз. Қандай өнім керегін және партия көлемін айтыңыз, біз қолда бары мен бағасы туралы жауап береміз.",
      fields: [
        { id: "product", label: "Қандай өнім керек", placeholder: "Мысалы, бидай" },
        { id: "volume", label: "Көлемі, тонна", placeholder: "Мысалы, 20" },
        { id: "to", label: "Қайда жеткізу керек", placeholder: "Қала немесе мекенжай" },
      ],
    },
    logistics: {
      id: "logistics",
      title: "Тасымалдаймыз және ауыстырып тиейміз",
      name: "Тасымалдау және ауыстырып тиеу",
      action: "Тасымал құнын есептеу",
      description:
        "Жүкті автокөлікпен тасымалдаймыз, тиеу, түсіру және ауыстырып тиеу жұмыстарын өз мойнымызға аламыз. Құнын есептеу үшін бағыт, жүктің түрі және салмағы керек.",
      fields: [
        { id: "from", label: "Қайдан", placeholder: "Қала немесе мекенжай" },
        { id: "to", label: "Қайда", placeholder: "Қала немесе мекенжай" },
        { id: "cargo", label: "Жүк және салмағы", placeholder: "Мысалы, құбырлар, 18 тонна" },
      ],
    },
    customs: {
      id: "customs",
      title: "Кедендік рәсімдеу",
      name: "Кедендік рәсімдеу",
      action: "Рәсімдеу құнын білу",
      description:
        "Жүктерді кеденде рәсімдейміз және құжаттарын дайындаймыз. Не тасымалдайтыныңызды, қайдан және қайда екенін жазыңыз, біз құнын айтамыз.",
      fields: [
        { id: "need", label: "Не керек", placeholder: "Мысалы, фито" },
        { id: "cargo", label: "Жүк және салмағы", placeholder: "Мысалы, астық, 20 тонна" },
        { id: "from", label: "Қайдан", placeholder: "Ел немесе қала" },
        { id: "to", label: "Қайда", placeholder: "Ел немесе қала" },
      ],
    },
  },
  bitumenUses: [
    { title: "Асфальтбетон", text: "Жол төсеміндегі қиыршық тас пен құмды байланыстырады." },
    { title: "Жол жөндеу", text: "Шұңқырларды жамауға және жол бетін өңдеуге қолданылады." },
    { title: "Шатыр жабыны", text: "Орама материалдар мен мастикалардың негізі болады." },
    { title: "Гидрооқшаулау", text: "Іргетас пен жерасты құрылымдарын судан қорғайды." },
  ],
  customsParts: [
    { title: "Рәсімдеу", text: "Кедендік декларация мен жүк құжаттарын дайындаймыз." },
    { title: "Сүйемелдеу", text: "Жүк кеденнен өткенше қадағалап отырамыз." },
    { title: "Фитобақылау", text: "Астық пен басқа өнімге фитосанитарлық құжаттар дайындаймыз." },
    { title: "Экспедиция", text: "Бүкіл бағыт бойынша тасымал мен құжаттарды ұйымдастырамыз." },
  ],
  alts: {
    hero: "Күн батар шақта жаңа төселген асфальтты тығыздап жатқан каток",
    request: "Су жолда фарасын жағып келе жатқан Rauan Group жүк көлігі",
    bitumen: "Қара битум болат құбырдан қиыршық тасқа құйылып жатыр",
    polyethylene: "Ақ полиэтилен түйіршіктерінің үйіндісі",
    agro: "Кешкі аспан астындағы бидай масақтары",
    logistics: "Даладағы тас жолда көк жартылай тіркемесі бар Rauan Group жүк көлігі",
    customs: "Кешкі уақытта кеден бекетінің шлагбаумы алдында тұрған Rauan Group жүк көлігі",
  },
  form: {
    title: "Бағасын сұрау",
    text: "Өрістерді толтырыңыз, өтінім WhatsApp-та немесе поштада дайын хабарлама болып ашылады. «Жіберу» түймесін басу ғана қалады.",
    direction: "Бағыт",
    name: "Атыңыз",
    company: "Компания (бар болса)",
    companyShort: "Компания",
    whatsapp: "WhatsApp-та ашу",
    email: "Поштада ашу",
    greeting: "Сәлеметсіз бе!",
    subject: "Өтінім",
  },
  footer: "Компаниялар тобы, Қазақстан",
};
