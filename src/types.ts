/**
 * Types definition for Huella Verde
 */

export interface QuestionOption {
  text: string;
  points: number;
  tip: string;
}

export interface ChallengeQuestion {
  id: number;
  category: "transporte" | "reciclaje" | "iluminacion" | "agua" | "energia";
  title: string;
  iconName: string; // Used to select Lucide icons
  options: QuestionOption[];
}

export interface CityMeasure {
  id: string;
  name: string;
  description: string;
  co2Impact: number; // in kg/year
  unlockedLabel: string;
  iconName: string;
}

export interface SDGTarget {
  number: number;
  title: string;
  color: string;
  description: string;
  huellaImpact: string;
}

export interface BenefitItem {
  title: string;
  description: string;
  iconName: string;
}
