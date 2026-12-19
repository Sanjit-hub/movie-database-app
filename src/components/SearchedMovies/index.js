import Loader from 'react-loader-spinner'

import Navbar from '../Navbar'
import MovieCard from '../MovieCard'

import MoviesDatabaseContext from '../../context/MoviesDatabaseContext'

import './index.css'

const SearchedMovies = () => {
  const renderEmptyView = () => (
    <div className="empty-view-container">
      <h1>No results found.</h1>
      <p>Don not get worried, Try to search again.</p>
    </div>
  )

  const renderLoadingVeiw = () => (
    <div className="loader-container">
      <Loader type="TailSpin" color="#032541" />
    </div>
  )

  const renderSearchedMovies = searchResponse => {
    const {results} = searchResponse

    if (!results.length) {
      return renderEmptyView()
    }

    return (
      <ul>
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

  const renderSearchedMoviesView = value => {
    const {searchResponse, apiStatus} = value

    switch (apiStatus) {
      case 'IN_PROGRESS':
        return renderLoadingVeiw()
      case 'SUCCESS':
        return renderSearchedMovies(searchResponse)
      default:
        return renderEmptyView()
    }
  }

  return (
    <MoviesDatabaseContext.Consumer>
      {value => (
        <>
          <Navbar />
          <div className="searched-movies-container">
            <h1>Search Results</h1>
            {renderSearchedMoviesView(value)}
          </div>
        </>
      )}
    </MoviesDatabaseContext.Consumer>
  )
}

export default SearchedMovies
