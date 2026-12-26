const ms = require("ms");

let time = process.argv[2] || "5s";
let seconds = ms(time) / 1000;

if (!Number.isInteger(seconds) || seconds <= 0) {
  console.log("Укажите положительное целое число секунд с единицей времени, например 10s или 2m.");
  process.exit(1);
}

console.log("Таймер запущен на", seconds, "сек.");

let timer = setInterval(function () {
  seconds--;

  if (seconds === 0) {
    clearInterval(timer);
    console.log("Время вышло!");
  } else {
    console.log("Осталось секунд:", seconds);
  }
}, 1000);
