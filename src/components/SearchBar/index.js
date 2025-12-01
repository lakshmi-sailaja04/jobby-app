import {BsSearch} from 'react-icons/bs'
import './index.css'

const SearchBar = props => {
  const {searchInput, onChangeSearchInput, onSearch} = props

  const onEnterKey = event => {
    if (event.key === 'Enter') {
      onSearch()
    }
  }

  return (
    <div className="search-container">
      <div className="input-wrapper">
        <input
          type="search"
          className="search-input"
          placeholder="Search"
          value={searchInput}
          onChange={e => onChangeSearchInput(e.target.value)}
          onKeyDown={onEnterKey}
        />
        <button
          className="search-btn"
          type="button"
          data-testid="searchButton"
          onClick={onSearch}
        >
          <BsSearch className="search-icon" />
        </button>
      </div>
    </div>
  )
}

export default SearchBar
