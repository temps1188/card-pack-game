window.addEventListener("DOMContentLoaded", () => {
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
modal.addEventListener("click", () => {
  modal.classList.add("hidden");
});
const openSound = document.getElementById("openSound");
const ssrSound  = document.getElementById("ssrSound");

  const cards = [
  // ===== N（30枚）=====
  { id: 1,  name: "センセイ", rarity: "N", img: "assets/cards/001.JPG" },
  { id: 2,  name: "号外", rarity: "N", img: "assets/cards/002.JPG" },
  { id: 3,  name: "倒立タヌキ", rarity: "N", img: "assets/cards/003.JPG" },
  { id: 4,  name: "みかんもらった", rarity: "N", img: "assets/cards/004.JPG" },
  { id: 5,  name: "お化けが来ました", rarity: "N", img: "assets/cards/005.JPG" },
  { id: 6,  name: "ガンバサポーター", rarity: "N", img: "assets/cards/006.JPG" },
  { id: 7,  name: "ガンバサポーター2", rarity: "N", img: "assets/cards/007.JPG" },
  { id: 8,  name: "くたびれモカ", rarity: "N", img: "assets/cards/008.JPG" },
  { id: 9,  name: "アザラシ", rarity: "N", img: "assets/cards/009.JPG" },
  { id: 10, name: "お年玉もらったモカ", rarity: "N", img: "assets/cards/010.JPG" },
  { id: 11, name: "3歳モカ", rarity: "N", img: "assets/cards/011.JPG" },
  { id: 12, name: "ラオウの馬", rarity: "N", img: "assets/cards/012.JPG" },
  { id: 13, name: "こたつモカ", rarity: "N", img: "assets/cards/013.JPG" },
  { id: 14, name: "お祝い", rarity: "N", img: "assets/cards/014.JPG" },
  { id: 15, name: "寝ころび", rarity: "N", img: "assets/cards/015.JPG" },
  { id: 16, name: "バウンサー", rarity: "N", img: "assets/cards/016.JPG" },
  { id: 17, name: "ねみー", rarity: "N", img: "assets/cards/017.JPG" },
  { id: 18, name: "横顔", rarity: "N", img: "assets/cards/018.JPG" },
  { id: 19, name: "紅葉", rarity: "N", img: "assets/cards/019.JPG" },
  { id: 20, name: "山登り", rarity: "N", img: "assets/cards/020.JPG" },
  { id: 21, name: "謎オブジェ", rarity: "N", img: "assets/cards/021.JPG" },
  { id: 22, name: "動物に囲まれた", rarity: "N", img: "assets/cards/022.JPG" },
  { id: 23, name: "クリプレ", rarity: "N", img: "assets/cards/023.JPG" },
  { id: 24, name: "かわいい茉", rarity: "N", img: "assets/cards/024.JPG" },
  { id: 25, name: "カフェ飯", rarity: "N", img: "assets/cards/025.JPG" },
  { id: 26, name: "ダイソー茉", rarity: "N", img: "assets/cards/026.JPG" },
  { id: 27, name: "うにゃー", rarity: "N", img: "assets/cards/027.JPG" },
  { id: 28, name: "巨大化", rarity: "N", img: "assets/cards/028.JPG" },
  { id: 29, name: "斜め茉", rarity: "N", img: "assets/cards/029.JPG" },
  { id: 30, name: "クリスマス茉", rarity: "N", img: "assets/cards/030.JPG" },

  // ===== R（12枚）=====
  { id: 31, name: "ぶんぶんぶん", rarity: "R", img: "assets/cards/031.JPG" },
  { id: 32, name: "スパイスカレー食べたい", rarity: "R", img: "assets/cards/032.JPG" },
  { id: 33, name: "タコスうまかった", rarity: "R", img: "assets/cards/033.JPG" },
  { id: 34, name: "寝ころび茉2", rarity: "R", img: "assets/cards/034.JPG" },
  { id: 35, name: "なめるな茉", rarity: "R", img: "assets/cards/035.JPG" },
  { id: 36, name: "君の名は", rarity: "R", img: "assets/cards/036.JPG" },
  { id: 37, name: "お宮参り", rarity: "R", img: "assets/cards/037.JPG" },
  { id: 38, name: "渋い", rarity: "R", img: "assets/cards/038.JPG" },
  { id: 39, name: "お食い初め", rarity: "R", img: "assets/cards/039.JPG" },
  { id: 40, name: "3ヵ月", rarity: "R", img: "assets/cards/040.JPG" },
  { id: 41, name: "ペンギン体操", rarity: "R", img: "assets/cards/041.JPG" },
  { id: 42, name: "手を食べられました", rarity: "R", img: "assets/cards/042.JPG" },

  // ===== SR（6枚）=====
  { id: 43, name: "生まれたて", rarity: "SR", img: "assets/cards/043.JPG" },
  { id: 44, name: "生後15日", rarity: "SR", img: "assets/cards/044.JPG" },
  { id: 45, name: "ぷっきゅー", rarity: "SR", img: "assets/cards/045.JPG" },
  { id: 46, name: "生後1カ月", rarity: "SR", img: "assets/cards/046.JPG" },
  { id: 47, name: "ピカチュウパイセンと", rarity: "SR", img: "assets/cards/047.JPG" },
  { id: 48, name: "生後100日", rarity: "SR", img: "assets/cards/048.JPG" },

  // ===== SSR（2枚）=====
  { id: 49, name: "最高の笑顔と共に", rarity: "SSR", img: "assets/cards/049.JPG" },
  { id: 50, name: "茉莉神", rarity: "SSR", img: "assets/cards/050.JPG" },
];
  function drawCard() {
  const r = Math.random();
  let rarity;

  if (r < 0.05) rarity = "SSR";      // 5%
  else if (r < 0.15) rarity = "SR";  // 10%
  else if (r < 0.35) rarity = "R";   // 20%
  else rarity = "N";                 // 65%

  const pool = cards.filter(c => c.rarity === rarity);
  return pool[Math.floor(Math.random() * pool.length)];
}
  function loadCollection() {
    return JSON.parse(localStorage.getItem("collection") || "{}");
  }

  function saveCollection(col) {
    localStorage.setItem("collection", JSON.stringify(col));
  }

  function addToCollection(card) {
    const col = loadCollection();
    col[card.id] = (col[card.id] || 0) + 1;
    saveCollection(col);
  }

  const drawBtn = document.getElementById("drawBtn");
  const result = document.getElementById("result");

 const pack = document.getElementById("pack");

pack.addEventListener("click", () => {
  result.innerHTML = "";

  // 🔊 開封音
  openSound.currentTime = 0;
  openSound.play();

  pack.classList.add("opening");

  setTimeout(() => {
    pack.classList.remove("opening");

    const card = drawCard();
    addToCollection(card);

    result.innerHTML = `
      <img src="${card.img}" class="drawn-card">
      <p>${card.name}（${card.rarity}）</p>
    `;

    applyRarityBackground(card.rarity);

    // 🌟 SSR専用音
    if (card.rarity === "SSR") {
      ssrSound.currentTime = 0;
      ssrSound.play();
    }

  }, 800);
});


  window.showCollection = function () {
    document.getElementById("packScreen").style.display = "none";
    document.getElementById("collectionScreen").style.display = "block";
    renderCollection();
  };

  window.showPack = function () {
    document.getElementById("collectionScreen").style.display = "none";
    document.getElementById("packScreen").style.display = "block";
  };

  function renderCollection() {
  const col = loadCollection();
  const div = document.getElementById("collection");
  const progress = document.getElementById("progress");

  div.innerHTML = `<div class="grid"></div>`;
  const grid = div.firstChild;

  let ownedCount = 0;

  cards.forEach(card => {
    const img = document.createElement("img");
    img.className = "card";

    if (col[card.id]) {
      img.src = card.img;
      ownedCount++; // 所持カードをカウント
    } else {
      img.src = "assets/cards/unknown.jpg";
      img.classList.add("unknown");
    }
    img.addEventListener("click", () => {
     if (!col[card.id]) return; // 未所持は拡大しない

     modalImg.src = card.img;
     modal.classList.remove("hidden");
});
    grid.appendChild(img);
  });

  // ★ コンプ率表示
  progress.textContent = `コンプリート率：${ownedCount} / ${cards.length}`;
}
function applyRarityBackground(rarity) {
  document.body.classList.remove("bg-n", "bg-r", "bg-sr", "bg-ssr");

  if (rarity === "N")  document.body.classList.add("bg-n");
  if (rarity === "R")  document.body.classList.add("bg-r");
  if (rarity === "SR") document.body.classList.add("bg-sr");
  if (rarity === "SSR") document.body.classList.add("bg-ssr");
}
}); //