// Лабы 11, 13, 14: HTTP-сервер на Express.js
const express = require("express");
const path = require("path");
const math = require("./math");

const app = express();
const PORT = process.env.PORT || 3000;
const rooms = [
  { id: 1, name: "Стандарт", type: "standard", price: 3500, guests: 2, desc: "Уютный номер с видом на двор." },
  { id: 2, name: "Стандарт Twin", type: "standard", price: 3800, guests: 2, desc: "Две раздельные кровати." },
  { id: 3, name: "Комфорт", type: "comfort", price: 5200, guests: 3, desc: "Увеличенная площадь и рабочая зона." },
  { id: 4, name: "Семейный", type: "comfort", price: 6400, guests: 4, desc: "Две комнаты для семьи." },
  { id: 5, name: "Люкс", type: "lux", price: 9800, guests: 2, desc: "Панорамные окна на горы Ала-Тоо." },
  { id: 6, name: "Президентский", type: "lux", price: 15000, guests: 4, desc: "Гостиная, кабинет и терраса." }
];

const services = [
  { name: "Завтрак «шведский стол»", price: 600 },
  { name: "Трансфер из аэропорта Манас", price: 1500 },
  { name: "Спа и сауна", price: 1200 },
  { name: "Экскурсия на Ала-Арчу", price: 3000 }
];

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/about", (req, res) => res.send("Гостиница «Ала-Тоо»: тихий центр Бишкека и вид на горы."));
app.get("/api/info", (req, res) => res.json({ hotel: "Ала-Тоо", city: "Бишкек", stars: 4, phone: "+996 555 00 00 00" }));
app.get("/api/rooms", (req, res) => res.json(rooms));
app.get("/api/rooms/:id", (req, res) => {
  const room = rooms.find(r => r.id === Number(req.params.id));
  if (!room) return res.status(404).json({ error: "Номер не найден" });
  res.json(room);
});
app.get("/api/services", (req, res) => res.json(services));

// Расчёт стоимости: использует модуль math.js
app.get("/api/calc", (req, res) => {
  const price = Number(req.query.price);
  const nights = Number(req.query.nights);
  if (!price || !nights || nights < 1) return res.status(400).json({ error: "Неверные данные" });
  const sum = math.multiply(price, nights);
  const percent = nights >= 5 ? 10 : 0;
  res.json({ sum, percent, total: math.discount(sum, percent) });
});

app.listen(PORT, () => console.log(`Сервер работает: http://localhost:${PORT}`));
