import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Books from './pages/Books';
import Characters from './pages/Characters';
import "./App.css";
//APIs used from https://github.com/fedeperin/potterapi
//Documentation : https://vlaurencena.github.io/harry-potter-openapi-swagger-ui/#/Houses/get_houses

function App() {

  return (
    <div>
      <header>
         <h1> The Magical World of Harry Potter</h1>
          <nav>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/books">Books</Link>
              </li>
              <li>
                <Link to="/characters">Characters</Link>
              </li>
            </ul>
          </nav>
      </header>
     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/books" element={<Books />} />
        <Route path="/characters" element={<Characters />} />

      </Routes>
    
    <footer >
       <p>
       &copy; 2025 J.K. Rowling and Warner Brothers. All rights reserved. Fan Website Developed by Rucha Nimbalkar.
       </p> 
     </footer>
    </div>
  );
}

export default App;
