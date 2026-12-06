import pokemonData from "@/data/pokedex.json";
import DexClient from "@/components/DexClient/DexClient";
import type { Pokemon } from "@/types/pokemon";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <DexClient initialData={pokemonData as Pokemon[]} />
      </main>
    </div>
  );
}
