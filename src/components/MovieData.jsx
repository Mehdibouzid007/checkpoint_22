/**
 * Données initiales des films pour l'application Movie Collection
 * Contient un tableau d'objets représentant les films avec leurs informations détaillées
 * 
 * Structure de chaque objet film :
 * - id: Identifiant unique du film (number)
 * - title: Titre du film (string)
 * - rate: Note du film sur 10 (number)
 * - description: Description/synopsis du film (string)
 * - posterURL: URL de l'image de l'affiche (string)
 * - trailer: URL de la bande-annonce YouTube (string)
 */
export const MovieData = [
  {
    id: 1, 
    title: "The Shawshank Redemption",
    rate: 9.3,
    description: "Two imprisoned lovers bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    posterURL: "https://resizing.flixster.com/SzNzBSg0ezjiN6IEHyeZ-fF1aqU=/fit-in/705x460/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p15987_v_h9_at.jpg",
    trailer: "https://www.youtube.com/embed/6hB3S9bIaco"
  },
  {
    id: 2,
    title: "The Godfather",
    rate: 9.2,
    description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    posterURL: "https://m.media-amazon.com/images/I/51rggtPgmRL._AC_.jpg",
    trailer: "https://www.youtube.com/embed/sY1S34973zA"
  },
  {
    id: 3,
    title: "The Dark Knight",
    rate: 9.0,
    description: "When the menace known as the Joker emerges from his mysterious past, he wreaks havoc and chaos on the people of Gotham. The Dark Knight must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    posterURL: "https://m.media-amazon.com/images/I/5151N2hUPiL._UF894,1000_QL80_.jpg",
    trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
  },
  {
    id: 4,
    title: "12 Angry Men",
    rate: 8.9,
    description: "A jury holdout attempts to prevent a miscarriage of justice by forcing his colleagues to reconsider the evidence.",
    posterURL: "https://m.media-amazon.com/images/S/pv-target-images/b92d2865829416e35e7102a3934a2ee745f3b903a95678710442d4299d86f39c.jpg",
    trailer: "https://www.youtube.com/embed/_13J_9B5jEk"
  }
];