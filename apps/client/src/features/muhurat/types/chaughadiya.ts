export interface ChaughadiyaTiming {
  id: number;
  name: string;
  type: "Auspicious" | "Good" | "Inauspicious";
  vela: string | null;
  is_day: boolean;
  start: string;
  end: string;
}

export interface ChaughadiyaResponse {
  status: string;
  data: {
    muhurat: ChaughadiyaTiming[];
  };
}

export type ChaughadiyaType = "Auspicious" | "Good" | "Inauspicious";

export interface ChaughadiyaPeriod {
  id: number;
  name: string;
  type: ChaughadiyaType;
  vela: string | null;
  isDay: boolean;
  start: Date;
  end: Date;
  duration: number; // in minutes
}

export interface ChaughadiyaGuideItem {
  name: string;
  sanskritName: string;
  type: ChaughadiyaType;
  description: string;
  significance: string;
}