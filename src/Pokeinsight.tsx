import { ScatterChart } from "@mui/x-charts/ScatterChart";
import "./pokeinsight.css";
import { useEffect, useState } from "react";
import axios from "axios";
type Stat = { base_stat: number; stat: { name: string } };
type PokemonType = { type: { name: string } };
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
type Props = {
  pokemon: PokemonData | null;
  onSelectPokemon: (id: number) => void;
};

export default function Pokeinsight({ onSelectPokemon }: Props) {
  const [scatterdata, setScatterdata] = useState<
    { x1: number; y1: number; id: number; name: string }[]
  >([]);
  const [poke, setPoke] = useState<
    { x1: number; y1: number; x2: number; y2: number; id: number; name: string }[]
  >([]);
  const [genpage, setGenpage] = useState<number>(151);
  const [offset, setOffset] = useState<number>(0);
  useEffect(() => {
    const fetchdata = async () => {
      const res = await axios.get(
        `https://pokeapi.co/api/v2/pokemon-species/?limit=${genpage}&offset=${offset}`,
      );
      const res2 = await Promise.all(
        res.data.results.map((e: any) => axios.get(e.url)),
      );
      const pokedata = res2.map((e) => e.data);
      const capturerate = pokedata.map((e) => ({
        x1: e.id,
        y1: e.capture_rate,
        id: e.id,
        name: e.name,
      }));
      setScatterdata(capturerate);
    };
    fetchdata();
  }, [genpage]);

  const [xaxis,setXaxis] = useState<number>(0)
  const [yaxis,setYaxis] = useState<number>(0)
  const [xname,setXname] = useState("")
  const [yname,setYname] = useState("")

  const STAT_NAME = ["hp","atk","def","spAtk","spDef","spd"]
  function valuetostats(e:number){
    return STAT_NAME[e]
  }
  useEffect(() => {
    const fetchPoke = async () => {
      //--------->call 1 on every change page
      try {
        const res = await axios.get(
          `https://pokeapi.co/api/v2/pokemon/?limit=${genpage}&offset=${offset}`,
        );
        const res2 = await Promise.all(
          res.data.results.map((e: any) => axios.get(e.url)),
        );
        const pokedata = res2.map((e) => e.data);
        const statusrate = pokedata.map((e) => ({
          x1: e.weight,
          y1: e.stats[2].base_stat,
          x2: e.stats[xaxis].base_stat,
          y2: e.stats[yaxis].base_stat,
          id: e.id,
          name: e.name,
        }));
        setPoke(statusrate);
      } catch (error) {
        alert(error instanceof Error ? error.message : "Something went wrong");
      } finally {
      }
    };
    fetchPoke();
    setXname(valuetostats(xaxis))
    setYname(valuetostats(yaxis))
  }, [genpage,xaxis, yaxis]);


  function generation1() {
    setGenpage(151);
    setOffset(0);
  }

  function generation2() {
    setGenpage(100);
    setOffset(152);
  }

  function generation3() {
    setGenpage(135);
    setOffset(252);
  }

  function generation4() {
    setGenpage(107);
    setOffset(386);
  }
  function generation5() {
    setGenpage(156);
    setOffset(493);
  }

  return (
    <div className="overflowwrap">
      <div style={{ marginBottom: "10px", gap: "5px", display: "flex" }}>
        {" "}
        <button onClick={generation1}>Gen 1 - Red Blue Green</button>
        <button onClick={generation2}>Gen 2 - Gold Silver</button>
        <button onClick={generation3}>Gen 3 - Ruby Sapphire</button>
        <button onClick={generation4}>Gen 4 - Diamond Pearl</button>
        <button onClick={generation5}>Gen 5 - Black & White</button>
      </div>
      <div className="insightwrap">
        <div className="goodcard">
          {scatterdata.length > 0 && (
            <ScatterChart
              height={300}
              series={[
                {
                  label: "Capture Rate",
                  data: scatterdata.map((v) => ({
                    x: v.x1,
                    y: v.y1,
                    id: v.id,
                  })),
                  valueFormatter: (val) => {
                    if (!val) return "";
                    const name = scatterdata.find((v) => v.id === val.id)?.name ?? "";
                    return `${name} | Rate: ${val.y}`;
                  },
                },
              ]}
              onItemClick={(_: unknown, { dataIndex }: { dataIndex: number }) =>
                onSelectPokemon(scatterdata[dataIndex].id)
              }
            />
          )}
        </div>
        <div className="goodcard">
          {poke.length > 0 && (
            <ScatterChart
              height={300}
              series={[
                {
                  label: `Status Comparator`,
                  data: poke.map((v) => ({
                    x: v.x2,
                    y: v.y2,
                    id: v.id,
                  })),
                  valueFormatter: (val) => {
                    if (!val) return "";
                    const name = poke.find((v) => v.id === val.id)?.name ?? "";
                    return `${name} | ${xname}: ${val.x} ${yname}: ${val.y}`;
                  },
                },
              ]}
              onItemClick={(_: unknown, { dataIndex }: { dataIndex: number }) =>
                onSelectPokemon(poke[dataIndex].id)
              }
            />
          )}
        </div>
      </div>
        <div className="custominsight">
          <p style={{fontWeight:"700"}}>you can select which status to compare:</p>
          <span>X Axis</span>
          <select style={{width:"70px"}} onChange={(e)=>setXaxis(Number(e.target.value))}>
            <option value="0">hp</option>
            <option value="1">attack</option>
            <option value="2">defense</option>
            <option value="3">spAtk</option>
            <option value="4">spDef</option>
            <option value="5">speed</option>
          </select>
          <span>y Axis</span>
          <select style={{width:"70px"}} onChange={(e)=>setYaxis(Number(e.target.value))}>
            <option value="0">hp</option>
            <option value="1">attack</option>
            <option value="2">defense</option>
            <option value="3">spAtk</option>
            <option value="4">spDef</option>
            <option value="5">speed</option>
          </select>

        </div>
    </div>
  );
}
