// This function runs when request comes
function handler(req, res) {

    // send response to browser
    res.end("Hello from routes file");
}

// export function so server can use it
module.exports = handler;