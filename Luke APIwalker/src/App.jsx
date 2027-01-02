import { useState } from 'react'

import {
  Routes,
  Route,
  Link
} from "react-router";

import Home from './components/Home';
import Details from './components/Details'
import Search from './components/Search';

function App() {
  

  return (
    <>
    <Search />
    <Routes>

     <Route path='/' element={<Home/>}/>
     <Route path='/:details/:id' element={<Details/>}/>

    </Routes>
      
    </>
  )
}

export default App
