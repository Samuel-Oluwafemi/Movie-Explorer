function showLoader() {
    document.getElementById("loader").style.display = "block";
}

function hideLoader() {
    document.getElementById("loader").style.display = "none";
} 

// Show the recent movies onload
window.addEventListener("DOMContentLoaded", () => {
        showLoader();
        //fetching the API
        const apiKey = "348b18b43c7870a81580600118de0876";
        const apiURL = `https://api.themoviedb.org/3/trending/movie/day?api_key=${apiKey}`;
        const BASE_IMG_URL = "https://image.tmdb.org/t/p/w780";

        fetch(apiURL)
        .then((res) =>res.json())
        .then((data) => {
            hideLoader();
            console.log(data.results)
            if(data.results) {
                const moviesContainer = document.querySelector(".movie-container");
                moviesContainer.innerHTML = "";

                // Loop through the movies to handle results
            data.results.forEach(movie => {
                const newCard = document.createElement("div");
                // Add click event for the modal
                newCard.addEventListener('click', () => {
                    document.getElementById("modal-poster").src =
                     BASE_IMG_URL + movie.poster_path;
                    document.getElementById("modal-year").textContent = 
                    `Release Date: ${movie.release_date}`;
                    document.getElementById("modal-type").textContent = 
                    `Type: ${movie.media_type}`;
                    document.getElementById("modal-overview").textContent = 
                    `${movie.overview}`;
                // Show the modal after clicking
                document.getElementById("modal").style.display = "block";
                // Close the modal btn
                const closeBtn = document.querySelector(".close-btn");
                closeBtn.addEventListener('click', () => {
                    modal.style.display = "none";
                });
                window.addEventListener('click', (e) => {
                    if (e.target === modal) {
                        modal.style.display = "none";
                    }
                });
            });
                newCard.classList.add("data-container");
            
                //Create a new div for the img
                const poster = document.createElement("img");
                poster.classList.add("poster");
                // This shows the image
                poster.src = BASE_IMG_URL + movie.poster_path;

                // Create a new div for the title
                const title = document.createElement("p");
                title.textContent = movie.title.slice(0, 18) +"...";
                title.style.marginTop = "9px"; 
                title.style.fontSize = "14px";
                title.style.fontFamily = "arial";
                
                // Create a new div for the year
                const year = document.createElement("p");
                year.textContent = `Release Date: ${movie.release_date}`;
                year.style.fontSize = "12px";


                // APpend elements to the new card
                newCard.appendChild(poster);  
                newCard.appendChild(title);  
                newCard.appendChild(year);
                
                moviesContainer.appendChild(newCard);
            });
            }
        })
});
