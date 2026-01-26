import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductViewer from './components/ProductViewer'
import { ScrollTrigger, SplitText } from 'gsap/all'
import gsap from 'gsap'
import Showcase from './components/Showcase'

function App() {
  gsap.registerPlugin(ScrollTrigger)
  const [count, setCount] = useState(0)

  return (
  <>
<main>
  <Navbar/>
  <Hero/>
  <ProductViewer/>
  <Showcase/>
  </main>  
  </>
  )
}

export default App
