import type { Language } from "@/common/types";

import type { TourStep } from "./types";

const EN_STEPS: Record<TourStep, string> = {
  welcome:
    "Hi, I'm Kolos, your helper. Select a plot of land on the map and ask a question: AI will say how the weather there suits farming.",
  selectPlot:
    "Click, then put points on the map. You'll see the area and warnings about water and roads.",
  erasePlot: "Removes the selected plot.",
  satellite: "Turns the satellite view on and off.",
  oblast: "Pick an oblast and the map zooms to it.",
  demoNotice: "This is a demo, so the number of AI answers is limited. Here you see how many you have left.",
  messageForm: "Ask about farming or the weather on your plot. You can also type its coordinates (latitude, longitude).",
};

const UK_STEPS: Record<TourStep, string> = {
  welcome:
    "Привіт, мене звати Колос — я твій помічник. Виділи ділянку на мапі й постав запитання: ШІ скаже, наскільки погода там підходить для землеробства.",
  selectPlot: "Натисни й постав точки на мапі. Побачиш площу та попередження про воду й дороги.",
  erasePlot: "Стирає виділену ділянку.",
  satellite: "Вмикає та вимикає супутниковий знімок.",
  oblast: "Обери область, і мапа покаже її ближче.",
  demoNotice: "Це демоверсія, тому кількість відповідей ШІ обмежена. Тут видно, скільки запитів лишилося.",
  messageForm: "Запитай про землеробство чи погоду на ділянці. Також можна написати її координати (широта, довгота).",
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
