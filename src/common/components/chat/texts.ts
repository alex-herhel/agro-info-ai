import type { Language } from "@/common/types";

const EN_NO_ANALYSIS = "Land suitability analysis is not available yet.";
const UK_NO_ANALYSIS = "Аналіз придатності землі поки недоступний.";

const EN_TEXTS = {
  title: "Chat",
  waiting: "Waiting for the reply…",
  locked: "You have no requests left. Enter an API key to continue.",
  form: {
    inputLabel: "Message",
    send: "Send",
    hints: ["Enter coordinates", "Type a question", "Drop a document here"],
    staticHint: "Coordinates, text or a file",
  },
  attachment: {
    attach: "Attach a document",
    remove: "Remove",
    drop: "Drop the document to attach it",
    kilobytes: "KB",
    megabytes: "MB",
  },
  attachmentErrors: {
    tooMany: "Attach one file at a time.",
    type: "This file type is not supported. Use PDF, DOC, DOCX, TXT, CSV, GeoJSON, KML, PNG, JPG or WebP.",
    size: "The file is too large. The limit is 10 MB.",
  },
  demo: {
    title: "Demo version",
    limit: "You can send up to two test requests. To send more, enter your own Anthropic API key.",
    used: (count: number, limit: number) => `Requests used: ${count} of ${limit}`,
    unlimited: "The key is set, there is no limit.",
  },
  key: {
    label: "Anthropic API key (from the Anthropic Console, not a Claude Code login)",
    save: "Set key",
    forget: "Forget key",
    isSet: "Key is set",
    safety:
      "The key is kept only in the memory of this tab and disappears when you reload the page. This version does not send it anywhere.",
  },
  keyErrors: {
    format: "This does not look like an Anthropic API key: it should start with sk-ant-.",
    loginToken: "This is a Claude Code login token. You need an API key from the Anthropic Console.",
  },
  charts: {
    titles: {
      temperature: "Mean temperature, °C",
      precipitation: "Precipitation, mm",
      frost_days: "Frost days",
    },
    years: (fromYear: number, toYear: number) => `Average for ${fromYear}–${toYear}`,
    annual: {
      temperature: (value: string) => `${value} °C per year on average`,
      precipitation: (value: string) => `${value} mm per year`,
      frost_days: (value: string) => `${value} days per year`,
    },
    source:
      "Approximate data from Open-Meteo.com (ERA5-Land and ERA5): the grid step is about 11 km for temperature and 25 km for precipitation. A frost day is a day when the air at a height of 2 m is below 0 °C.",
  },
  warnings: {
    oblast_single_point:
      "The weather is shown for one point of the oblast. In other parts of it the numbers can differ.",
    large_plot:
      "The plot is more than about 20 km across. The weather is shown for its center, at the edges the numbers can differ.",
    weather_unavailable:
      "Weather data is unavailable now. This request is not counted, try again later.",
  },
  replies: {
    area: (hectares: string) =>
      `The plot is selected on the map, its area is ${hectares} ha. ${EN_NO_ANALYSIS}`,
    markers: `The points are marked on the map. A plot needs at least three points. ${EN_NO_ANALYSIS}`,
    outside:
      "Some points are outside Ukraine, so the plot was not selected. Check the order: latitude first, then longitude, with a dot for decimals.",
    invalid:
      "The plot was not selected: its border crosses itself or its area is zero. Check the order of the points.",
    oblast: (name: string) => `The server received your request. Selected oblast: ${name}.`,
    plot: (pointCount: number, center: string) =>
      `The server received your plot. Number of points: ${pointCount}, center: ${center}.`,
    nothingSelected:
      "The server received your request, but no plot or oblast is selected. Draw a plot on the map, choose an oblast from the list or type at least three points, for example: 49.60, 31.50; 49.60, 31.52; 49.59, 31.52.",
    noAnalysis: EN_NO_ANALYSIS,
    unavailable: "The server is unavailable. Try again.",
    document: "Document analysis is not available yet: the file was not read, uploaded or saved.",
    hiddenKey:
      "Your message seems to contain a key. I did not show or save it. Enter keys only in the API key field.",
  },
};

export type ChatTexts = typeof EN_TEXTS;

