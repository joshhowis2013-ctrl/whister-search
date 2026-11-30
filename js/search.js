/*
==================================
WHISTER SEARCH V3
==================================
*/

const params = new URLSearchParams(window.location.search);

const query = params.get("q") || "";

const searchInput =
document.getElementById("searchInput");

const resultsDiv =
document.getElementById("results");

const summaryDiv =
document.getElementById("summary");

const aiPanel =
document.getElementById("aiPanel");

const aiToggle =
document.getElementById("aiToggle");

/*
==================================
THEME
==================================
*/

function applyTheme(){

    const theme =
    localStorage.getItem("theme");

    document.body.classList.toggle(
        "light-mode",
        theme === "light"
    );

}

applyTheme();

/*
==================================
SEARCH HISTORY
==================================
*/
function typeWriter(
    element,
    text,
    speed = 15
){

    let i = 0;

    element.textContent = "";

    function type(){

        if(i < text.length){

            element.textContent +=
            text.charAt(i);

            i++;

            setTimeout(
                type,
                speed
            );

        }

    }

    type();
}
function saveRecentSearch(search){

    if(!search) return;

    let searches =
    JSON.parse(
        localStorage.getItem(
            "recentSearches"
        ) || "[]"
    );

    searches.unshift(search);

    searches =
    [...new Set(searches)]
    .slice(0,20);

    localStorage.setItem(
        "recentSearches",
        JSON.stringify(searches)
    );

}

if(query){

    saveRecentSearch(query);

}

/*
==================================
AI SETTINGS
==================================
*/

if(localStorage.getItem("whister_ai") === null){

    localStorage.setItem(
        "whister_ai",
        "on"
    );

}

if(aiToggle){

    aiToggle.checked =
    localStorage.getItem(
        "whister_ai"
    ) === "on";

    aiToggle.addEventListener(
        "change",
        ()=>{

            localStorage.setItem(
                "whister_ai",
                aiToggle.checked
                ? "on"
                : "off"
            );

            updateAiPanel();

        }
    );

}

function updateAiPanel(){

    if(!aiPanel) return;

    aiPanel.style.display =
    localStorage.getItem(
        "whister_ai"
    ) === "on"
    ? "block"
    : "none";

}

updateAiPanel();

/*
==================================
SEARCH INPUT
==================================
*/

if(searchInput){

    searchInput.value =
    query;

    searchInput.addEventListener(
        "keydown",
        e=>{

            if(e.key === "Enter"){

                runSearch();

            }

        }
    );

}

function runSearch(){

    const value =
    searchInput.value.trim();

    if(!value) return;

    location.href =
    `search.html?q=${encodeURIComponent(value)}`;

}

/*
==================================
TOP BAR
==================================
*/

function switchTab(tab){

    const q =
    encodeURIComponent(query);

    switch(tab){

        case "all":

            location.href =
            `search.html?q=${q}`;

            break;

        case "images":

            window.open(
                `https://search.brave.com/images?q=${q}`,
                "_blank"
            );

            break;

        case "news":

            window.open(
                `https://search.brave.com/news?q=${q}`,
                "_blank"
            );

            break;

        case "videos":

            window.open(
                `https://search.brave.com/videos?q=${q}`,
                "_blank"
            );

            break;

        case "shopping":

            window.open(
                `https://search.brave.com/search?q=${q}+shopping`,
                "_blank"
            );

            break;

        case "ai":

            generateSummary(query);

            break;

    }

}

function openSettings(){

    location.href =
    "settings.html";

}

/*
==================================
CUSTOM ANSWERS
==================================
*/

const customAnswers = {

    "atmos web" : {

        icon:"🌦️",

        title:"Atmos Web",

        answer:
        "Your weather made clearer.",

        description:
        "Modern weather forecasting focused on clarity, simplicity and accessibility."

    },

    "whister" : {

        icon:"🔎",

        title:"Whister Search",

        answer:
        "Search without being watched.",

        description:
        "Privacy-focused search powered by Brave."

    }

};

/*
==================================
LOAD PAGE
==================================
*/

window.addEventListener(
    "load",
    loadSearch
);

async function loadSearch(){

    if(!query) return;

    showLoading();

    await performSearch(query);

    if(
        localStorage.getItem(
            "whister_ai"
        ) === "on"
    ){

        generateSummary(query);

    }

}

/*
==================================
LOADING
==================================
*/

function showLoading(){

    resultsDiv.innerHTML = `

        <div class="result">

            <div class="result-title">

                Searching...

            </div>

            <div class="result-description">

                Fetching results.

            </div>

        </div>

    `;

}

