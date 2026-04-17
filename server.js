// const http = require("http");

// const port = 9000;

// const server = http.createServer((req, res) => {
// if(req.url === "/" && req.method === "GET") {
//     res.end("Welcome to my first server homepage \n I work with an American company that pays me $150000 annually")
// }

// else if (req.url === "/about" && req.method === "GET") {
//     res.end("This is my about page")
// }

// else if (req.url === "/contact" && req.method === "GET") {
//     res.end("This is my contact page")
// }

// else{
//     res.writeHead(404)
//     res.end("Page not found")
// }
// });

// server.listen(port, () => {
//     console.log(`This is my personal server running on localhost:${port}`)
// });



// const http = require("http");

// const port = 2000;

// const server = http.createServer(function(req, res) {
//     res.write(200, {"Content-Type": "text/html"});
//     res.end("Welcome to my first server \n I work with an American company that pays me $150000 annually");
// });

// server.listen(port, () => {
//     console.log(`This is my personal server running on localhost:${port}`)
// });




const http = require("http");

const port = 2000;

const server = http.createServer((req, res) => {

  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, {"Content-Type": "text/plain"});
    res.end("Welcome to my first server homepage");
  }

  else if (req.url === "/about" && req.method === "GET") {
    res.writeHead(200, {"Content-Type": "text/plain"});
    res.end("This is my about page");
  }

  else if (req.url === "/contact" && req.method === "GET") {
    res.writeHead(200, {"Content-Type": "text/plain"});
    res.end("This is my contact page");
  }

  else {
    res.writeHead(404, {"Content-Type": "text/plain"});
    res.end("Page not found");
  }

});

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});