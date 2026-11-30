export interface PanchangTimeRange {
  start: string;
  end: string;
}

export interface PanchangElement {
  name: string;
  start: string;
  end: string;
}

export interface DailyPanchangShubhMuhurat {
  abhijit: PanchangTimeRange;
  brahma: PanchangTimeRange;
  marriage: PanchangTimeRange;
  grihaPravesh: PanchangTimeRange;
  vehiclePurchase: PanchangTimeRange;
}

export interface DailyPanchangAshubhMuhurat {
  rahuKalam: PanchangTimeRange;
  yamaganda: PanchangTimeRange;
}

export interface DailyPanchangResponse {
  tithi: PanchangElement;
  nakshatra: PanchangElement;
  karana: PanchangElement;
  yoga: PanchangElement;
  shubhMuhurat: DailyPanchangShubhMuhurat;
  ashubhMuhurat: DailyPanchangAshubhMuhurat;
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
  dayLength: string;
  moonPhase: string;
}

export interface AstrologyPanchangLord {
  id: number;
  name: string;
  vedic_name: string;
}

export interface AstrologyPanchangNakshatra {
  id: number;
  name: string;
  lord: AstrologyPanchangLord;
  start: string;
  end: string;
}

export interface AstrologyPanchangTithi {
  id: number;
  index: number;
  name: string;
  paksha: string;
  start: string;
  end: string;
}

export interface AstrologyPanchangKarana {
  id: number;
  index: number;
  name: string;
  start: string;
  end: string;
}

export interface AstrologyPanchangYoga {
  id: number;
  name: string;
  start: string;
  end: string;
}

export interface AstrologyPanchangPeriod {
  id: number;
  name: string;
  type: "Auspicious" | "Inauspicious" | string;
  period: PanchangTimeRange[];
}

export interface AstrologyPanchangData {
  vaara: string;
  nakshatra: AstrologyPanchangNakshatra[];
  tithi: AstrologyPanchangTithi[];
  karana: AstrologyPanchangKarana[];
  yoga: AstrologyPanchangYoga[];
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
  auspicious_period: AstrologyPanchangPeriod[];
  inauspicious_period: AstrologyPanchangPeriod[];
}

export interface AstrologyPanchangEnvelope {
  status: string;
  data: AstrologyPanchangData;
}
