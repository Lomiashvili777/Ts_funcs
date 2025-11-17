
//1

// interface Rectangle {
//   width: number
//   height: number
// }



// function calculateRectangleArea(rectangle: Rectangle): number {
//   return rectangle.width * rectangle.height
// }


// const rect = { width: 5, height: 10 }
// const area = calculateRectangleArea(rect)
// console.log(`მართკუთხედის ფართობია: ${area}`) 

//2

// interface Rectangle {
//   width: number
//   height: number
// }


// function calculateRectanglePerimeter(rectangle: Rectangle): number {
//   return 2 * (rectangle.width + rectangle.height)
// }

// const rectAnglearc = { width: 7, height: 3 }
// const perimeter = calculateRectanglePerimeter(rectAnglearc)
// console.log(`მართკუთხედის პერიმეტრია: ${perimeter}`)

//3

// interface Circle {
//   radius: number
// }


// function calculateCircleArea(circle: Circle): number {
//   return Math.PI * Math.pow(circle.radius, 2)
 
// }


// const myCircle = { radius: 4 }
// const area = calculateCircleArea(myCircle)
// console.log(`წრის ფართობია: ${area}`)

//4



// interface Circle {
//   radius: number
// }


// function calculateCirclePerimeter(circle: Circle): number {
//   return 2 * Math.PI * circle.radius
// }


// const largeCircle = { radius: 8 }
// const perimeter = calculateCirclePerimeter(largeCircle)
// console.log(`წრის პერიმეტრია: ${perimeter}`)


//5

// function addNumbers(a: number, b: number): number {
//   return a + b
// }


// const sum = addNumbers(15, 7)
// console.log(`ჯამი: ${sum}`)

//6

// function multiplyNumbers(a: number, b: number): number {
//   return a * b
// }

// const product = multiplyNumbers(9, 6)
// console.log(`ნამრავლი: ${product}`)

//7


// function capitalizeString(str: string): string {
//   if (str.length === 0) {
//     return ""
//   }
//   return str.charAt(0).toUpperCase() + str.slice(1)
// }

// const text = "typesScript"
// const capitalized = capitalizeString(text)
// console.log(`კაპიტალიზებული: ${capitalized}`)

//8

// function filterEvenNumbers(numbers: number[]): number[] {
//   return numbers.filter((num: number) => num % 2 === 0)
// }

// const allNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// const evenNumbers = filterEvenNumbers(allNumbers)
// console.log(`ლუწი რიცხვები: ${evenNumbers}`)

//9

// function findMax(numbers: number[]): number {
//   return Math.max(...numbers)
// }


// const data = [10, 5, 42, 3, 99, 12]
// const maxNumber = findMax(data)
// console.log(`მაქსიმალური რიცხვია: ${maxNumber}`)




//10


// function isPalindrome(str: string): boolean {
//   const cleanStr: string = str.toLowerCase().replace(/[^a-zA-Z0-9]/g, "")
//   const reversedStr: string = cleanStr.split("").reverse().join("")
//   return cleanStr === reversedStr
// }

// const palindrome1 = "A man, a plan, a canal: Panama" // :)
// const palindrome2 = "hello"

// console.log(`"${palindrome1}" არის პალინდრომი? ${isPalindrome(palindrome1)}`) 
// console.log(`"${palindrome2}" არის პალინდრომი? ${isPalindrome(palindrome2)}`)


//11
// function calculateFactorial(n: number): number {

//   if (n === 0 || n === 1) {
//     return 1
//   }
//   if (n > 1) {
//     return n * calculateFactorial(n - 1)
//   }
//   throw new Error("ფაქტორიალი განსაზღვრულია მხოლოდ არაუარყოფითი მთელი რიცხვებისთვის.")
// }

// const fact5 = calculateFactorial(5)
// console.log(`5-ის ფაქტორიალი: ${fact5}`) 

// try {
//   calculateFactorial(-2)
// } catch (error) {
//   if (error instanceof Error) {
//     console.error(error.message)
//   } else {
//     console.error("უცნობი შეცდომა მოხდა:", error)
//   }
// }


/////12

// class Rectangle {
//   width: number
//   height: number

//   constructor(width: number, height: number) {
//     this.width = width
//     this.height = height
//   } //კლასებში ეს იგულისხმება ?


   
//   calculateArea(): number {
//     return this.width * this.height
//   }


  
//   calculatePerimeter(): number {
//     return 2 * (this.width + this.height)
//   }
// }

// class Circle {
//   radius: number

//   constructor(radius: number) {
//     this.radius = radius
//   }


//   calculateArea(): number {
//     return Math.PI * this.radius ** 2
//   }


//   calculatePerimeter(): number {
//     return 2 * Math.PI * this.radius
//   }
// }


// function addNumbers(a: number, b: number): number {
//   return a + b
// }

// function multiplyNumbers(a: number, b: number): number {
//   return a * b
// }

// function capitalizeString(str: string): string {
//   if (str.length === 0) {
//     return ""
//   }
//   return str.charAt(0).toUpperCase() + str.slice(1)
// }

