console.log("Начало программы");

setTimeout(function () {
  console.log("Прошло полсекунды");
}, 500);

let count = 0;

let interval = setInterval(function () {
  count++;
  console.log("Прошло секунд:", count);

  if (count === 3) {
    clearInterval(interval);
    console.log("Интервал остановлен");
  }
}, 1000);
