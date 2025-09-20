// Import des composants React et Bootstrap nécessaires
import React, { useState } from 'react'
import { Button, Modal } from 'react-bootstrap'
import { Form } from 'react-bootstrap'

/**
 * Composant AddMovie - Formulaire pour ajouter un nouveau film
 * @param {Function} addNewMovie - Fonction pour ajouter un film à la liste
 */
const AddMovie = ({ addNewMovie }) => {
  // État pour contrôler l'affichage de la modal
  const [show, setShow] = useState(false);

  // États pour stocker les valeurs des champs du formulaire
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rate, setRate] = useState("");
  const [posterURL, setPosterURL] = useState("");

  /**
   * Fonction pour fermer la modal
   */
  const handleClose = () => setShow(false);
  
  /**
   * Fonction pour ouvrir la modal
   */
  const handleShow = () => setShow(true);

  // Nettoyage et validation des données saisies
  const titlefinal = title.trim();
  const descriptionfinal = description.trim();
  const ratefinal = parseFloat(rate);
  const posterURLfinal = posterURL.trim();

  /**
   * Fonction pour gérer la soumission du formulaire
   * Valide les champs, crée l'objet film et l'ajoute à la liste
   */
  const handleSubmit = () => {
    // Validation - vérifier que tous les champs sont remplis
    if(titlefinal === "" || descriptionfinal === "" || ratefinal === "" || posterURLfinal === "") {
      alert("Veuillez remplir tous les champs");
      return;
    }
    
    // Créer le nouvel objet film avec un ID unique
    const newMovie = {
      id: Date.now(), // Utilise la date actuelle comme ID unique
      title: titlefinal,
      description: descriptionfinal,
      rate: ratefinal, // Convertir en nombre
      posterURL: posterURLfinal
    };
    
    // Ajouter le film à la liste via la fonction parent
    addNewMovie(newMovie);
    
    // Réinitialiser tous les champs du formulaire
    setTitle("");
    setDescription("");
    setRate("");
    setPosterURL("");
    
    // Fermer la modal après ajout
    setShow(false);
  };


  return (
    <>
      <Button variant="primary" onClick={handleShow}>
        add movie
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>type the name of the movie </Modal.Title>
        </Modal.Header>
        <Modal.Body> 
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Movie Recommendation ! </Form.Label>
              <Form.Control type="text" placeholder="Movie Name" value={title} onChange={(e) => setTitle(e.target.value)} />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label> Description </Form.Label>
              <Form.Control type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label> Rate 1 to 10 </Form.Label>
              <Form.Control type="number" min="1" max="10" placeholder="Rate" value={rate} onChange={(e) => setRate(e.target.value)} />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label> add the poster url (https://) </Form.Label>
              <Form.Control type="text" placeholder="Poster URL" value={posterURL} onChange={(e) => setPosterURL(e.target.value)} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default AddMovie