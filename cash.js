// ===== SELECT ELEMENTS =====
const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const form = document.querySelector("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const historyList = document.getElementById("historyList");
const resetBtn = document.getElementById("resetHistory");

// ===== LOAD DATA =====
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let history = JSON.parse(localStorage.getItem("history")) || [];

// ===== ADD TRANSACTION =====
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (text.value.trim() === "" || amount.value.trim() === "") {
      alert("Please enter description and amount");
      return;
    }

    const transaction = {
      id: Date.now(),          // this code change the inputs string to int & int to string for calculation
      text: text.value,
      amount: +amount.value
    };

    // main list (editable)
    transactions.push(transaction);

    // history list (permanent)
    history.push(transaction);

    // save both
    localStorage.setItem("transactions", JSON.stringify(transactions));
    localStorage.setItem("history", JSON.stringify(history));

    addTransactionDOM(transaction);
    updateValues();

    text.value = "";
    amount.value = "";
  });
}

// ===== ADD TO MAIN PAGE =====
function addTransactionDOM(transaction) {
  if (!list) return;

  const li = document.createElement("li");
  li.classList.add(transaction.amount < 0 ? "minus" : "plus");

  li.innerHTML = `
    ${transaction.text}
    <span>${transaction.amount < 0 ? "-" : "+"}RS.${Math.abs(transaction.amount)}</span>
    <button onclick="removeTransaction(${transaction.id})">DEL</button>
  `;

  list.appendChild(li);
}

// ===== DELETE FROM MAIN PAGE ONLY =====
function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);

  localStorage.setItem("transactions", JSON.stringify(transactions));

  init();
}

// ===== UPDATE BALANCE + MESSAGE =====
function updateValues() {
  if (!balance) return;

  const amounts = transactions.map(t => t.amount);

  const total = amounts.reduce((a, b) => a + b, 0).toFixed(2);

  const inc = amounts
    .filter(a => a > 0)
    .reduce((a, b) => a + b, 0)
    .toFixed(2);

  const exp = (
    amounts
      .filter(a => a < 0)
      .reduce((a, b) => a + b, 0) * -1
  ).toFixed(2);

  balance.innerText = `RS.${total}`;
  income.innerText = `RS.${inc}`;
  expense.innerText = `RS.${exp}`;

 // show message 
  const message = document.getElementById("message");
  const totalBalance = amounts.reduce((a, b) => a + b, 0);

  if (message) {
    if (totalBalance > 0) {
      message.innerText = "You have good money. Handle it wisely 💰";
      message.className = "good";
    } 
    else if (totalBalance < 0) {
      message.innerText = "Your expenses are more than your income ⚠️";
      message.className = "bad";
    } 
    else {
      message.innerText = "";
      message.className = "";
    }
  }
}

// ===== INIT MAIN PAGE =====
function init() {
  if (!list) return;

  list.innerHTML = "";
  transactions.forEach(addTransactionDOM);
  updateValues();
}

init();

// ===== HISTORY PAGE =====
if (historyList) {
  historyList.innerHTML = "";

  history.forEach(t => {
    const li = document.createElement("li");
    li.textContent = `${t.text} : RS.${t.amount}`;
    historyList.appendChild(li);
  });
}

// ===== HISTORY BUTTON ANIMATION =====
document.querySelector(".history-btn")?.addEventListener("click", function (e) {
  e.preventDefault();

  document.body.style.opacity = "0";
  document.body.style.transition = "0.5s";

  setTimeout(() => {
    window.location.href = "history.html";
  }, 500);
});
if (resetBtn) {
  resetBtn.addEventListener("click", function () {
    const confirmReset = confirm("Are you sure you want to clear all history?");

    if (confirmReset) {
      localStorage.removeItem("history");
      location.reload();
    }
  });
}