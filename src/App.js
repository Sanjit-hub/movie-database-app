import {Component} from 'react'
import {Route, Switch} from 'react-router-dom'

import PopularMovies from './components/PopularMovies'
import SearchedMovies from './components/SearchedMovies'
import TopRatedMovies from './components/TopRatedMovies'
import UpcomingMovies from './components/UpcomingMovies'
import SingleMovie from './components/SingleMovie'

import MoviesDatabaseContext from './context/MoviesDatabaseContext'

import './App.css'

const API_KEY = '67ef45b9696dea499b09c4c6cb735b31'

class App extends Component {
  state = {
    apiStatus: 'INITIAL',
    searchInput: 'Avengers',
    searchResponse: {},
  }

  componentDidMount() {
    this.onTriggerSearchingQuery()
  }

  onChangeSearchInput = text => {
    this.setState({searchInput: text})
  }

  onUpdatedData = data => ({
    totalPages: data.total_pages,
    totalResults: data.total_results,
    results: data.results.map(eachMovie => ({
      id: eachMovie.id,
      posterPath: `https://image.tmdb.org/t/p/w500${eachMovie.poster_path}`,
      voteAverage: eachMovie.vote_average,
      title: eachMovie.title,
    })),
  })

  onTriggerSearchingQuery = async (page = 1) => {
    this.setState({apiStatus: 'IN_PROGRESS'})
    const {searchInput} = this.state
    const apiUrl = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${searchInput}&page=${page}`
    const response = await fetch(apiUrl)
    const resonseData = await response.json()
    this.setState({
      apiStatus: 'SUCCESS',
      searchInput: '',
      searchResponse: this.onUpdatedData(resonseData),
    })
  }

  render() {
    const {searchResponse, apiStatus, searchInput} = this.state

    return (
      <MoviesDatabaseContext.Provider
        value={{
          searchResponse,
          onTriggerSearchingQuery: this.onTriggerSearchingQuery,
          apiStatus,
          searchInput,
          onChangeSearchInput: this.onChangeSearchInput,
        }}
      >
        <Switch>
          <Route exact path="/" component={PopularMovies} />
          <Route exact path="/search" component={SearchedMovies} />
          <Route exact path="/top-rated" component={TopRatedMovies} />
          <Route exact path="/upcoming" component={UpcomingMovies} />
          <Route exact path="/:id" component={SingleMovie} />
        </Switch>
      </MoviesDatabaseContext.Provider>
    )
  }
}

export default App
