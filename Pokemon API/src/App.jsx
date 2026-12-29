import { useState } from 'react'

import './App.css'

function App() {
  const [pokemon, setPokemon] = useState([]);

  async function getBashar(){
    try{
      const response = await fetch('https://pokeapi.co/api/v2/pokemon');
      const data = await response.json();
      setPokemon(data.results);
      console.log(data);
    }catch(err){
      console.log(err);
    }
  }
  
  
  return (
    <>

    <table>
      <thead>
        <tr>
          
        </tr>
         <tbody>
                {pokemon.map((pokemon, index) => (
                  <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{pokemon.name}</td>
                    </tr>
                ))}
                <button onClick={getBashar}>get pokemon</button>
            </tbody>
      </thead>
    </table>
    </>
  )
}

export default App
