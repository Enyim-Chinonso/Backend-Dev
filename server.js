const http = require("http");

const port = 2000;

const server = http.createServer((req, res) => {

  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, {"Content-Type": "text/html"});
    res.end("Welcome to my first server homepage");
  }

  else if (req.url === "/about" && req.method === "GET") {
    res.writeHead(200, {"Content-Type": "text/html"});
    res.end("This is my about page");
  }

  else if (req.url === "/contact" && req.method === "GET") {
    res.writeHead(200, {"Content-Type": "text/html"});
    res.end("This is my contact page");
  }

  else {
    res.writeHead(404, {"Content-Type": "text/html"});
    res.end(JSON.stringify({message: "Page not found"}));
  }

});

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});