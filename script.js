const $ = (id) => document.getElementById(id);

const screens = {
  login: $("loginScreen"),
  signup: $("signupScreen"),
  menu: $("menuScreen"),
  friend: $("friendScreen"),
  name: $("nameScreen"),
  job: $("jobScreen"),
  battle: $("battleScreen"),
  shop: $("shopScreen"),
  rank: $("rankScreen"),
  help: $("helpScreen"),
  end: $("endScreen")
};

const baseCards = [
  { id: "검 공격", emoji: "⚔️", desc: "상대에게 24 피해", type: "attack", value: 24, label: "공격" },
  { id: "강타", emoji: "💥", desc: "상대에게 34 피해", type: "attack", value: 34, label: "강공격" },
  { id: "방패", emoji: "🛡️", desc: "다음 상대 공격 피해 절반", type: "shield", value: 1, label: "방어" },
  { id: "회복 물약", emoji: "🧪", desc: "내 체력 42 회복", type: "heal", value: 42, label: "회복" },
  { id: "번개", emoji: "⚡", desc: "상대에게 38 피해", type: "attack", value: 38, label: "마법" },
  { id: "독", emoji: "☠️", desc: "2턴 동안 독 피해", type: "poison", value: 2, poisonDamage: 17, label: "독" },
  { id: "도박 카드", emoji: "🎲", desc: "성공 35 피해 / 실패 내 피해", type: "gamble", value: 35, failDamage: 15, label: "운" },
];

const shopCards = [
  { id: "미스터리 야구공", emoji: "⚾", desc: "직구시 상대 55 피해 / 변화구시 25 피해", type: "gamble", value: 55, failDamage: 25, label: "희귀 운", price: 215 },
  { id: "대회복", emoji: "💖", desc: "내 체력 85 회복", type: "heal", value: 85, label: "상점 회복", price: 320 },
  { id: "비장의 무기", emoji: "🃏", desc: "상대에게 300 피해", type: "attack", value: 300, label: "상점 공격", price: 530 },
  { id: "체력 초기화", emoji: "💖", desc: "내 체력 초기화", type: "heal", value: 250, label: "상점 회복", price: 420 },
  { id: "사약", emoji: "⚗️", desc: "10턴 동안 강한 독", type: "poison", value: 10, poisonDamage: 21, label: "상점 독", price: 287 },
  { id: "용의 일격", emoji: "🐲", desc: "상대에게 80 피해", type: "attack", value: 80, label: "희귀 공격", price: 387 },
  { id: "철벽 방패", emoji: "🔒", desc: "다음 피해 15%만 받음", type: "megaShield", value: 0.15, label: "희귀 방어", price: 248 },
  { id: "후퇴", emoji: "🏃", desc: "다음 피해 거의 없음", type: "megaShield", value: 0, label: "희귀 방어", price: 298 },
  { id: "행운의 별", emoji: "🌟", desc: "성공 110 피해 / 실패 35 피해", type: "gamble", value: 95, failDamage: 35, label: "희귀 운", price: 387 },
];


const SHOP_SAVE_VERSION = 5;

const monsters = [
  { name: "요괴", emoji: "👻", hp: 70, attack: 12, gold: 22, score: 120, aiLevel: 1 },
  { name: "좀비", emoji: "🧟", hp: 105, attack: 22, gold: 34, score: 230, aiLevel: 2 },
  { name: "스켈레톤", emoji: "💀", hp: 135, attack: 28, gold: 45, score: 360, aiLevel: 3 },
  { name: "도적", emoji: "⚔️", hp: 175, attack: 37, gold: 60, score: 520, aiLevel: 4 },
  { name: "암살자", emoji: "🩸", hp: 260, attack: 48, gold: 95, score: 850, aiLevel: 5 },
  { name: "그림자 사신", emoji: "🧛‍♂️", hp: 400, attack: 58, gold: 135, score: 1200, aiLevel: 6 },
  { name: "드래곤", emoji: "🐉", hp: 600, attack: 68, gold: 150, score: 1500, aiLevel: 7 },
  { name: "용암 거인", emoji: "🌋", hp: 730, attack: 77, gold: 165, score: 1750, aiLevel: 8 },
  { name: "차원 마법사", emoji: "🌀", hp: 860, attack: 85, gold: 185, score: 2050, aiLevel: 9 },
  { name: "우주의 지배자", emoji: "🪐", hp: 1000, attack: 94, gold: 220, score: 2500, aiLevel: 10 },
  { name: "심해의 괴수", emoji: "🦑", hp: 1150, attack: 102, gold: 245, score: 2900, aiLevel: 11 },
  { name: "천둥 기사", emoji: "⚡", hp: 1320, attack: 110, gold: 270, score: 3350, aiLevel: 12 },
  { name: "저주받은 왕", emoji: "👑", hp: 1500, attack: 118, gold: 300, score: 3850, aiLevel: 13 },
  { name: "블랙홀 악마", emoji: "🕳️", hp: 1700, attack: 128, gold: 340, score: 4500, aiLevel: 14 },
  { name: "최종 보스", emoji: "🌌", hp: 2000, attack: 140, gold: 420, score: 6000, aiLevel: 15 }
];

let currentAccount = "";
let player = createEmptyPlayer();

