import type { Language } from "@/common/types";

const EN_NO_ANALYSIS = "Land suitability analysis is not available yet.";
const UK_NO_ANALYSIS = "Аналіз придатності землі поки недоступний.";

const EN_TEXTS = {
  title: "Chat",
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
  selection: {
    label: "Selected on the map",
    area: (hectares: string, count: number) => `Plot: ${hectares} ha, points: ${count}`,
    markers: (count: number) => `Points on the map: ${count}`,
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
  replies: {
    area: (hectares: string) =>
      `The plot is selected on the map, its area is ${hectares} ha. ${EN_NO_ANALYSIS}`,
    markers: `The points are marked on the map. A plot needs at least three points. ${EN_NO_ANALYSIS}`,
    receivedArea: (hectares: string) => `I received the plot from the map, its area is ${hectares} ha.`,
    receivedMarkers: (count: number) =>
      `I received the points from the map: ${count}. A plot needs at least three points.`,
    receivedOblast: (name: string) => `I received the selected oblast: ${name}.`,
    noAnalysis: EN_NO_ANALYSIS,
    outside:
      "Some points are outside Ukraine, so the plot was not selected. Check the order: latitude first, then longitude, with a dot for decimals.",
    invalid:
      "The plot was not selected: its border crosses itself or its area is zero. Check the order of the points.",
    noCoordinates: `I could not find coordinates in your message. ${EN_NO_ANALYSIS} For now I can only select a plot by coordinates, for example: 49.60, 31.50; 49.60, 31.52; 49.59, 31.52.`,
    document: "Document analysis is not available yet: the file was not read, uploaded or saved.",
    hiddenKey:
      "Your message seems to contain a key. I did not show or save it. Enter keys only in the API key field.",
  },
};

export type ChatTexts = typeof EN_TEXTS;

const UK_TEXTS: ChatTexts = {
  title: "Чат",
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
  selection: {
    label: "Вибрано на мапі",
    area: (hectares, count) => `Ділянка: ${hectares} га, точок: ${count}`,
    markers: (count) => `Точок на мапі: ${count}`,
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
  replies: {
    area: (hectares) => `Ділянку виділено на мапі, її площа — ${hectares} га. ${UK_NO_ANALYSIS}`,
    markers: `Точки позначено на мапі. Для ділянки потрібно щонайменше три точки. ${UK_NO_ANALYSIS}`,
    receivedArea: (hectares) => `Ділянку з мапи отримано, її площа — ${hectares} га.`,
    receivedMarkers: (count) =>
      `Точки з мапи отримано: ${count}. Для ділянки потрібно щонайменше три точки.`,
    receivedOblast: (name) => `Вибрану область отримано: ${name}.`,
    noAnalysis: UK_NO_ANALYSIS,
    outside:
      "Деякі точки розташовані за межами України, тому ділянку не виділено. Перевірте порядок: спочатку широта, потім довгота, дробова частина — через крапку.",
    invalid:
      "Ділянку не виділено: її межа перетинає сама себе або площа дорівнює нулю. Перевірте порядок точок.",
    noCoordinates: `У повідомленні не знайдено координат. ${UK_NO_ANALYSIS} Поки що можна лише виділити ділянку за координатами, наприклад: 49.60, 31.50; 49.60, 31.52; 49.59, 31.52.`,
    document: "Аналіз документів поки недоступний: файл не прочитано, не завантажено на сервер і не збережено.",
    hiddenKey:
      "Схоже, у повідомленні є ключ. Його не показано й не збережено. Вводьте ключі лише в поле для API-ключа.",
  },
};

export const CHAT_TEXTS: Record<Language, ChatTexts> = { en: EN_TEXTS, uk: UK_TEXTS };
