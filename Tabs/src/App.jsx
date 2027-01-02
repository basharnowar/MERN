import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Tabs from './Tabs'

function App() {
  const tabs = [
    {
      label: "Tab 1",
      content: "Tab 1 content showing here"
    },
    {
      label: "Tab 2",
      content: "Tab 2 content showing here"
    },
    {
      label: "Tab 3",
      content: "Tab 3 content showing here"
    },
  ];

  return (
    <>
    <Tabs tabs={tabs}/>
    </>
  )
}

export default App
