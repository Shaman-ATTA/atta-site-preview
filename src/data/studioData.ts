import { GAME_ART } from '../assets/images';

export type GameId = 'block-fill' | 'chroma-shift' | 'rustroot' | 'crownless';
export type Lang = 'ru' | 'en';

export interface GameTheme {
  bg: string;
  surface: string;
  border: string;
  accent: string;
  accentSoft: string;
  accentText: string;
}

export interface GameInfo {
  id: GameId;
  title: string;
  image: string;
  status: 'live' | 'beta';
  storeUrl: string;
  optInUrl?: string;
  devlogUrl?: string;
  theme: GameTheme;
  ru: {
    genre: string;
    platform: string;
    statusLabel: string;
    tagline: string;
    summary: string;
    cta: string;
    highlights: string[];
  };
  en: {
    genre: string;
    platform: string;
    statusLabel: string;
    tagline: string;
    summary: string;
    cta: string;
    highlights: string[];
  };
}

export const STUDIO_LINKS = {
  googleGroup: 'https://groups.google.com/g/chroma-shift-testers',
  itch: 'https://shamany.itch.io/',
  email: 'mailto:gamerazrabplay@gmail.com',
  emailText: 'gamerazrabplay@gmail.com',
  site: 'https://shaman-atta.github.io/',
};

