export interface StatMeans {
  hp: number;
  attack: number;
  defense: number;
  spAtk: number;
  spDef: number;
  speed: number;
  bst: number;
  count: number;
}

export interface PokemonBaselineMeans {
  firstEvolution: StatMeans;
  secondEvolution: StatMeans;
  finalEvolution: StatMeans;
  noEvolution: StatMeans;
  mega: StatMeans;
  legendary: StatMeans;
}

/**
 * Baseline mean stats per evolution stage.
 * Source: pokemon.csv (800 entries)
 * - Mega forms excluded from all groups
 * - noEvolution excludes Legendary Pokémon (59 removed) to avoid stat inflation
 * - Stages are API-verified via PokeAPI evolution chain, not BST-proxied
 *
 * Stage definitions:
 *   firstEvolution  — stage 0 in a 2- or 3-stage chain        (n = 262)
 *   secondEvolution — stage 1 in a 3-stage chain              (n = 91)
 *   finalEvolution  — last stage in a 2- or 3-stage chain     (n = 271)
 *   noEvolution     — standalone, non-legendary only           (n = 67)
 *   mega            — Mega Evolution forms                     (n = 50)
 *   legendary       — Legendary Pokémon, all standalone        (n = 59)
 */
export const pokemonBaselineMeans: PokemonBaselineMeans = {
  firstEvolution: {
    hp: 51,
    attack: 56,
    defense: 54,
    spAtk: 49,
    spDef: 50,
    speed: 51,
    bst: 309,
    count: 262,
  },
  secondEvolution: {
    hp: 66,
    attack: 70,
    defense: 68,
    spAtk: 65,
    spDef: 64,
    speed: 60,
    bst: 390,
    count: 91,
  },
  finalEvolution: {
    hp: 81,
    attack: 90,
    defense: 83,
    spAtk: 82,
    spDef: 82,
    speed: 75,
    bst: 491,
    count: 271,
  },
  noEvolution: {
    hp: 74,
    attack: 79,
    defense: 83,
    spAtk: 73,
    spDef: 83,
    speed: 78,
    bst: 468,
    count: 67,
  },
  mega: {
    hp: 79,
    attack: 125,
    defense: 106,
    spAtk: 113,
    spDef: 99,
    speed: 94,
    bst: 614,
    count: 50,
  },
  legendary: {
    hp: 94,
    attack: 114,
    defense: 100,
    spAtk: 118,
    spDef: 105,
    speed: 99,
    bst: 627,
    count: 59,
  },
};

/**
 * Look up the baseline for a given evolution stage label
 * as it appears in the CSV "Evolution Stage" column.
 */
export function getBaseline(evolutionStageLabel: string): StatMeans | null {
  const map: Record<string, StatMeans> = {
    "First Evolution":  pokemonBaselineMeans.firstEvolution,
    "Second Evolution": pokemonBaselineMeans.secondEvolution,
    "Final Evolution":  pokemonBaselineMeans.finalEvolution,
    "No Evolution":     pokemonBaselineMeans.noEvolution,
    "Mega":             pokemonBaselineMeans.mega,
    "Legendary":        pokemonBaselineMeans.legendary,
  };
  return map[evolutionStageLabel] ?? null;
}