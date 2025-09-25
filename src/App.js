// Import des composants et styles nécessaires
import { MovieData } from './components/MovieData';
import './App.css';
import ListMovies from './components/ListMovies/ListMovies';
import 'bootstrap/dist/css/bootstrap.min.css';
import FilterTitle from './components/FilterTitle/FilterTitle';
import FilterRating from './components/FilterRating/FilterRating';
import BareNav from './BareNav';
import Error from './Error';
import Description from './Description';

import { Routes, Route } from 'react-router-dom';
import { useMemo, useState } from 'react';
import AddMovie from './components/AddMovie/AddMovie';

/**
 * Composant principal de l'application Movie App
 * Gère l'état global des films et les fonctions de tri
 */
function App() {
  // État pour stocker la liste des films
  const [movies, setMovies] = useState(MovieData);
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');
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

  const filteredMovies = useMemo(() => {
    const normalizedTitle = titleFilter.trim().toLowerCase();
    const minRating = ratingFilter === '' ? -Infinity : Number(ratingFilter);

    return movies.filter((m) => {
      const matchesTitle = normalizedTitle === ''
        ? true
        : (m.title || '').toLowerCase().includes(normalizedTitle);
      const movieRate = typeof m.rate === 'number' ? m.rate : Number(m.rate) || 0;
      const matchesRating = movieRate >= minRating;
      return matchesTitle && matchesRating;
    });
  }, [movies, titleFilter, ratingFilter]);

  return (
    <div className="App">
      <BareNav />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1>Movie App</h1>
              <AddMovie addNewMovie={addNewMovie} />
              <div className="filters">
                <FilterTitle titleFilter={titleFilter} onTitleFilterChange={setTitleFilter} />
                <FilterRating ratingFilter={ratingFilter} onRatingFilterChange={setRatingFilter} />
              </div>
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
              <ListMovies movies={filteredMovies} />
            </>
          }
        />
        <Route path="/movies" element={<ListMovies movies={filteredMovies} />} />
        <Route path="/movies/:id" element={<Description movies={movies} />} />
        <Route path="/add" element={<AddMovie addNewMovie={addNewMovie} />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </div>
  );
}

export default App;
