let titlePage = document.querySelector("title");
let langModal = document.getElementById("langModal");
let container = document.querySelector(".container");
let btnContainer = document.querySelector(".btnContainer");
let close = document.querySelectorAll("#close");
let chooseLang = document.getElementById("chooseLang");
let chooseTheme = document.getElementById("chooseTheme");

let TRANSLATIONS = {
    en: {
        title: "Morse Code Translator",
        input: "Input",
        inputPlace: "Type text here.",
        output: "Output",
        outputPlace: "Anything you type will be converted.",
        transBtn: "Translate",
        resetBtn: "Reset",
        helpBtn: "Help",
        langBtn: "Languages",
        themeBtn: "Themes",
        langTitle: "Choose a Language",
        themeTitle: "Choose a Theme",
        closeBtn: "Close"
    },
    pt: {
        title: "Tradutor de Código Morse",
        input: "Entrada",
        inputPlace: "Escreva um texto aqui.",
        output: "Saída",
        outputPlace: "Tudo que escreveres será convertido.",
        transBtn: "Traduzir",
        resetBtn: "Resetar",
        helpBtn: "Ajuda",
        langBtn: "Idiomas",
        themeBtn: "Temas",
        langTitle: "Escolha um Idioma",
        themeTitle: "Escolha um Tema",
        closeBtn: "Fechar"
    }
};

let LANG_LIST = [
    {code: "en", name: "English"},
    {code: "pt", name: "Português"}
];

let currentLang = "en";

function buildLangMenuItems() {
    let languages = document.querySelector(".languages");

    if (!languages) return;

    languages.innerHTML = LANG_LIST.map(l => `
        <button id="${l.code}"
            onclick="selectLang('${l.code}')">
            <p>${l.name}</p>
        </button>
    `).join("");
}

document.addEventListener("keydown", function(event) {
    if (event.target.matches(".input") && event.key === "Enter") {
        event.preventDefault();

        reset.style.display === "inline-block" ? resetBtn() : translateBtn();
    }
});

function applyLang(code) {
    currentLang = code;
    let t = TRANSLATIONS[currentLang];

    title.innerHTML = t.title;
    titlePage.innerHTML = t.title;
    chooseLang.innerHTML = t.langTitle;
    chooseTheme.innerHTML = t.themeTitle;

    container.innerHTML = `
        <h2>${t.input}</h2>
        <input class="input" placeholder="${t.inputPlace}" required>
        <h2>${t.output}</h2>
        <input class="output" placeholder="${t.outputPlace}" readonly>
    `;

    btnContainer.innerHTML = `
        <button id="translate" onclick="translateBtn()">${t.transBtn}</button>
        <button id="reset" style="display:none;" onclick="resetBtn()">${t.resetBtn}</button>
        <button id="help" onclick="helpBtn()">${t.helpBtn}</button>
        <button id="lang" onclick="openLangMenu()">${t.langBtn}</button>
        <button id="theme" onclick="openThemeMenu()">${t.themeBtn}</button>
    `;

    close.forEach(btn => btn.textContent = t.closeBtn);

    input = document.querySelector(".input");
    output = document.querySelector(".output");
    translate = document.getElementById("translate");
    reset = document.getElementById("reset");
}

function selectLang(code) { applyLang(code); }

buildLangMenuItems();

function openLangMenu() { langModal.showModal(); }

function closeLangBtn() { langModal.close(); }
