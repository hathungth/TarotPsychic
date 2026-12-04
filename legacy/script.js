const cards = [
  // ===== Major Arcana (0–21) =====
  { name: "The Fool", img: "images/0_fool.jpg" },
  { name: "The Magician", img: "images/1_magician.jpg" },
  { name: "The High Priestess", img: "images/2_highpriestess.jpg" },
  { name: "The Empress", img: "images/3_empress.jpg" },
  { name: "The Emperor", img: "images/4_emperor.jpg" },
  { name: "The Hierophant", img: "images/5_hierophant.jpg" },
  { name: "The Lovers", img: "images/6_lovers.jpg" },
  { name: "The Chariot", img: "images/7_chariot.jpg" },
  { name: "Strength", img: "images/8_strength.jpg" },
  { name: "The Hermit", img: "images/9_hermit.jpg" },
  { name: "Wheel of Fortune", img: "images/10_wheel.jpg" },
  { name: "Justice", img: "images/11_justice.jpg" },
  { name: "The Hanged Man", img: "images/12_hangedman.jpg" },
  { name: "Death", img: "images/13_death.jpg" },
  { name: "Temperance", img: "images/14_temperance.jpg" },
  { name: "The Devil", img: "images/15_devil.jpg" },
  { name: "The Tower", img: "images/16_tower.jpg" },
  { name: "The Star", img: "images/17_star.jpg" },
  { name: "The Moon", img: "images/18_moon.jpg" },
  { name: "The Sun", img: "images/19_sun.jpg" },
  { name: "Judgement", img: "images/20_judgement.jpg" },
  { name: "The World", img: "images/21_world.jpg" },

  // ===== Minor Arcana - Wands =====
  { name: "Ace of Wands", img: "images/WandsAce.jpg" },
  { name: "Two of Wands", img: "images/Wands02.jpg" },
  { name: "Three of Wands", img: "images/Wands03.jpg" },
  { name: "Four of Wands", img: "images/Wands04.jpg" },
  { name: "Five of Wands", img: "images/Wands05.jpg" },
  { name: "Six of Wands", img: "images/Wands06.jpg" },
  { name: "Seven of Wands", img: "images/Wands07.jpg" },
  { name: "Eight of Wands", img: "images/Wands08.jpg" },
  { name: "Nine of Wands", img: "images/Wands09.jpg" },
  { name: "Ten of Wands", img: "images/Wands10.jpg" },
  { name: "Page of Wands", img: "images/WandsPage.jpg" },
  { name: "Knight of Wands", img: "images/WandsKnight.jpg" },
  { name: "Queen of Wands", img: "images/WandsQueen.jpg" },
  { name: "King of Wands", img: "images/WandsKing.jpg" },

  // ===== Minor Arcana - Cups =====
  { name: "Ace of Cups", img: "images/CupsAce.jpg" },
  { name: "Two of Cups", img: "images/Cups02.jpg" },
  { name: "Three of Cups", img: "images/Cups03.jpg" },
  { name: "Four of Cups", img: "images/Cups04.jpg" },
  { name: "Five of Cups", img: "images/Cups05.jpg" },
  { name: "Six of Cups", img: "images/Cups06.jpg" },
  { name: "Seven of Cups", img: "images/Cups07.jpg" },
  { name: "Eight of Cups", img: "images/Cups08.jpg" },
  { name: "Nine of Cups", img: "images/Cups09.jpg" },
  { name: "Ten of Cups", img: "images/Cups10.jpg" },
  { name: "Page of Cups", img: "images/CupsPage.jpg" },
  { name: "Knight of Cups", img: "images/CupsKnight.jpg" },
  { name: "Queen of Cups", img: "images/CupsQueen.jpg" },
  { name: "King of Cups", img: "images/CupsKing.jpg" },

  // ===== Minor Arcana - Swords =====
  { name: "Ace of Swords", img: "images/SwordsAce.jpg" },
  { name: "Two of Swords", img: "images/Swords02.jpg" },
  { name: "Three of Swords", img: "images/Swords03.jpg" },
  { name: "Four of Swords", img: "images/Swords04.jpg" },
  { name: "Five of Swords", img: "images/Swords05.jpg" },
  { name: "Six of Swords", img: "images/Swords06.jpg" },
  { name: "Seven of Swords", img: "images/Swords07.jpg" },
  { name: "Eight of Swords", img: "images/Swords08.jpg" },
  { name: "Nine of Swords", img: "images/Swords09.jpg" },
  { name: "Ten of Swords", img: "images/Swords10.jpg" },
  { name: "Page of Swords", img: "images/SwordsPage.jpg" },
  { name: "Knight of Swords", img: "images/SwordsKnight.jpg" },
  { name: "Queen of Swords", img: "images/SwordsQueen.jpg" },
  { name: "King of Swords", img: "images/SwordsKing.jpg" },

  // ===== Minor Arcana - Pentacles =====
  { name: "Ace of Pentacles", img: "images/PentsAce.jpg" },
  { name: "Two of Pentacles", img: "images/Pents02.jpg" },
  { name: "Three of Pentacles", img: "images/Pents03.jpg" },
  { name: "Four of Pentacles", img: "images/Pents04.jpg" },
  { name: "Five of Pentacles", img: "images/Pents05.jpg" },
  { name: "Six of Pentacles", img: "images/Pents06.jpg" },
  { name: "Seven of Pentacles", img: "images/Pents07.jpg" },
  { name: "Eight of Pentacles", img: "images/Pents08.jpg" },
  { name: "Nine of Pentacles", img: "images/Pents09.jpg" },
  { name: "Ten of Pentacles", img: "images/Pents10.jpg" },
  { name: "Page of Pentacles", img: "images/PentsPage.jpg" },
  { name: "Knight of Pentacles", img: "images/PentsKnight.jpg" },
  { name: "Queen of Pentacles", img: "images/PentsQueen.jpg" },
  { name: "King of Pentacles", img: "images/PentsKing.jpg" },
];

