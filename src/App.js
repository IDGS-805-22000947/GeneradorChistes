import React, { useState } from 'react';
import CategorySelector from './components/SeleccionCategoria';
import JokeDisplay from './components/Display';
import './App.css';

// chistes viviendo en arreglos locales
const jokes = {
  colmos: [
    "¿Cuál es el colmo de un electricista? Que su esposa se llame Luz y sus hijos le sigan la corriente.",
    "¿Cuál es el colmo de un jardinero? Que su novia se llame Rosa y lo deje plantado.",
    "¿Cuál es el colmo de un libro? Que en otoño se le caigan las hojas."
  ],
  papa: [
    "Papá, ¿qué se siente tener un hijo tan guapo? - No sé hijo, pregúntale a tu abuelo.",
    "¿Sabes cómo se queda un mago después de comer? Magordito.",
    "Le dije a mi papá que me sentía mal. Me dijo: 'Pues si te sientes, ¡levántate!'"
  ],
  cortos: [
    "¿Qué le dice un pez a otro? ¡Nada!",
    "La sal le dice al azúcar: '¡Me caes gorda!'",
    "Primer acto: Un pelo en una cama. Segundo acto: El mismo pelo en la misma cama. Tercer acto: El mismo pelo en la misma cama. ¿Cómo se llama la obra? El vello durmiente."
  ]
};

// Simula la búsqueda de un chiste
// Recibe la categoría y devuelve una Promesa que se resuelve con un chiste.
const fetchJokeFromCategory = (category) => {
  return new Promise((resolve) => {
    console.log(`Buscando un chiste en la categoría: ${category}...`);
    setTimeout(() => {
      const categoryJokes = jokes[category];
      const randomIndex = Math.floor(Math.random() * categoryJokes.length);
      const randomJoke = categoryJokes[randomIndex];
      console.log("¡Chiste encontrado!");
      resolve(randomJoke);
    }, 1000);
  });
};


function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentJoke, setCurrentJoke] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Esta función se pasa al selector de categorías
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setCurrentJoke(''); 
    console.log(`Parámetro inicial establecido: ${category}`);
  };

  
  const handleGetJoke = async () => {
    if (!selectedCategory) return; // No hace nada si no hay categoría
    
    setIsLoading(true);
    
    //'await' para esperar a que la Promesa
    const joke = await fetchJokeFromCategory(selectedCategory);
    
    setCurrentJoke(joke); // Actualizamos el estado con el nuevo chiste
    setIsLoading(false); // Ocultamos el spinner
  };

  return (
    <div className="joke-machine">
      <header className="text-center mb-4">
        <h1>Máquina de Chistes Malos</h1>
        <p className="lead">Para reir o llorar</p>
      </header>
      
      <CategorySelector onCategorySelect={handleCategorySelect} />
      
      <hr className="my-4" />

      <JokeDisplay 
        joke={currentJoke}
        isLoading={isLoading}
        onGetJoke={handleGetJoke}
        categorySelected={!!selectedCategory}
      />
    </div>
  );
}

export default App;