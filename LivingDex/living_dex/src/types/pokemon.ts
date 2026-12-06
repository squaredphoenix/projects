export interface Pokemon {
  dex_number: string;
  name: string;
  captured: boolean;
  Forms: string[];
  Games: Record<string, unknown>;
}
