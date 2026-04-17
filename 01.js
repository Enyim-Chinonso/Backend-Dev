let http = require("http")

const port = 5000;


const server = http.createServer(function(req, res) {
    res.writeHead(200, {"Content-Type": "text/html"})
    res.end("Hello from node js server")
})


server.listen(port, () => {
    console.log(`server is running on localhost:${port}`);

})