const UK_TEXTS: ChatTexts = {
  title: "Чат",
  waiting: "Чекаємо на відповідь…",
  locked: "Запити закінчилися. Щоб продовжити, введіть API-ключ.",
  form: {
    inputLabel: "Повідомлення",
    send: "Надіслати",
    hints: ["Введіть координати", "Поставте запитання", "Перетягніть файл"],
    staticHint: "Координати чи файл",
  },
  attachment: {
    attach: "Прикріпити документ",
    remove: "Вилучити",
    drop: "Відпустіть документ, щоб прикріпити його",
    kilobytes: "КБ",
    megabytes: "МБ",
  },
  attachmentErrors: {
    tooMany: "Прикріплюйте по одному файлу.",
    type: "Цей тип файлу не підтримується. Підійдуть PDF, DOC, DOCX, TXT, CSV, GeoJSON, KML, PNG, JPG або WebP.",
    size: "Файл завеликий. Обмеження — 10 МБ.",
  },
  demo: {
    title: "Демоверсія",
    limit: "Можна надіслати до двох тестових запитів. Щоб надсилати більше, введіть власний API-ключ Anthropic.",
    used: (count, limit) => `Використано запитів: ${count} з ${limit}`,
    unlimited: "Ключ додано, обмежень немає.",
  },
  key: {
    label: "API-ключ Anthropic (з Anthropic Console, а не вхід у Claude Code)",
    save: "Додати ключ",
    forget: "Забути ключ",
    isSet: "Ключ додано",
    safety:
      "Ключ зберігається лише в пам’яті цієї вкладки та зникає після перезавантаження сторінки. Ця версія нікуди його не надсилає.",
  },
  keyErrors: {
    format: "Це не схоже на API-ключ Anthropic: він має починатися з sk-ant-.",
    loginToken: "Це токен входу в Claude Code. Потрібен API-ключ з Anthropic Console.",
  },
  charts: {
    titles: {
      temperature: "Середня температура, °C",
      precipitation: "Опади, мм",
      frost_days: "Дні з морозом",
    },
    years: (fromYear, toYear) => `Середнє за ${fromYear}–${toYear} роки`,
    annual: {
      temperature: (value) => `У середньому за рік: ${value} °C`,
      precipitation: (value) => `За рік: ${value} мм`,
      frost_days: (value) => `Днів за рік: ${value}`,
    },
    source:
      "Приблизні дані Open-Meteo.com (ERA5-Land та ERA5): крок сітки — близько 11 км для температури та 25 км для опадів. День з морозом — це день, коли температура повітря на висоті 2 м опускається нижче 0 °C.",
  },
  warnings: {
    oblast_single_point:
      "Погоду показано для однієї точки області. В інших її частинах показники можуть відрізнятися.",
    large_plot:
      "Розмір ділянки перевищує приблизно 20 км. Погоду показано для її центру, на краях показники можуть відрізнятися.",
    weather_unavailable:
      "Дані про погоду зараз недоступні. Цей запит не враховано, спробуйте пізніше.",
  },
  replies: {
    area: (hectares) => `Ділянку виділено на мапі, її площа — ${hectares} га. ${UK_NO_ANALYSIS}`,
    markers: `Точки позначено на мапі. Для ділянки потрібно щонайменше три точки. ${UK_NO_ANALYSIS}`,
    outside:
      "Деякі точки розташовані за межами України, тому ділянку не виділено. Перевірте порядок: спочатку широта, потім довгота, дробова частина — через крапку.",
    invalid:
      "Ділянку не виділено: її межа перетинає сама себе або площа дорівнює нулю. Перевірте порядок точок.",
    oblast: (name) => `Сервер отримав запит. Вибрана область: ${name}.`,
    plot: (pointCount, center) =>
      `Сервер отримав ділянку. Кількість точок: ${pointCount}, центр: ${center}.`,
    nothingSelected:
      "Сервер отримав запит, але ні ділянку, ні область не вибрано. Виділіть ділянку на мапі, виберіть область зі списку або введіть щонайменше три точки, наприклад: 49.60, 31.50; 49.60, 31.52; 49.59, 31.52.",
    noAnalysis: UK_NO_ANALYSIS,
    unavailable: "Сервер недоступний. Спробуйте ще раз.",
    document: "Аналіз документів поки недоступний: файл не прочитано, не завантажено на сервер і не збережено.",
    hiddenKey:
      "Схоже, у повідомленні є ключ. Його не показано й не збережено. Вводьте ключі лише в поле для API-ключа.",
  },
};

export const CHAT_TEXTS: Record<Language, ChatTexts> = { en: EN_TEXTS, uk: UK_TEXTS };