/*
==================================
OPENAI SUMMARY
==================================
*/
async function generateSummary(query){

    const searchLower =
    query.toLowerCase().trim();

   if (

    searchLower === "download whister" ||
    searchLower === "get whister" ||
    searchLower === "install whister" ||
    searchLower === "about whister" ||
    searchLower === "whister" ||
    searchLower === "what is whister" ||
    searchLower === "whister search"

){

summaryDiv.innerHTML = `

<div class="ai-response">

    <div class="ai-header">
        ✨ Whister Assistant
    </div>

    <div class="ai-message">

        <h2>
            About Whister
        </h2>

        <p id="aiTypingText"></p>

        <div id="extraContent"></div>

    </div>

</div>

`;

    const textContainer =
    document.getElementById(
        "aiTypingText"
    );

   const introText =

"After reviewing the available information, I found multiple Whister products including Whister Search and Whister Browser. Each product is designed for privacy-conscious users, but they serve different purposes. Whister Search focuses on providing web search results using Brave Search infrastructure, while Whister Browser offers a complete web browsing experience built around privacy, performance, and user control. Below is a comparison to help determine which product best fits your needs.";

typeWriter(

    document.getElementById(
        "aiTypingText"
    ),

    introText,

    15

);

const typingDelay =
introText.length * 15;
setTimeout(()=>{

    const extraContent =
    document.getElementById(
        "extraContent"
    );

    extraContent.innerHTML = `

        <div class="ai-product">

            <div class="ai-subject">
                🔎 Whister Search
            </div>

            <p>
                Privacy-focused search powered by Brave Search.
            </p>

        </div>

        <div class="ai-product">

            <div class="ai-subject">
                🌐 Whister Browser
            </div>

            <p>
                Chromium-based web browser with privacy features.
            </p>

        </div>

        <div class="ai-conclusion">

            <h3>
                Recommendation
            </h3>

            <p>
                Choose Whister Search if you want a lightweight,
                privacy-focused search experience that can even
                be run locally.
            </p>

            <p>
                Choose Whister Browser if you're looking for a
                complete browsing experience with built-in
                privacy features and deeper integration with
                the Whister ecosystem.
            </p>

        </div>

    `;

    requestAnimationFrame(()=>{

        document
        .querySelectorAll(
            ".ai-product, .ai-conclusion"
        )
        .forEach((element,index)=>{

            setTimeout(()=>{

                element.classList.add(
                    "show"
                );

            }, index * 200);

        });

    });

}, typingDelay + 500);

return;

}

if(
    searchLower === "atmos web" ||
    searchLower === "weather by atmos" ||
    searchLower === "atmos"
){

    summaryDiv.innerHTML = `

    <div class="ai-response">

        <div class="ai-header">

            🌦 Atmos Assistant

        </div>

        <div class="ai-message">

            <h2>

                About Atmos Web

            </h2>

            <p id="aiTypingText"></p>

            <div id="extraContent"></div>

        </div>

    </div>

    `;

   const introText = `

Atmos Web is a modern weather platform designed to provide accurate forecasts, current weather information and powerful forecasting tools. Built for clarity and ease of use, Atmos Web helps users quickly access the weather information they need while maintaining a clean and accessible experience.

`;

typeWriter(
    document.getElementById(
        "aiTypingText"
    ),
    introText,
    15
);

setTimeout(()=>{

    document.getElementById(
        "extraContent"
    ).innerHTML = `

        <div class="ai-section">

            <h2 class="ai-big-heading">

                Getting Started

            </h2>

            <ol>

                <li>
                    Visit https://atmos-web.com
                </li>

                <li>
                    Enter your city or location
                </li>

                <li>
                    View current conditions
                </li>

                <li>
                    Explore the 5-day forecast
                </li>

                <li>
                    Use Atmos Web tools and widgets
                </li>

            </ol>

        </div>

    `;

},  introText.length * 15 + 500);


    return;

}
    

    try{

        const response =
        await fetch(
            "/api/ai.php",
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({
                    query
                })
            }
        );

        const data =
        await response.json();

        if(data.error){

            summaryDiv.innerHTML = `

                <h2>
                    ✨ Whister AI Summary
                </h2>

                <p>
                    AI unavailable.
                </p>

            `;

            return;

        }

        const answer =
        data.choices?.[0]
        ?.message?.content;

        summaryDiv.innerHTML = `

            <h2>
                ✨ Whister AI Summary
            </h2>

            <p>
                ${answer}
            </p>

        `;

    }

    catch(error){

        summaryDiv.innerHTML = `

            <h2>
                ✨ Whister AI Summary
            </h2>

            <p>
                AI currently unavailable.
            </p>

        `;

    }
    if(
    searchLower.startsWith(
        "weather "
    )
){

    const city =
    query.substring(8);

    summaryDiv.innerHTML = `

        <div class="weather-loading">

            🌦 Loading weather
            for ${city}...

        </div>

    `;

    loadWeather(
        city
    );

    return;

}
async function loadWeather(city){

    const response =
    await fetch(

        `https://whister-api.joshhowis2013.workers.dev/api/weather?city=${encodeURIComponent(city)}`

    );

    const data =
    await response.json();

    // render 5 day forecast

}
}

