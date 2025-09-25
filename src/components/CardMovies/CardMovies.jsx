// Import des composants React et Bootstrap nécessaires
import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './CardMovies.css';

/**
 * Composant CardMovies - Affiche une carte individuelle pour un film
 * @param {Object} movie - Objet contenant les informations du film
 * @param {number} movie.id - Identifiant unique du film
 * @param {string} movie.title - Titre du film
 * @param {string} movie.description - Description du film
 * @param {number} movie.rate - Note du film (sur 10)
 * @param {string} movie.posterURL - URL de l'affiche du film
 */
const CardMovies = ({ movie }) => {
  return (
    <div className='movie'>
      <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src={movie.posterURL} height={"400px"} />
        <Card.Body>
          <Card.Title>{movie.title}</Card.Title>
          <Card.Text>
            <div className="rating">
              <strong>Rating: {movie.rate}/10</strong>
            </div>
            {movie.description}
          </Card.Text>
          <Link to={`/movies/${movie.id}`}>
            <Button variant="primary">Details</Button>
          </Link>
        </Card.Body>
      </Card>
    </div>
  );
};

export default CardMovies;