// function filterEvenNumbers(numbers: number[]): number[] {
//   return numbers.filter((num) => num % 2 === 0)
// }

// function findMax(numbers: number[]): number {
//   if (numbers.length === 0) {
//       throw new Error("მასივი არ უნდა იყოს ცარიელი.")
//   }
//   return Math.max(...numbers)
// }

// function isPalindrome(str: string): boolean {
//   const cleanStr = str.toLowerCase().replace(/[^a-zA-Z0-9]/g, "")
//   const reversedStr = cleanStr.split("").reverse().join("")
//   return cleanStr === reversedStr
// }

// function calculateFactorial(n: number): number {
//   if (n < 0 || !Number.isInteger(n)) {
//     throw new Error("ფაქტორიალი განსაზღვრულია მხოლოდ არაუარყოფითი მთელი რიცხვებისთვის.")
//   }
//   if (n === 0 || n === 1) {
//     return 1
//   }
//   return n * calculateFactorial(n - 1)
// }

// const rectangleInstance = new Rectangle(5, 8)
// const circleInstance = new Circle(3)

// const rectangleArea = rectangleInstance.calculateArea()
// const rectanglePerimeter = rectangleInstance.calculatePerimeter()

// const circleArea = circleInstance.calculateArea()
// const circlePerimeter = circleInstance.calculatePerimeter()

// console.log(`Rectangle Area: ${rectangleArea}, Perimetr: ${rectanglePerimeter}`)
// console.log(`Circle Area: ${circleArea}, Perimeter: ${circlePerimeter}`)


// const sumResult = addNumbers(5, 3)
// const multiplicationResult = multiplyNumbers(4, 7)
// const capitalizedString = capitalizeString("leo magariaa")
// const evenNumbers = filterEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8])



// console.log(`Sum: ${sumResult}`)
// console.log(`Multiplicatin: ${multiplicationResult}`)
// console.log(`Capitalized String: ${capitalizedString}`)
// console.log(`Even Nubers: ${evenNumbers}`)



// const maxNumber = findMax([23, 56, 12, 89, 43])
// const isPalindromeResult = isPalindrome("A man, a plan, a canal, Panama")
// const factorialResult = calculateFactorial(5)




// console.log(`Max Number: ${maxNumber}`)
// console.log(`Is Palindrom: ${isPalindromeResult}`)
// console.log(`Factrial: ${factorialResult}`)



//13 


interface Transaction {
  type: 'DEPOSIT' | 'WITHDRAW' | 'TRANSFER_IN' | 'TRANSFER_OUT'
  amount: number
  timestamp: Date
  details?: string
}

interface AccountInfo {
  accountNumber: string
  balance: number
}

class BankAccount {
  private transactionHistory: Transaction[] = []

  constructor(private readonly accountNumber: string, private balance: number) {
    if (balance < 0) throw new Error("Initial balanc cannot be negative.")
    this.recordTransaction('DEPOSIT', balance, 'Initia Balance')
  }

  private recordTransaction(type: Transaction['type'], amount: number, details?: string): void {
    this.transactionHistory.push({ type, amount, timestamp: new Date(), ...(details && { details }) })
  }

  getAccountInfo(): AccountInfo {
    return { accountNumber: this.accountNumber, balance: this.balance }
  }

  deposit(amount: number): boolean {
    if (amount <= 0) return false
    this.balance += amount
    this.recordTransaction('DEPOSIT', amount)
    return true
  }

  withdraw(amount: number): boolean {
    if (amount <= 0 || this.balance < amount) return false
    this.balance -= amount
    this.recordTransaction('WITHDRAW', amount)
    return true
  }

  transferFunds(recipient: BankAccount, amount: number): boolean {
    if (this.withdraw(amount)) {
      recipient.balance += amount
      this.recordTransaction('TRANSFER_OUT', amount, `Recipit: ${recipient.accountNumber}`)
      recipient.recordTransaction('TRANSFER_IN', amount, `Sender: ${this.accountNumber}`)
      return true
    }
    return false
  }

  getTransactionHistory(): readonly Transaction[] {
    return this.transactionHistory
  }
}
const accountA = new BankAccount('GE12TB100012345678', 500)
const accountB = new BankAccount('GE45BG200087654321', 100)

console.log("Initial State:")
console.log(`A:`, accountA.getAccountInfo())
console.log(`B:`, accountB.getAccountInfo())

console.log("Operations")
accountA.deposit(150)
accountA.withdraw(50)
accountA.withdraw(700)

console.log("Fund Transfer: ")
if (accountA.transferFunds(accountB, 200)) {
    console.log(`Transfer successful: 200 from A to B`)
} else {
    console.log(`Transfer failed: `)
}

console.log("Final Balances: ")
console.log(`A Final:`, accountA.getAccountInfo())
console.log(`B Final:`, accountB.getAccountInfo())

console.log("Account A History: ")
console.log(accountA.getTransactionHistory())

console.log("Account B History: ")
console.log(accountB.getTransactionHistory())


//რავი რაღაცა ტაიპ სკრიპტის ვიდეოებს ვუყურე და წესით ეს ბანკ მომენტი სწორედ გავაკეთე <3
