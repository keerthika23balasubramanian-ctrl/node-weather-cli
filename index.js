const https = require("https");

// Read city name from command line
const city = process.argv[2];

// Check if city is provided
if (!city) {
  console.log("❌ Please provide a city name.");
  console.log('👉 Example: node index.js "London"');
  process.exit(1);
}

// Free weather API (no API key required)
const url = `https://wttr.in/${city}?format=j1`;

https
  .get(url, (res) => {
    let data = "";

    res.on("data", (chunk) => {
      data += chunk;
    });

    res.on("end", () => {
      try {
        const weather = JSON.parse(data);
        const temperature = weather.current_condition[0].temp_C;
        const description =
          weather.current_condition[0].weatherDesc[0].value;

        console.log(
          `🌤️ Weather in ${city}: ${temperature}°C, ${description}`
        );
      } catch (error) {
        console.log("❌ City not found or invalid response.");
      }
    });
  })
  .on("error", () => {
    console.log("❌ Network error. Please try again later.");
  });
