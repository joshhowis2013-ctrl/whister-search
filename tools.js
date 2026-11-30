/*
==================================
QUICK TOOLS
==================================
*/

/*
==================================
WEATHER
==================================
*/

function openWeather(){

    document.getElementById(
        "weatherModal"
    ).style.display =
    "flex";

}

function closeWeatherModal(){

    document.getElementById(
        "weatherModal"
    ).style.display =
    "none";

}

async function submitWeather(){

    const city =
    document.getElementById(
        "weatherCity"
    ).value.trim();

    const token =
    document.querySelector(
    '[name="cf-turnstile-response"]'
)?.value;
    if(!city) return;
     
    if(!token){

    alert(
        "Please complete verification first."
    );

    return;

}
    try{

       const response =
      await fetch(

    `https://whister-api.joshhowis2013.workers.dev/api/weather?city=${encodeURIComponent(city)}`,

    {

        headers: {

            "cf-turnstile-response":
            token

        }

    }

);

       const data =
await response.json();

showWeather(data);

if(window.turnstile){

    turnstile.reset();

}
        

    }

    catch(error){

    console.error(
        "Weather Error:",
        error
    );

    alert(
        error.message
    );

  }


}

function showWeather(data){

    const forecast =
    data.forecast;

    let html = `

        <div class="weather-card">

            <h2>

                🌦 ${data.city}

            </h2>

            <div class="weather-credit">

                Powered by Atmos Web

                <br>

                Weather data by Open-Meteo

            </div>

            <div class="forecast-grid">

    `;

    forecast.time.forEach(
        (day,index)=>{

            const date =
            new Date(day);

            const dayName =
            date.toLocaleDateString(
                "en-GB",
                {
                    weekday:"short"
                }
            );

            html += `

                <div class="forecast-day">

                    <strong>

                        ${dayName}

                    </strong>

                    <small>

                        ${day}

                    </small>

                    <div>

                        🔺 ${forecast.temperature_2m_max[index]}°

                    </div>

                    <div>

                        🔻 ${forecast.temperature_2m_min[index]}°

                    </div>

                    <div>

                        🌧 ${forecast.precipitation_sum[index]} mm

                    </div>

                </div>

            `;

        }
    );

    html += `

            </div>

        </div>

    `;

    document.querySelector(
    ".weather-modal"
).classList.add(
    "weather-expanded"
);
    document.getElementById(
        "weatherModalResults"
    ).innerHTML = html;

}
function openCalculator(){

    const expression = prompt(

`🧮 Calculator

Enter a calculation.

Examples:
2+2
10*5
100/4`

    );

    if(!expression) return;

    try{

        const result =
        Function(
            `"use strict"; return (${expression})`
        )();

        alert(
            `${expression} = ${result}`
        );

    }catch{

        alert(
            "Invalid calculation."
        );

    }

}

function openCurrency(){

    const conversion = prompt(

`💱 Currency Converter

Enter a conversion.

Examples:
GBP to USD
EUR to GBP`

    );

    if(!conversion) return;

    window.location.href =
    `search.html?q=${encodeURIComponent(conversion + " exchange rate")}`;

}

function openTimeZone(){

    const location = prompt(

`🕒 Time Zones

Enter a city or country.

Examples:
London
New York
Tokyo`

    );

    if(!location) return;

    window.location.href =
    `search.html?q=${encodeURIComponent("time in " + location)}`;

}

function openDateCalc(){

    const days = prompt(

`📅 Date Calculator

Enter a number of days.

Example:
30`

    );

    if(!days) return;

    const number =
    parseInt(days,10);

    if(isNaN(number)){

        alert(
            "Please enter a valid number."
        );

        return;

    }

    const date =
    new Date();

    date.setDate(
        date.getDate() + number
    );

    alert(

`${number} days from today:

${date.toDateString()}`

    );

}