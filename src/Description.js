import React from 'react'
import { useParams } from 'react-router-dom'
import { MovieData } from './components/MovieData'
import { CardTitle } from 'react-bootstrap'
import { useEffect } from 'react'
import { useState } from 'react' 
import { Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
function Description() {
  const params = useParams() 
 const [movie, setMovie] = useState({})
 useEffect(() => {
  setMovie(MovieData.find(mv => mv.id === +params.id ))
  
 }, [params.id])
  // Import useNavigate from react-router-dom
  const navigate = useNavigate();

  return (
    <>
      <div className='container'>
        <h1 className='text-center mt-4 mb-4'>{movie.title}</h1>
        <iframe
          width="100%"
          height="500px"
          src={movie.trailer}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
        <h1 className='text-center mt-4 mb-4'>{movie.description}</h1>
        <Button variant="primary" onClick={() => navigate(-1)}>Go Back</Button>
      </div>
    </>
  )
}

export default Description