export const GAMES: GameInfo[] = [
  {
    id: 'block-fill',
    title: 'Block Fill',
    image: GAME_ART['block-fill'],
    status: 'live',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.blockfill.puzzle.offline',
    theme: {
      bg: '#090B10',
      surface: '#11161F',
      border: 'rgba(20, 184, 166, 0.24)',
      accent: '#14B8A6',
      accentSoft: 'rgba(20, 184, 166, 0.14)',
      accentText: '#042F2E',
    },
    ru: {
      genre: 'Офлайн-головоломка',
      platform: 'Android · Бесплатно',
      statusLabel: 'Доступно в Google Play',
      tagline: 'Проведи одну линию. Заполни каждый блок.',
      summary:
        'Спокойная головоломка в одну линию: 5 000 классических уровней в 50 мирах, 12 миров в режиме Путешествия, ежедневная задача и режимы «На время» и «Дзен». Работает полностью без интернета.',
      cta: 'Скачать в Google Play',
      highlights: [
        '5 000 классических уровней в 50 мирах',
        '12 миров Путешествия с порталами и мостами',
        'Без интернета и лишних таймеров',
      ],
    },
    en: {
      genre: 'Offline Puzzle',
      platform: 'Android · Free',
      statusLabel: 'Live on Google Play',
      tagline: 'Draw one line. Fill every block.',
      summary:
        'A calm one-line puzzle with 5,000 Classic levels in 50 worlds, a 12-world Journey, a daily puzzle, plus Time Attack and Zen modes. Plays completely offline.',
      cta: 'Get it on Google Play',
      highlights: [
        '5,000 Classic levels in 50 worlds',
        '12 Journey worlds with portals and bridges',
        'Plays offline with zero Wi-Fi required',
      ],
    },
  },
  {
    id: 'chroma-shift',
    title: 'Chroma Shift',
    image: GAME_ART['chroma-shift'],
    status: 'beta',
    storeUrl: 'https://play.google.com/apps/testing/com.attacorp.chromashift',
    optInUrl: 'https://play.google.com/apps/testing/com.attacorp.chromashift',
    theme: {
      bg: '#0B0B13',
      surface: '#141524',
      border: 'rgba(139, 92, 246, 0.28)',
      accent: '#A78BFA',
      accentSoft: 'rgba(139, 92, 246, 0.14)',
      accentText: '#1E1B4B',
    },
    ru: {
      genre: 'Цветовая логика',
      platform: 'Android · Закрытый тест',
      statusLabel: 'Закрытая бета в Google Play',
      tagline: 'Нажимай на клетки. Сдвигай цвета. Очищай поле.',
      summary:
        'Медитативная логическая головоломка без таймеров: каждый клик переключает цвет клетки и её соседей. 40 ручных уровней, встроенный русский язык и честные подсказки.',
      cta: 'Участвовать в бета-тесте',
      highlights: [
        '40 уровней ручной сборки',
        'Никаких таймеров и спешки',
        'Отмена хода и локализация RU/EN',
      ],
    },
    en: {
      genre: 'Color Logic Puzzle',
      platform: 'Android · Closed Beta',
      statusLabel: 'Closed beta on Google Play',
      tagline: 'Tap cells. Shift colors. Clear the board.',
      summary:
        'A relaxing logic puzzle with no timers: tap any cell to cycle its color and neighbors until the board matches the target shade. Forty handcrafted levels.',
      cta: 'Join the closed beta',
      highlights: [
        '40 handcrafted color boards',
        'No clocks or pressure',
        'Undo, reset and EN/RU built in',
      ],
    },
  },
  {
    id: 'rustroot',
    title: 'Rustroot',
    image: GAME_ART.rustroot,
    status: 'beta',
    storeUrl: 'https://play.google.com/apps/testing/com.attacorp.rustroot',
    optInUrl: 'https://play.google.com/apps/testing/com.attacorp.rustroot',
    theme: {
      bg: '#100C09',
      surface: '#1A140F',
      border: 'rgba(217, 119, 6, 0.30)',
      accent: '#F59E0B',
      accentSoft: 'rgba(217, 119, 6, 0.14)',
      accentText: '#271705',
    },
    ru: {
      genre: 'Симулятор колонии',
      platform: 'Android · Закрытый тест',
      statusLabel: 'Закрытая бета в Google Play',
      tagline: 'Колония на краю пустоши.',
      summary:
        'Мобильный симулятор выживания после катастрофы: разбирайте руины, выращивайте клубни в теплицах, отправляйте караваны и держите оборону от рейдеров в коротких сессиях.',
      cta: 'Участвовать в бета-тесте',
      highlights: [
        'Живая хроника настроений колонистов',
        'Смена дня, ночи и масштабируемые рейды',
        'Заточено под управление одной рукой',
      ],
    },
    en: {
      genre: 'Colony Survival Sim',
      platform: 'Android · Closed Beta',
      statusLabel: 'Closed beta on Google Play',
      tagline: 'A colony at the end of the world.',
      summary:
        'A mobile-first colony survival sim after the collapse: salvage ruins, farm hardy tubers, build shelter and hold off raiders while colonists write their own chronicle.',
      cta: 'Join the closed beta',
      highlights: [
        'Living colonist stories and moods',
        'Day-night cycle and world caravans',
        'Designed for touch and short sessions',
      ],
    },
  },
  {
    id: 'crownless',
    title: 'Crownless',
    image: GAME_ART.crownless,
    status: 'beta',
    storeUrl: 'https://play.google.com/apps/testing/com.attacorp.crownless',
    optInUrl: 'https://play.google.com/apps/testing/com.attacorp.crownless',
    devlogUrl:
      'https://shamany.itch.io/crownless/devlog/1771791/crownless-closed-beta-on-google-play-testers-wanted',
    theme: {
      bg: '#090D14',
      surface: '#121924',
      border: 'rgba(234, 179, 8, 0.28)',
      accent: '#EAB308',
      accentSoft: 'rgba(234, 179, 8, 0.13)',
      accentText: '#1F1804',
    },
    ru: {
      genre: 'Тактическая RPG',
      platform: 'Android · Закрытый тест',
      statusLabel: 'Закрытая бета в Google Play',
      tagline: 'Корона без хозяина.',
      summary:
        'Средневековая приключенческая стратегия: соберите отряд в изгнании, заключайте союзы с лордами, командуйте отрядами в бою в реальном времени и верните корону из замка Вейр.',
      cta: 'Участвовать в бета-тесте',
      highlights: [
        'Бои в реальном времени и авто-приказы',
        '3D-мир с дорогами, лесами и замками',
        'Открытая песочница после финала сюжета',
      ],
    },
    en: {
      genre: 'Strategy RPG',
      platform: 'Android · Closed Beta',
      statusLabel: 'Closed beta on Google Play',
      tagline: 'A crown without a master.',
      summary:
        'Lead a nameless exile across a living medieval realm: forge alliances, grow your warband, command real-time battles and reclaim the lost crown from Castle Veir.',
      cta: 'Join the closed beta',
      highlights: [
        'Real-time squad battles and auto-orders',
        'Living 3D realm of roads and fortresses',
        'Sandbox kingdoms beyond the main story',
      ],
    },
  },
];

