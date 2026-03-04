import { useState } from "react"

function Pokedex(){

  const [nombrePokemon,setNombrePokemon] = useState("")
  const [pokemon,setPokemon] = useState(null)
  const [cargando,setCargando] = useState(false)
  const [error,setError] = useState(null)

  const buscarPokemon = () => {

    if(nombrePokemon === "") return

    setCargando(true)
    setError(null)

    fetch(`https://pokeapi.co/api/v2/pokemon/${nombrePokemon.toLowerCase()}`)
      .then(res => {

        if(!res.ok){
          throw new Error("Pokemon no encontrado")
        }

        return res.json()
      })
      .then(data => {

        setPokemon(data)
        setCargando(false)

      })
      .catch(err => {

        setError(err.message)
        setPokemon(null)
        setCargando(false)

      })
  }

  return(
    <div style={{textAlign:"center"}}>

      <div style={{marginBottom:"20px"}}>

        <input
          type="text"
          placeholder="Buscar Pokemon..."
          value={nombrePokemon}
          onChange={(e)=>setNombrePokemon(e.target.value)}
          style={{
            padding:"10px",
            borderRadius:"8px",
            border:"1px solid gray",
            marginRight:"10px"
          }}
        />

        <button
          onClick={buscarPokemon}
          style={{
            padding:"10px 15px",
            borderRadius:"8px",
            border:"none",
            background:"#cc0000",
            color:"white",
            cursor:"pointer"
          }}
        >
          Buscar
        </button>

      </div>

      {cargando && <h3>Buscando Pokemon...</h3>}

      {error && <h3 style={{color:"red"}}>{error}</h3>}

      {pokemon && (

        <div style={{
          border:"4px solid red",
          borderRadius:"15px",
          padding:"20px",
          width:"300px",
          margin:"auto",
          background:"white",
          boxShadow:"0px 10px 20px rgba(0,0,0,0.2)"
        }}>

          <h2 style={{
            textTransform:"capitalize",
            display:"flex",
            justifyContent:"center",
            gap:"10px"
          }}>
            {pokemon.name}
            <span style={{color:"gray"}}>
              #{pokemon.id.toString().padStart(3,"0")}
            </span>
          </h2>

          <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
            style={{width:"150px"}}
          />

          <p>
            <strong>Tipo:</strong>{" "}
            {pokemon.types.map(t => t.type.name).join(", ")}
          </p>

          <p><strong>Peso:</strong> {pokemon.weight/10} kg</p>
          <p><strong>Altura:</strong> {pokemon.height/10} m</p>

          <h3>Estadísticas</h3>

          <p>HP: {pokemon.stats[0].base_stat}</p>
          <p>Ataque: {pokemon.stats[1].base_stat}</p>
          <p>Defensa: {pokemon.stats[2].base_stat}</p>
          <p>Velocidad: {pokemon.stats[5].base_stat}</p>

        </div>

      )}

    </div>
  )

}

export default Pokedex