export type ImportLanguage = "de" | "en";

export interface AlgoliaData {
  objectID: string;
}

export interface AlgoliaTagMapping extends AlgoliaData {
  id: string;
  language: ImportLanguage;
  level1: string;
  level2: string | null;
  level3: string | null;
  tags?: ContentfulTag[] | null;
  mapped?: boolean | null;
  excluded?: boolean;
}

export interface ContentfulTag {
  id: string;
  name: string;
}

export interface AlgoliaGeo {
  lng: number;
  lat: number;
}

export interface AlgoliaLocation extends AlgoliaData {
  language: ImportLanguage;
  location: string;
  zipCodes: string[];
  geo: AlgoliaGeo;
}

export interface AlgoliaEntryImage {
  url: string | null; // ?w=width&fm=webp|jpg
  alt: string | null;
  dimensions: {
    width: number;
    height: number;
  } | null;
  focalPoint: {
    x: number;
    y: number;
  } | null;
}

export interface AlgoliaEntrySeo {
  noIndex: boolean;
  title: string;
  description: string;
  ogTitle: string | null;
  ogDescription: string | null;
  image: string | null;
}

export interface AlgoliaEntryDetails {
  tip: boolean;
  famous: boolean;
  idyllic: boolean;
  nearToNatureAndQuiet: boolean;
  offTheTrack: boolean;
  onlyHere: boolean;
  frequentlyVisited: boolean;
  typicalForRegion: boolean;
  publicTransport: boolean;
  sustainable: boolean;
  familyFriendly: boolean;
  accessible: boolean;
  luxurious: boolean;
  forSeniors: boolean;
  freeEntry: boolean;
}

export interface AlgoliaEntryEventDetails {
  digital: boolean;
  openAir: boolean;
  weatherIndependent: boolean;
  forChildrenAndYouth: boolean;
  dates: number[]; // unix timestamps
  nextDate: number | null; // unix timestamp
  repeatRule: string | null;
}

export interface AlgoliaEntryTour {
  typeOfTour: "loop_tour" | "one_way_tour" | "stage" | "stages_tour" | null;
  scenic: boolean;
  refreshmentPoints: boolean;
  culturalOrHistoric: boolean;
  geologicalHighlights: boolean;
  botanicalHighlights: boolean;
  difficulty: 0 | 1 | 2 | null;
  duration: number | null; // minutes
  distance: number | null; // meters
  elevationUp: number | null; // meters
}

export interface AlgoliaEntryCategory {
  id: string;
  name: string;
}

export interface AlgoliaEntryAward {
  name: string;
  image: {
    url: string;
    alt: string;
  } | null;
}

export type AlgoliaEntryPoiOpeningMode =
  | "always"
  | "onRequest"
  | "public"
  | "openingHours"
  | "closed";

export interface AlgoliaEntryPoi {
  openingMode: AlgoliaEntryPoiOpeningMode;
  openingTimes: AlgoliaEntryOpeningTimes[];
}

export type AlgoliaEntryOpeningTimes =
  | AlgoliaEntryOpeningTimesRegular
  | AlgoliaEntryOpeningTimesSeasonalOpening
  | AlgoliaEntryOpeningTimesSeasonalClosing
  | AlgoliaEntryOpeningTimesSpecialOpening
  | AlgoliaEntryOpeningTimesSpecialClosing;

export type AlgoliaEntryOpeningTimesDay =
  | "mon"
  | "tue"
  | "wed"
  | "thu"
  | "fri"
  | "sat"
  | "sun";

interface AlgoliaEntryOpeningTimesRegular {
  type: "regular";
  ranges: {
    openAt: string; // HH:mm
    closeAt: string; // HH:mm
  }[];
  days: AlgoliaEntryOpeningTimesDay[];
}

export const isAlgoliaEntryOpeningTimesRegular = (
  openingTimes: AlgoliaEntryOpeningTimes,
): openingTimes is AlgoliaEntryOpeningTimesRegular => {
  return openingTimes.type === "regular";
};

interface AlgoliaEntryOpeningTimesSeasonalOpening {
  type: "seasonal-opening";
  startOn: string; // YYYY-MM-DD
  endOn: string; // YYYY-MM-DD
  everyYear: boolean;
  openingTimes: AlgoliaEntryOpeningTimesSeasonalChild[];
}

export const isAlgoliaEntryOpeningTimesSeasonalOpening = (
  openingTimes: AlgoliaEntryOpeningTimes,
): openingTimes is AlgoliaEntryOpeningTimesSeasonalOpening => {
  return openingTimes.type === "seasonal-opening";
};

interface AlgoliaEntryOpeningTimesSeasonalChild {
  ranges: {
    openAt: string; // HH:mm
    closeAt: string; // HH:mm
  }[];
  days: AlgoliaEntryOpeningTimesDay[];
}

