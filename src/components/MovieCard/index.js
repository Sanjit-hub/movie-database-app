import {Link} from 'react-router-dom'

import './index.css'

const MovieCard = props => {
  const {id, posterPath, title, voteAverage} = props

  return (
    <li className="movie-card">
      <div className="rating-container">
        <p className="rating">{voteAverage}</p>
      </div>
      <img src={posterPath} alt="movie poster" className="movie-card-poster" />
      <div className="movie-card-details-container">
        <p className="movie-card-title">{title}</p>
        <Link className="movie-card-link" to={`/${id}`}>
          <button type="button">View Details</button>
        </Link>
      </div>
    </li>
  )
}

export default MovieCard
