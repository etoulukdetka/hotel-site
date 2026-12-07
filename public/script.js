// ===== Лаба 1: внешний JS-файл, подключён с defer =====

// ===== Лаба 2: переменные и типы данных =====
const hotel = {
  name: "Ала-Тоо",              // строка
  stars: 4,                     // число
  open: true,                   // булев тип
  languages: ["ru", "en", "ky"] // массив
};
console.log(hotel.name, hotel.stars, hotel.open, hotel.languages, hotel);

// ===== Лаба 10: LocalStorage + try/catch =====
function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error("Ошибка чтения хранилища:", error.message);
    return fallback;
  }
}
function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Ошибка записи в хранилище:", error.message);
  }
}

// ===== Лаба 2: prompt, confirm, Number, условия, switch =====
let guestName = loadFromStorage("guestName", null);
if (!guestName) {
  guestName = prompt("Как вас зовут?") || "Гость";
  saveToStorage("guestName", guestName);
}

const hour = new Date().getHours();
let greet;
if (hour < 12) {
  greet = "Доброе утро";
} else if (hour < 18) {
  greet = "Добрый день";
} else {
  greet = "Добрый вечер";
}
document.getElementById("greeting").textContent = `${greet}, ${guestName}!`;

function typeName(type) {
  switch (type) {
    case "standard": return "Стандарт";
    case "comfort": return "Комфорт";
    case "lux": return "Люкс";
    default: return "Другое";
  }
}

// ===== Лаба 14 + 9: данные с нашего Express-сервера через fetch =====
fetch("/api/info")
  .then(response => response.json())
  .then(info => {
    document.getElementById("hotelInfo").textContent =
      `${info.stars} звезды, ${info.city}. Телефон: ${info.phone}`;
  })
  .catch(error => console.error(error));

// ===== Лаба 3: кнопки и события — фон страницы =====
document.querySelectorAll(".theme").forEach(btn => {
  btn.addEventListener("click", () => {
    document.body.style.backgroundColor = btn.dataset.color;
  });
});
document.getElementById("randomBg").addEventListener("click", () => {
  const r = 200 + Math.floor(Math.random() * 56);
  const g = 200 + Math.floor(Math.random() * 56);
  const b = 200 + Math.floor(Math.random() * 56);
  document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
});

// ===== Номера: async/await, фильтр, «Показать ещё» =====
let rooms = [];
let currentType = "all";
let visible = 3;
const roomList = document.getElementById("roomList");
const moreRooms = document.getElementById("moreRooms");
const roomsLoader = document.getElementById("roomsLoader");

async function loadRooms() {
  roomsLoader.style.display = "block";
  try {
    const response = await fetch("/api/rooms");
    if (!response.ok) throw new Error("Сервер вернул ошибку " + response.status);
    rooms = await response.json();
    renderRooms();
    fillRoomSelect();
  } catch (error) {
    roomList.textContent = "Не удалось загрузить номера. Запущен ли сервер (npm start)?";
    console.error(error);
  } finally {
    roomsLoader.style.display = "none";
  }
}

function renderRooms() {
  const list = rooms.filter(r => currentType === "all" || r.type === currentType);
  roomList.innerHTML = "";
  list.slice(0, visible).forEach(room => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <span class="badge">${typeName(room.type)}</span>
      <h3>${room.name}</h3>
      <p>${room.desc}</p>
      <p>До ${room.guests} гостей</p>
      <p class="price">${room.price} сом / ночь</p>`;
    roomList.appendChild(card);
  });
  moreRooms.style.display = list.length > visible ? "inline-block" : "none";
}

moreRooms.addEventListener("click", () => { visible += 3; renderRooms(); });
document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentType = btn.dataset.type;
    visible = 3;
    renderRooms();
  });
});

// ===== Услуги =====
fetch("/api/services")
  .then(r => r.json())
  .then(list => {
    const ul = document.getElementById("serviceList");
    list.forEach(s => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${s.name}</span><b>${s.price} сом</b>`;
      ul.appendChild(li);
    });
  })
  .catch(e => console.error(e));

// Показать / скрыть текст через style.display (лаба 3)
const rules = document.getElementById("rules");
document.getElementById("toggleRules").addEventListener("click", () => {
  rules.style.display = rules.style.display === "block" ? "none" : "block";
});

// ===== Лаба 4: изображения через JS =====
const photos = [
  { src: "https://picsum.photos/seed/hotel-lobby/500/340", alt: "Холл гостиницы" },
  { src: "https://picsum.photos/seed/hotel-room/500/340", alt: "Номер" },
  { src: "https://picsum.photos/seed/hotel-mountain/500/340", alt: "Вид на горы" }
];
const galleryBox = document.getElementById("galleryBox");
let activeImg = null;

