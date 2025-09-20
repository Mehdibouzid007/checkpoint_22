// Import des composants nécessaires
import React from 'react';
import CardMovies from '../CardMovies/CardMovies';
import './ListMovies.css';

/**
 * Composant ListMovies - Affiche la liste de tous les films
 * @param {Array} movies - Tableau des objets films à afficher
 */
const ListMovies = ({ movies }) => {
  return (
    <div className="movies">
      { movies.map((mv) => (
          <CardMovies key={mv.id} movie={mv} />
      )) }
    </div>
  );
};

export default ListMovies;
