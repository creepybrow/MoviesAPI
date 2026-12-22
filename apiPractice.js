const apiKey = process.env.OMDB_API_KEY;

async function getMovies(searchTerm){
    const response = await fetch(
        `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(searchTerm)}`
    );
    const data = await response.json();

    for(let i = 0; i < data.Search.length; i++){
        const movie = data.Search[i];

        console.log(movie.Title);
        console.log(movie.Year);
        console.log(movie.Poster);
    }

   console.log(data.Search[0]);
}
getMovies("Jurassic Park");

