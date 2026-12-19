import {Link, withRouter} from 'react-router-dom'

import MoviesDatabaseContext from '../../context/MoviesDatabaseContext'

import './index.css'

const Navbar = props => {
  const renderSearchBar = () => (
    <MoviesDatabaseContext.Consumer>
      {value => {
        /* eslint-disable */
        const {onTriggerSearchingQuery, onChangeSearchInput, searchInput} =
          value

        const handleSearch = event => onChangeSearchInput(event.target.value)

        const searchHandler = event => {
          event.preventDefault()
          const {history} = props
          onTriggerSearchingQuery()
          history.push('/search')
        }

        return (
          <div className="searchbar-container">
            <input
              type="text"
              name="search-input"
              placeholder="Search Movie..."
              className="search-input"
              value={searchInput}
              onChange={handleSearch}
            />
            <button type="type" onClick={searchHandler}>
              Search
            </button>
          </div>
        )
      }}
    </MoviesDatabaseContext.Consumer>
  )

  return (
    <nav className="navbar-container">
      <div className="logo-container">
        <Link to="/" className="logo">
          <h1>movieDB</h1>
        </Link>
      </div>
      {renderSearchBar()}
      <ul className="navigation-tabs">
        <li className="nav-item">
          <Link className="nav-link" to="/">
            Popular
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/top-rated">
            Top Rated
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/upcoming">
            Upcoming
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default withRouter(Navbar)