interface AlgoliaEntryOpeningTimesSeasonalClosing {
  type: "seasonal-closing";
  startOn: string; // YYYY-MM-DD
  endOn: string; // YYYY-MM-DD
  everyYear: boolean;
}

export const isAlgoliaEntryOpeningTimesSeasonalClosing = (
  openingTimes: AlgoliaEntryOpeningTimes,
): openingTimes is AlgoliaEntryOpeningTimesSeasonalClosing => {
  return openingTimes.type === "seasonal-closing";
};

interface AlgoliaEntryOpeningTimesSpecialOpening {
  type: "special-opening";
  appliesOn: string; // YYYY-MM-DD
  everyYear: boolean;
  ranges: {
    openAt: string; // HH:mm
    closeAt: string; // HH:mm
  }[];
}

export const isAlgoliaEntryOpeningTimesSpecialOpening = (
  openingTimes: AlgoliaEntryOpeningTimes,
): openingTimes is AlgoliaEntryOpeningTimesSpecialOpening => {
  return openingTimes.type === "special-opening";
};

interface AlgoliaEntryOpeningTimesSpecialClosing {
  type: "special-closing";
  appliesOn: string; // YYYY-MM-DD
  repeatsEveryYear: boolean;
}

export const isAlgoliaEntryOpeningTimesSpecialClosing = (
  openingTimes: AlgoliaEntryOpeningTimes,
): openingTimes is AlgoliaEntryOpeningTimesSpecialClosing => {
  return openingTimes.type === "special-closing";
};

export type AlgoliaEntryPageOrganization = "TMBW" | "TVBW" | null;

export type AlgoliaEntryPageTopic =
  | "Süden Basics"
  | "Natur"
  | "Genuss"
  | "Wein"
  | "Kultur"
  | "Städte"
  | "Wellness"
  | "Jahresthema: Wasser"
  | "Jahresthema: Nachts im Süden"
  | null;

export type AlgoliaEntryPagePressType =
  | "Pressemitteilungen"
  | "Presse-Feature"
  | null;

export type AlgoliaEntryPageArea =
  | "Bodensee"
  | "Heilbronner Land"
  | "Hohenlohe"
  | "Kraichgau-Stromberg"
  | "Kurpfalz"
  | "Oberschwaben-Allgäu"
  | "Odenwald"
  | "Region Stuttgart"
  | "Schwarzwald"
  | "Schwäbische Alb"
  | "Taubertal";

export type AlgoliaEntryPageSeason =
  | "Frühling"
  | "Sommer"
  | "Herbst"
  | "Winter";

export type AlgoliaEntryPageBrand =
  | "Süden"
  | "Kultur"
  | "Städte"
  | "Genuss"
  | "Natur"
  | "Wein"
  | "Wellness"
  | null;

export type AlgoliaEntryPageLogo = "Kurz" | "Lang" | null;

export interface AlgoliaEntryPage {
  type: string;
  slug: string;
  tags: string[];
  organization: AlgoliaEntryPageOrganization;
  topic: AlgoliaEntryPageTopic;
  pressType: AlgoliaEntryPagePressType;
  area: AlgoliaEntryPageArea[];
  season: AlgoliaEntryPageSeason[];
  brandKey: AlgoliaEntryPageBrand;
  logo: AlgoliaEntryPageLogo;
  label: string | null;
  topline: string | null;
}

export type AlgoliaEntryTMBWArea =
  | "Bodensee"
  | "Heilbronner Land"
  | "Hohenlohe"
  | "Kraichgau Stromberg"
  | "Kurpfalz"
  | "Oberschwaben-Allgäu"
  | "Odenwald"
  | "Region Stuttgart"
  | "Schwäbische Alb"
  | "Schwarzwald"
  | "Taubertal";

export interface AlgoliaEntry extends AlgoliaData {
  excluded?: boolean;
  excludedByCategory?: boolean;
  type: "article" | "event" | "page";
  boost: number;
  changedAt: number; // timestamp
  id: string;
  language: ImportLanguage;
  name: string;
  description: string;
  image: AlgoliaEntryImage | null;
  seo: AlgoliaEntrySeo;
  details: AlgoliaEntryDetails;
  city: string | null;
  area: AlgoliaEntryTMBWArea[];
  _geoloc: AlgoliaGeo | null;
  mainCategory: AlgoliaEntryCategory | null;
  categories: AlgoliaEntryCategory[];
  tour: AlgoliaEntryTour | null;
  event: AlgoliaEntryEventDetails | null;
  awards: AlgoliaEntryAward[];
  poi: AlgoliaEntryPoi | null;
  page: AlgoliaEntryPage | null;
  keywords: string[] | null;
  version?: string | null;
}
