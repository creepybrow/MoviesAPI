//Movie Data
const movies = [
 {
    title: "Batman Begins",
    genre: "Action",
    year: 2005
},
{
    title:"Batman Returns",
    genre:"Action",
    year: 1992
},
{
    title:"Batman Forever",
    genre:"Action",
    year:1995
},
{   
    title:"The Conjuring",
    genre: "Horror",
    year: 2013
},
{
    title: "jigsaw",
    genre: "Horror",
    year: 2017
},
{
    title: "Men in Black",
    genre: "Action",
    year: 1997
}
];
//DOM Selectors
const button = document.querySelector(".movie-button");
const searchInput = document.querySelector(".search-input");
const resultsContainer = document.querySelector(".movie-results");
const sortSelect = document.querySelector(".sort-select");
const genreFilter = document.querySelector(".genre-filter");





//Functions
async function getMovies(searchTerm){

    
    const url = `/api/movies?search=${encodeURIComponent(searchTerm)}`;
    
    const response = await fetch(url);
    const data = await response.json();

    resultsContainer.textContent = "";

    if(!data.Search){
        resultsContainer.textContent = data.Error || "No movies found";
        return;
    }
    
    for(let i = 0; i < data.Search.length; i++){
        //Create
        const card = document.createElement("div");
        card.classList.add("movie-card");
        const poster = document.createElement("img");
        const year = document.createElement("p");
        const title = document.createElement("h2");

        //Assign 
        title.textContent = data.Search[i].Title;
        year.textContent = data.Search[i].Year;
        poster.src = data.Search[i].Poster;

        //Display
        resultsContainer.appendChild(card);
        card.appendChild(title);
        card.appendChild(year);
        card.appendChild(poster);
    }
}
button.addEventListener("click", function(){
    getMovies(searchInput.value);
});


function searchMovies(){
    const searchResults = [];
    resultsContainer.textContent = "";
    if(searchInput.value === ""){
        return;
    }
    //Collect matching movies
    for(let i = 0; i < movies.length; i++){
        const matchesTitle = movies[i].title
        .toLowerCase()
        .includes(searchInput.value.toLowerCase());

        const matchesGenre = 
        genreFilter.value === "" || movies[i].genre === genreFilter.value;

        if(matchesTitle && matchesGenre){
            searchResults.push(movies[i]);
        }
    }
    if(sortSelect.value === "newest"){
        searchResults.sort((a,b)=> b.year - a.year);
    }else if(sortSelect.value === "oldest"){
        searchResults.sort((a,b) => a.year - b.year);
    }
    if(searchResults.length === 0){
        resultsContainer.textContent = "No movies found";
        return;
    }
    for(let i = 0; i < searchResults.length; i++){
        //Create the card
        const card = document.createElement("div");
        card.classList.add("movie-card");

        //Create the elements
        const title = document.createElement("h2");
        const genre = document.createElement("p");
        const year = document.createElement("p");

        //assign information
        title.textContent = searchResults[i].title;
        genre.textContent = searchResults[i].genre;
        year.textContent = searchResults[i].year;

        resultsContainer.appendChild(card);

        //Assemble the card
        card.appendChild(title);
        card.appendChild(genre);
        card.appendChild(year);
    }
    ;
};
//Event Listeners
// button.addEventListener("click", searchMovies);
// searchInput.addEventListener("input", searchMovies);
// sortSelect.addEventListener("change", searchMovies);
// genreFilter.addEventListener("change", searchMovies);