export const NEWS_ITEMS = [
  {
    id: 'n6',
    date: { ru: 'ноябрь 2026', en: 'November 2026' },
    game: 'Block Fill · Crownless · Rustroot · Chroma Shift',
    title: {
      ru: 'Block Fill 1.4.5 уже в Google Play',
      en: 'Block Fill 1.4.5 is live on Google Play',
    },
    body: {
      ru: 'Версия 1.4.5 игры One Line Puzzle: Block Fill доступна в Google Play: 5 000 уровней в 50 мирах, режим Путешествия, задача дня, «На время» и «Дзен» — всё работает офлайн. Crownless, Rustroot и Chroma Shift по-прежнему в закрытом тесте на Android.',
      en: 'Version 1.4.5 of One Line Puzzle: Block Fill is now available on Google Play: 5,000 levels in 50 worlds, plus Journey, a daily puzzle, Time Attack and Zen, all offline. Crownless, Rustroot and Chroma Shift remain in closed testing on Android.',
    },
  },
  {
    id: 'n3',
    date: { ru: '12 ноя 2026', en: 'Nov 12, 2026' },
    game: 'Crownless',
    title: {
      ru: 'Сборка 0.21.2 для Crownless: баланс боёв и обучение',
      en: 'Crownless closed beta build 0.21.2: battle balance and tutorial',
    },
    body: {
      ru: 'Собираем отзывы по стабильности, производительности и балансу первых сражений в закрытой бете Google Play и в девлоге на itch.io.',
      en: 'Gathering feedback on crashes, frame pacing, tutorial flow and early battle balance via Google Play closed testing and itch.io devlogs.',
    },
  },
];

