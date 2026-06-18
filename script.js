const lines = [
  "😂 Ayy Rosssiiii🌷… you didn’t even have to try huh 😏",
  "",
  "Okay okay… listen seriously for a second 👀",
  "",
  "You started as just my bestie...",
  "but now you’re that one person I randomly think about and smile 😌",
  "",
  "We fight, we roast each other non-stop,",
  "we act like complete idiots 😂…",
  "",
  "but still… you became my favorite person ❤️",
  "",
  "I don’t know what this is exactly…",
  "but I know one thing 😏",
  "",
  "I want “us” to be even better… stronger… closer 💛",
  "",
  "And don’t get too emotional okay 😜",
  "you still owe me food 🍔😂",
  "",
  "PS: If you're smiling right now… I win 😏",
  "",
  "– From your favorite human 💫"
];

function typeLines(element, lines, speed) {
  let lineIndex = 0;

  function typeLine() {
    if (lineIndex < lines.length) {
      let line = lines[lineIndex];
      let charIndex = 0;

      function typeChar() {
        if (charIndex < line.length) {
          element.innerHTML += line.charAt(charIndex);
          charIndex++;
          setTimeout(typeChar, speed);
        } else {
          element.innerHTML += "\n";
          lineIndex++;
          setTimeout(typeLine, 400);
        }
      }

      typeChar();
    } else {
      document.getElementById("heart").style.display = "block";
    }
  }

  typeLine();
}

function checkCode() {
  const userCode = document.getElementById("code").value;

  if (userCode === "Saiiiicooo") {
    document.getElementById("message").innerHTML = "";
    typeLines(document.getElementById("message"), lines, 35);

    document.getElementById("bgMusic").play();
  } else {
    alert("Wrong password Rosssiiii🌷 😏");
  }
}