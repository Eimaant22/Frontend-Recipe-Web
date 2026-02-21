import './App.css';
import Hero from './components/Hero';
import Menu from './components/Menu';
import React from 'react';
import RecipeDetail from './components/RecipeDetail'; 
import { Route, Routes } from 'react-router-dom';


function App() {
  return (
    <>
      <Hero />
      <Menu />
        <div><h1>Recipe:</h1></div>
     
    </>
  );
}

export default App;
