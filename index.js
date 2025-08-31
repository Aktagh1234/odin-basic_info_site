const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

// Function to serve HTML files
function servePage(res, filename, statusCode = 200) {
  const filePath = path.join(__dirname, filename);

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('500 - Internal Server Error');
    } else {
      res.writeHead(statusCode, { 'Content-Type': 'text/html' });
      res.end(data);
    }
  });
}

// Create the server
const server = http.createServer((req, res) => {
  console.log(`Request made: ${req.url}`);

  if (req.url === '/' || req.url === '/index') {
    servePage(res, 'index.html');
  } else if (req.url === '/about') {
    servePage(res, 'about.html');
  } else if (req.url === '/contact-me') {
    servePage(res, 'contact-me.html');
  } else {
    servePage(res, '404.html', 404);
  }
});

// Start listening
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});