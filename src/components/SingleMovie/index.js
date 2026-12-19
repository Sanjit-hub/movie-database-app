import {Component} from 'react'
import Loader from 'react-loader-spinner'

import Navbar from '../Navbar'

import './index.css'

const API_KEY = '67ef45b9696dea499b09c4c6cb735b31'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class SingleMovie extends Component {
  state = {
    movieDetails: {},
    castList: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getMovieAndCastDetails()
  }

  formattedMovieData = data => ({
    originalTitle: data.original_title,
    posterPath: `https://image.tmdb.org/t/p/w500${data.poster_path}`,
    overview: data.overview,
    voteAverage: data.vote_average,
    runtime: data.runtime,
    releaseDate: data.release_date,
    genres: data.genres.map(genre => genre.name).join(', '),
  })

  formattedCastDetails = data => ({
    castId: data.cast_id,
    originalName: data.original_name,
    character: data.character,
    profilePath: `https://image.tmdb.org/t/p/w500${data.profile_path}`,
  })

  getMovieAndCastDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params

    const movieApiUrl = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
    const castApiUrl = `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`

    const movieResponse = await fetch(movieApiUrl)
    const castResponse = await fetch(castApiUrl)

    if (movieResponse.ok && castResponse.ok) {
      const movieData = await movieResponse.json()
      const castData = await castResponse.json()

      this.setState({
        movieDetails: this.formattedMovieData(movieData),
        castList: castData.cast.map(each => this.formattedCastDetails(each)),
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoadingView = () => (
    <div className="loader-container">
      <Loader type="TailSpin" color="#032541" />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-view-container">
      <h1>Oops! Something Went Wrong</h1>
      <p>We could not fetch the movie details. Please try again.</p>
      <button
        type="button"
        className="retry-button"
        onClick={this.getMovieAndCastDetails}
      >
        Retry
      </button>
    </div>
  )

  renderMovieDetailsSection = () => {
    const {movieDetails} = this.state
    const {
      originalTitle,
      posterPath,
      overview,
      voteAverage,
      runtime,
      releaseDate,
      genres,
    } = movieDetails

    return (
      <div className="movie-details-container">
        <div className="movie-details-card">
          <div className="poster-wrapper">
            <img
              src={posterPath}
              alt={originalTitle}
              className="movie-poster"
            />
          </div>

          <div className="movie-info">
            <h1 className="movie-title">{originalTitle}</h1>

            <div className="meta-row">
              <span className="rating-badge">★ {voteAverage}</span>
              <span className="meta-item">{runtime} min</span>
              <span className="meta-dot">•</span>
              <span className="meta-item">{releaseDate}</span>
            </div>

            <p className="movie-genres">
              <span>Genres:</span> {genres}
            </p>

            <div className="overview-section">
              <h2>Overview</h2>
              <p className="overview-text">{overview}</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  renderCastDetailsSection = () => {
    const {castList} = this.state

    return (
      <section className="cast-details-section">
        <h2 className="section-heading">Cast</h2>
        {castList.length === 0 ? (
          <p className="no-cast-text">No cast information available.</p>
        ) : (
          <ul className="cast-grid">
            {castList.map(member => (
              <li key={member.castId} className="cast-card">
                <img
                  src={member.profilePath}
                  alt={member.originalName}
                  className="cast-image"
                />
                <div className="cast-info">
                  <p className="cast-original-name">{member.originalName}</p>
                  <p className="cast-character-name">{member.character}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    )
  }

  renderSuccessView = () => (
    <div className="movie-details-content">
      {this.renderMovieDetailsSection()}
      {this.renderCastDetailsSection()}
    </div>
  )

  renderMoviePage = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Navbar />
        <div className="movie-details-page">{this.renderMoviePage()}</div>
      </>
    )
  }
}

export default SingleMovie
