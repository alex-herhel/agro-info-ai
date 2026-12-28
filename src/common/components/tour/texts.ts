import type { Language } from "@/common/types";

import type { TourStep } from "./types";

const EN_STEPS: Record<TourStep, string> = {
  welcome:
    "Hi, I'm Kolos, your helper. AgroInfo is a map where you can select a plot of land. Land analysis is still in the works.",
  selectPlot:
    "Click, then put points on the map. You'll see the area and warnings about water and roads.",
  erasePlot: "Removes the selected plot.",
  satellite: "Turns the satellite view on and off.",
  oblast: "Pick an oblast and the map zooms to it.",
  demoNotice: "Without a key you get two test requests. This shows how many you've used.",
  messageForm: "Type coordinates (latitude, longitude) to see the plot. Files are not read yet.",
  apiKey: "An Anthropic key removes the limit. It stays in this tab and is not sent anywhere.",
};

const UK_STEPS: Record<TourStep, string> = {
  welcome:
    "Привіт, мене звати Колос — я твій помічник. AgroInfo — це мапа, де можна виділити ділянку землі. Аналіз землі ще в розробці.",
  selectPlot: "Натисни й постав точки на мапі. Побачиш площу та попередження про воду й дороги.",
  erasePlot: "Стирає виділену ділянку.",
  satellite: "Вмикає та вимикає супутниковий знімок.",
  oblast: "Обери область, і мапа покаже її ближче.",
  demoNotice: "Без ключа є два тестові запити. Тут видно, скільки використано.",
  messageForm: "Напиши координати (широта, довгота), і я покажу ділянку. Файли поки не читаються.",
  apiKey: "Ключ Anthropic знімає ліміт. Він лишається тільки в цій вкладці й нікуди не надсилається.",
};

const EN_TEXTS = {
  open: "Show the tour",
  dialog: "Tour with Kolos",
  close: "Close",
  back: "Back",
  next: "Next",
  finish: "Got it",
  counter: (step: number, total: number) => `${step} of ${total}`,
  steps: EN_STEPS,
};

const UK_TEXTS: typeof EN_TEXTS = {
  open: "Показати підказки",
  dialog: "Підказки від Колоса",
  close: "Закрити",
  back: "Назад",
  next: "Далі",
  finish: "Зрозуміло",
  counter: (step, total) => `${step} з ${total}`,
  steps: UK_STEPS,
};

export const TOUR_TEXTS: Record<Language, typeof EN_TEXTS> = { en: EN_TEXTS, uk: UK_TEXTS };
