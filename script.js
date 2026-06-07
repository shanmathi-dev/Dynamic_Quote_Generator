
const quotes = [

    "The only way to do great work is to love what you do. - Steve Jobs",

    "Success is not the key to happiness. Happiness is the key to success. - Albert Schweitzer",

    "Believe you can and you're halfway there. - Theodore Roosevelt",

    "Don't watch the clock; do what it does. Keep going. - Sam Levenson",

    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",

    "The best way to predict the future is to create it. - Peter Drucker",

    "Your time is limited, so don't waste it living someone else's life. - Steve Jobs",

    "The only limit to our realization of tomorrow will be our doubts of today. - Franklin D. Roosevelt",

    "The harder you work for something, the greater you'll feel when you achieve it. - Unknown",

    "Don't be afraid to give up the good to go for the great. - John D. Rockefeller",

    "Success is not in what you have, but who you are. - Bo Bennett",

    "The only place where success comes before work is in the dictionary. - Vidal Sassoon",

    "Success is not about how much money you make, but about the difference you make in people's lives. - Michelle Obama",

    "The secret of success is to do the common thing uncommonly well. - John D. Rockefeller Jr.",

    "Success is not the absence of failure; it's the persistence through failure. - Aisha Tyler",

    "The road to success and the road to failure are almost exactly the same. - Colin R. Davis",

    "Success is not final, failure is not fatal: It is the courage to continue that counts. - Winston Churchill",

    "Success is not about being the best. It's about always getting better. - Behance Team",

    "The only way to achieve the impossible is to believe it is possible. - Charles Kingsleigh",
];


function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").textContent = quotes[randomIndex];
}

document.getElementById("generate-btn").addEventListener("click", generateQuote);


