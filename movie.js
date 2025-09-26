// Select Input Elements
const inputContainer = document.getElementById("input-container");
const movieInput = document.getElementById("movie-input");
const searchBtn = document.getElementById("search-btn");
const nav = document.querySelector(".navbar");

function showLoader() {
    document.getElementById("loader").style.display = "block";
}

function hideLoader() {
    document.getElementById("loader").style.display = "none";
} 
//Fetching the API
//Use async before the function declaration
async function fetchMovie(movieName) {
    try {
        showLoader();
        const apiKey = "e9cea57";
        const response = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${movieName}`);
        const data = await response.json();
            hideLoader();
            if (data.Search) {
                nav.style.display = "block";
                const movieContainer = document.querySelector(".movie-container");
                movieContainer.innerHTML = "";
    
                //Loop through the movies to handle results
                data.Search.forEach(movie => {
                    // Create a new div for the card
                    const newCard = document.createElement("div");
                // Add click event for the modal
                newCard.addEventListener('click', () => {
                    document.getElementById("modal-poster").src =
                     movie.Poster;
                    document.getElementById("modal-title").textContent = 
                    movie.Title;
                    document.getElementById("modal-year").textContent = 
                    `Relase Date: ${movie.Year}`;
                    document.getElementById("modal-type").textContent = 
                    `Type: ${movie.Type}`;
                    
                    // Show the modal after clicking
                    document.getElementById("modal").style.display = "block";
                    // Close the modal btn
                    const closeBtn = document.querySelector(".close-btn");
                    closeBtn.addEventListener('click', () => {
                        modal.style.display = "none";
                    })
                    window.addEventListener('click', (e) => {
                        if (e.target === modal) {
                            modal.style.display = "none";
                        }
                    });
                    
                });
    
                // Add the class to the div
                newCard.classList.add("data-container");
                
                // Create a navbar div
                const nav = document.createElement("div");
                nav.classList.add("navbar");
    
                // Create a new div for the img
                const img = document.createElement("img");
                // Add the class to the new div
                img.classList.add("image");
                // This shows the image
                img.src = movie.Poster;
                img.alt = movie.Title;
                
                //Create a new div for the title
                const title = document.createElement("p");
                title.textContent = movie.Title.slice(0, 15) + "...";
                title.style.marginTop = "10px"; 
                title.style.fontSize = "15px";
                title.style.fontFamily = "arial";
                
                //Create a new div for the year
                const year = document.createElement("p");
                year.textContent = `Year: ${movie.Year}`;
                year.style.fontSize = "12px";
                year.style.fontFamily = "arial";
    
                //Create a new div for the year
                const type = document.createElement("p");
                type.textContent = `Type: ${movie.Type}`;
                type.style.fontSize = "12px";
                type.style.fontFamily = "arial";
    
                // Append elements to the new card
                newCard.appendChild(img);
                newCard.appendChild(title);
                newCard.appendChild(year);
                newCard.appendChild(type);
                
                // Then append the movie to the new card
                movieContainer.appendChild(newCard);
            });

            } else {
                alert("movie not found");
            }
           
            } catch(error) {
                console.error("Error fetching result:", error);
            } 
    }

searchBtn.addEventListener('click', () => {
    const movie = movieInput.value.trim() //Get the user's input
    if (movie !== "") {
        fetchMovie(movie);
    }
});