/**
 * All company data and page copy that may change lives here.
 * Registry data: BIN 220140005554, read from ba.prg.kz and kompra.kz in December 2026.
 */
export const company = {
  name: "Rauan Group",
  /** From the anniversary banner in the office. */
  years: 5,
  activities: [
    {
      title: "Продаём",
      text: "Битум, овощи, фрукты и другие товары оптом.",
      href: "#bitumen",
      link: "Битум и опт",
    },
    {
      title: "Перевозим",
      text: "Возим грузы автомобильным транспортом, в том числе товар, который вы купили у нас.",
      href: "#freight",
      link: "Грузоперевозки",
    },
    {
      title: "Перегружаем",
      text: "Берём на себя погрузку, выгрузку и перевалку.",
      href: "#handling",
      link: "Обработка грузов",
    },
  ],
  bin: "220140005554",
  registered: "13 января 2022 года",
  tax: "Общеустановленный режим, плательщик НДС",
  address:
    "160000, Туркестанская область, Ордабасинский район, село Торткуль, ул. А. Байтурсынова, 16А",
  phones: [
    { label: "+7 701 100 49 90", href: "tel:+77011004990" },
    { label: "+7 702 412 49 39", href: "tel:+77024124939" },
  ],
  // Digits only. The number must have WhatsApp for the request button to work.
  whatsapp: "77011004990",
  email: "rauanru@mail.ru",
};

export type ServiceId = "bitumen" | "freight" | "handling" | "wholesale";

export type Field = {
  id: string;
  label: string;
  placeholder?: string;
};

export type Service = {
  id: ServiceId;
  title: string;
  description: string;
  /** Text of the button that opens the request form. */
  action: string;
  /** What the buyer fills in to get a price. */
  fields: Field[];
};

export const services: Service[] = [
  {
    id: "bitumen",
    title: "Битум",
    action: "Запросить цену на битум",
    description:
      "Поставляем битум для дорожных и строительных работ. Назовите марку из проекта и нужный объём. Перевозку можно заказать у\u00a0нас\u00a0же.",
    fields: [
      { id: "grade", label: "Марка битума", placeholder: "Например, БНД 70/100" },
      { id: "volume", label: "Объём, тонн", placeholder: "Например, 25" },
      { id: "to", label: "Куда доставить", placeholder: "Город или объект" },
    ],
  },
  {
    id: "freight",
    title: "Грузоперевозки",
    action: "Рассчитать перевозку",
    description:
      "Перевозим грузы автомобильным транспортом. Чтобы рассчитать стоимость, нам нужны маршрут, вид груза и вес.",
    fields: [
      { id: "from", label: "Откуда", placeholder: "Город или адрес" },
      { id: "to", label: "Куда", placeholder: "Город или адрес" },
      { id: "cargo", label: "Груз и вес", placeholder: "Например, трубы, 18 тонн" },
    ],
  },
  {
    id: "handling",
    title: "Обработка грузов",
    action: "Обсудить работу с грузом",
    description:
      "Погрузка, выгрузка и перевалка. Расскажите, что за груз и где с ним нужно работать.",
    fields: [
      { id: "cargo", label: "Груз и вес", placeholder: "Например, 2 контейнера по 20 футов" },
      { id: "place", label: "Место работ", placeholder: "Город или адрес" },
      { id: "date", label: "Когда", placeholder: "Например, 15 января" },
    ],
  },
  {
    id: "wholesale",
    title: "Оптовая торговля",
    action: "Узнать оптовую цену",
    description:
      "Овощи, фрукты и другие товары партиями. Назовите товар и объём, и мы ответим по наличию и цене.",
    fields: [
      { id: "goods", label: "Товар", placeholder: "Например, яблоки" },
      { id: "volume", label: "Объём партии", placeholder: "Например, 5 тонн" },
      { id: "to", label: "Куда доставить", placeholder: "Город или адрес" },
    ],
  },
];

export const bitumenUses = [
  { title: "Асфальтобетон", text: "Связывает щебень и песок в дорожном покрытии." },
  { title: "Ремонт дорог", text: "Идёт на ямочный ремонт и поверхностную обработку." },
  { title: "Кровля", text: "Служит основой рулонных материалов и мастик." },
  { title: "Гидроизоляция", text: "Защищает фундаменты и подземные конструкции от воды." },
];

export const getService = (id: ServiceId) =>
  services.find((s) => s.id === id) ?? services[0];
