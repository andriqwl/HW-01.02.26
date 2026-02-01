// Завдання 1 - деструктуризація
const user = {
  hobby: "traveling",
  premium: true,
};
user.mood = "happy";
user.hobby = "skydiving";
user.premium = false;

for (const [key, value] of Object.entries(user)) {
  console.log(`${key}: ${value}`);
}

//Завдання 2
const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
};
const countProps = (obj) => {
  let numberOfproperties = 0;
  for (let [brand, model, year] of Object.keys(obj)) {
    numberOfproperties += 1;
  }
  console.log(numberOfproperties);
};
countProps(car);

//Завдання 3
const employees = {
  Max: 3,
  Olena: 5,
  Ivan: 10,
  Maria: 7,
  Dmytro: 2,
  Sofia: 8,
};

const findBestEmployee = (employees) => {
  let bestEmployee = "";
  let maxTasks = 0;

  for (const [name, tasks] of Object.entries(employees)) {
    if (tasks > maxTasks) {
      maxTasks = tasks;
      bestEmployee = name;
    }
  }

  console.log(
    `Найпродуктивніший співробітник: ${bestEmployee} - ${maxTasks} завдань`,
  );
};

findBestEmployee(employees);

//Завдання 4
const countTotalSalary = (employees) => {
  let total = 0;

  for (const [name, salary] of Object.entries(employees)) {
    total += salary;
  }

  return total;
};

const salaries = {
  Andrian: 3000,
  Olena: 4500,
  Ivan: 5000,
};

console.log(countTotalSalary(salaries));

//Завдання 5
const getAllPropValues = (arr, prop) => {
  const values = [];

  for (const { name, age } of arr) {
    if (prop === "name") values.push(name);
    if (prop === "age") values.push(age);
  }

  return values;
};

const users = [
  { name: "Andrian", age: 15 },
  { name: "Olena", age: 20 },
  { name: "Ivan", age: 18 },
];

console.log(getAllPropValues(users, "name"));
console.log(getAllPropValues(users, "age"));

//Завдання 6
const allProducts = [
  { name: "apple", price: 10, quantity: 5 },
  { name: "banana", price: 7, quantity: 10 },
  { name: "orange", price: 12, quantity: 4 },
];

const calculateTotalPrice = (allProdcuts, productName) => {
  for (let { name, price, quantity } of allProducts) {
    if (productName === name) {
      const sum = price * quantity;
      console.log(`"Загальна сума продукту: "${sum}`);
      return sum;
    }
  }
  console.log(`Продукт "${productName}" не знайдено`);
  return 0;
};

calculateTotalPrice(allProducts, "apple");
calculateTotalPrice(allProducts, "banana");
calculateTotalPrice(allProducts, "strawberry");

// Особистий кабінет
const Transaction = {
  DEPOSIT: "deposit",
  WITHDRAW: "withdraw",
};

const account = {
  balance: 1000,
  transactions: [],
  transactionId: 0,

  createTransaction(amount, type) {
    this.transactionId += 1;
    return { id: this.transactionId, type, amount };
  },

  deposit(amount) {
    const transaction = this.createTransaction(amount, Transaction.DEPOSIT);
    this.balance += amount;
    this.transactions.push(transaction);
    console.log(`Внесено: ${amount}. Новий баланс: ${this.balance}`);
  },

  withdraw(amount) {
    if (amount > this.balance) {
      console.log("Недостатньо коштів для зняття!");
      return;
    }
    const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
    this.balance -= amount;
    this.transactions.push(transaction);
    console.log(`Знято: ${amount}. Новий баланс: ${this.balance}`);
  },

  getBalance() {
    console.log(`Баланс: ${this.balance}`);
  },

  showTransactions() {
    console.log("Історія транзакцій:");
    for (const { id, type, amount } of this.transactions) {
      console.log(`ID: ${id}, Тип: ${type}, Сума: ${amount}`);
    }
  },

  getTransactionDetails(id) {
    const transaction = this.transactions.find((t) => t.id === id);
    if (transaction) {
      console.log(`Транзакція ID ${id}:`, transaction);
      return transaction;
    } else {
      console.log(`Транзакція з ID ${id} не знайдена`);
      return null;
    }
  },

  getTransactionTotal(type) {
    let total = 0;
    for (const { type: t, amount } of this.transactions) {
      if (t === type) total += amount;
    }
    console.log(`Загальна сума по типу "${type}": ${total}`);
    return total;
  },
};

account.deposit(500);
account.withdraw(200);
account.withdraw(2000);

account.getBalance();
account.showTransactions();
account.getTransactionDetails(1);

account.getTransactionTotal(Transaction.DEPOSIT);
account.getTransactionTotal(Transaction.WITHDRAW);
