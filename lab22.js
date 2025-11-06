// 1. Функція, яка приймає колбек і викликає його через 2 секунди
function delayedCallback(callback) {
  setTimeout(() => {
    callback();
  }, 2000);
}

function sayHello() {
  console.log("1️⃣ Привіт після 2 секунд!");
}

delayedCallback(sayHello);

// 2. Об'єкт car з методом showDetails та стрілковим колбеком
const car = {
  brand: "Toyota",
  model: "Camry",
  year: 2020,
  showDetails: function() {
    setTimeout(() => {
      console.log(`2️⃣ Марка: ${this.brand}, Модель: ${this.model}, Рік: ${this.year}`);
    }, 1000);
  }
};

car.showDetails();

// 3. Стрілкова функція для обчислення добутку двох чисел
const multiply = (a, b) => a * b;
console.log("3️⃣ Добуток 5 * 3 =", multiply(5, 3));

// 4. Функція sum, яка приймає будь-яку кількість аргументів і використовує apply
function sum() {
  return Array.prototype.reduce.apply(arguments, [(acc, curr) => acc + curr, 0]);
}

console.log("4️⃣ Сума чисел 1, 2, 3, 4, 5 =", sum(1, 2, 3, 4, 5));

// 5. Використання bind для фіксованого контексту
const user = {
  name: "Олена",
  sayHello: function() {
    console.log(`5️⃣ Привіт, я ${this.name}`);
  }
};

const greet = user.sayHello.bind(user);
greet();

// 6. Використання call для правильного контексту this
function showName() {
  console.log(`6️⃣ Моє ім'я: ${this.name}`);
}

const person = { name: "Іван" };
showName.call(person);