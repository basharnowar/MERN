import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import PersonCard from './PersonCard'
import './index.css'
import './app.css'


function App() {
  

  return (
    
       <div className="min-h-screen bg-gray-100 flex flex-wrap gap-6 justify-center items-center p-8">
            <PersonCard firstName="Jane" lastName="Doe" age={45} hairColor="Black" />
            <PersonCard firstName="John" lastName="Smith" age={88} hairColor="Brown" />
            <PersonCard firstName="Millard" lastName="Fillmore" age={50} hairColor="Brown" />
            <PersonCard firstName="Maria" lastName="Smith" age={62} hairColor="Brown" />
        </div>
    
  )
}

export default App
