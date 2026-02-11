const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const letter = document.querySelector(".letter-box");
const music = document.getElementById("music");
const typingText = document.getElementById("typingText");

/* ================= MESSAGE ================= */

const message = `
Mình mới quen nhau chưa lâu, nhưng anh tiếc lắm vì không thể ở bên em
trong Valentine này 💖

Bé đợi anh nha, mai mốt gặp lại anh sẽ dắt bé đi chơi thật nhiều ❤️

Giờ thì ra lấy nước anh đặt cho bé đi nè 😘
`;

/* ================= TYPING ================= */

let index = 0;
let started = false;

function startTyping() {

  if (started) return;
  started = true;

  typingText.innerHTML = "";
  index = 0;

  function type() {

    if (index < message.length) {

      if (message[index] === "\n") {
        typingText.innerHTML += "<br>";
      } else {
        typingText.innerHTML += message[index];
      }

      index++;

      setTimeout(type, 40); // speed
    }
  }

  type();
}

/* ================= LETTER ================= */

openBtn.onclick = () => {
  letter.style.display = "block";
  startTyping();
};

closeBtn.onclick = () => {
  letter.style.display = "none";
};

/* ================= MUSIC ================= */

function playMusic() {

  music.volume = 0.5;

  music.play().then(() => {
    document.removeEventListener("click", playMusic);
  }).catch(() => {});
}

document.addEventListener("click", playMusic);

/* ================= HEARTS ================= */

function createHeart() {

  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 25 + 15 + "px";
  heart.style.animationDuration =
    Math.random() * 2 + 2 + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 3000);
}

setInterval(createHeart, 150);
