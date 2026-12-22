let movies = [];

//DOM Selectors
const button = document.querySelector(".movie-button");
const searchInput = document.querySelector(".search-input");
const resultsContainer = document.querySelector(".movie-results");
const sortSelect = document.querySelector(".sort-select");
const typeFilter = document.querySelector(".type-filter");

//Functions
async function getMovies(searchTerm){

    
    const url = `/api/movies?search=${encodeURIComponent(searchTerm)}`;
    
    const response = await fetch(url);
    const data = await response.json();
    resultsContainer.textContent = "";

    if(!data.Search){
        resultsContainer.textContent = data.Error || "No movies found";
        movies = [];
        return;
    }
    movies = data.Search;
    displayMovies();
    
    
    
}
function displayMovies(){
    resultsContainer.textContent = "";
    const filteredMovies = movies.filter(item => typeFilter.value === "" || item.Type === typeFilter.value);
    if(sortSelect.value === "newest"){
        filteredMovies.sort((a, b)=> parseInt(b.Year) - parseInt(a.Year));
    }
    else if(sortSelect.value === "oldest"){
        filteredMovies.sort((a,b) => parseInt(a.Year) - parseInt(b.Year));
    }
    for(let i = 0; i < filteredMovies.length; i++){
        //Create
        const card = document.createElement("div");
        card.classList.add("movie-card");
        card.style.setProperty("--i", i);
        const poster = document.createElement("img");
        const year = document.createElement("p");
        const title = document.createElement("h2");
        
        //Assign 
        title.textContent = filteredMovies[i].Title;
        year.textContent = filteredMovies[i].Year;
        poster.src = filteredMovies[i].Poster;
        
        //Display
        resultsContainer.appendChild(card);
        card.appendChild(title);
        card.appendChild(year);
        card.appendChild(poster);
    }
}
const searchForm = document.querySelector(".search-form");

searchForm.addEventListener("submit", function(event){
    event.preventDefault();
    const searchTerm = searchInput.value.trim();

    if(searchTerm === ""){
        return;
    }
    getMovies(searchTerm);
});

sortSelect.addEventListener("change", displayMovies);
typeFilter.addEventListener("change", displayMovies);

