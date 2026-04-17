const http = require("http")

const port = 4000;

const server = http.createServer((req, res) => {
    if(req.url === "/" && req.method === "GET") {
        res.end("welcome to my homepage")
    }

    else if (req.url === "/user" && req.method === "GET") {
        res.end("This is the user page")
    }
    else{
        res.writeHead(404)
        res.end("Page not found")
    }
})

server.listen(port, () => {
        console.log(`server is running on localhost:${port}`);

})








