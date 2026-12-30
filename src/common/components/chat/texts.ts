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
  slowWeather: "This can take up to half a minute.",
  links: { about: "About the demo and privacy", sourceCode: "Source code" },
  example: {
    show: "Show an example answer",
    questionLabel: "Example question",
    answerLabel:
      "Example prepared in advance: sunflower near Poltava. This text is not a reply of the AI model; the weather in it is real.",
    question: "Can I sow sunflower on a field near Poltava?",
    answer:
      "The weather of these years suits sunflower, but dry summers are a risk. There is enough warmth: the mean temperature was 13.7-15.1 °C in May and from 19 to 25.5 °C in June, July and August. Water is less certain. From June to August there was 207.1 mm of precipitation in 2023 and 194.8 mm in 2021, but only 111.5 mm in 2024. July 2024 was the hardest: 11.1 mm and 16 hot days, at the time when sunflower usually flowers. In the other years July had from 4 to 14 hot days. A wet September, such as 91.1 mm in 2022, can delay the harvest. Soil type, fertility and relief were not considered. These are past years, not a forecast.",
    note: "Based on the weather of 2021-2025; soil was not considered",
  },
  form: {
    inputLabel: "Message",
    send: "Send",
    hints: ["Ask about your plot", "Can I sow sunflower here?", "Draw a plot on the map"],
    staticHint: "A question about your plot",
  },
  demo: {
    title: "Demo version",
    about:
      "Select a plot and ask how its weather suits farming. The number of AI answers per month is limited.",
    privacy:
      "Your message and the monthly weather numbers of the plot, taken for a point rounded to 0.1°, are sent to Anthropic, but the plot's coordinates are not. More:",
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
    sourceLabel: "Approximate data from",
    source:
      "(ERA5-Land and ERA5). The monthly and yearly values are calculated by this app from the daily data. The grid step is about 25 km for precipitation and 11 km for everything else. The air temperature is at a height of 2 m. A frost day has a minimum below 0 °C, a hot day has a maximum of 30 °C or more, a day with snow has at least 1 cm of it. Topsoil is the top 7 cm.",
  },
  warnings: {
    plot_required:
      "To use the chat, first draw the plot we will work with on the map. An oblast alone is not enough.",
    not_configured: "The demo is not configured yet, so there are no AI answers.",
    no_requests_left:
      "You have no requests left this month. This is a demo, so the number of answers is limited. The chat opens again next month.",
    budget_reached: "The demo has reached its spending limit. The chat opens again later.",
    off_topic:
      "This does not look like a question I can answer. I can tell how the weather of the last 5 years on your plot suits farming and growing plants. For example: can I sow sunflower here?",
    weather_unavailable: "Weather data is unavailable now, so there is no answer. Try again later.",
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
    unavailable:
      "The server did not send an answer, so it is not known here whether this request was counted. The number of requests left is at the top of the chat. Try again later.",
    counted: "This request was counted.",
    notCounted: "This request was not counted.",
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
  slowWeather: "Це може тривати до пів хвилини.",
  links: { about: "Про демо і приватність", sourceCode: "Вихідний код" },
  example: {
    show: "Показати приклад відповіді",
    questionLabel: "Приклад запитання",
    answerLabel:
      "Приклад, підготовлений заздалегідь: соняшник біля Полтави. Цей текст — не відповідь моделі ШІ, але погода в ньому справжня.",
    question: "Чи можна сіяти соняшник на полі біля Полтави?",
    answer:
      "Погода цих років підходить для соняшнику, але є ризик посушливого літа. Тепла вистачає: середня температура становила 13,7–15,1 °C у травні та від 19 до 25,5 °C у червні, липні й серпні. З вологою менш певно. З червня до серпня випало 207,1 мм опадів у 2023 році та 194,8 мм у 2021-му, але лише 111,5 мм у 2024-му. Найважчим був липень 2024 року: 11,1 мм опадів і 16 спекотних днів — у пору, коли соняшник зазвичай цвіте. В інші роки в липні було від 4 до 14 спекотних днів. Дощовий вересень, як-от 91,1 мм у 2022 році, може затримати збирання. Тип ґрунту, родючість і рельєф не враховано. Це минулі роки, а не прогноз.",
    note: "За погодою за 2021–2025 роки; ґрунт не враховано",
  },
  form: {
    inputLabel: "Повідомлення",
    send: "Надіслати",
    hints: ["Запитайте про ділянку", "Чи сіяти тут соняшник?", "Виділіть ділянку на мапі"],
    staticHint: "Запитання про ділянку",
  },
  demo: {
    title: "Демоверсія",
    about:
      "Виберіть ділянку й запитайте, наскільки її погода підходить для землеробства. Кількість відповідей ШІ на місяць обмежена.",
    privacy:
      "Ваше повідомлення і місячні показники погоди ділянки, взяті для точки з округленням до 0,1°, надсилаються в Anthropic, а координати ділянки — ні. Докладніше:",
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
    sourceLabel: "Приблизні дані",
    source:
      "(ERA5-Land та ERA5). Місячні та річні значення застосунок обчислює сам із денних даних. Крок сітки — близько 25 км для опадів і 11 км для решти показників. Температура повітря — на висоті 2 м. День з морозом — мінімум нижче 0 °C, спекотний день — максимум 30 °C або вище, день зі снігом — щонайменше 1 см снігу. Верхній шар ґрунту — це верхні 7 см.",
  },
  warnings: {
    plot_required:
      "Для роботи чату спочатку виділіть на мапі ділянку, з якою працюватимемо. Лише області недостатньо.",
    not_configured: "Демоверсію ще не налаштовано, тому відповідей ШІ немає.",
    no_requests_left:
      "Запити на цей місяць закінчилися. Це демоверсія, тому кількість відповідей обмежена. Чат знову відкриється наступного місяця.",
    budget_reached: "Демоверсія вичерпала ліміт витрат. Чат знову відкриється пізніше.",
    off_topic:
      "Схоже, на це запитання я не можу відповісти. Я можу оцінити, наскільки погода за останні 5 років на вашій ділянці підходить для землеробства та вирощування рослин. Наприклад: чи можна тут сіяти соняшник?",
    weather_unavailable: "Дані про погоду зараз недоступні, тому відповіді немає. Спробуйте пізніше.",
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
    unavailable:
      "Сервер не надіслав відповіді, тому тут невідомо, чи враховано цей запит. Скільки запитів залишилося, видно вгорі чату. Спробуйте пізніше.",
    counted: "Цей запит враховано.",
    notCounted: "Цей запит не враховано.",
  },
};

export const CHAT_TEXTS: Record<Language, ChatTexts> = { en: EN_TEXTS, uk: UK_TEXTS };
