export interface ScreenSuggestion {
  id: string;
  title: string;
  description: string;
  badge: string;
  iconName: "map" | "user" | "shield" | "message";
  keyFeatures: string[];
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: "paw" | "clock" | "shieldAlert";
  metric?: string;
}
