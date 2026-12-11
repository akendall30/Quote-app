/******************************
    Quote Array
********************************/

let quotes = [
    {
        quote:'With the new day comes new strength and new thoughts', source: 'Eleanor Roosevelt', citaion:'White House', year: 1936
    },
    {
        quote:'The only impossible journey is the one you never begin', source: 'Tony Robbins', citation:'Journey', year: 1986
    },
    {
        quote:'You dont have to see the whole staircase, just take the first step', source: 'Martin Luther King Jr.', citation:'Staircase', year: 1967
    },
    {
        quote:'Failure will never overtake me if my determination to succeed is strong enough', source: 'Og Mandino', citation:'Success', year: 1968
    },
    {
        quote:'The happiness of your life depends on the quality of your thoughts', source: 'Marcus Aurelius', citation:'Mind', year: 170 
    },
    {
        quote:'You not only get where youre going through the tough times, you get tough through the tough times', source: 'William Ellery', citation:'Suffering', year: 1938
    },
    {
        quote:'Every day may not be good... but there is something good in every day', source:'Alice Morse Earl', citation:'Mindset', year: 1890
    },
];

/*****************************
    getRandomQuote Function
******************************/

    function getRandomQuote () {
        let randomNum = Math.floor (Math.random()*quotes.length);
        let randomQuote = quotes[randomNum];
        return randomQuote;
    }

/*****************************
    printQuote Function
******************************/

function printQuote () {
    let randomQuote = getRandomQuote();
    let quoteBox = document.getElementById("quote-box");
    let html = `<p class="quote"> ${randomQuote.quote}</p>
             <p> class="source">${randomQuote.source}
             <span class="citation" ${randomQuote.citation}</span
               `;
    if(randomQuote.year != 'unknown'){
        html += `<span class="year"> ${randomQuote.year}</span>`;
    }
    html += `</p>`;
    quoteBox.innerHTML = html;
    return document.body.style.backgroundColor=getColor();
}

// Create random Color backrounds on each click

    function getColor(){
        let r = Math.floor(Math.random()*256);
        let g = Math.floor(Math.random()*256);
        let b = Math.floor(Math.random()*256);

        let rgbColor =`rgb(${r}, ${g}, ${b})`
        return (rgbColor);
    }

// Create automatic timer for every 5 secs

    let timer = setInterval(printQuote, 5000);


document.getElementById('load-quote').addEventListener("click", printQuote, false);