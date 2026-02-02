/*
WEB_U1B2 — JavaScript Strings + Numbers
Pair Programming Lab: Strings & Numbers Boot Camp (NO FUNCTIONS YET)
Names: Julian Pierre  ______________________  (______________________)
*/

console.log("\n=== WEB_U1B2 Pair Lab: Strings & Numbers (No Functions) ===\n");

// ============================================================
// PART A (3–8 min): Strings — build + inspect
// ============================================================

console.log("\n=== PART A: Strings ===\n");

let firstName = "Jacob";
let lastName = "Thomas";
let fullName = firstName + " " + lastName;

console.log("Full name: " + fullName);
console.log("Length: " + fullName.length);
console.log("First char: " + fullName[0]);
console.log("Last char: " + fullName[fullName.length - 1]);

// ============================================================
// PART B (8–14 min): Strings — cleaning + searching
// ============================================================

console.log("\n=== PART B: Clean + Search ===\n");

let messyUsername = "   Nick Armstrong   ";
let cleanUsername = messyUsername.trim().toLowerCase();
cleanUsername = cleanUsername.replaceAll(" ", "_");

console.log("Clean username: " + cleanUsername);
console.log("Includes 'nick': " + cleanUsername.includes("nick"));

let domain = "school.edu";
let email = `${cleanUsername}@${domain}`;

console.log("Email: " + email);

// ============================================================
// PART C (14–20 min): Numbers — math, rounding, modulo
// ============================================================

console.log("\n=== PART C: Numbers ===\n");

let price = 5.5;
let quantity = 2;

let cost = price * quantity;

console.log("Cost raw: " + cost);
console.log("Cost rounded: " + cost.toFixed(2));

let quantityIsEven = (quantity % 2) === 0;

console.log("Quantity is even: " + quantityIsEven);

let rand1to10 = Math.floor(Math.random() * 10) + 1;

console.log("Random 1-10: " + rand1to10);

// ============================================================
// PART D (20–30 min): Conversions + NaN
// ============================================================

console.log("\n=== PART D: Conversions + NaN ===\n");

let inputA = "12";
let inputB = "3.5";
let inputC = "nope";

let numA = Number(inputA);
let numB = Number(inputB);

console.log("A + B = " + (numA + numB));

let numC = Number(inputC);

console.log("C as number: " + numC);

let cIsNaN = Number.isNaN(numC);

console.log("C is NaN: " + cIsNaN);

let safeC = cIsNaN ? 0 : numC;

console.log("safeC: " + safeC);

// ============================================================
// PART E (30–37 min): Mini Receipt
// ============================================================

console.log("\n=== PART E: Mini Receipt ===\n");

let item1Name = "Soda";
let item1Price = 1.5;

let item2Name = "Chips";
let item2Price = 2.0;

let taxRate = 0.07;

let subtotal = item1Price + item2Price;
let taxAmount = subtotal * taxRate;
let total = subtotal + taxAmount;

console.log("Receipt");
console.log(`Item: ${item1Name}  | Price: $${item1Price.toFixed(2)}`);
console.log(`Item: ${item2Name} | Price: $${item2Price.toFixed(2)}`);
console.log(`Subtotal: $${subtotal.toFixed(2)}`);
console.log(`Tax:      $${taxAmount.toFixed(2)}`);
console.log(`Total:    $${total.toFixed(2)}`);

// ============================================================
// REFLECTION
// ============================================================
//
// One string method you used today: trim()