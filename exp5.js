const http = require('http');

const PORT = 3000;

let data = 'Hello World';

const server = http.createServer((req, res) => {

    console.log(`Request received: ${req.method} ${req.url}`);

    res.setHeader('Content-Type', 'text/plain');

    // GET route
    if (req.method === 'GET' && req.url === '/data') {
        res.statusCode = 200;
        res.end(data);
    }

    // POST route
    else if (req.method === 'POST' && req.url === '/data') {
        let body = '';

        req.on('error', () => {
            res.statusCode = 400;
            res.end('Error reading request body');
        });

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            if (!body.trim()) {
                res.statusCode = 400;
                res.end('Request body cannot be empty');
                return;
            }
            data = body;
            res.statusCode = 201;
            res.end('Data created: ' + data);
        });
    }

    // PUT route
    else if (req.method === 'PUT' && req.url === '/data') {
        let body = '';

        req.on('error', () => {
            res.statusCode = 400;
            res.end('Error reading request body');
        });

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            if (!body.trim()) {
                res.statusCode = 400;
                res.end('Request body cannot be empty');
                return;
            }
            data = body;
            res.statusCode = 200;
            res.end('Data updated: ' + data);
        });
    }

    // DELETE route
    else if (req.method === 'DELETE' && req.url === '/data') {
        data = '';
        res.statusCode = 200;
        res.end('Data deleted');
    }

    // Method not allowed for known route
    else if (req.url === '/data') {
        res.statusCode = 405;
        res.setHeader('Allow', 'GET, POST, PUT, DELETE');
        res.end('Method not allowed');
    }

    // Route not found
    else {
        res.statusCode = 404;
        res.end('Route not found');
    }

});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});