# Company and symbol search · Together Software interview exercise

A search box can look correct with a fast connection and still show results for a previous query. This React exercise isolates that timing problem in a small stock lookup interface.

## Try the race without calling a service

Run `node check-search.mjs` with Node 18 or newer. The [offline check](check-search.mjs) submits two queries in quick succession, lets a newer result arrive first and then rejects the older request. The current company must remain visible. Clearing the field should make no additional request.

[The search controller](src/search.js) waits 250 ms after a keystroke and gives each query a generation number. Ignoring an obsolete response protects the visible results. It cannot cancel a request the remote service has already received.

## Browser entry point

[The React component](src/StockEngineSearchEngine.jsx) passes `q` to Axios as a query parameter and renders descriptions and symbols from the returned `result` array. Empty results and transport failures have different messages.

Use `npm ci` and `npm start` with a compatible React Scripts 4 toolchain. The original interview proxy is a third-party endpoint whose availability is unverified. Use the offline check for repeatable work. This repository contains neither a price feed nor a transaction interface.
