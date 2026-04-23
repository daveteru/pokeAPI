import { useState } from "react";
import "./App.css";
import { pokemonBaselineMeans, type StatMeans } from "./meandata";
import { POKEMON_STAGE_MAP } from "./pokeevodata";

type Stat = { base_stat: number; stat: { name: string } };
type PokemonType = { type: { name: string } };

//---->TYPE

export type PokemonData = {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: PokemonType[];
  stats: Stat[];
  sprites: {
    front_default: string;
    other?: { "official-artwork"?: { front_default?: string } };
  };
};
export type SpeciesData = {
  gender_rate: number;
  capture_rate: number;
  genera: { genus: string; language: { name: string } }[];
  egg_groups: { name: string }[];
  hatch_counter: number;
};
type Props = {
  pokemon: PokemonData | null;
  species: SpeciesData | null;
};

//-----> KEY OBJECT PAIR MAP

const TYPE_COLORS: Record<string, string> = {
  normal: "#A8A878",
  fire: "#F08030",
  water: "#6890F0",
  electric: "#F8D030",
  grass: "#78C850",
  ice: "#98D8D8",
  fighting: "#C03028",
  poison: "#A040A0",
  ground: "#E0C068",
  flying: "#A890F0",
  psychic: "#F85888",
  bug: "#A8B820",
  rock: "#B8A038",
  ghost: "#705898",
  dragon: "#7038F8",
  dark: "#705848",
  steel: "#B8B8D0",
  fairy: "#EE99AC",
};

const STAT_COLORS: Record<string, string> = {
  hp: "#FF5959",
  attack: "#F5AC78",
  defense: "#FAE078",
  "special-attack": "#9DB7F5",
  "special-defense": "#A7DB8D",
  speed: "#FA92B2",
};
const STAT_LABELS: Record<string, keyof StatMeans> = {
  hp: "hp",
  attack: "attack",
  defense: "defense",
  "special-attack": "spAtk",
  "special-defense": "spDef",
  speed: "speed",
};



//---->FIX CONSTANT

const STAT_MAX = 255;

function GenderBar({ genderRate }: { genderRate: number }) {
  if (genderRate === -1) return <span className="info-value">Genderless</span>;
  const femalePercent = (genderRate / 8) * 100;
  const malePercent = 100 - femalePercent;
  return (
    <div className="gender-bar-wrap">
      <div className="gender-bar">
        <div className="gender-male" style={{ width: `${malePercent}%` }} />
        <div className="gender-female" style={{ width: `${femalePercent}%` }} />
      </div>
      <div className="gender-labels">
        <span className="gender-male-label">♂ {malePercent.toFixed(1)}%</span>
        <span className="gender-female-label">
          ♀ {femalePercent.toFixed(1)}%
        </span>
      </div>
    </div>
  );
}

export default function PokemonStatus({ pokemon, species }: Props) {
  if (!pokemon) {
    return (
      <div className="status-empty">
        <p>Select a Pokémon to view details</p>
      </div>
    );
  }

  const [avgbutton, setAvgbutton] = useState(0);

  const sprite =
    pokemon.sprites?.other?.["official-artwork"]?.front_default ||
    pokemon.sprites.front_default;
  const classification =
    species?.genera.find((g) => g.language.name === "en")?.genus ?? "—";
  const eggSteps = species ? (species.hatch_counter + 1) * 255 : null;
  const totalStats = pokemon.stats.reduce((sum, s) => sum + s.base_stat, 0);

  return (
    <div className="pokemon-status">
      {/* Header */}
      <div className="status-header">
        <img src={sprite} alt={pokemon.name} className="status-sprite" />
        <div className="status-title-block">
          <span className="status-number">
            #{String(pokemon.id).padStart(3, "0")}
          </span>
          <h2 className="status-name">{pokemon.name}</h2>
          <div className="type-badges">
            {pokemon.types.map((t) => (
              <span
                key={t.type.name}
                className="type-badge"
                style={{ backgroundColor: TYPE_COLORS[t.type.name] ?? "#999" }}
              >
                {t.type.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="status-divider" />

      {/* Info Grid */}
      <div className="status-info-grid">
        <div className="info-item">
          <span className="info-label">No.</span>
          <span className="info-value">
            #{String(pokemon.id).padStart(3, "0")}
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">Classification</span>
          <span className="info-value">{classification}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Height</span>
          <span className="info-value">
            {(pokemon.height / 10).toFixed(1)} m
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">Weight</span>
          <span className="info-value">
            {(pokemon.weight / 10).toFixed(1)} kg
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">Capture Rate</span>
          <span className="info-value">
            {species ? species.capture_rate : "—"}
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">Egg Steps</span>
          <span className="info-value">
            {eggSteps ? eggSteps.toLocaleString() : "—"}
          </span>
        </div>
        <div className="info-item full-width">
          <span className="info-label">Gender Ratio</span>
          {species ? (
            <GenderBar genderRate={species.gender_rate} />
          ) : (
            <span className="info-value">—</span>
          )}
        </div>
      </div>

      <div className="status-divider" />

      {/* //----->base stats*/}

      <div className="status-section">
        <div >
          <h3 className="section-title">Base Stats</h3>
        </div>
        <div className="stats-list">
          {(() => {
            return pokemon.stats.map((s) => {
              const evokey = POKEMON_STAGE_MAP[pokemon.name.toLowerCase()] ?? "firstEvolution";
              const meankey = STAT_LABELS[s.stat.name];
              const meanvalue = pokemonBaselineMeans[evokey][meankey];
              return (
                <div key={s.stat.name} className="stat-row">
                  <span className="stat-name">
                    {STAT_LABELS[s.stat.name] ?? s.stat.name}
                  </span>
                  <span className="stat-value">{s.base_stat}</span>
                  <div className="stat-bar-bg">
                  
                      <div
                        style={{
                          borderRight: "2px dashed red",
                          position: "absolute",
                          width: `${(meanvalue / STAT_MAX) * 100}%`,
                          mixBlendMode: "difference",
                        }}
                        className="avg-bar"
                      />
            
                    <div
                      className="stat-bar-fill"
                      style={{
                        width: `${(s.base_stat / STAT_MAX) * 100}%`,
                        backgroundColor: STAT_COLORS[s.stat.name] ?? "#aaa",
                      }}
                    />
                  </div>
                </div>
              );
            });
          })()}
          <div className="stat-row total">
            <span className="stat-name">Total</span>
            <span className="stat-value">{totalStats}</span>
            <div className="stat-bar-bg">
              <div
                className="stat-bar-fill"
                style={{
                  width: `${(totalStats / (STAT_MAX * 6)) * 100}%`,
                  backgroundColor: "#aaa",
                }}
              />
            </div>
            <div className="avgbuttons" style={{ display: "flex", gap: "5px" }}>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
