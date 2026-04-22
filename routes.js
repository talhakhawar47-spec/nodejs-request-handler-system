// This function runs every time a request comes in
function handler(req, res) {

    // Show URL user visited
    console.log("Request URL:", req.url);

    // Simple routing logic
    if (req.url === "/") {
        res.end("Home Page");
    }
    else if (req.url === "/about") {
        res.end("About Page");
    }
    else {
        res.end("Page Not Found");
    }
}

// Export function so server.js can use it
module.exports = handler;