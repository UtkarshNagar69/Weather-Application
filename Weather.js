let apiKey = "2d3ac9e9c028af9d6d7762505c2f3e96"

let searchBtn = document.querySelector("#search-btn")
let resultBox = document.querySelector("#result")

searchBtn.addEventListener("click", async ()=>{
    let cityName = document.querySelector("#city-name").value.trim()

    if(cityName === "") {
        resultBox.classList.remove("hidden")
        resultBox.innerHTML = `<h3>Please Enter a City Name..</h3>`
        return
    }

    try {
        
    } catch (error) {
        console.log(error);
        resultBox.innerHTML = "<h3> Error in Fetching Weather Data...</h3>"
    }
})