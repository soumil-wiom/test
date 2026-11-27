# test

Minimal Node.js boilerplate — a zero-dependency HTTP server with tests and CI.

## Requirements

- Node.js 20+

## Getting started

```bash
npm start        # start server on http://localhost:3000
npm run dev      # start with auto-reload
npm test         # run tests
```

Set `PORT` to change the port.

## Endpoints

| Method | Path      | Response                       |
| ------ | --------- | ------------------------------ |
| GET    | `/`       | `{ "message": "Hello, world!" }` |
| GET    | `/health` | `{ "status": "ok" }`           |

## Project structure

```
src/
  app.js     # request handling
  index.js   # entry point
test/
  app.test.js
.github/workflows/ci.yml
```

## License

MIT
