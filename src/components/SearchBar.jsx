import React, {useState} from 'react'
import "./styles/SearchBar.css"

const SearchBar = ({onSearch, onClear}) => {
  const [query, setQuery] = useState("")

  const handleSubmit =(e)=>{
    e.preventDefault();

    if (query.trim() ==="") return;

    onSearch(query)
  }

  const handleClear =()=>{
    setQuery("")
    onClear()
  }

  return (
    <form onSubmit={handleSubmit} className= "search-bar">
      <input type="text" className='input' placeholder='Sarch for a Recipe...'
      value={query}
      onChange={(e)=>setQuery(e.target.value)}/>
      <button className='btn1' type='submit'>Search</button>
      {
        query && (
          <button type='button' className='clear-btn' onClick={handleClear}>X</button>
        )
      }
    </form>
  )
}

export default SearchBar