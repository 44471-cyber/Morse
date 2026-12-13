let nav = document.getElementById("nav");
let themeModal = document.getElementById("themeModal");

let THEME_LIST = [
    {name: "current"},
    {name: "holo"},
    {name: "windows98"}
];

let currentTheme = "current";

function openThemeMenu() { themeModal.showModal(); }

function closeThemeMenu() { themeModal.close(); }
