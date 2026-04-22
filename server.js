// Import built-in HTTP module
const http = require('http');

// Import routes handler function from routes.js
const routes = require('./routes');

// Create server and pass routes function
const server = http.createServer(routes);

// Start server on port 3000
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});