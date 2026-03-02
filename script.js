// Required: Use async/await OR .then() for API calls
// Required: Use try/catch OR .catch() for error handling



async function searchCountry(countryName) {
    if(!countryName){
        showError("Please enter a country name.");
        return;
    }
    try {
        // Show loading spinner
        document.getElementById("loading-spinner")
            .classList.remove("hidden");

        // Clear previous content
        document.getElementById("country-info").innerHTML = "";
        document.getElementById("bordering-countries").innerHTML = "";
        document.getElementById("error-message").textContent = "";  

        // Fetch country data
        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`);

        if(!response.ok) {
            throw new Error("Country not found");
        }

        const data= await response.json();
        const country = data[0];

        // Update DOM
        document.getElementById('country-info').innerHTML = `
            <h2>${country.name.common}</h2>
            <p><strong>Capital:</strong> ${country.capital[0]}</p>
            <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
            <p><strong>Region:</strong> ${country.region}</p>
            <img src="${country.flags.svg}" alt="${country.name.common} flag">
        `;
        
        // Fetch bordering countries
        if (country.borders && country.borders.length > 0) {

            for (const border of country.borders) {

                const borderResponse = await fetch(
                    `https://restcountries.com/v3.1/alpha/${border}`
                );

                const borderData = await borderResponse.json();
                const borderCountry = borderData[0];


        // Update bordering countries section
        document.getElementById("bordering-countries").innerHTML += `
            <div>
                <img src="${borderCountry.flags.png}" width="80">
                <p>${borderCountry.name.common}</p>
            </div>
                `;
            }
        }
    } catch (error) {
        // Show error message
        document.getElementById("error-message").textContent =
            "Something went wrong. Please try again.";
    } finally {
        // Hide loading spinner
        document.getElementById("loading-spinner")
            .classList.add("hidden");
    }
}

// Event listeners
document.getElementById('search-btn').addEventListener('click', () => {
    const country = document.getElementById('country-input').value;
    searchCountry(country);
});