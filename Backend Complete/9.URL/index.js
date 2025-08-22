const url = require("url");
const http = require("http");

const server = http.createServer((req, res) => {

  const parsedUrl = url.parse(req.url, true); 

  const fullUrl = `http://${req.headers.host}${req.url}`;

  const method = req.method;

  const pathname = parsedUrl.pathname;

  const queryParams = parsedUrl.query;

  if (req.method === "GET" && req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<h1>HomePage</h1>");
    res.end();


  } else if (req.method === "GET" && req.url.startsWith("/URL")) {
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({
      fullUrl,
      method,
      pathname,
      queryParams,
      routeParams: "❌ Not available in raw Node.js"
    }));
  } else {
    res.statusCode = 404;
    res.end("Not Found");
  }
});

server.listen(5001, () => {
  console.log("Server is Listening at http://localhost:5001");
});


//http://localhost:5000/URL?name=nayan&age=22