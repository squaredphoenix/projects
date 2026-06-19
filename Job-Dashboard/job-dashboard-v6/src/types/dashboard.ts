export interface MetricCardConfig {
  id: string;
  title: string;
  value: number | string; // Can be a raw count (12) or a percentage string ("24%")
  subtitle: string; // Contextual helper text (e.g., "+3 this week")
  iconClass: string; // Bootstrap icon identifier string (e.g., "bi-briefcase")
  accentColorVar: string; // Custom CSS theme color variable to use for borders/glows
  glowClassName: string; // The matching custom glow class from our theme.css
}
