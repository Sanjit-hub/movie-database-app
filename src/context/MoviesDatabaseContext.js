import {createContext} from 'react'

const MoviesDatabaseContext = createContext({
  searchResponse: {},
  onTriggerSearchingQuery: () => {},
})

export default MoviesDatabaseContext
