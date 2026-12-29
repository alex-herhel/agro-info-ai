import type { Language } from "@/common/types";

import { MAX_AREA_POINTS } from "./constants";

const EN_TEXTS = {
  toolbar: {
    label: "Map tools",
    startDrawing: "Select plot",
    stopDrawing: "Cancel drawing",
    erase: "Erase plot",
    satellite: "Satellite",
    oblast: "Oblast",
    wholeCountry: "All of Ukraine",
  },
  map: {
    label: "Map of Ukraine",
    drawingHint: "Click the map to add points. To close the plot, click the first point or double-click.",
    area: "Plot area:",
    hectares: "ha",
    loadError: "The map could not be loaded. Check your internet connection and reload the page.",
  },
  controls: {
    canvas: "Map",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    attribution: "Toggle attribution",
  },
  drawingErrors: {
    outside: "This point is outside Ukraine.",
    crossing: "The lines of the plot must not cross. Put the point somewhere else.",
    closing: "The plot cannot be closed: its border would cross itself or its area would be zero.",
    tooFewPoints: "Add at least three points.",
    tooManyPoints: `A plot can have at most ${MAX_AREA_POINTS} points. Click the first point to close it.`,
  },
  terrain: {
    checking: "Checking the plot for water and roads…",
    crosses: "Warning, the plot crosses:",
    clear: "No water or roads found on the map.",
  },
  terrainDetail: {
    full: "Checked at the most detailed level of the OpenStreetMap map.",
    partial: "Partial check: small roads and streams are not visible at this zoom.",
    coarse: "Rough check: only large rivers and roads are visible at this zoom.",
  },
  crossings: {
    waterBody: "water body or wide river",
    river: "river",
    stream: "stream, canal or ditch",
    mainRoad: "main road",
    localRoad: "local road",
    serviceRoad: "field or service road",
  },
  moreRivers: (count: number) => `and ${count} more`,
};

export type MapTexts = typeof EN_TEXTS;

const UK_TEXTS: MapTexts = {
  toolbar: {
    label: "Інструменти мапи",
    startDrawing: "Виділити ділянку",
    stopDrawing: "Скасувати виділення",
    erase: "Стерти ділянку",
    satellite: "Супутник",
    oblast: "Область",
    wholeCountry: "Вся Україна",
  },
  map: {
    label: "Мапа України",
    drawingHint:
      "Натискайте на мапу, щоб додавати точки. Щоб замкнути ділянку, натисніть на першу точку або двічі клацніть.",
    area: "Площа ділянки:",
    hectares: "га",
    loadError: "Не вдалося завантажити мапу. Перевірте з’єднання з інтернетом і перезавантажте сторінку.",
  },
  controls: {
    canvas: "Мапа",
    zoomIn: "Наблизити",
    zoomOut: "Віддалити",
    attribution: "Показати або сховати джерела",
  },
  drawingErrors: {
    outside: "Ця точка за межами України.",
    crossing: "Лінії ділянки не мають перетинатися. Поставте точку в іншому місці.",
    closing: "Ділянку не можна замкнути: її межа перетне сама себе або площа дорівнюватиме нулю.",
    tooFewPoints: "Додайте щонайменше три точки.",
    tooManyPoints: `Ділянка може мати щонайбільше ${MAX_AREA_POINTS} точок. Натисніть на першу точку, щоб замкнути її.`,
  },
  terrain: {
    checking: "Перевіряємо, чи є на ділянці вода й дороги…",
    crosses: "Увага, ділянка перетинає:",
    clear: "Води й доріг на мапі не знайдено.",
  },
  terrainDetail: {
    full: "Перевірено на найдетальнішому рівні мапи OpenStreetMap.",
    partial: "Часткова перевірка: на цьому масштабі не видно малих доріг і струмків.",
    coarse: "Приблизна перевірка: на цьому масштабі видно лише великі річки й дороги.",
  },
  crossings: {
    waterBody: "водойма або широка річка",
    river: "річка",
    stream: "струмок, канал або рів",
    mainRoad: "головна дорога",
    localRoad: "місцева дорога",
    serviceRoad: "польова або службова дорога",
  },
  moreRivers: (count) => `і ще ${count}`,
};

export const MAP_TEXTS: Record<Language, MapTexts> = { en: EN_TEXTS, uk: UK_TEXTS };

const EN_OBLAST_NAMES = {
  "UA-43": "Autonomous Republic of Crimea",
  "UA-71": "Cherkasy Oblast",
  "UA-74": "Chernihiv Oblast",
  "UA-77": "Chernivtsi Oblast",
  "UA-12": "Dnipropetrovsk Oblast",
  "UA-14": "Donetsk Oblast",
  "UA-26": "Ivano-Frankivsk Oblast",
  "UA-63": "Kharkiv Oblast",
  "UA-65": "Kherson Oblast",
  "UA-68": "Khmelnytskyi Oblast",
  "UA-35": "Kirovohrad Oblast",
  "UA-30": "Kyiv",
  "UA-32": "Kyiv Oblast",
  "UA-09": "Luhansk Oblast",
  "UA-46": "Lviv Oblast",
  "UA-48": "Mykolaiv Oblast",
  "UA-51": "Odesa Oblast",
  "UA-53": "Poltava Oblast",
  "UA-56": "Rivne Oblast",
  "UA-40": "Sevastopol",
  "UA-59": "Sumy Oblast",
  "UA-61": "Ternopil Oblast",
  "UA-05": "Vinnytsia Oblast",
  "UA-07": "Volyn Oblast",
  "UA-21": "Zakarpattia Oblast",
  "UA-23": "Zaporizhzhia Oblast",
  "UA-18": "Zhytomyr Oblast",
};

const UK_OBLAST_NAMES: typeof EN_OBLAST_NAMES = {
  "UA-43": "Автономна Республіка Крим",
  "UA-71": "Черкаська область",
  "UA-74": "Чернігівська область",
  "UA-77": "Чернівецька область",
  "UA-12": "Дніпропетровська область",
  "UA-14": "Донецька область",
  "UA-26": "Івано-Франківська область",
  "UA-63": "Харківська область",
  "UA-65": "Херсонська область",
  "UA-68": "Хмельницька область",
  "UA-35": "Кіровоградська область",
  "UA-30": "Київ",
  "UA-32": "Київська область",
  "UA-09": "Луганська область",
  "UA-46": "Львівська область",
  "UA-48": "Миколаївська область",
  "UA-51": "Одеська область",
  "UA-53": "Полтавська область",
  "UA-56": "Рівненська область",
  "UA-40": "Севастополь",
  "UA-59": "Сумська область",
  "UA-61": "Тернопільська область",
  "UA-05": "Вінницька область",
  "UA-07": "Волинська область",
  "UA-21": "Закарпатська область",
  "UA-23": "Запорізька область",
  "UA-18": "Житомирська область",
};

export const OBLAST_NAMES: Record<Language, Record<string, string>> = {
  en: EN_OBLAST_NAMES,
  uk: UK_OBLAST_NAMES,
};
