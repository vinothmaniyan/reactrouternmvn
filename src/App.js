import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Contactus from './components/ContactUs'
import Home from './components/Home'
import View from './components/View'
import Help from './components/Help'
import Datainsert from './components/Datainsert'
import Navbar from './components/Navebar'
const App=()=>{
  return(
    <>
    <Navbar></Navbar>
    <Routes>
      <Route path='/Home' element={<Home></Home>}>Home</Route>
      <Route path='/View' element={<View></View>}>View</Route>
      <Route path='/Contactus' element={<Contactus></Contactus>}>contactus</Route>
      <Route path='/Datainsert' element={<Datainsert></Datainsert>}>Datainsert</Route>
      <Route path='/Help' element={<Help></Help >}>Help</Route>
    </Routes>
    </>
  )
}
 export default App
/*import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;*/