let monster = {};
let hand = [];
let floor = 0;
let currentTurn = "menu";
let gameEnded = false;
let logCount = 0;
let enemyTimer = null;
let myCode = "";
let peer = null;
let friendConnection = null;
let connectedFriendCode = "";
let shopReturnScreen = "menu";
const pendingTransfers = new Map();

function createEmptyPlayer() {
  return {
    name: "",
    gold: 0,
    silver: 3,
    ownedCards: {}
  };
}

function getAccounts() {
  try {
    return JSON.parse(localStorage.getItem("cardDungeonAccounts") || "{}");
  } catch {
    return {};
  }
}

function saveAccounts(accounts) {
  localStorage.setItem("cardDungeonAccounts", JSON.stringify(accounts));
}

function normalizeAccountId(value) {
  return String(value).trim().toLowerCase();
}

function accountStorageKey(name) {
  return `cardDungeon:${currentAccount}:${name}`;
}

function cardDisplayName(card) {
  const explicitName = card.name || card.itemName || card.title || card.이름;
  if (explicitName) return String(explicitName).trim();

  const desc = String(card.desc || "");
  if (desc.includes("직구시")) return "미스터리 야구공";
  if (desc.includes("85 회복")) return "대회복";
  if (desc.includes("300 피해")) return "비장의 무기";
  if (desc.includes("체력 초기화")) return "체력 초기화";
  if (desc.includes("10턴 동안")) return "사약";
  if (desc.includes("80 피해")) return "용의 일격";
  if (desc.includes("15%만")) return "철벽 방패";
  if (desc.includes("거의 없음")) return "후퇴";
  if (desc.includes("110 피해")) return "행운의 별";

  const knownNames = [
    ["⚾", "미스터리 야구공"],
    ["🃏", "비장의 무기"],
    ["🔒", "철벽 방패"],
    ["🏃", "후퇴"],
    ["🌟", "행운의 별"],
    ["🐲", "용의 일격"],
    ["☠️", "맹독"],
    ["💖", desc.includes("초기화") ? "체력 초기화" : "대회복"],
    ["⚗️", "사약"],
    ["🧪", "사약"]
  ];

  const emojiText = String(card.emoji || "").replace(/\uFE0F/g, "");
  const matched = knownNames.find(([emoji]) => emojiText === emoji.replace(/\uFE0F/g, ""));
  if (matched) return matched[1];
  if (card.label) return String(card.label).trim();
  return "이름 없는 아이템";
}

function shopCardKey(card, index = shopCards.indexOf(card)) {
  const name = String(card.id || cardDisplayName(card)).trim();
  const slot = Number.isInteger(index) && index >= 0 ? index : 0;
  return `${slot}:${name}`;
}

function ownedCardStorageKey(cardKey) {
  return accountStorageKey(`owned:${cardKey}`);
}

