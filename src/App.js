import React from 'react';
import './App.css';
import Home from './pages/Home'

function App() {
  return (
    <>
     <Home/>
     <p>
  © {new Date().getFullYear()} Solotube. All rights reserved.
</p>
    </>
  );
}

export default App;
