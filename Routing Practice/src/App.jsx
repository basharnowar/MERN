import { useState } from 'react'

import React from 'react';
import {
  Routes,
  Route,
  Link
} from "react-router";
import Home from './Home';
import Shownum from './Shownum';
import Color from './Color';

function App() {
  

  return (
    <>
     <Routes>
      <Route path='/home' element={<Home/>}/>
      <Route path='/:id' element={<Shownum/>}/>
      <Route path='/:hello/:word/:bgColor' element={<Color/>}/>
     </Routes>
    </>
  );
}

export default App;
