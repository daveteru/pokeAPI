import "./App.css";

type pokeprop={
    name:string,
    number:number,
    photo:string,
    onClick?: () => void,
    selected?: boolean,
}

export default function Pokecard({name,number,photo,onClick,selected}:pokeprop) {
  return (
    <div className={`pokecard${selected ? " selected" : ""}`} onClick={onClick}>
      <img src={photo} alt="" className="pokepic" />
      <p>#{String(number).padStart(3,"0")}</p>
      <h1 className="pokename">{name}</h1>
    </div>
  );
}
