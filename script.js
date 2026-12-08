const titl = document.querySelector(".title");
console.log(titl);
titl.textContent = "Profil de Billy ";
const avatar = document.querySelector(".avatar")
avatar.src = " https://placecats.com/201/200";
avatar.alt = " Billy, un chat roux";
const presentation = document.querySelector(".bio");
presentation.textContent = "Djoulio, j'ai 18ans";
const skill = document.querySelectorAll("skills li");

skill.forEach(present => {
     present.classList.add("highlight");
    });

const newStyle = document.querySelector("h1");
newStyle.style.color = "steelblue"
newStyle.style.textAlign = "center"
