
import './App.css';
import { Routes, Route } from 'react-router-dom';

import Layout from './Components/Layout';
import Home from './Components/Home';
import About from './Components/About';
import Products from './Components/Products';
import Contact from './Components/Contact';
import NotFound from './Components/NotFound';
import Book from './Components/Book';
import Mobile from './Components/Mobile';

function App() {
  return (
    <div className="App">
      <Layout />

      <Routes>
        <Route path="home" Component={Home } />
        <Route path="about" Component={About } />
        <Route path="product" Component={Products } >
          <Route path="book"  Component={Book}/>
          <Route path="mobile" Component={Mobile}/>
          </Route>
        <Route path="contact" Component={Contact } />
        <Route path="*" Component={NotFound}/>
        
      </Routes>
    </div>
  );
}

export default App;
