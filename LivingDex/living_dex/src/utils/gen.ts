export function getGeneration(dex: number): string {
  if (dex <= 151) return "Gen 1";
  if (dex <= 251) return "Gen 2";
  if (dex <= 386) return "Gen 3";
  if (dex <= 493) return "Gen 4";
  if (dex <= 649) return "Gen 5";
  if (dex <= 721) return "Gen 6";
  if (dex <= 809) return "Gen 7";
  if (dex <= 905) return "Gen 8";
  return "Gen 9";
}
