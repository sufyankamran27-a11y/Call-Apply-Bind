// ===========================
    // TASK 1
    // Accounts
    // ===========================

    const account1 = {
      name: "Sufyan",
      balance: 5000
    };

    const account2 = {
      name: "Ali",
      balance: 8000
    };

    // ===========================
    // TASK 2
    // Withdraw Function
    // ===========================

    function withdraw(amount){

      this.balance -= amount;

      console.log(
        `Withdraw ➜ ${this.name} | Amount: ${amount} | Remaining Balance: ${this.balance}`
      );
    }

    // ===========================
    // TASK 5
    // Deposit Function
    // ===========================

    function deposit(amount){

      this.balance += amount;

      console.log(
        `Deposit ➜ ${this.name} | Amount: ${amount} | Updated Balance: ${this.balance}`
      );
    }

    // ===========================
    // BONUS ATM SYSTEM
    // ===========================

    const ATM = {
      withdrawMoney: withdraw,
      depositMoney: deposit
    };

    // ===========================
    // RUN SYSTEM
    // ===========================

    function runSystem(){

      console.log("===== TASK 1: ACCOUNTS =====");

      console.log(`${account1.name} Balance: ${account1.balance}`);
      console.log(`${account2.name} Balance: ${account2.balance}`);

      // ===========================
      // TASK 3
      // call()
      // ===========================

      console.log("===== TASK 3: call() WITHDRAW =====");

      withdraw.call(account1, 1000);

      withdraw.call(account2, 2000);

      // ===========================
      // TASK 4
      // apply()
      // ===========================

      console.log("===== TASK 4: apply() WITHDRAW =====");

      withdraw.apply(account1, [500]);

      withdraw.apply(account2, [1000]);

      // ===========================
      // TASK 6
      // Deposit using call/apply
      // ===========================

      console.log("===== TASK 6: call() & apply() DEPOSIT =====");

      deposit.call(account1, 3000);

      deposit.apply(account2, [4000]);

      // ===========================
      // TASK 7
      // this lose
      // ===========================

      console.log("===== TASK 7: this LOSE =====");

      function account1Withdraw(amount){

        this.balance -= amount;

        console.log(
          `this.name = ${this?.name} | this.balance = ${this?.balance}`
        );
      }

      const lostFunction = account1Withdraw;

      try{

        lostFunction(100);

      }catch(error){

        console.log("Error: this lost ho gaya");

      }

      // ===========================
      // TASK 8
      // bind()
      // ===========================

      console.log("===== TASK 8: bind() FIX =====");

      const fixedWithdraw = withdraw.bind(account1);

      fixedWithdraw(700);

      // ===========================
      // BONUS ATM SYSTEM
      // ===========================

      console.log("===== BONUS ATM SYSTEM =====");

      ATM.withdrawMoney.call(account1, 200);

      ATM.depositMoney.apply(account2, [500]);

      const bindDeposit = ATM.depositMoney.bind(account1);

      bindDeposit(1000);

      // ===========================
      // FINAL BALANCES
      // ===========================

      console.log("===== FINAL BALANCES =====");

      console.log(`${account1.name}: ${account1.balance}`);

      console.log(`${account2.name}: ${account2.balance}`);
    }

    runSystem();