async function hashPassword(password, salt) {
  const text = `${salt}:${password}`;

  if (window.crypto?.subtle) {
    const bytes = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  let hash = 2166136261;
  for (let index = 0; index < text.length; index++) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

function makeSalt() {
  if (window.crypto?.getRandomValues) {
    const values = new Uint32Array(4);
    crypto.getRandomValues(values);
    return Array.from(values, (value) => value.toString(16)).join("");
  }

  return `${Date.now()}${Math.random().toString(36).slice(2)}`;
}

function setAuthMessage(id, text, success = false) {
  const element = $(id);
  element.textContent = text;
  element.classList.toggle("success", success);
}

async function createAccount(event) {
  event.preventDefault();

  const id = normalizeAccountId($("signupId").value);
  const password = $("signupPassword").value;
  const confirmation = $("signupPasswordConfirm").value;

  if (!/^[a-z0-9]{4,16}$/.test(id)) {
    setAuthMessage("signupMessage", "아이디는 영문·숫자 4~16자로 입력하세요.");
    return;
  }

  if (password.length < 4) {
    setAuthMessage("signupMessage", "비밀번호는 4자 이상이어야 합니다.");
    return;
  }

  if (password !== confirmation) {
    setAuthMessage("signupMessage", "비밀번호가 서로 다릅니다.");
    return;
  }

  const accounts = getAccounts();
  if (accounts[id]) {
    setAuthMessage("signupMessage", "이미 사용 중인 아이디입니다.");
    return;
  }

  const salt = makeSalt();
  accounts[id] = {
    id,
    salt,
    passwordHash: await hashPassword(password, salt),
    createdAt: Date.now(),
    player: createEmptyPlayer()
  };
  saveAccounts(accounts);

  $("signupForm").reset();
  $("loginId").value = id;
  setAuthMessage("loginMessage", "회원가입 완료! 비밀번호를 입력해 로그인하세요.", true);
  showScreen("login");
  $("loginPassword").focus();
}

async function loginAccount(event) {
  event.preventDefault();

  const id = normalizeAccountId($("loginId").value);
  const password = $("loginPassword").value;
  const accounts = getAccounts();
  const account = accounts[id];

  if (!account) {
    setAuthMessage("loginMessage", "아이디 또는 비밀번호가 틀렸습니다.");
    return;
  }

  const passwordHash = await hashPassword(password, account.salt);
  if (passwordHash !== account.passwordHash) {
    setAuthMessage("loginMessage", "아이디 또는 비밀번호가 틀렸습니다.");
    return;
  }

  currentAccount = id;
  localStorage.setItem("cardDungeonCurrentAccount", id);
  player = {
    ...createEmptyPlayer(),
    ...(account.player || {})
  };

  $("loginForm").reset();
  setAuthMessage("loginMessage", "");
  startAccountSession();
}

function startAccountSession() {
  migrateShopSave();
  $("accountNameText").textContent = currentAccount;
  $("accountBox").classList.remove("hidden");
  $("myCodeBox").classList.remove("hidden");

  if (player.name) {
    $("playerNameInput").value = player.name;
  } else {
    $("playerNameInput").value = "";
  }

  makeMyCode();
  updateFriendMoney();
  restartPeerConnection();
  showScreen("menu");
}

function migrateShopSave() {
  if (!currentAccount) return;

  const versionKey = accountStorageKey("shopSaveVersion");
  const savedVersion = Number(localStorage.getItem(versionKey) || 0);

  if (savedVersion < SHOP_SAVE_VERSION) {
    const accounts = getAccounts();
    const account = accounts[currentAccount];

    if (account?.player) {
      account.player.ownedCards = {};
      delete account.player.ownedCardIds;
      saveAccounts(accounts);
    }

    player.ownedCards = {};
    delete player.ownedCardIds;
    localStorage.removeItem(ownedCardStorageKey("undefined"));
    shopCards.forEach((card, index) => {
      localStorage.removeItem(ownedCardStorageKey(card.id));
      localStorage.removeItem(ownedCardStorageKey(card.name));
      localStorage.removeItem(ownedCardStorageKey(cardDisplayName(card)));
      const key = shopCardKey(card, index);
      if (key) {
        localStorage.removeItem(ownedCardStorageKey(key));
      }
    });
    localStorage.setItem(versionKey, String(SHOP_SAVE_VERSION));
  }
}

function logoutAccount() {
  if (enemyTimer) {
    clearTimeout(enemyTimer);
    enemyTimer = null;
  }

  pendingTransfers.forEach((transfer) => clearTimeout(transfer.timer));
  pendingTransfers.clear();

  if (friendConnection) friendConnection.close();
  if (peer && !peer.destroyed) peer.destroy();

  friendConnection = null;
  peer = null;
  connectedFriendCode = "";
  currentAccount = "";
  player = createEmptyPlayer();
  myCode = "";

  localStorage.removeItem("cardDungeonCurrentAccount");
  $("accountBox").classList.add("hidden");
  $("myCodeBox").classList.add("hidden");
  $("menuBtn").classList.add("hidden");
  $("sendGoldBtn").disabled = true;
  $("friendCodeInput").value = "";
  $("loginPassword").value = "";
  showScreen("login");
}

function makeMyCode() {
  if (!currentAccount) return "";

  let code = localStorage.getItem(accountStorageKey("myCode"));

  if (!code) {
    const first = Math.floor(1000 + Math.random() * 9000);
    const second = Math.floor(1000 + Math.random() * 9000);
    code = `${first}-${second}`;
    localStorage.setItem(accountStorageKey("myCode"), code);
  }

  myCode = code;
  $("myCode").textContent = code;
  $("friendMyCode").textContent = code;
  return code;
}

function savePlayer() {
  if (!currentAccount) return;

  const accounts = getAccounts();
  if (!accounts[currentAccount]) return;

  accounts[currentAccount].player = {
    name: player.name || "",
    gold: Number(player.gold || 0),
    silver: Number(player.silver || 0),
    ownedCards: getOwnedCards()
  };
  saveAccounts(accounts);
}

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[name].classList.add("active");
  const authScreen = name === "login" || name === "signup";
  $("menuBtn").classList.toggle("hidden", authScreen || name === "menu");
}

function restartPeerConnection() {
  if (friendConnection) friendConnection.close();
  if (peer && !peer.destroyed) peer.destroy();

  friendConnection = null;
  connectedFriendCode = "";
  peer = null;
  $("sendGoldBtn").disabled = true;
  setPeerStatus("연결 기능을 준비하고 있습니다...", "waiting");
  setTimeout(initPeerConnection, 100);
}

function peerIdFromCode(code) {
  return `card-dungeon-${code.replace("-", "")}`;
}

function normalizeFriendCode(value) {
  const numbers = String(value).replace(/\D/g, "").slice(0, 8);

  if (numbers.length <= 4) return numbers;
  return `${numbers.slice(0, 4)}-${numbers.slice(4)}`;
}

function setPeerStatus(text, type = "waiting") {
  $("peerStatus").textContent = text;
  $("peerStatus").className = `connection-status ${type}`;
}

function setTransferMessage(text, isError = false) {
  $("transferMessage").textContent = text;
  $("transferMessage").style.color = isError ? "#b32929" : "#315c3e";
}

function updateFriendMoney() {
  $("friendGoldText").textContent = `${Number(player.gold || 0)}개`;
}

function exchangeGoldForSilver(showAlert = true) {
  if (Number(player.gold || 0) < 1) {
    if (showAlert) alert("교환할 금이 부족합니다!");
    return false;
  }

  player.gold--;
  player.silver = Number(player.silver || 0) + 5;
  savePlayer();
  updateFriendMoney();

  if (player.maxHp && monster.maxHp) {
    updateUI();
  }

  if (screens.shop.classList.contains("active")) {
    renderShop();
  }

  return true;
}

function paySilver(amount) {
  if (Number(player.silver || 0) < amount) {
    const exchanged = exchangeGoldForSilver(false);

    if (!exchanged) {
      return false;
    }

    addLog("금 1개를 은 5개로 자동 교환했습니다.", true);
  }

  player.silver -= amount;
  savePlayer();
  updateFriendMoney();
  return true;
}

function openFriendScreen() {
  updateFriendMoney();
  $("friendMyCode").textContent = myCode;
  showScreen("friend");
}

function initPeerConnection() {
  if (!currentAccount || !myCode) return;

  if (typeof Peer === "undefined") {
    setPeerStatus("연결 프로그램을 불러오지 못했습니다.", "error");
    return;
  }

  const requestedId = peerIdFromCode(myCode);
  peer = new Peer(requestedId);

  peer.on("open", () => {
    setPeerStatus("온라인: 친구의 연결을 기다리는 중", "online");
  });

  peer.on("connection", (connection) => {
    attachFriendConnection(connection);
  });

  peer.on("disconnected", () => {
    setPeerStatus("연결 서버와 다시 연결하는 중...", "waiting");

    if (!peer.destroyed) {
      setTimeout(() => peer.reconnect(), 1200);
    }
  });

  peer.on("error", (error) => {
    if (error.type === "unavailable-id") {
      setPeerStatus("이 코드가 이미 사용 중입니다. 새 코드를 만드는 중...", "error");
      createReplacementCode();
      return;
    }

    setPeerStatus("연결 오류가 발생했습니다. 잠시 후 다시 시도하세요.", "error");
    setTransferMessage(`오류: ${error.type || "알 수 없음"}`, true);
  });
}

function createReplacementCode() {
  if (peer && !peer.destroyed) peer.destroy();

  const first = Math.floor(1000 + Math.random() * 9000);
  const second = Math.floor(1000 + Math.random() * 9000);
  myCode = `${first}-${second}`;
  localStorage.setItem(accountStorageKey("myCode"), myCode);
  $("myCode").textContent = myCode;
  $("friendMyCode").textContent = myCode;

  setTimeout(initPeerConnection, 400);
}

function connectToFriend() {
  if (!peer || !peer.open) {
    setTransferMessage("내 연결이 아직 준비되지 않았습니다.", true);
    return;
  }

  const code = normalizeFriendCode($("friendCodeInput").value);
  $("friendCodeInput").value = code;

  if (!/^\d{4}-\d{4}$/.test(code)) {
    setTransferMessage("친구 코드를 8자리로 입력하세요.", true);
    return;
  }

  if (code === myCode) {
    setTransferMessage("자기 코드에는 연결할 수 없습니다.", true);
    return;
  }

  if (friendConnection && friendConnection.open) {
    friendConnection.close();
  }

  setPeerStatus(`${code}에 연결하는 중...`, "waiting");
  setTransferMessage("친구도 게임 화면을 켜 두어야 합니다.");

  const connection = peer.connect(peerIdFromCode(code), {
    reliable: true,
    metadata: {
      code: myCode,
      name: player.name || "용사"
    }
  });

  attachFriendConnection(connection, code);
}

function attachFriendConnection(connection, expectedCode = "") {
  connection.on("open", () => {
    friendConnection = connection;
    connectedFriendCode =
      expectedCode ||
      connection.metadata?.code ||
      connection.peer.replace("card-dungeon-", "").replace(/(\d{4})(\d{4})/, "$1-$2");

    $("sendGoldBtn").disabled = false;
    setPeerStatus(`${connectedFriendCode} 친구와 연결됨`, "online");
    setTransferMessage("연결 성공! 이제 금을 보낼 수 있습니다.");
  });

  connection.on("data", handleFriendData);

  connection.on("close", () => {
    if (friendConnection === connection) {
      friendConnection = null;
      connectedFriendCode = "";
      $("sendGoldBtn").disabled = true;
      setPeerStatus("친구 연결이 끊어졌습니다.", "waiting");
      setTransferMessage("다시 연결하려면 친구 코드를 입력하세요.");
    }
  });

  connection.on("error", () => {
    setPeerStatus("친구와 연결하지 못했습니다.", "error");
    setTransferMessage("코드와 친구의 접속 상태를 확인하세요.", true);
  });
}

function receivedTransferIds() {
  return JSON.parse(localStorage.getItem(accountStorageKey("receivedTransfers")) || "[]");
}

function rememberTransfer(id) {
  const ids = receivedTransferIds();
  ids.push(id);
  localStorage.setItem(
    accountStorageKey("receivedTransfers"),
    JSON.stringify(ids.slice(-100))
  );
}

function handleFriendData(data) {
  if (!data || typeof data !== "object") return;

  if (data.type === "goldGift") {
    const amount = Math.floor(Number(data.amount));
    const transferId = String(data.transferId || "");

    if (!transferId || amount < 1 || amount > 100000) return;

    if (!receivedTransferIds().includes(transferId)) {
      player.gold = Number(player.gold || 0) + amount;
      rememberTransfer(transferId);
      savePlayer();
      updateFriendMoney();

      if (player.maxHp && monster.maxHp) updateUI();
      setTransferMessage(`${data.senderName || "친구"}에게 금 ${amount}개를 받았습니다!`);
    }

    friendConnection?.send({
      type: "goldGiftAck",
      transferId
    });
  }

  if (data.type === "goldGiftAck") {
    const pending = pendingTransfers.get(data.transferId);
    if (!pending) return;

    clearTimeout(pending.timer);
    pendingTransfers.delete(data.transferId);
    setTransferMessage(`금 ${pending.amount}개 보내기 완료!`);
  }
}

function sendGoldToFriend() {
  if (!friendConnection || !friendConnection.open) {
    setTransferMessage("먼저 친구와 연결하세요.", true);
    return;
  }

  const amount = Math.floor(Number($("sendGoldInput").value));

  if (!Number.isFinite(amount) || amount < 1) {
    setTransferMessage("보낼 금을 1개 이상 입력하세요.", true);
    return;
  }

  if (amount > Number(player.gold || 0)) {
    setTransferMessage("보유한 금보다 많이 보낼 수 없습니다.", true);
    return;
  }

  const transferId = `${peer.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  player.gold -= amount;
  savePlayer();
  updateFriendMoney();
  if (player.maxHp && monster.maxHp) updateUI();

  friendConnection.send({
    type: "goldGift",
    transferId,
    amount,
    senderCode: myCode,
    senderName: player.name || "용사"
  });

  setTransferMessage(`금 ${amount}개를 보내는 중...`);

  const timer = setTimeout(() => {
    const pending = pendingTransfers.get(transferId);
    if (!pending) return;

    pendingTransfers.delete(transferId);
    player.gold += amount;
    savePlayer();
    updateFriendMoney();
    if (player.maxHp && monster.maxHp) updateUI();
    setTransferMessage("응답이 없어 금을 다시 돌려받았습니다.", true);
  }, 8000);

  pendingTransfers.set(transferId, { amount, timer });
}

function randomFrom(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getPlayerDeck() {
  const ownedCards = getOwnedCards();
  const purchasedCards = shopCards.filter((card, index) => ownedCards[shopCardKey(card, index)] === true);
  return [...baseCards, ...purchasedCards];
}

function getOwnedCards() {
  const validCards = {};
  shopCards.forEach((card, index) => {
    const key = shopCardKey(card, index);
    if (key && localStorage.getItem(ownedCardStorageKey(key)) === "1") {
      validCards[key] = true;
    }
  });
  return validCards;
}

function setCardOwned(card, index) {
  const key = shopCardKey(card, index);
  const validCard = shopCards[index] === card;
  if (!key || !validCard) return;

  localStorage.setItem(ownedCardStorageKey(key), "1");
  player.ownedCards = getOwnedCards();
}

function drawCards(count) {
  const deck = getPlayerDeck();
  return Array.from({ length: count }, () => ({ ...randomFrom(deck) }));
}

function openShop(returnScreen = "menu") {
  shopReturnScreen = returnScreen;
  renderShop();
  showScreen("shop");
}

function renderShop() {
  const ownedCards = getOwnedCards();
  const ownedCount = Object.keys(ownedCards).length;
  $("shopMoneyText").textContent = `금 ${player.gold}개 / 은 ${player.silver}개`;
  $("ownedCardText").textContent = `구매 카드 ${ownedCount}장`;
  $("shopArea").innerHTML = "";

  shopCards.forEach((card, index) => {
    const key = shopCardKey(card, index);
    const name = cardDisplayName(card);
    const owned = ownedCards[key] === true;
    const box = document.createElement("article");
    box.className = owned ? "shop-card owned" : "shop-card";
    box.dataset.cardId = key;

    box.innerHTML = `
      <div class="shop-emoji">${card.emoji}</div>
      <h3>${name}</h3>
      <p>${card.desc}</p>
      <div class="${owned ? "shop-owned" : "shop-price"}">
        ${owned ? "구매 완료" : `금 ${card.price}개`}
      </div>
      <button type="button" ${owned ? "disabled" : ""}>
        ${owned ? "이미 보유 중" : "구매"}
      </button>
    `;

    if (!owned) {
      box.querySelector("button").onclick = () => buyShopCard(card, index);
    }

    $("shopArea").appendChild(box);
  });
}

function buyShopCard(card, index) {
  const ownedCards = getOwnedCards();
  const key = shopCardKey(card, index);

  if (!key) {
    alert("이 카드에는 이름이나 id가 없어 구매할 수 없습니다.");
    return;
  }

  if (ownedCards[key] === true) {
    alert("이미 구매한 카드입니다!");
    return;
  }

  if (player.gold < card.price) {
    alert("금이 부족합니다!");
    return;
  }

  player.gold -= card.price;
  setCardOwned(card, index);
  savePlayer();
  updateFriendMoney();

  if (player.maxHp && monster.maxHp) {
    updateUI();
  }

  renderShop();
}

function leaveShop() {
  if (shopReturnScreen === "battle" && player.maxHp && monster.maxHp) {
    updateUI();
    showScreen("battle");
    return;
  }

  showScreen("menu");
}

function addLog(text, important = false) {
  logCount++;
  const item = document.createElement("div");
  item.className = important ? "log-item important" : "log-item";
  item.textContent = `${logCount}. ${text}`;
  $("logList").prepend(item);

  while ($("logList").children.length > 12) {
    $("logList").lastElementChild.remove();
  }
}

function clearLog() {
  $("logList").innerHTML = "";
  logCount = 0;
}

function setTurn(turn) {
  currentTurn = turn;

  const turnNames = {
    menu: "",
    player: "내 턴",
    playerAction: "내 행동 중",
    enemyThinking: "상대 생각 중...",
    enemy: "상대 턴",
    win: "승리!"
  };

  $("turnText").textContent = turnNames[turn] || "";
  const canUse = turn === "player" && !gameEnded && monster.hp > 0;

  document.querySelectorAll(".battle-card").forEach((button) => {
    button.disabled = !canUse;
  });

  $("drawBtn").disabled = !canUse;
}

function openNameScreen() {
  $("nameError").classList.add("hidden");
  showScreen("name");

  setTimeout(() => {
    $("playerNameInput").focus();
  }, 50);
}

function confirmPlayerName() {
  const name = $("playerNameInput").value.trim();

  if (!name) {
    $("nameError").classList.remove("hidden");
    $("playerNameInput").focus();
    return;
  }

  player.name = name;
  savePlayer();
  $("nameError").classList.add("hidden");
  showScreen("job");
}

function chooseJob(job) {
  if (enemyTimer) clearTimeout(enemyTimer);

  const money = {
    name: player.name,
    gold: Number(player.gold || 0),
    silver: Number(player.silver || 3),
    ownedCards: getOwnedCards(),
    score: 0,
    shieldRate: 1,
    poisonTurn: 0,
    poisonDamage: 0
  };

  if (job === "warrior") {
    player = { ...money, job: "전사", avatar: "🛡️", maxHp: 170, hp: 170, bonusAttack: 6, lightningBonus: 0, scoreRate: 1 };
  } else if (job === "mage") {
    player = { ...money, job: "마법사", avatar: "🔥", maxHp: 130, hp: 130, bonusAttack: 0, lightningBonus: 18, scoreRate: 1 };
  } else {
    player = { ...money, job: "해적", avatar: "🗡️", maxHp: 142, hp: 142, bonusAttack: 10, lightningBonus: 0, scoreRate: 1.25 };
  }

  floor = 0;
  gameEnded = false;
  clearLog();
  addLog(`${player.name}님이 ${player.job}를 선택했습니다!`, true);
  nextFloor();
  showScreen("battle");
}

function nextFloor() {
  if (floor >= monsters.length) {
    endGame(true);
    return;
  }

  const base = monsters[floor];
  monster = {
    ...base,
    maxHp: base.hp,
    poisonTurn: 0,
    poisonDamage: 0,
    defense: false,
    focus: 0
  };

  floor++;
  hand = drawCards(5);
  $("nextBtn").classList.add("hidden");
  $("battleShopBtn").classList.add("hidden");
  $("drawBtn").classList.remove("hidden");
  addLog(`${floor}층 ${monster.name} 등장!`, true);
  setTurn("player");
  updateUI();
}

function updateUI() {
  $("playerTitle").textContent = `${player.name} (${player.job})`;
  $("playerAvatar").textContent = player.avatar;
  $("playerHpText").textContent = `HP ${Math.max(0, player.hp)} / ${player.maxHp}`;
  $("playerHpBar").style.width = `${clamp((player.hp / player.maxHp) * 100, 0, 100)}%`;
  $("moneyText").textContent = `금 ${player.gold}개 / 은 ${player.silver}개`;
  $("scoreText").textContent = `점수 ${Math.floor(player.score)}`;
  $("playerShieldTag").textContent = player.shieldRate < 1 ? "방패 있음" : "방패 없음";
  $("playerPoisonTag").textContent = player.poisonTurn > 0 ? `독 ${player.poisonTurn}턴` : "독 없음";

  $("monsterName").textContent = monster.name;
  $("monsterEmoji").textContent = monster.emoji;
  $("monsterHpText").textContent = `HP ${Math.max(0, monster.hp)} / ${monster.maxHp}`;
  $("monsterHpBar").style.width = `${clamp((monster.hp / monster.maxHp) * 100, 0, 100)}%`;
  $("floorText").textContent = `${floor}층`;
  $("enemyAttackText").textContent = `공격력 ${monster.attack}`;
  $("enemyGoldText").textContent = `보상 금 ${monster.gold}개`;
  $("enemyShieldTag").textContent = monster.defense ? "상대 방어 중" : "방어 없음";
  $("enemyPoisonTag").textContent = monster.poisonTurn > 0 ? `독 ${monster.poisonTurn}턴` : "독 없음";

  renderCards();
  setTurn(currentTurn);
}

function renderCards() {
  $("cardArea").innerHTML = "";

  hand.forEach((card, index) => {
    const name = cardDisplayName(card);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `battle-card ${card.type}`;
    button.innerHTML = `
      <div>
        <div class="card-emoji">${card.emoji}</div>
        <h3>${name}</h3>
        <p>${card.desc}</p>
      </div>
      <span class="card-type">${card.label}</span>
    `;
    button.onclick = () => useCard(card, index);
    $("cardArea").appendChild(button);
  });
}

function animate(target, className) {
  const element = document.querySelector(target === "player" ? ".player-box" : ".enemy-box");
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
}

function useCard(card, index) {
  if (currentTurn !== "player" || gameEnded || monster.hp <= 0) return;

  setTurn("playerAction");
  hand.splice(index, 1);
  let text = "";

  if (card.type === "attack") {
    let damage = card.value + (player.bonusAttack || 0);
    const name = cardDisplayName(card);
    if (player.job === "마법사" && name === "번개") damage += player.lightningBonus;

    if (monster.defense) {
      damage = Math.floor(damage / 2);
      monster.defense = false;
      text += "상대의 방어로 피해 절반! ";
    }

    monster.hp -= damage;
    animate("enemy", "shake");
    text += `${name}! ${damage} 피해.`;
  }

  if (card.type === "heal") {
    const name = cardDisplayName(card);
    player.hp = clamp(player.hp + card.value, 0, player.maxHp);
    animate("player", "pulse");
    text = `${name}! 체력 ${card.value} 회복.`;
  }

  if (card.type === "shield") {
    player.shieldRate = card.value;
    animate("player", "pulse");
    text = "방패 사용! 다음 피해가 절반으로 줄어듭니다.";
  }

  if (card.type === "megaShield") {
    player.shieldRate = card.value;
    animate("player", "pulse");
    text = card.value === 0
      ? "후퇴 성공! 다음 공격 피해를 받지 않습니다."
      : "철벽 방패! 다음 피해를 크게 줄입니다.";
  }

  if (card.type === "poison") {
    monster.poisonTurn = card.value;
    monster.poisonDamage = card.poisonDamage;
    text = `${monster.name}이 독에 걸렸습니다!`;
  }

  if (card.type === "gamble") {
    if (Math.random() < 0.5) {
      let damage = card.value;
      if (monster.defense) {
        damage = Math.floor(damage / 2);
        monster.defense = false;
      }
      monster.hp -= damage;
      animate("enemy", "shake");
      text = `행운 성공! ${damage} 피해.`;
    } else {
      player.hp -= card.failDamage;
      animate("player", "shake");
      text = `행운 실패! 내 체력 -${card.failDamage}`;
    }
  }

  addLog(text);

  if (monster.hp <= 0) {
    winBattle();
    return;
  }

  if (player.hp <= 0) {
    endGame(false);
    return;
  }

  updateUI();
  setTurn("enemyThinking");
  addLog("상대가 생각 중...");
  enemyTimer = setTimeout(monsterTurn, 450);
}

function chooseAiAction() {
  const actions = ["attack", "attack", "strongAttack"];
  const hpRate = monster.hp / monster.maxHp;

  if (monster.aiLevel >= 2) actions.push("poisonAttack");
  if (monster.aiLevel >= 3) actions.push("defense");
  if (monster.aiLevel >= 4) actions.push("focus");
  if (hpRate < 0.45) actions.push("heal", "heal", "defense");
  if (monster.focus > 0) return "strongAttack";

  return randomFrom(actions);
}

function enemyAttack(baseDamage, text) {
  let damage = baseDamage;

  if (monster.focus > 0) {
    damage += monster.focus * 10;
    monster.focus = 0;
    text += " 모은 힘 폭발!";
  }

  if (player.shieldRate < 1) {
    damage = Math.floor(damage * player.shieldRate);
    player.shieldRate = 1;
    text += " 방패로 감소!";
  }

  player.hp -= damage;
  animate("player", "shake");
  addLog(`${text} 내 체력 -${damage}`);
}

function monsterTurn() {
  enemyTimer = null;
  if (gameEnded || monster.hp <= 0) return;

  setTurn("enemy");

  if (monster.poisonTurn > 0) {
    monster.hp -= monster.poisonDamage;
    monster.poisonTurn--;
    animate("enemy", "shake");
    addLog(`${monster.name} 독 피해 ${monster.poisonDamage}`);

    if (monster.hp <= 0) {
      winBattle();
      return;
    }
  }

  const action = chooseAiAction();

  if (action === "attack") enemyAttack(monster.attack, `${monster.name}의 공격!`);
  if (action === "strongAttack") enemyAttack(monster.attack + 13, `${monster.name}의 강공격!`);

  if (action === "heal") {
    const heal = 16 + monster.aiLevel * 4;
    monster.hp = clamp(monster.hp + heal, 0, monster.maxHp);
    animate("enemy", "pulse");
    addLog(`${monster.name} 체력 ${heal} 회복.`);
  }

  if (action === "defense") {
    monster.defense = true;
    animate("enemy", "pulse");
    addLog(`${monster.name} 방어 자세!`);
  }

  if (action === "poisonAttack") {
    player.poisonTurn = 3;
    player.poisonDamage = 5 + monster.aiLevel;
    enemyAttack(Math.floor(monster.attack / 2), `${monster.name}의 독 공격!`);
  }

  if (action === "focus") {
    monster.focus++;
    animate("enemy", "pulse");
    addLog(`${monster.name}이 힘을 모읍니다!`, true);
  }

  if (player.poisonTurn > 0) {
    player.hp -= player.poisonDamage;
    player.poisonTurn--;
    animate("player", "shake");
    addLog(`나는 독 피해 ${player.poisonDamage}`);
  }

  if (player.hp <= 0) {
    endGame(false);
    return;
  }

  if (hand.length === 0) {
    hand = drawCards(5);
    addLog("카드가 없어서 새 카드 5장을 뽑았습니다.");
  }

  setTurn("player");
  updateUI();
}

function winBattle() {
  monster.hp = 0;
  const gainedScore = Math.floor(monster.score * player.scoreRate);
  player.gold += monster.gold;
  player.score += gainedScore;
  savePlayer();

  addLog(`${monster.name} 처치! 금 +${monster.gold}, 점수 +${gainedScore}`, true);
  $("drawBtn").classList.add("hidden");
  $("battleShopBtn").classList.remove("hidden");
  $("nextBtn").classList.remove("hidden");
  setTurn("win");
  updateUI();

  if (floor >= monsters.length) {
    setTimeout(() => endGame(true), 700);
  }
}

function endGame(clear) {
  gameEnded = true;
  player.hp = Math.max(0, player.hp);

  if (enemyTimer) {
    clearTimeout(enemyTimer);
    enemyTimer = null;
  }

  if (clear) {
    player.score += 700;
    $("endTitle").textContent = "게임 클리어! 🏆";
    $("endResult").textContent = `${player.name}님 승리! 점수 ${Math.floor(player.score)} / 금 ${player.gold} / 은 ${player.silver}`;
  } else {
    $("endTitle").textContent = "게임 오버 💀";
    $("endResult").textContent = `${player.name}님은 ${floor}층에서 쓰러졌습니다. 점수 ${Math.floor(player.score)}`;
  }

  savePlayer();
  setTurn("menu");
  showScreen("end");
}

function saveRank() {
  const ranks = JSON.parse(localStorage.getItem("cardDungeonRanks") || "[]");
  ranks.push({
    name: player.name,
    job: player.job || "미선택",
    floor,
    score: Math.floor(player.score || 0)
  });
  ranks.sort((a, b) => b.score - a.score);
  localStorage.setItem("cardDungeonRanks", JSON.stringify(ranks.slice(0, 10)));
  renderRanks();
  showScreen("rank");
}

function renderRanks() {
  const ranks = JSON.parse(localStorage.getItem("cardDungeonRanks") || "[]");
  $("rankList").innerHTML = "";

  if (ranks.length === 0) {
    $("rankList").innerHTML = '<div class="log-item">아직 랭킹이 없습니다.</div>';
    return;
  }

  ranks.forEach((rank, index) => {
    const item = document.createElement("div");
    item.className = "rank-item";
    item.innerHTML = `
      <b>${index + 1}등</b>
      <span>${rank.name} (${rank.job})</span>
      <span>${rank.floor}층</span>
      <strong>${rank.score}점</strong>
    `;
    $("rankList").appendChild(item);
  });
}

function restartToMenu() {
  if (enemyTimer) {
    clearTimeout(enemyTimer);
    enemyTimer = null;
  }

  if (!currentAccount) {
    showScreen("login");
    return;
  }

  setTurn("menu");
  showScreen("menu");
}

$("loginForm").addEventListener("submit", loginAccount);
$("signupForm").addEventListener("submit", createAccount);
$("openSignupBtn").onclick = () => {
  setAuthMessage("signupMessage", "");
  showScreen("signup");
  $("signupId").focus();
};
$("backToLoginBtn").onclick = () => {
  setAuthMessage("loginMessage", "");
  showScreen("login");
  $("loginId").focus();
};
$("logoutBtn").onclick = logoutAccount;
$("startBtn").onclick = openNameScreen;
$("menuShopBtn").onclick = () => openShop("menu");
$("battleShopBtn").onclick = () => openShop("battle");
$("leaveShopBtn").onclick = leaveShop;
$("exchangeMoneyBtn").onclick = () => exchangeGoldForSilver(true);
$("friendBtn").onclick = openFriendScreen;
$("connectFriendBtn").onclick = connectToFriend;
$("sendGoldBtn").onclick = sendGoldToFriend;
$("nameConfirmBtn").onclick = confirmPlayerName;
$("rankBtn").onclick = () => {
  renderRanks();
  showScreen("rank");
};
$("helpBtn").onclick = () => showScreen("help");
$("menuBtn").onclick = restartToMenu;
$("restartBtn").onclick = restartToMenu;
$("saveRankBtn").onclick = saveRank;
$("nextBtn").onclick = nextFloor;
$("clearLogBtn").onclick = clearLog;

$("drawBtn").onclick = () => {
  if (currentTurn !== "player" || gameEnded || monster.hp <= 0) return;

  if (!paySilver(1)) {
    alert("은과 금이 모두 부족합니다!");
    return;
  }

  hand = drawCards(5);
  addLog("은 1개를 사용해 카드 5장을 새로 뽑았습니다.");
  updateUI();
};

$("clearRankBtn").onclick = () => {
  if (confirm("랭킹을 모두 지울까요?")) {
    localStorage.removeItem("cardDungeonRanks");
    renderRanks();
  }
};

document.querySelectorAll(".job-card").forEach((button) => {
  button.onclick = () => chooseJob(button.dataset.job);
});

$("friendCodeInput").addEventListener("input", (event) => {
  event.target.value = normalizeFriendCode(event.target.value);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (screens.signup.classList.contains("active")) {
      showScreen("login");
    } else if (currentAccount) {
      restartToMenu();
    }
  }

  if (
    event.key === "Enter" &&
    screens.name.classList.contains("active")
  ) {
    confirmPlayerName();
  }
});

function restoreAccountSession() {
  const savedAccount = localStorage.getItem("cardDungeonCurrentAccount") || "";
  const accounts = getAccounts();

  if (!savedAccount || !accounts[savedAccount]) {
    localStorage.removeItem("cardDungeonCurrentAccount");
    showScreen("login");
    $("loginId").focus();
    return;
  }

  currentAccount = savedAccount;
  player = {
    ...createEmptyPlayer(),
    ...(accounts[savedAccount].player || {})
  };
  startAccountSession();
}

restoreAccountSession();
