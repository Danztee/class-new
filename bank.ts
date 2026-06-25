// add money - deposit
// withdraw
//  view out balance

class BankAccount {
  balance = 0;
  name = "";

  constructor(name: string) {
    this.name = name;
    this.balance = 0;
  }

  deposit(amount: number) {
    this.balance += amount;
  }

  withdraw(amount: number) {
    if (this.balance < amount) {
      console.log("You don't have enough money");
      return;
    }

    this.balance -= amount;
  }

  viewBalance() {
    console.log(`Daniel's balance is NGN ${this.balance}`);
  }
}

const account = new BankAccount("Daniel");
account.viewBalance();
account.deposit(1000);

account.viewBalance();

account.withdraw(5000);

account.viewBalance();
