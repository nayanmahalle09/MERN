const http = require("http");

const server = http.createServer((req, res) => {

  if (req.method === "GET" && req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<h1> HOMEPAGE </h1>");
    res.end();

 
  } else if (req.method === "GET" && req.url === "/about") {
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ message: "Contact us at nayan@example.com" }));

  } else if (req.method === "GET" && req.url === "/user") {
    const user = {
      name: "Nayan Mahalle",
      age: 22,
      isDev: true,
    };
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(user));

  
  } else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "Route Not Found" }));
  }
});

server.listen(7330, () => {
  console.log("Server running at http://localhost:7330");
});
