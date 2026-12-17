import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { createSearch } from './search'

const endpoint = 'https://us-central1-eng-interview.cloudfunctions.net/stock-api-proxy'

function StockEngineSearchEngine() {
  const [state, setState] = useState({ stocks: [], message: '' })
  const search = useRef(null)

  useEffect(() => {
    const controller = createSearch(
      async query => (await axios.get(endpoint, { params: { q: query } })).data,
      setState
    )
    search.current = controller
    return () => controller.cancel()
  }, [])

  return (
    <main>
      <label htmlFor="stock">Company name or symbol</label>
      <input id="stock" type="search" onChange={event => search.current.run(event.target.value)} />
      <p role="status">{state.message}</p>
      <ul>
        {state.stocks.map(({ description, displaySymbol }, index) => (
          <li key={`${displaySymbol}-${index}`}>
            {displaySymbol && <strong>{displaySymbol} </strong>}{description}
          </li>
        ))}
      </ul>
    </main>
  )
}

export default StockEngineSearchEngine
