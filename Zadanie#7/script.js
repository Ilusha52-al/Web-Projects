console.log("Привет, мир!");

let a = 12;
let b = 5;

console.log("Первое число:", a);
console.log("Второе число:", b);
console.log("Сумма:", a + b);

let text = "JavaScript";
console.log("Верхний регистр:", text.toUpperCase());
console.log("Нижний регистр:", text.toLowerCase());

console.log("Разность:", a - b);
console.log("Произведение:", a * b);
console.log("Частное:", a / b);
console.log("Квадрат первого числа:", a ** 2);
console.log("Остаток от деления:", a % b);

let number = a;
console.log("Инкремент:", ++number);
console.log("Декремент:", --number);

function rectangleArea(length, width) {
  return length * width;
}

function formatTime(minutes) {
  let hours = Math.floor(minutes / 60);
  return hours + " ч " + minutes % 60 + " мин";
}

console.log("Задание 1. Площадь прямоугольника:", rectangleArea(a, b), "см²");
console.log("Задание 2. 135 минут:", formatTime(135));
