class Account {
  #balance = 0;
  constructor(amount) {
    this.#balance = amount;
  }
  getBalance(amount) {
    return this.#balance;
  }
  deposite(amount) {
    if (typeof amount === "number" && !isNaN(amount)) {
      if (amount > 0) {
        return (this.#balance += amount * 1);
      }
    }
    return this.#balance;
  }
  withdraw(amount) {
    if (typeof amount !== "number" || isNaN(amount)) {
      return "Enter a valid number";
    } else {
      if (amount > 0) {
        if (amount > this.#balance) {
          return "Insufficient Balance";
        } else {
          this.#balance -= amount;
          return amount;
        }
      }
      return "Enter a valid number";
    }
  }
}

const hasinsAccount = new Account(0);

function add() {
  const balance = document.querySelector("input").value;
  const check = hasinsAccount.deposite(Number(balance));
  const readBalance = hasinsAccount.getBalance();
  showCurrenBalance(readBalance);
}

function deduct() {
  const balance = document.querySelector("input").value;
  const check = hasinsAccount.withdraw(Number(balance));
  console.log(check);
  const withdrawBalance = document.querySelector("#result-withdraw span");
  withdrawBalance.textContent = check;

  const readBalance = hasinsAccount.getBalance();
  showCurrenBalance(readBalance);
}
function showCurrenBalance(check) {
  const currentBalance = document.querySelector("#result-current-balance span");
  currentBalance.textContent = check;
}
document.getElementById("add").addEventListener("click", add);
document.getElementById("deduct").addEventListener("click", deduct);
