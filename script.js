// ===== CHANGE THESE =====
const correctPassword = "1023";
const weddingDate = new Date("2021-02-17");
const loveLetter = `
oii pondatti,nee expect panniyanu thrla
but enakku pannanum thonichu 
nee enakku kedacha varam d,nee illama
ennala oru second koda irukka mudiyathu
annaikki 2 days travel pannathu ennala 
marakkave mudiyathu d,athu mathiri 
ellam time um nee an pakkathualye irukkanum nu thonthu
 you are always my wife..
 love u so much d pondatti
 ummaaaaaaaaaaaaaaaaa
 an kodave iru d eppothum❤️
`;

// Unlock Screen
function unlock() {
  const input = document.getElementById("passwordInput").value;
  if (input === correctPassword) {
    document.getElementById("lockScreen").style.display = "none";
    document.getElementById("mainContent").classList.remove("hidden");
  } else {
    alert("Wrong password ❤️");
  }
}

// Accurate Marriage Timer
function updateTimer() {
  const now = new Date();
  let years = now.getFullYear() - weddingDate.getFullYear();
  let months = now.getMonth() - weddingDate.getMonth();
  let days = now.getDate() - weddingDate.getDate();

  if (days < 0) {
    months--;
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  document.getElementById("loveTimer").innerText =
    `${years} Years ${months} Months ${days} Days ❤️`;
}

setInterval(updateTimer, 1000);
updateTimer();

// Typing Effect
function typeLetter() {
  const element = document.getElementById("typedText");
  element.innerHTML = "";
  let i = 0;

  const interval = setInterval(() => {
    element.innerHTML += loveLetter.charAt(i);
    i++;
    if (i >= loveLetter.length) clearInterval(interval);
  }, 40);
}

// Smooth Slideshow
const images = [
  "images/1000445121.webp",
  "images/1000452429.jpg",
  "images/1000452430.jpg"
];

let index = 0;
setInterval(() => {
  const img = document.getElementById("slideImage");
  img.style.opacity = 0;
  setTimeout(() => {
    index = (index + 1) % images.length;
    img.src = images[index];
    img.style.opacity = 1;
  }, 500);
}, 4000);

// Floating Hearts
function createHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 15 + 15 + "px";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
  }, 400);
}

// Fireworks Burst
function fireworks() {
  for (let i = 0; i < 25; i++) {
    const spark = document.createElement("div");
    spark.classList.add("heart");
    spark.innerHTML = "💖";
    spark.style.left = Math.random() * 100 + "vw";
    spark.style.fontSize = "25px";
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 3000);
  }
}

// Start Experience
function startExperience() {
  document.getElementById("bgMusic").play();
  typeLetter();
  createHearts();
  fireworks();
}
