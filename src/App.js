// Import des composants et styles nécessaires
import { MovieData } from './components/MovieData';
import './App.css';
import ListMovies from './components/ListMovies/ListMovies';
import 'bootstrap/dist/css/bootstrap.min.css';

import { useState } from 'react';
import AddMovie from './components/AddMovie/AddMovie';

/**
 * Composant principal de l'application Movie App
 * Gère l'état global des films et les fonctions de tri
 */
function App() {
  // État pour stocker la liste des films
  const [movies, setMovies] = useState(MovieData);
  // État pour suivre le type de tri actuel
  const [sortBy, setSortBy] = useState('none'); // 'none', 'title', 'rate'

  /**
   * Fonction pour ajouter un nouveau film à la liste
   * @param {Object} newMovie - Le nouvel objet film à ajouter
   */
  const addNewMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  /**
   * Fonction pour trier les films selon différents critères
   * @param {string} type - Type de tri : 'none', 'title', ou 'rate'
   */
  const sortMovies = (type) => {
    setSortBy(type);
    
    if (type === 'none') {
      // Afficher tous les films dans l'ordre original
      setMovies([...MovieData]);
    } else if (type === 'title') {
      // Trier par titre alphabétiquement (A-Z)
      setMovies([...movies].sort((a, b) => a.title.localeCompare(b.title)));
    } else if (type === 'rate') {
      // Trier par note du plus haut au plus bas
      setMovies([...movies].sort((a, b) => b.rate - a.rate));
    }
  };

  return (
    <div className="App">
      <h1>Movie App</h1>
      <AddMovie addNewMovie={addNewMovie}/>
      
      {/* Boutons de tri */}
      <div style={{ marginBottom: '25px' }}>
        <button 
          className={`btn ${sortBy === 'none' ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => sortMovies('none')}
          style={{ marginRight: '10px', borderRadius: '20px' }}
        >
          Tous les films
        </button>
        <button 
          className={`btn ${sortBy === 'title' ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => sortMovies('title')}
          style={{ marginRight: '10px', borderRadius: '20px' }}
        >
          Trier par titre
        </button>
        <button 
          className={`btn ${sortBy === 'rate' ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => sortMovies('rate')}
          style={{ borderRadius: '20px' }}
        >
          Trier par note
        </button>
      </div>
      
      {/* Composant pour afficher la liste des films */}
      <ListMovies movies={movies}/>
    </div>
  );
}

export default App;
