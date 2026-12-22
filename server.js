const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");
const apiKey = process.env.OMDB_API_KEY;

console.log("API key loaded:", Boolean(apiKey));

const server = http.createServer(async function(request, response){

    const url = new URL(request.url, "http://127.0.0.1:3000");
    const files = {
        "/":["index.html", "text/html"],
        "/style.css":["style.css", "text/css"],
        "/movie.js":["movie.js", "text/javascript"]
    };

    if(Object.hasOwn(files, url.pathname)){
        const [filename, contentType] = files[url.pathname];

        const content = await fs.readFile(
            path.join(__dirname, filename)
        );

        response.setHeader("Content-Type", contentType);
        response.end(content);
        return;
    }
    if(url.pathname !== "/api/movies"){
        response.writeHead(404);
        response.end("Not found");
        return;
    }
    const searchTerm = url.searchParams.get("search");
    if(!searchTerm){
        response.end("Please enter a movie title");
        return;
    }
    const result = await fetch(
        `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(searchTerm)}`
    );

    const data = await result.json();
    response.setHeader("Content-Type", "application/json");
    response.end(JSON.stringify(data));
});
const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", function(){
    console.log(`Server running at http://127.0.0.1:${PORT}`);
});