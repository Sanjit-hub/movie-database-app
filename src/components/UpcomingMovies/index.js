import {Component} from 'react'
import Loader from 'react-loader-spinner'

import Navbar from '../Navbar'
import MovieCard from '../MovieCard'
import Pagination from '../Pagination'

import './index.css'

const API_KEY = '67ef45b9696dea499b09c4c6cb735b31'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class UpcomingMovies extends Component {
  state = {
    upcomingMoviesResponse: {},
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getUpcomingMoviesResponse()
  }

  formattedUpcomingMovies = data => ({
    totalPages: data.total_pages,
    totalResults: data.total_results,
    results: data.results.map(eachMovie => ({
      id: eachMovie.id,
      posterPath: `https://image.tmdb.org/t/p/w500${eachMovie.poster_path}`,
      voteAverage: eachMovie.vote_average,
      title: eachMovie.title,
    })),
  })

  getUpcomingMoviesResponse = async (page = 1) => {
    const apiUrl = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${page}`
    const response = await fetch(apiUrl)
    if (response.ok) {
      const responseData = await response.json()
      console.log(responseData)
      this.setState({
        upcomingMoviesResponse: this.formattedUpcomingMovies(responseData),
        apiStatus: 'SUCCESS',
      })
    } else {
      this.setState({apiStatus: 'FAILURE'})
    }
  }

  renderUpcomingMoviesList = () => {
    const {upcomingMoviesResponse} = this.state
    const {results} = upcomingMoviesResponse

    return (
      <ul className="upcoming-movies-list">
        {results.map(eachMovie => (
          <MovieCard
            key={eachMovie.id}
            id={eachMovie.id}
            posterPath={eachMovie.posterPath}
            title={eachMovie.title}
            voteAverage={eachMovie.voteAverage}
          />
        ))}
      </ul>
    )
  }

  renderLoadingVeiw = () => (
    <div className="loader-container">
      <Loader type="TailSpin" color="#032541" />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-view-container">
      <h1>Oops! Something Went Wrong</h1>
      <p>We could not fetch the movies. Please try again.</p>
      <button
        type="button"
        className="retry-button"
        onClick={this.getUpcomingMoviesResponse}
      >
        Retry
      </button>
    </div>
  )

  renderUpcomingMoviesView = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoadingVeiw()
      case apiStatusConstants.success:
        return this.renderUpcomingMoviesList()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    const {upcomingMoviesResponse} = this.state
    return (
      <>
        <Navbar />
        <div className="upcoming-movies-container">
          <h1>Upcoming Movies</h1>
          {this.renderUpcomingMoviesView()}
        </div>
        <Pagination
          totalPages={upcomingMoviesResponse.totalPages}
          apiCallback={this.getUpcomingMoviesResponse}
        />
      </>
    )
  }
}

export default UpcomingMovies
