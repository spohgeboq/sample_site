export type CategoryId = 'hair' | 'skin' | 'brows' | 'nails';

export interface ServiceItem {
  id: string;
  category: CategoryId;
  name: string;
  note: string;
  duration: string;
  price: string;
  priceNum: number;
  image: string;
  badge?: string;
}

export interface MasterItem {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  quote: string;
  image: string;
  nextSlot: string;
  category: CategoryId;
}

export interface LookbookItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  image: string;
  aspect: 'wide' | 'tall';
}

export const SALON_INFO = {
  brand: 'NÉRA',
  tagline: 'Ателье волос, кожи и тихих ритуалов',
  city: 'Астана',
  district: 'Левый берег · район Есиль',
  address: 'пр. Мәңгілік Ел, 55/8',
  landmark: 'ЖК Highvill / рядом с Ботаническим садом',
  hours: 'Ежедневно · 09:00 — 21:00',
  phone: '+7 (707) 482-19-00',
  phoneRaw: '+77074821900',
  instagram: '@nera.astana',
  telegram: '@nera_astana',
  nearestSlot: 'Сегодня · 16:30',
};

export const CATEGORIES: { id: CategoryId; label: string; count: string }[] = [
  { id: 'hair', label: 'Волосы', count: '04' },
  { id: 'skin', label: 'Кожа и лицо', count: '03' },
  { id: 'brows', label: 'Брови и взгляд', count: '03' },
  { id: 'nails', label: 'Ногти и спа', count: '03' },
];

export const SERVICES: ServiceItem[] = [
  // HAIR
  {
    id: 'hair-arch-cut',
    category: 'hair',
    name: 'Архитектурная стрижка и укладка',
    note: 'Форма под структуру волоса и овал лица — держится 2 месяца без сложной укладки дома.',
    duration: '75 мин',
    price: '28 000 ₸',
    priceNum: 28000,
    image: '/images/ritual-hair.webp',
    badge: 'Хит ателье',
  },
  {
    id: 'hair-airtouch',
    category: 'hair',
    name: 'Мягкий рельеф цвета / AirTouch',
    note: 'Чистый многомерный оттенок с плавным отрастанием и липидной защитой полотна.',
    duration: '180 мин',
    price: '78 000 ₸',
    priceNum: 78000,
    image: '/images/hero-portrait.webp',
  },
  {
    id: 'hair-silk-ritual',
    category: 'hair',
    name: 'Японский ритуал восстановления LebeL',
    note: 'Многоступенчатое увлажнение, зеркальный блеск и укладка на брашинг.',
    duration: '60 мин',
    price: '34 000 ₸',
    priceNum: 34000,
    image: '/images/ritual-hair.webp',
  },
  {
    id: 'hair-signature-blowout',
    category: 'hair',
    name: 'Фирменная укладка NÉRA',
    note: 'Живой объём, мягкая волна или гладкий глянец перед ужином или съёмкой.',
    duration: '50 мин',
    price: '18 000 ₸',
    priceNum: 18000,
    image: '/images/hero-portrait.webp',
  },

  // SKIN
  {
    id: 'skin-sculpt',
    category: 'skin',
    name: 'Скульптурно-буккальный массаж лица',
    note: 'Снимает зажимы челюсти и отёчность, возвращает чёткий контур и свежий тон.',
    duration: '70 мин',
    price: '32 000 ₸',
    priceNum: 32000,
    image: '/images/ritual-skin.webp',
    badge: 'Выбор гостей',
  },
  {
    id: 'skin-glow-ritual',
    category: 'skin',
    name: 'Ритуал «Стеклянная кожа» Biologique',
    note: 'Бережная эксфолиация, холодный лимфодренаж и концентрат глубокого увлажнения.',
    duration: '80 мин',
    price: '48 000 ₸',
    priceNum: 48000,
    image: '/images/ritual-skin.webp',
  },
  {
    id: 'skin-winter-recovery',
    category: 'skin',
    name: 'Восстановление барьера после ветра Астаны',
    note: 'Церамиды, тёплый компресс с маслом нероли и успокаивающая альгинатная маска.',
    duration: '60 мин',
    price: '36 000 ₸',
    priceNum: 36000,
    image: '/images/atelier-interior.webp',
  },

  // BROWS
  {
    id: 'brows-arch',
    category: 'brows',
    name: 'Архитектура бровей + уход-укладка',
    note: 'Деликатная коррекция, естественный оттенок без жёсткой графики и кератиновая сыворотка.',
    duration: '45 мин',
    price: '14 000 ₸',
    priceNum: 14000,
    image: '/images/hero-portrait.webp',
  },
  {
    id: 'brows-lamination',
    category: 'brows',
    name: 'Ламинирование ресниц InLei + ботокс',
    note: 'Плавный изгиб и плотность собственных ресниц на 6–8 недель.',
    duration: '60 мин',
    price: '21 000 ₸',
    priceNum: 21000,
    image: '/images/ritual-skin.webp',
  },
  {
    id: 'brows-duo',
    category: 'brows',
    name: 'Сет «Чистый взгляд» (брови + ресницы)',
    note: 'Комплексная работа за один визит в тихом кресле с травяным чаем.',
    duration: '90 мин',
    price: '31 000 ₸',
    priceNum: 31000,
    image: '/images/hero-portrait.webp',
    badge: '−10% в сете',
  },

  // NAILS
  {
    id: 'nails-japanese',
    category: 'nails',
    name: 'Японский эко-маникюр P.Shine',
    note: 'Чистая кутикула и естественный жемчужный глянец без покрытия гель-лаком.',
    duration: '60 мин',
    price: '17 000 ₸',
    priceNum: 17000,
    image: '/images/ritual-nails.webp',
    badge: 'Тихая роскошь',
  },
  {
    id: 'nails-gel',
    category: 'nails',
    name: 'Тонкий маникюр с покрытием Luxio',
    note: 'Идеальный блик, нюдовая палитра ателье и укрепление без утолщения.',
    duration: '85 мин',
    price: '22 000 ₸',
    priceNum: 22000,
    image: '/images/ritual-nails.webp',
  },
  {
    id: 'nails-pedicure-spa',
    category: 'nails',
    name: 'Смарт-педикюр + тёплый парафиновый уход',
    note: 'Гладкая кожа, расслабляющий массаж стоп и покрытие или натуральный глянец.',
    duration: '90 мин',
    price: '29 000 ₸',
    priceNum: 29000,
    image: '/images/atelier-interior.webp',
  },
];

