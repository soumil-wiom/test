import http from 'node:http';

export function createApp() {
  return http.createServer((req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(body));
    };

    if (req.method === 'GET' && req.url === '/') {
      return send(200, { message: 'Hello, world!' });
    }
    if (req.method === 'GET' && req.url === '/health') {
      return send(200, { status: 'ok' });
    }
    return send(404, { error: 'Not Found' });
  });
}
