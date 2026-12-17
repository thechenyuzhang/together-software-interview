# Company search · What if an older request fails last?

In this React interview exercise, typing quickly exposes a second problem beyond the number of requests. Two replies can arrive in the reverse order. Even an **error** belongs to a particular query.

| Time | Event | Expected display |
| --- | --- | --- |
| 1 | Send an earlier query. | Waiting |
| 2 | Send a more specific query. | Waiting for the new query |
| 3 | The second request succeeds. | Current company and symbol |
| 4 | The first request fails. | Keep the current result. |

The 250 ms delay reduces unnecessary work while a person types. A separate generation number keeps late responses from changing the current screen. Debouncing alone only addresses the first problem.

## Try the race without calling a service

Run `node check-search.mjs` with Node 18 or newer. The [offline check](check-search.mjs) submits two queries in quick succession, lets a newer result arrive first and then rejects the older request. The current company must remain visible. Clearing the field should make no additional request.

[The search controller](src/search.js) waits 250 ms after a keystroke and gives each query a generation number. Ignoring an obsolete response protects the visible results. It cannot cancel a request the remote service has already received.

<details>
<summary>Open the browser version and inspect the external dependency</summary>

## Browser entry point

[The React component](src/StockEngineSearchEngine.jsx) passes `q` to Axios as a query parameter and renders descriptions and symbols from the returned `result` array. Empty results and transport failures have different messages.

Use `npm ci` and `npm start` with a compatible React Scripts 4 toolchain. The original interview proxy is a third-party endpoint whose availability is unverified. Use the offline check for repeatable work. This repository contains neither a price feed nor a transaction interface.

</details>