photos.forEach(p => {
  const img = document.createElement("img");
  img.src = p.src;
  img.alt = p.alt;
  img.style.width = "250px";
  img.style.borderRadius = "15px";
  img.style.filter = "grayscale(70%)";
  galleryBox.appendChild(img);

  // эффект при наведении
  img.addEventListener("mouseenter", () => {
    if (img !== activeImg) { img.style.filter = "grayscale(0%)"; img.style.transform = "scale(1.1)"; }
  });
  img.addEventListener("mouseleave", () => {
    if (img !== activeImg) { img.style.filter = "grayscale(70%)"; img.style.transform = "scale(1)"; }
  });
  // клик: выбранное увеличивается, остальные серые
  img.addEventListener("click", () => {
    activeImg = img;
    galleryBox.querySelectorAll("img").forEach(other => {
      if (other === img) {
        other.style.width = "400px";
        other.style.height = "270px";
        other.style.filter = "grayscale(0%)";
        other.style.boxShadow = "0 8px 24px rgba(0,0,0,.3)";
        other.style.transform = "scale(1)";
      } else {
        other.style.width = "250px";
        other.style.height = "170px";
        other.style.filter = "grayscale(100%)";
        other.style.boxShadow = "none";
        other.style.transform = "scale(1)";
      }
    });
  });
});

// ===== Бронирование: форма, счётчик, проверки, калькулятор =====
const roomSelect = document.getElementById("roomSelect");
function fillRoomSelect() {
  roomSelect.innerHTML = "";
  rooms.forEach(r => {
    const opt = document.createElement("option");
    opt.value = r.id;
    opt.textContent = `${r.name} — ${r.price} сом`;
    roomSelect.appendChild(opt);
  });
}

document.getElementById("guestNameInput").value = guestName;
let guests = 1;
const guestCount = document.getElementById("guestCount");
document.getElementById("guestPlus").addEventListener("click", () => { guests++; guestCount.textContent = guests; });
document.getElementById("guestMinus").addEventListener("click", () => { if (guests > 1) guests--; guestCount.textContent = guests; });
document.getElementById("guestReset").addEventListener("click", () => { guests = 1; guestCount.textContent = guests; });

const formError = document.getElementById("formError");
const calcResult = document.getElementById("calcResult");

// Расчёт стоимости на сервере (Express + math.js)
async function calculate() {
  const room = rooms.find(r => r.id === Number(roomSelect.value));
  const nights = Number(document.getElementById("nights").value);
  if (!room || nights < 1) {
    formError.textContent = "Выберите номер и укажите хотя бы 1 ночь.";
    return null;
  }
  try {
    const response = await fetch(`/api/calc?price=${room.price}&nights=${nights}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    calcResult.textContent = data.percent > 0
      ? `Итого: ${data.total} сом (скидка ${data.percent}% за ${nights} ночей)`
      : `Итого: ${data.total} сом`;
    return { room, nights, total: data.total };
  } catch (error) {
    formError.textContent = "Ошибка расчёта: " + error.message;
    return null;
  }
}
document.getElementById("calcBtn").addEventListener("click", () => { formError.textContent = ""; calculate(); });

// Брони в LocalStorage
let bookings = loadFromStorage("bookings", []);
const bookingList = document.getElementById("bookingList");

function renderBookings() {
  bookingList.innerHTML = "";
  if (bookings.length === 0) {
    bookingList.innerHTML = '<li class="hint">Броней пока нет. Заполните форму слева.</li>';
    return;
  }
  bookings.forEach((b, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span><b>${b.name}</b>: ${b.room}, ${b.nights} н., ${b.guests} гост., ${b.total} сом</span>`;
    const del = document.createElement("button");
    del.textContent = "Отменить";
    del.addEventListener("click", () => {
      if (confirm("Отменить бронь?")) {
        bookings.splice(i, 1);
        saveToStorage("bookings", bookings);
        renderBookings();
      }
    });
    li.appendChild(del);
    bookingList.appendChild(li);
  });
}
renderBookings();

document.getElementById("bookBtn").addEventListener("click", async () => {
  formError.textContent = "";
  const name = document.getElementById("guestNameInput").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = Number(document.getElementById("age").value);

  if (name === "" || email === "" || !age) {
    formError.textContent = "Заполните имя, email и возраст.";
    return;
  }
  if (!email.includes("@")) {
    formError.textContent = "Email должен содержать символ @.";
    return;
  }
  if (age < 18) {
    formError.textContent = "Бронировать номер можно с 18 лет.";
    return;
  }
  const result = await calculate();
  if (!result) return;

  bookings.push({ name, room: result.room.name, nights: result.nights, guests, total: result.total });
  saveToStorage("bookings", bookings);
  renderBookings();
  calcResult.textContent = "Бронь сохранена. " + calcResult.textContent;
});

// ===== Лаба 9: отзывы с JSONPlaceholder, «Загрузить ещё» =====
let reviewPage = 1;
const reviewList = document.getElementById("reviewList");
const moreReviews = document.getElementById("moreReviews");
const reviewLoader = document.getElementById("reviewLoader");

async function loadReviews() {
  moreReviews.disabled = true;
  reviewLoader.style.display = "block";
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${reviewPage}&_limit=3`);
    if (!response.ok) throw new Error("Ошибка " + response.status);
    const posts = await response.json();
    posts.forEach(p => {
      const div = document.createElement("div");
      div.className = "post";
      div.innerHTML = `<h4>${p.title}</h4><p>${p.body}</p>`;
      reviewList.appendChild(div);
    });
    if (posts.length < 3) moreReviews.style.display = "none";
    reviewPage++;
  } catch (error) {
    alert("Не удалось загрузить отзывы: " + error.message);
  } finally {
    moreReviews.disabled = false;
    reviewLoader.style.display = "none";
  }
}
moreReviews.addEventListener("click", loadReviews);

// ===== Старт =====
loadRooms();
loadReviews();