export const MASTERS: MasterItem[] = [
  {
    id: 'master-aigerim',
    name: 'Айгерим Садвакасова',
    role: 'Арт-директор и колорист',
    experience: '11 лет практики · стажировка в Сеуле и Милане',
    specialty: 'Сложный рельеф цвета, стрижки, которые держат форму без укладки',
    quote: 'Хороший цвет не кричит о себе — он просто делает лицо отдохнувшим.',
    image: '/images/master-aigerim.webp',
    nextSlot: 'Сегодня · 16:30',
    category: 'hair',
  },
  {
    id: 'master-darina',
    name: 'Дарина Волкова',
    role: 'Эстетист по лицу',
    experience: '8 лет практики · сертифицированный специалист Biologique',
    specialty: 'Скульптурный массаж, восстановление кожи после сухого климата Астаны',
    quote: 'Пятнадцать минут тишины и правильный лимфодренаж заменяют неделю отпуска.',
    image: '/images/master-darina.webp',
    nextSlot: 'Сегодня · 18:00',
    category: 'skin',
  },
  {
    id: 'master-madina',
    name: 'Мадина Нурпеисова',
    role: 'Ведущий мастер ногтевого сервиса и бровей',
    experience: '7 лет практики · эксперт японского ухода',
    specialty: 'Тонкий нюд, японский глянец P.Shine и естественная архитектура бровей',
    quote: 'Ухоженные руки и чистая линия бровей собирают весь образ за секунду.',
    image: '/images/master-madina.webp',
    nextSlot: 'Завтра · 11:00',
    category: 'nails',
  },
];

export const LOOKBOOK: LookbookItem[] = [
  {
    id: 'look-1',
    index: '01',
    title: 'Травертин и мягкий свет',
    subtitle: 'Пространство на левом берегу без лишнего шума — только 4 кресла и приватный кабинет ухода.',
    image: '/images/atelier-interior.webp',
    aspect: 'wide',
  },
  {
    id: 'look-2',
    index: '02',
    title: 'Живое полотно',
    subtitle: 'Стрижка и липидный уход, после которых волосы двигаются естественно даже на ветру.',
    image: '/images/ritual-hair.webp',
    aspect: 'tall',
  },
  {
    id: 'look-3',
    index: '03',
    title: 'Сияние без макияжа',
    subtitle: 'Скульптурная работа с кожей и тёплые ботанические масла.',
    image: '/images/ritual-skin.webp',
    aspect: 'tall',
  },
  {
    id: 'look-4',
    index: '04',
    title: 'Детали в прикосновении',
    subtitle: 'Тонкое нюдовое покрытие и японский уход за ногтевой пластиной.',
    image: '/images/ritual-nails.webp',
    aspect: 'tall',
  },
];

export const MANIFESTO_WORDS =
  'Мы не работаем на поток. Четыре кресла, чистый свет, тишина и мастера, к которым возвращаются не ради тренда, а ради ощущения себя.'.split(
    ' '
  );

export const STATS = [
  { value: '12', suffix: 'лет', label: 'средний опыт мастеров ателье' },
  { value: '4.9', suffix: '★', label: 'рейтинг по 380+ отзывам в 2ГИС' },
  { value: '94', suffix: '%', label: 'гостей возвращаются на повторный визит' },
];

export const TIME_SLOTS = [
  { day: 'Сегодня', date: '19 дек', slots: ['16:30', '18:00', '19:30'] },
  { day: 'Завтра', date: '20 дек', slots: ['10:00', '11:30', '14:00', '16:00', '18:30'] },
  { day: 'Пн', date: '21 дек', slots: ['10:30', '13:00', '15:30', '17:30'] },
];