const CARD_W = 100;
const CARD_H = 160;
let pickedCards = [];
let deck = [];

// lấy số lá cần chọn (mặc định 3)
function getMaxPick() {
  return parseInt(localStorage.getItem("tarot_count") || "3", 10);
}

// shuffle mảng
function shuffleDeck(cards) {
  const arr = [...cards];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function dealDeck() {
  const container = document.getElementById("cardContainer");
  const total = cards.length; // cards phải khai báo trong cards.js
  deck = shuffleDeck(cards);
  pickedCards = [];

  container.innerHTML = "";
  document.getElementById("toResult").style.display = "none";
  document.getElementById(
    "status"
  ).textContent = `Pick ${getMaxPick()} card(s).`;

  const overlapX = 8;
  const containerW =
    container.clientWidth || Math.min(window.innerWidth * 0.9, 1000);

  // tính tổng chiều rộng thực tế của dãy bài
  const totalWidth = CARD_W + overlapX * (total - 1);
  const startLeft = (containerW - totalWidth) / 2; // căn giữa
  const top = (container.clientHeight || 320) / 2 - CARD_H / 2;

  for (let i = 0; i < total; i++) {
    const cardEl = document.createElement("div");
    cardEl.className = "card";
    cardEl.dataset.index = i;

    cardEl.style.left = `${startLeft + i * overlapX}px`;
    cardEl.style.top = `${top}px`;
    cardEl.style.transform = `rotate(${(Math.random() - 0.5) * 6}deg)`;
    cardEl.style.width = CARD_W + "px";
    cardEl.style.height = CARD_H + "px";

    cardEl.addEventListener("click", () => pickCard(cardEl));
    container.appendChild(cardEl);
  }
}

function pickCard(cardEl) {
  const idx = parseInt(cardEl.dataset.index, 10);
  const maxPick = getMaxPick();

  if (pickedCards.find((c) => c.index === idx)) return;
  if (pickedCards.length >= maxPick) return;

  const card = deck[idx];
  const isReversed = Math.random() < 0.5;

  pickedCards.push({ ...card, isReversed, index: idx });

  const order = pickedCards.length - 1;
  const totalWidth = (CARD_W + 20) * maxPick;
  const baseLeft = Math.max(
    10,
    (cardEl.parentElement.clientWidth - totalWidth) / 2
  );
  const targetLeft = baseLeft + order * (CARD_W + 20);
  const targetTop = 20;

  // set vị trí cho lá vừa pick
  cardEl.style.position = "absolute";
  cardEl.style.zIndex = 1000 + order;
  cardEl.style.left = `${targetLeft}px`;
  cardEl.style.top = `${targetTop}px`;
  cardEl.style.width = CARD_W + "px";
  cardEl.style.height = CARD_H + 40 + "px"; // trống cho tên
  cardEl.style.background = "none";
  cardEl.style.transform = "rotate(0deg)";
  cardEl.style.overflow = "visible";
  cardEl.style.transition = "all 0.5s";

  // wrapper lá bài
  let wrapper = cardEl.querySelector(".card-wrapper");
  if (!wrapper) {
    wrapper = document.createElement("div");
    wrapper.className = "card-wrapper";
    wrapper.style.width = "100%";
    wrapper.style.height = CARD_H + "px";
    wrapper.style.transition = "transform 0.5s";
    wrapper.style.backgroundImage = `url("${card.img}")`;
    wrapper.style.backgroundSize = "contain";
    wrapper.style.backgroundPosition = "center";
    wrapper.style.backgroundRepeat = "no-repeat";
    wrapper.style.borderRadius = "6px";
    wrapper.style.display = "block";

    cardEl.innerHTML = "";
    cardEl.appendChild(wrapper);
  }
  wrapper.style.transform = isReversed ? "rotate(180deg)" : "rotate(0deg)";

  // tên lá bài
  let nameEl = cardEl.querySelector(".card-name");
  if (!nameEl) {
    nameEl = document.createElement("div");
    nameEl.className = "card-name";
    cardEl.appendChild(nameEl);

    nameEl.style.position = "absolute";
    nameEl.style.bottom = "-28px"; // cách lá bài
    nameEl.style.left = "50%";
    nameEl.style.transform = "translateX(-50%)";
    nameEl.style.textAlign = "center";
    nameEl.style.color = "#fff";
    nameEl.style.fontFamily = "'Georgia', sans-serif";
    nameEl.style.fontSize = "14px";
    nameEl.style.padding = "2px 4px";
    nameEl.style.borderRadius = "4px";
    nameEl.style.lineHeight = "1.2";
    nameEl.style.whiteSpace = "pre"; // giữ xuống dòng
  }

  nameEl.textContent = isReversed ? `${card.name}\n(reversed)` : card.name;

  // ===== đẩy các lá chưa pick ra khỏi khung pick =====
  document.querySelectorAll("#cardContainer .card").forEach((el) => {
    const elIdx = parseInt(el.dataset.index, 10);
    if (elIdx !== idx && !pickedCards.find((c) => c.index === elIdx)) {
      el.style.transition = "all 0.5s";
      const safeTop = targetTop + CARD_H + 150; // cách khung pick
      if (parseInt(el.style.top) < safeTop) {
        el.style.top = safeTop + "px";
      }
    }
  });

  // gom các lá còn lại nếu đủ số pick
  if (pickedCards.length === maxPick) {
    document.getElementById("status").textContent =
      "You have drawn all your cards.";
    localStorage.setItem("tarot_chosen", JSON.stringify(pickedCards));
    document.getElementById("toResult").style.display = "inline-block";

    document.querySelectorAll("#cardContainer .card").forEach((el) => {
      const elIdx = parseInt(el.dataset.index, 10);
      if (!pickedCards.find((c) => c.index === elIdx)) {
        el.classList.add("unselected");
        el.addEventListener("transitionend", () => el.remove());
      }
    });
  }
}

function disableRemaining() {
  document.querySelectorAll("#cardContainer .card").forEach((el) => {
    if (!pickedCards.find((c) => c.index === parseInt(el.dataset.index, 10))) {
      el.style.pointerEvents = "none";
      el.style.opacity = "0.3";
    }
  });
}

// gắn nút
document.getElementById("dealBtn").addEventListener("click", dealDeck);
document.getElementById("toResult").addEventListener("click", () => {
  window.location.href = "result.html";
});
