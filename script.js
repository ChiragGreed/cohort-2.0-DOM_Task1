let card = document.querySelector("#card");
let button = document.querySelector("button");
let symbol = document.querySelectorAll(".card_name");
let main_symbol = document.querySelector("#card_face_cont");
let main = document.querySelector("main");
let card_name = document.querySelector("#card_name");

let deck = [
    {
        color: "crimson",
        symbol: "icons/spade.png",
        bgcolor: "rgb(10, 14, 26)",
        card_name: "Spade"
    },
    {
        color: "#D4B6A6",
        symbol: "icons/diamond.png",
        bgcolor: "#680809",
        card_name: "Diamond"
    },
    {
        color: "#3085a6ff",
        symbol: "icons/poker.png",
        bgcolor: "#302e2eff",
        card_name: "Club"
    },
    {
        color: "#a42fc4ff",
        symbol: "icons/heart.png",
        bgcolor: "#46393aff",
        card_name: "Heart"
    }
]

button.addEventListener("click", () => {
    let i = Math.floor(Math.random() * deck.length);
    card.style.backgroundColor = deck[i].color;
    symbol[0].innerHTML = `<h1>A</h1><img src="${deck[i].symbol}">`;
    symbol[1].innerHTML = `<h1>A</h1><img src="${deck[i].symbol}">`;
    main_symbol.innerHTML = `<img id="card_face" src="${deck[i].symbol}">`;
    main.style.backgroundColor = deck[i].bgcolor;
    card_name.innerHTML = deck[i].card_name;
})