import type { Language } from "@/common/types";

const EN_TEXTS = {
  title: "Chat",
  expand: "Open full page",
  collapse: "Exit full page",
  waiting: {
    classify: "Checking the question…",
    fetch_weather: "Getting the weather…",
    write_answer: "Thinking…",
  },
  locked:
    "You have no requests left this month. This is a demo, so the number of answers is limited.",
  form: {
    inputLabel: "Message",
    send: "Send",
    hints: ["Ask about your plot", "Can I sow sunflower here?", "Draw a plot on the map"],
    staticHint: "A question about your plot",
  },
  demo: {
    title: "Demo version",
    about:
      "Select a plot and ask how its weather suits farming. The number of AI answers per month is limited: every message that AI has checked counts, even one that is off topic.",
    privacy:
      "Your message and the monthly weather numbers of the plot, taken for a point rounded to 0.1°, are sent to Anthropic, but the plot's coordinates are not. To count requests, we use a cookie and store a hash of your IP address.",
    left: (left: number, total: number) => `Requests per month: ${total}, left: ${left}`,
  },
  answerNote: (fromYear: number, toYear: number) =>
    `AI assessment from the weather of ${fromYear}-${toYear}; soil was not considered`,
  charts: {
    titles: {
      temperature: "Mean temperature, °C",
      precipitation: "Precipitation, mm",
      lowest_temperature: "Lowest temperature, °C",
      frost_days: "Frost days",
      hot_days: "Hot days",
      snow_days: "Days with snow",
      soil_moisture: "Topsoil moisture, % of volume",
    },
    annual: {
      temperature: "Mean of the year:",
      precipitation: "Total of the year:",
      lowest_temperature: "Lowest of the year:",
      frost_days: "Days in the year:",
      hot_days: "Days in the year:",
      snow_days: "Days in the year:",
      soil_moisture: "Mean of the year:",
    },
    units: {
      temperature: "°C",
      precipitation: "mm",
      lowest_temperature: "°C",
      frost_days: "days",
      hot_days: "days",
      snow_days: "days",
      soil_moisture: "%",
    },
    yearLabel: (title: string) => `Year of the chart: ${title}`,
    average: (fromYear: number, toYear: number) => `Line: average of ${fromYear}-${toYear}`,
    source:
      "Approximate data from Open-Meteo.com (ERA5-Land and ERA5): the grid step is about 25 km for precipitation and 11 km for everything else. The air temperature is at a height of 2 m. A frost day has a minimum below 0 °C, a hot day has a maximum of 30 °C or more, a day with snow has at least 1 cm of it. Topsoil is the top 7 cm.",
  },
  warnings: {
    plot_required:
      "To use the chat, first draw the plot we will work with on the map. An oblast alone is not enough.",
    not_configured: "The demo is not configured yet, so there are no AI answers.",
    no_requests_left:
      "You have no requests left this month. This is a demo, so the number of answers is limited.",
    budget_reached: "The demo has reached its spending limit. Please try again later.",
    off_topic:
      "This does not look like a question I can answer. I can tell how the weather of the last 5 years on your plot suits farming and growing plants. For example: can I sow sunflower here?",
    weather_unavailable:
      "Weather data is unavailable now, so there is no answer. Try again later. This request is counted, because AI has already checked the question.",
    refused: "The model declined to answer this question. Try to ask it in other words.",
    ai_unavailable: "The AI answer is unavailable now. Try again later.",
    large_plot:
      "The plot is more than about 20 km across. The weather is shown for its center, at the edges the numbers can differ.",
  },
  cost: {
    title: "Cost of this answer (estimate)",
    steps: { classify: "Question check", write_answer: "Weather assessment" },
    details: (model: string, inputTokens: number, outputTokens: number) =>
      `${model}, tokens: ${inputTokens} in, ${outputTokens} out`,
    total: "Total",
    note: "Paid by the author of the demo.",
  },
  replies: {
    unavailable: "The server is unavailable. Try again.",
  },
};

export type ChatTexts = typeof EN_TEXTS;

