import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from '../Component/Navbar/Navbar'

import Home from '../Component/Home/Home'
import BlogDetails from '../Component/Home/BlogDetails/BlogDetails'
import { BrowserRouter as Router, Routes , Route } from 'react-router-dom'
import Blog from '../Component/Home/Blog/Blog'
import Bloge from '../Component/Home/Bloge/Bloge'
import About from '../Component/Home/About/About'
import BlogeDetails from '../Component/BlogeDetails/BlogeDetails'
import Footer from '../Component/Footer/Footer'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>

 <Router>
 <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/blog/:id' element={<BlogDetails />} />
                <Route path='/blog' element={<Blog />} />
        <Route path='/bloge' element={<Bloge />} />
        <Route path="/bloge/:id" element={<BlogeDetails />} />

        <Route path='/about' element={<About />} />

      </Routes>
       <Footer />

    </Router>


      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}


    </>
  )
}

export default App
