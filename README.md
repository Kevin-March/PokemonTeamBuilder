# Pokemon Challenge – Frontend Only (Angular + Public PokeAPI)

Starter/skeleton for the technical interview challenge (Front-end Mid level).

## Requirements
- Node.js 18+
- npm 9+
- Angular CLI (recommended)

## Install & Run
```bash
npm install
npm start
```

## Run tests (RED at start)
```bash
npm test
```

The tests are intentionally **red** at the beginning. Your goal is to make them pass.

## Expected features
- Search with debounce + cancellation (RxJS switchMap)
- Detail view
- Team builder (max 6, no duplicates) persisted in localStorage
- Loading + Error + Empty states
- Frontend must call the **public PokeAPI** directly

## Public API
- Search/list: `GET https://pokeapi.co/api/v2/pokemon?limit=20&offset=0`
- Detail: `GET https://pokeapi.co/api/v2/pokemon/{nameOrId}`

## Notes
- Search uses the public list endpoint and filters client-side for the challenge.
- You are expected to map the public API responses to your own frontend models.
