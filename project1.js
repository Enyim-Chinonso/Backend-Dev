const fs = require("fs");
const http = require("http");                                                                                                                                                                                 

function readUsers() {
  if (!fs.existsSync("users.json")) {
    fs.writeFileSync("users.json", "[]");
  }

  const data = fs.readFileSync("users.json", "utf-8");
  return JSON.parse(data || []);
}

function writeUser(users) {
  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
}

function getBody(req, callback) {
  let body = "";

  req.on("data", (data) => {
    body += data;
  });

  req.on("end", () => {
    callback(JSON.parse(body || "{}"));
  });
}

const server = http.createServer((req, res) => {
  // REGISTER
  if (req.url === "/register" && req.method === "POST") {
    getBody(req, (data) => {
      const users = readUsers();

      const userExists = users.find((u) => u.email === data.email);

      if (userExists) {
        return res.end("userwith this email already exists");
      }

      const newUser = {
        id: Date.now(),
        name: data.name,
        email: data.email,
        password: data.password,
      };

      users.push(newUser);
      writeUser(users);

      res.end(
        JSON.stringify({
          message: "User registartion was successful",
          user: newUser,
        }),
      );
    });
  }
});

server.listen(8000, () => {
  console.log(`server is running on localhost:8000`);
});
