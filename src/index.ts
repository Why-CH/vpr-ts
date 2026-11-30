enum PageColor {
  Blue = "lightblue",
  Green = "lightgreen",
  Yellow = "lightyellow",
}

const userName: string = "Аліно";
const userAge: number = 22;

function createGreeting(
  name: string,
  age: number,
  hobby: string,
  experience: number,
): string {
  const cleanHobby = hobby.trim() || "невідоме хобі";
  let experienceComment: string = "";

  if (experience > 5) {
    experienceComment = `Вау, ти справжній експерт у ${cleanHobby}!`;
  } else if (experience >= 1 && experience <= 5) {
    experienceComment = `Чудово, ти вже маєш досвід у ${cleanHobby}.`;
  } else {
    experienceComment = "Все попереду! Починати нове хобі — це цікаво.";
  }

  return `Привіт, ${name}! Тобі ${age} роки. Твоє хобі — ${cleanHobby}. ${experienceComment}`;
}

const runBtn = document.getElementById("runBtn") as HTMLButtonElement;
const colorSelect = document.getElementById("colorSelect") as HTMLSelectElement;
const hobbyInput = document.getElementById("hobbyInput") as HTMLInputElement;
const expInput = document.getElementById("expInput") as HTMLInputElement;
const resultDiv = document.getElementById("result") as HTMLDivElement;

runBtn.addEventListener("click", () => {
  const hobbyValue: string = hobbyInput.value;
  const expValue: number = Number(expInput.value);

  const greetingMessage: string = createGreeting(
    userName,
    userAge,
    hobbyValue,
    expValue,
  );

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

  const selectedColor = colorSelect.value as PageColor;
  document.body.style.backgroundColor = selectedColor;
});
