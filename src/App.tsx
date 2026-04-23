import { useEffect, useState } from "react";
import "./App.css";
import Pokecard from "./Pokecard";
import PokemonStatus, {
  type PokemonData,
  type SpeciesData,
} from "./PokemonStatus";
import axios from "axios";
import Pokeinsight from "./Pokeinsight";

type pokeapi = {
  count: number;
  next: string | null;
  previous: string | null;
  results: { name: string; url: string }[];
};



export default function App() {
  const [poke, setPoke] = useState<any[]>([]);
  const [selectedPoke, setSelectedPoke] = useState<PokemonData | null>(null);
  const [species, setSpecies] = useState<SpeciesData | null>(null);
  const [page, setPage] = useState<number>(0);
  const [loading, setloading] = useState<boolean>(false);
  // const INITIAL_MEAN = {
  //   hp: 0,
  //   attack: 0,
  //   defense: 0,
  //   spAtk: 0,
  //   spDef: 0,
  //   speed: 0,
  // };

  // const [average, setAverage] = useState(INITIAL_MEAN);

  //----> fetch all poke data as mean

  // useEffect(() => {
  //   const fetchaverage = async () => {
  //     try {
  //       const allres = await axios.get(
  //         `https://pokeapi.co/api/v2/pokemon/?limit=${INITIAL_FETCH}`,
  //       );
  //       const listall = allres.data.results;
  //       const allpokemons = await Promise.all(
  //         listall.map((e: { name: string; url: string }) => {
  //           return axios.get(`${e.url}`);
  //         }),
  //       );
  //       const totals = allpokemons.reduce(
  //         (acc, e) => ({
  //           hp:      acc.hp      + e.data.stats[0].base_stat,
  //           attack:  acc.attack  + e.data.stats[1].base_stat,
  //           defense: acc.defense + e.data.stats[2].base_stat,
  //           spAtk:   acc.spAtk   + e.data.stats[3].base_stat,
  //           spDef:   acc.spDef   + e.data.stats[4].base_stat,
  //           speed:   acc.speed   + e.data.stats[5].base_stat,
  //         }),
  //         INITIAL_MEAN
  //       );
  //       setAverage({
  //         hp:      totals.hp      / INITIAL_FETCH,
  //         attack:  totals.attack  / INITIAL_FETCH,
  //         defense: totals.defense / INITIAL_FETCH,
  //         spAtk:   totals.spAtk   / INITIAL_FETCH,
  //         spDef:   totals.spDef   / INITIAL_FETCH,
  //         speed:   totals.speed   / INITIAL_FETCH,
  //       });
  //     } catch (error) {}
  //   };
  //   fetchaverage();
  // }, []);

  const playSound = (id: number) => {
    const audio = new Audio(
      `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${id}.ogg`,
    );
    audio.play();
  };

  //--------->call 1 on every change page
  useEffect(() => {
    const fetchPoke = async () => {
      setloading(true);
      try {
        const res = await axios.get(
          `https://pokeapi.co/api/v2/pokemon/?limit=51&offset=${page}`,
        );
        const listpoke: pokeapi["results"] = res.data.results;
        const results = await Promise.all(
          listpoke.map((e) => axios.get(e.url)),
        );
        setPoke(results.map((r) => r.data));
      } catch (error) {
        alert(error instanceof Error ? error.message : "Something went wrong");
      } finally {
        setloading(false);
      }
    };
    fetchPoke();
  }, [page]);

  //--------->call 2 on every click
  const handleSelectPoke = async (p: PokemonData) => {
    setSelectedPoke(p);
    const speciesRes = await axios.get(`https://pokeapi.co/api/v2/pokemon-species/${p.id}`);
    setSpecies(speciesRes.data);
    playSound(p.id);
  };

  return (
    <div>
      <div className="wrapper"></div>
      <div className="appwrapper">
        <div className="app">
          <div className="title">
            <img src="src/assets/Pokédex_logo.png" alt="" className="logodex" />
          </div>
          <div className="app2">
            <main className="content">
              <div className="card left">
                <div className="gridcontainer">
                  {poke.map((p) => (
                    <Pokecard
                      key={p.id}
                      name={p.name}
                      number={p.id}
                      photo={p.sprites.front_default}
                      onClick={() => {
                        handleSelectPoke(p);
                      }}
                      selected={selectedPoke?.id === p.id}
                    />
                  ))}
                </div>
                test
              </div>
              <div className="card right">
                <PokemonStatus pokemon={selectedPoke} species={species} />
              </div>
            </main>
            <div
              style={{
                display: "flex",
                gap: "5px",
                width: "50%",
                justifyContent: "space-between",
              }}
            >
              <button
                className="buttonpage"
                disabled={loading}
                onClick={() => {
                  if (page == 0) return alert("you are at the first page");
                  setPage((prev) => prev - 51);
                }}
              >
                previous
              </button>

              <button
                className="buttonpage"
                disabled={loading}
                onClick={() => setPage((prev) => prev + 51)}
              >
                next
              </button>
            </div>
            <hr></hr>
            <h1 style={{margin:"20px"}}>PokeFeature & Insight Generator</h1>
            <div className="insightcard">
              <Pokeinsight
                pokemon={selectedPoke}
                onSelectPokemon={async (id) => {
                  const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
                  handleSelectPoke(res.data);
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
