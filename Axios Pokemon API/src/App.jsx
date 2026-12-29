import { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [pokemon, setPokemon] = useState([]);
  async function getBashar() {
    try {

      const response = await axios.get('https://pokeapi.co/api/v2/pokemon');
      console.log(response);
      setPokemon(response.data.results);
      
    } catch (err) {
      console.log(err);
    }
    
  }
  

  return (
    <>
             {pokemon.map((pokemon, index) => (
                  <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{pokemon.name}</td>
                    </tr>
                ))}
                <button onClick={getBashar}>get pokemon</button>
    </>
  )
}

export default App