/*
==================================
BRAVE SEARCH
==================================
*/

async function performSearch(query){

    try{

        const response =
        await fetch(
            `/api/search.php?q=${encodeURIComponent(query)}`
        );

        const data =
        await response.json();

        renderResults(data);

    }

    catch(error){

        console.error(error);

        resultsDiv.innerHTML = `

            <div class="result">

                <div class="result-title">

                    Search Error

                </div>

                <div class="result-description">

                    Unable to connect
                    to Brave Search.

                </div>

            </div>

        `;

    }

}

/*
==================================
RESULTS
==================================
*/

function renderResults(data){

    const results =
    data.web?.results || [];

    console.log(
        "FULL DATA:",
        data
    );

    console.log(
        "WEB:",
        data.web
    );

    console.log(
        "RESULTS:",
        data.web?.results
    );

    console.log(
        "IS ARRAY:",
        Array.isArray(
            data.web?.results
        )
    );

    resultsDiv.innerHTML = "";

    const searchLower =
    query.toLowerCase();

    resultsDiv.innerHTML = "";

    if(customAnswers[searchLower]){

        const item =
        customAnswers[searchLower];
       
        summaryDiv.innerHTML = `

            <div class="knowledge-card">

                <div class="knowledge-icon">

                    ${item.icon}

                </div>

                <div>

                    <h2>

                        ${item.title}

                    </h2>

                    <p>

                        ${item.answer}

                    </p>

                    <small>

                        ${item.description}

                    </small>

                </div>

            </div>

        `;

    }

    resultsDiv.innerHTML += `

        <div class="result-count">

            About ${results.length}
            results

        </div>

    `;
if(
    searchLower.includes(
        "atmos web"
    )
){

    resultsDiv.innerHTML += `

        <div class="result official-result">

            <div class="result-header">

                <img
                src="logo.png"
                class="favicon">

                <div>

                    <div class="result-url">

                        atmos-web.com

                    </div>

                    <a
                    href="https://atmos-web.com"
                    target="_blank"
                    class="result-title">

                        Atmos Web - Modern Weather Forecasting

                    </a>

                </div>

            </div>

            <div class="result-description">

                Atmos Web is a modern weather platform
                providing forecasts, weather tools and
                forecasting experiences integrated with
                the Whister ecosystem.

            </div>

        </div>

    `;

}


    console.log("RESULTS VALUE:", results);
console.log("RESULTS TYPE:", typeof results);
console.log("IS ARRAY:", Array.isArray(results));

if(Array.isArray(results)){

    results.forEach(result=>{

        const card =
        document.createElement(
            "div"
        );

        card.className =
        "result";

        const favicon =
        result.profile?.img ||
        `https://www.google.com/s2/favicons?domain=${encodeURIComponent(result.url)}&sz=64`;

        card.innerHTML = `

            <div class="result-header">

                <img
                src="${favicon}"
                class="favicon">

                <div>

                    <div class="result-url">

                        ${result.url}

                    </div>

                    <a
                    href="${result.url}"
                    target="_blank"
                    class="result-title">

                        ${result.title}

                    </a>

                </div>

            </div>

            <div class="result-description">

                ${result.description || ""}

            </div>

        `;

        resultsDiv.appendChild(
            card
        );

    });

} else {

    console.error(
        "Results is not an array:",
        results
    );

}

    if(data.query?.related_queries){

        const related =
        document.createElement(
            "div"
        );

        related.className =
        "related-searches";

        related.innerHTML =
        "<h3>Related Searches</h3>";

        data.query.related_queries
        .slice(0,8)
        .forEach(item=>{

            const btn =
            document.createElement(
                "button"
            );

            btn.className =
            "related-btn";

            btn.textContent =
            item;

            btn.onclick =
            ()=>searchRelated(item);

            related.appendChild(
                btn
            );

        });

        resultsDiv.appendChild(
            related
        );

    }

}

function searchRelated(search){

    location.href =
    `search.html?q=${encodeURIComponent(search)}`;

}

/*
==================================
QUICK TOOLS
==================================
*/

function openWeather(){

    const city =
    prompt(
        "Enter city"
    );

    if(!city) return;

    location.href =
    `search.html?q=${encodeURIComponent("weather " + city)}`;

}

function openCalculator(){

    const expression =
    prompt(
        "Calculator"
    );

    if(!expression) return;

    try{

        const result =
        Function(
            `"use strict";return (${expression})`
        )();

        alert(result);

    }

    catch{

        alert(
            "Invalid calculation"
        );

    }

}

function openCurrency(){

    const value =
    prompt(
        "Example: GBP to USD"
    );

    if(!value) return;

    location.href =
    `search.html?q=${encodeURIComponent(value)}`;

}

function openTimeZone(){

    const location =
    prompt(
        "Location"
    );

    if(!location) return;

    location.href =
    `search.html?q=${encodeURIComponent("time in " + location)}`;

}