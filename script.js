const images = [
  "pic1.jpg",
  "pic2.jpg"
];

let bgIndex = 0;

function changeBG() {
  document.body.style.backgroundImage = url('${images[bgIndex]}');
  bgIndex = (bgIndex + 1) % images.length;
}

setInterval(changeBG, 4000);
changeBG();
const PASSWORD = "061024"

function checkPassword() {
    const input = document.getElementById("passInput").value;
    const error = document.getElementById("error");

    if (input === PASSWORD) {
        showLetter();
        document.getElementById("bgmusic").play();
        error.innerText = "";
    } else {
        error.innerText = "DI NAMAN NATIN MONTHSARY YAN AH!!";
    }
}

function showLetter() {
    const letterBox = document.getElementById("letter");
    letterBox.style.display = "block";

    letterBox.innerText =
`My Valentine,

Put your full letter here.

Make it sweet, honest, and from the heart.

Happy Valentine’s Day ❤️`;
}