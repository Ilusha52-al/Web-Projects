function loveCalculator() {
  let firstName = prompt("Введите первое имя");
  if (!firstName || !firstName.trim()) return;

  let secondName = prompt("Введите второе имя");
  if (!secondName || !secondName.trim()) return;

  let result = Math.floor(Math.random() * 101);
  alert(firstName.trim() + " подходит к " + secondName.trim() + " на " + result + " процентов!");
}

function bmiCalculator() {
  let weight = prompt("Введите вес в килограммах");
  if (weight === null) return;

  let height = prompt("Введите рост в метрах, например 1,75");
  if (height === null) return;

  weight = Number(weight.replace(",", "."));
  height = Number(height.replace(",", "."));

  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    alert("Введите положительные числа");
    return;
  }

  let bmi = weight / height ** 2;

  if (bmi <= 18.5) {
    alert("Недостаточный вес");
  } else if (bmi <= 25) {
    alert("Нормально");
  } else if (bmi <= 30) {
    alert("У вас излишек веса");
  } else {
    alert("Ожирение");
  }
}

function checkYear() {
  let year = prompt("Введите год");
  if (year === null) return;

  year = Number(year);

  if (!Number.isInteger(year) || year <= 0) {
    alert("Введите целый положительный год");
  } else if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
    alert("Високосный год");
  } else {
    alert("Не является високосным");
  }
}

let names = ["Дима", "Катя", "Петр", "Лена"];

function choosePayer(names) {
  let index = Math.floor(Math.random() * names.length);
  alert("Оплачивать будет " + names[index]);
}
