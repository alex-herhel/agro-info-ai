import type { Language } from "@/common/types";

const EN_TEXTS = {
  back: "Back to the map",
  title: "About the demo and privacy",
  sections: [
    {
      title: "What it is",
      items: [
        "AgroInfo is a portfolio project. You draw a plot on the map of Ukraine and ask a question, and AI judges how the weather of the last 5 full years there suits farming.",
        "The answer is an opinion of an AI model. It is not agronomic advice and not a forecast.",
        "The model knows nothing about the soil type, the relief or the history of the field.",
      ],
    },
    {
      title: "Limits",
      items: [
        "Each visitor has a limited number of requests per month, and the whole demo has a daily and a monthly spending limit.",
        "When a limit is reached, the chat closes for a while. The map and the example answer still work.",
      ],
    },
    {
      title: "What is sent where",
      items: [
        "The question and the plot go to the server of this app. They are used for this one request and are not stored.",
        "Anthropic, which runs the AI model, gets the question as you typed it, the monthly weather numbers, the date and the language of the interface. The plot's coordinates are not sent there. Please do not write personal data in a question.",
        "Open-Meteo gets only the center of the plot, rounded to 0.1°. Our server sends it, not your browser.",
        "Your browser loads the map from OpenFreeMap and, in the satellite view, from EOX. These services see your IP address and the area you look at.",
      ],
    },
    {
      title: "Cookies",
      items: [
        "visitor: a random identifier for the request limit. It is kept for a year.",
        "language: the language you chose with the buttons in the header. It is kept for a year after the last change.",
        "tour: remembers that you have seen the tour. It is kept for a year.",
        "There are no advertising or analytics cookies.",
      ],
    },
    {
      title: "What the server keeps",
      items: [
        "For the limits: the date and the cost of requests. Questions and plots are not there.",
        "The monthly weather numbers of recent rounded points stay in memory until the server restarts.",
        "The server logs can contain IP addresses. They contain no questions and no coordinates.",
      ],
    },
  ],
  sources: {
    title: "Data sources",
    license: "license:",
    notes: [
      "The weather is ERA5-Land and ERA5 data and contains modified Copernicus Climate Change Service information. The monthly and yearly values are calculated by this app from the daily data.",
      "The satellite map is by EOX IT Services GmbH and contains modified Copernicus Sentinel data 2020.",
    ],
  },
  contacts: { title: "Source code and contacts", sourceCode: "Source code on GitHub" },
};

const UK_TEXTS: typeof EN_TEXTS = {
  back: "Назад до мапи",
  title: "Про демо і приватність",
  sections: [
    {
      title: "Що це",
      items: [
        "AgroInfo — проєкт для портфоліо. Ви виділяєте ділянку на мапі України й ставите запитання, а ШІ оцінює, наскільки погода там за останні 5 повних років підходить для землеробства.",
        "Відповідь — це думка моделі ШІ, а не агрономічна порада й не прогноз.",
        "Модель нічого не знає про тип ґрунту, рельєф та історію поля.",
      ],
    },
    {
      title: "Обмеження",
      items: [
        "Кожен відвідувач має обмежену кількість запитів на місяць, а демо загалом — денний і місячний ліміти витрат.",
        "Коли ліміт вичерпано, чат на деякий час закривається. Мапа і приклад відповіді працюють далі.",
      ],
    },
    {
      title: "Що й куди надсилається",
      items: [
        "Запитання і ділянка надходять на сервер цього застосунку. Вони потрібні лише для одного запиту й не зберігаються.",
        "Anthropic, де працює модель ШІ, отримує запитання так, як ви його написали, місячні показники погоди, дату та мову інтерфейсу. Координати ділянки туди не надсилаються. Будь ласка, не пишіть у запитанні особистих даних.",
        "Open-Meteo отримує лише центр ділянки з округленням до 0,1°. Його надсилає наш сервер, а не ваш браузер.",
        "Мапу ваш браузер завантажує з OpenFreeMap, а супутниковий знімок — з EOX. Ці сервіси бачать вашу IP-адресу та ділянку мапи, яку ви переглядаєте.",
      ],
    },
    {
      title: "Файли cookie",
      items: [
        "visitor: випадковий ідентифікатор для ліміту запитів. Зберігається рік.",
        "language: мова, яку ви вибрали кнопками вгорі сторінки. Зберігається рік після останньої зміни.",
        "tour: пам’ятає, що ви вже бачили підказки. Зберігається рік.",
        "Рекламних та аналітичних cookie немає.",
      ],
    },
    {
      title: "Що зберігає сервер",
      items: [
        "Для лімітів: дату й вартість запитів. Запитань і ділянок там немає.",
        "Місячні показники погоди для нещодавніх округлених точок залишаються в пам’яті до перезапуску сервера.",
        "Журнали сервера можуть містити IP-адреси. Запитань і координат у них немає.",
      ],
    },
  ],
  sources: {
    title: "Джерела даних",
    license: "ліцензія:",
    notes: [
      "Погода — це дані ERA5-Land та ERA5, що містять змінену інформацію Copernicus Climate Change Service. Місячні та річні значення застосунок обчислює сам із денних даних.",
      "Супутникову мапу створила EOX IT Services GmbH; вона містить змінені дані Copernicus Sentinel 2020 року.",
    ],
  },
  contacts: { title: "Вихідний код і контакти", sourceCode: "Вихідний код на GitHub" },
};

export const ABOUT_TEXTS: Record<Language, typeof EN_TEXTS> = { en: EN_TEXTS, uk: UK_TEXTS };