export const COPY = {
  ru: {
    navGames: 'Игры',
    navDemo: 'Демо в браузере',
    navBeta: 'Бета-тест',
    navStudio: 'О студии',
    navCta: 'Google Play',
    heroKicker: 'Инди-студия мобильных игр',
    heroDemoCta: 'Попробовать в браузере',
    qrLabelPlay: 'Сканируй на телефоне, чтобы открыть в Google Play',
    qrLabelBeta: 'QR-код на страницу участия в закрытом тесте',
    demoSectionTitle: 'Попробуйте прямо в браузере',
    demoSectionSub:
      'Переключайте миры студии: для головоломок доступны реальные уровни, для стратегий — интерактивный срез механик.',
    catalogTitle: 'Каталог ATTA CORP',
    catalogSub: 'Четыре оригинальные игры — от спокойных пазлов в дорогу до глубоких миров.',
    betaTitle: 'Закрытый бета-тест в 3 шага',
    betaSub:
      'Chroma Shift, Rustroot и Crownless проходят обязательную 14-дневную проверку Google Play. Вступите в группу один раз — и тестируйте любую игру бесплатно.',
    betaStep1Title: '01. Вступите в Google Group',
    betaStep1Body:
      'Откройте группу с того же Google-аккаунта, который привязан к вашему Android-телефону, и нажмите «Присоединиться». Одна группа даёт доступ ко всем тестам студии.',
    betaStep1Btn: 'Открыть Google Group',
    betaStep2Title: '02. Выберите игру и подтвердите тест',
    betaStep2Body:
      'После вступления в группу выберите нужную игру ниже и нажмите Opt-in на официальной странице тестирования Google Play.',
    betaStep2Btn: 'Подтвердить участие (Opt-in)',
    betaStep3Title: '03. Установите и оставьте на 14 дней',
    betaStep3Body:
      'Установите игру из Google Play и не удаляйте минимум 14 дней — это обязательное требование Google для допуска игры к публичному релизу.',
    newsTitle: 'Обновления и девлог',
    studioTitle: 'Делаем игры, которые уважают ваше время',
    studioBody:
      'ATTA CORP — независимая студия. Без обязательной регистрации и искусственных стен ожидания. Обновления выходят с учётом отзывов из закрытого теста.',
    studioValues: [
      {
        title: '01. Старт за секунды',
        text: 'Никаких аккаунтов и затянутых обучений — открыл игру и сразу в процессе.',
      },
      {
        title: '02. Офлайн и честно',
        text: 'Головоломки работают полностью без интернета, в своём темпе и без лишней спешки.',
      },
      {
        title: '03. Вместе с игроками',
        text: 'Открытые девлоги на itch.io и обновления на основе обратной связи из беты.',
      },
    ],
    readDevlog: 'Девлог на itch.io',
    footerCopy: '© 2026 ATTA CORP. Block Fill, Chroma Shift, Rustroot и Crownless.',
  },
  en: {
    navGames: 'Games',
    navDemo: 'Play Demo',
    navBeta: 'Beta Test',
    navStudio: 'Studio',
    navCta: 'Google Play',
    heroKicker: 'Independent mobile game studio',
    heroDemoCta: 'Try interactive demo',
    qrLabelPlay: 'Scan on Android to open Google Play',
    qrLabelBeta: 'Scan to open the closed beta opt-in page',
    demoSectionTitle: 'Playable right in your browser',
    demoSectionSub:
      'Switch between studio worlds: play real levels for the puzzle games or preview tactical mechanics for the strategy titles.',
    catalogTitle: 'The ATTA CORP catalog',
    catalogSub: 'Four original mobile games — from commute-sized puzzles to living worlds.',
    betaTitle: 'Join closed beta in 3 clear steps',
    betaSub:
      'Chroma Shift, Rustroot and Crownless are in Google Play closed testing. Join the tester group once to unlock any test build for free.',
    betaStep1Title: '01. Join the Google Group',
    betaStep1Body:
      'Open the group using the same Google account you use on your Android phone and tap “Join group”. One group covers all test games.',
    betaStep1Btn: 'Open Google Group',
    betaStep2Title: '02. Pick a game and opt in',
    betaStep2Body:
      'Select the game you want to try below, then tap “Become a tester” on the official Google Play testing page.',
    betaStep2Btn: 'Opt in on Google Play',
    betaStep3Title: '03. Keep installed for 14 days',
    betaStep3Body:
      'Install the build from Google Play and keep it on your device for at least 14 days — Google requires this before a public launch.',
    newsTitle: 'Latest updates & devlog',
    studioTitle: 'Games built to respect your time',
    studioBody:
      'ATTA CORP is an indie studio crafting mobile games without forced sign-ups or manipulative timers. Updates are shaped by feedback from closed testing.',
    studioValues: [
      {
        title: '01. Instant start',
        text: 'No mandatory accounts or bloated tutorials — launch and play in seconds.',
      },
      {
        title: '02. Offline & fair',
        text: 'Puzzle titles play fully offline, at your own pace, with no pressure to rush.',
      },
      {
        title: '03. Built with testers',
        text: 'Open devlogs on itch.io and updates informed by feedback from closed testing.',
      },
    ],
    readDevlog: 'Devlog on itch.io',
    footerCopy: '© 2026 ATTA CORP. Block Fill, Chroma Shift, Rustroot and Crownless.',
  },
};