const UK_TEXTS: ChatTexts = {
  title: "Чат",
  expand: "Відкрити на всю сторінку",
  collapse: "Вийти з повноекранного режиму",
  waiting: {
    classify: "Перевіряємо запитання…",
    fetch_weather: "Отримуємо погоду…",
    write_answer: "Думаю…",
  },
  locked: "Запити на цей місяць закінчилися. Це демоверсія, тому кількість відповідей обмежена.",
  form: {
    inputLabel: "Повідомлення",
    send: "Надіслати",
    hints: ["Запитайте про ділянку", "Чи сіяти тут соняшник?", "Виділіть ділянку на мапі"],
    staticHint: "Запитання про ділянку",
  },
  demo: {
    title: "Демоверсія",
    about:
      "Виберіть ділянку й запитайте, наскільки її погода підходить для землеробства. Кількість відповідей ШІ на місяць обмежена: враховується кожне повідомлення, яке перевірив ШІ, навіть не за темою.",
    privacy:
      "Ваше повідомлення і місячні показники погоди ділянки, взяті для точки з округленням до 0,1°, надсилаються в Anthropic, а координати ділянки — ні. Щоб рахувати запити, ми використовуємо cookie та зберігаємо хеш вашої IP-адреси.",
    left: (left, total) => `Запитів на місяць: ${total}, залишилося: ${left}`,
  },
  answerNote: (fromYear, toYear) =>
    `Оцінка ШІ за погодою за ${fromYear}–${toYear} роки; ґрунт не враховано`,
  charts: {
    titles: {
      temperature: "Середня температура, °C",
      precipitation: "Опади, мм",
      lowest_temperature: "Найнижча температура, °C",
      frost_days: "Дні з морозом",
      hot_days: "Спекотні дні",
      snow_days: "Дні зі снігом",
      soil_moisture: "Вологість верхнього шару ґрунту, % об’єму",
    },
    annual: {
      temperature: "У середньому за рік:",
      precipitation: "Усього за рік:",
      lowest_temperature: "Найнижча за рік:",
      frost_days: "Днів за рік:",
      hot_days: "Днів за рік:",
      snow_days: "Днів за рік:",
      soil_moisture: "У середньому за рік:",
    },
    units: {
      temperature: "°C",
      precipitation: "мм",
      lowest_temperature: "°C",
      frost_days: "дн.",
      hot_days: "дн.",
      snow_days: "дн.",
      soil_moisture: "%",
    },
    yearLabel: (title) => `Рік на графіку: ${title}`,
    average: (fromYear, toYear) => `Лінія: середнє за ${fromYear}–${toYear} роки`,
    source:
      "Приблизні дані Open-Meteo.com (ERA5-Land та ERA5): крок сітки — близько 25 км для опадів і 11 км для решти показників. Температура повітря — на висоті 2 м. День з морозом — мінімум нижче 0 °C, спекотний день — максимум 30 °C або вище, день зі снігом — щонайменше 1 см снігу. Верхній шар ґрунту — це верхні 7 см.",
  },
  warnings: {
    plot_required:
      "Для роботи чату спочатку виділіть на мапі ділянку, з якою працюватимемо. Лише області недостатньо.",
    not_configured: "Демоверсію ще не налаштовано, тому відповідей ШІ немає.",
    no_requests_left:
      "Запити на цей місяць закінчилися. Це демоверсія, тому кількість відповідей обмежена.",
    budget_reached: "Демоверсія вичерпала ліміт витрат. Спробуйте пізніше.",
    off_topic:
      "Схоже, на це запитання я не можу відповісти. Я можу оцінити, наскільки погода за останні 5 років на вашій ділянці підходить для землеробства та вирощування рослин. Наприклад: чи можна тут сіяти соняшник?",
    weather_unavailable:
      "Дані про погоду зараз недоступні, тому відповіді немає. Спробуйте пізніше. Цей запит враховано, бо ШІ вже перевірив запитання.",
    refused: "Модель відмовилася відповідати на це запитання. Спробуйте сформулювати його інакше.",
    ai_unavailable: "Відповідь ШІ зараз недоступна. Спробуйте пізніше.",
    large_plot:
      "Розмір ділянки перевищує приблизно 20 км. Погоду показано для її центру, на краях показники можуть відрізнятися.",
  },
  cost: {
    title: "Вартість цієї відповіді (оцінка)",
    steps: { classify: "Перевірка запитання", write_answer: "Оцінка погоди" },
    details: (model, inputTokens, outputTokens) =>
      `${model}, токени: ${inputTokens} на вході, ${outputTokens} на виході`,
    total: "Разом",
    note: "Оплачує автор демоверсії.",
  },
  replies: {
    unavailable: "Сервер недоступний. Спробуйте ще раз.",
  },
};

export const CHAT_TEXTS: Record<Language, ChatTexts> = { en: EN_TEXTS, uk: UK_TEXTS };
