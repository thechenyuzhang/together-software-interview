export function createSearch(request, publish, delay = 250) {
  let generation = 0
  let timer
  function cancel() {
    generation++
    clearTimeout(timer)
  }

  function run(input) {
    cancel()
    const query = input.trim()
    const current = generation
    publish({ stocks: [], message: query ? 'Searching…' : '' })
    if (!query) return

    timer = setTimeout(async () => {
      try {
        const data = await request(query)
        if (current !== generation) return
        const stocks = Array.isArray(data?.result)
          ? data.result.filter(item => typeof item?.description === 'string')
              .map(({ description, displaySymbol }) => ({
                description,
                displaySymbol: typeof displaySymbol === 'string' ? displaySymbol : ''
              }))
          : []
        publish({ stocks, message: stocks.length ? '' : 'No matches.' })
      } catch {
        if (current === generation) publish({ stocks: [], message: 'Search unavailable. Try again.' })
      }
    }, delay)
  }
  return { run, cancel }
}
