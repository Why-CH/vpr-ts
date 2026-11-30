"use strict";
var PageColor;
(function (PageColor) {
    PageColor["Blue"] = "lightblue";
    PageColor["Green"] = "lightgreen";
    PageColor["Yellow"] = "lightyellow";
})(PageColor || (PageColor = {}));
const userName = "Аліно";
const userAge = 22;
function createGreeting(name, age, hobby, experience) {
    const cleanHobby = hobby.trim() || "невідоме хобі";
    let experienceComment = "";
    if (experience > 5) {
        experienceComment = `Вау, ти справжній експерт у ${cleanHobby}!`;
    }
    else if (experience >= 1 && experience <= 5) {
        experienceComment = `Чудово, ти вже маєш досвід у ${cleanHobby}.`;
    }
    else {
        experienceComment = "Все попереду! Починати нове хобі — це цікаво.";
    }
    return `Привіт, ${name}! Тобі ${age} роки. Твоє хобі — ${cleanHobby}. ${experienceComment}`;
}
const runBtn = document.getElementById("runBtn");
const colorSelect = document.getElementById("colorSelect");
const hobbyInput = document.getElementById("hobbyInput");
const expInput = document.getElementById("expInput");
const resultDiv = document.getElementById("result");
runBtn.addEventListener("click", () => {
    const hobbyValue = hobbyInput.value;
    const expValue = Number(expInput.value);
    const greetingMessage = createGreeting(userName, userAge, hobbyValue, expValue);
    resultDiv.innerHTML = "";
    const greetingParagraph = document.createElement("p");
    greetingParagraph.textContent = greetingMessage;
    resultDiv.appendChild(greetingParagraph);
    const listTitle = document.createElement("p");
    listTitle.innerHTML = "<strong>Доступні кольори з Enum:</strong>";
    resultDiv.appendChild(listTitle);
    const ul = document.createElement("ul");
    for (const colorValue of Object.values(PageColor)) {
        const li = document.createElement("li");
        li.textContent = colorValue;
        ul.appendChild(li);
    }
    resultDiv.appendChild(ul);
    const selectedColor = colorSelect.value;
    document.body.style.backgroundColor = selectedColor;
});
