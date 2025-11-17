//1
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var BankAccount = /** @class */ (function () {
    function BankAccount(accountNumber, balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.transactionHistory = [];
        if (balance < 0)
            throw new Error("Initial balance cannot be negative.");
        this.recordTransaction('DEPOSIT', balance, 'Initial Balance');
    }
    BankAccount.prototype.recordTransaction = function (type, amount, details) {
        this.transactionHistory.push(__assign({ type: type, amount: amount, timestamp: new Date() }, (details && { details: details })));
    };
    BankAccount.prototype.getAccountInfo = function () {
        return { accountNumber: this.accountNumber, balance: this.balance };
    };
    BankAccount.prototype.deposit = function (amount) {
        if (amount <= 0)
            return false;
        this.balance += amount;
        this.recordTransaction('DEPOSIT', amount);
        return true;
    };
    BankAccount.prototype.withdraw = function (amount) {
        if (amount <= 0 || this.balance < amount)
            return false;
        this.balance -= amount;
        this.recordTransaction('WITHDRAW', amount);
        return true;
    };
    BankAccount.prototype.transferFunds = function (recipient, amount) {
        if (this.withdraw(amount)) {
            recipient.balance += amount;
            this.recordTransaction('TRANSFER_OUT', amount, "Recipient: ".concat(recipient.accountNumber));
            recipient.recordTransaction('TRANSFER_IN', amount, "Sender: ".concat(this.accountNumber));
            return true;
        }
        return false;
    };
    BankAccount.prototype.getTransactionHistory = function () {
        return this.transactionHistory;
    };
    return BankAccount;
}());
// Instance Creation and Operations
var accountA = new BankAccount('GE12TB100012345678', 500);
var accountB = new BankAccount('GE45BG200087654321', 100);
console.log("Initial State:");
console.log("A:", accountA.getAccountInfo());
console.log("B:", accountB.getAccountInfo());
console.log("Operations");
accountA.deposit(150);
accountA.withdraw(50);
accountA.withdraw(700);
console.log("Fund Transfer: ");
if (accountA.transferFunds(accountB, 200)) {
    console.log("Transfer successful: 200 from A to B");
}
else {
    console.log("Transfer failed: ");
}
console.log("Final Balances: ");
console.log("A Final:", accountA.getAccountInfo());
console.log("B Final:", accountB.getAccountInfo());
console.log("Account A History: ");
console.log(accountA.getTransactionHistory());
console.log("Account B History: ");
console.log(accountB.getTransactionHistory());
