# File Data Viewer

Small JavaScript app that fetches CSV files from an external service, normalizes valid rows, and displays the result in a React interface.

## Requirements

- Node.js 14+ for the API.
- Node.js 16+ for the frontend development server.
- No globally installed libraries are required.

## Install

```bash
npm install
```

## API

Start the API:

```bash
npm start
```

The API runs on `http://localhost:3001` by default.

Available endpoints:

- `GET /files/list`
- `GET /files/data`
- `GET /files/data?fileName=<file.csv>`

Run API tests:

```bash
npm test
```

## Frontend

Start the frontend development server:

```bash
npm run client
```

The frontend runs on `http://localhost:8080` and consumes the local API.

Build static assets:

```bash
npm run build
```

## Docker

Run both services:

```bash
docker compose up --build
```

Then open `http://localhost:8080`.

In the Docker setup the frontend proxies API requests through the Docker network. The API is also exposed on `http://localhost:3011` for direct inspection.
