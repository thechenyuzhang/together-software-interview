import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { setTimeout as wait } from 'node:timers/promises'

const source = await readFile(new URL('./src/search.js', import.meta.url), 'utf8')
const { createSearch } = await import('data:text/javascript,' + encodeURIComponent(source))
const requests = []
let state
const search = createSearch(
  query => new Promise((resolve, reject) => requests.push({ query, resolve, reject })),
  result => { state = result }, 0
)
search.run('A')
search.run(' A & B ')
await wait(5)
assert.deepEqual(requests.map(x => x.query), ['A & B'])
search.run('C')
await wait(5)
requests[1].resolve({ result: [null, {description:'Current'}] })
await wait(0)
requests[0].reject(new Error('late'))
await wait(0)
assert.equal(state.stocks[0].description, 'Current')
search.run('D')
await wait(5)
requests[2].resolve({})
await wait(0)
assert.equal(state.message, 'No matches.')
search.run('   ')
await wait(5)
assert.equal(requests.length, 3)
assert.equal(state.message, '')
console.log('Debounce, late error, empty data and clear passed.')
