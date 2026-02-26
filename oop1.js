// class Person {
//   constructor(fname, lname) {
//     this.firstName = fname;
//     this.lastName = lname;
//   }
//   getFullName() {
//     return `${this.firstName} ${this.lastName}`;
//   }
// }

// const hasin = new Person("Hasin", "Hayder");
// console.log(hasin);
// console.log(hasin.getFullName());

class Account {
  #balance = 0; // encapsulation korlam
  constructor(amount) {
    this.#balance = amount;
  }
  getBalance() {
    return this.#balance;
  }
  deposite(amount) {
    this.#balance += amount;
  }
  withdraw(amount) {
    if (amount > this.#balance) {
      return "Insufficient Balance";
    } else {
      return (this.#balance -= amount);
    }
  }
}
const hasinsAccount = new Account(1000);
hasinsAccount.deposite(500);
console.log(hasinsAccount);
// hasinsAccount.balance = 15000;

hasinsAccount.deposite(500);
console.log(hasinsAccount.getBalance());
