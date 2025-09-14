// Create Customer Records
let customers = [
  {
    name: "Ava Martinez",
    email: "ava.martinez@example.com",
    purchases: ["Starter Pack", "Monthly Subscription"]
  },
  {
    name: "Liam Chen",
    email: "liam.chen@example.com",
    purchases: ["Gift Card"]
  },
  {
    name: "Noah Patel",
    email: "noah.patel@example.com",
    purchases: ["Annual Plan", "Addon: Priority Support"]
  }
];
// adding new custo with push 
customers.push({
  name: "Sophia Johnson",
  email: "sophia.johnson@example.com",
  purchases: ["Trial", "Upgrade: Pro"]
});
//remove first custo 
let removed = customers.shift();
//update email 
let liam = customers.find(c => c.name === "Liam Chen");
if (liam) liam.email = "liam.c.2025@example.com";

// Add a new purchase 
let noah = customers.find(c => c.name === "Noah Patel");
if (noah) noah.purchases.push("Referral Bonus");
//Displaying customer info 
console.log("=== Customer Records ===");
customers.forEach((c, i) => {
  console.log(
    `${i + 1}. ${c.name} — ${c.email} | Total Purchases: ${c.purchases.length}`
  );
});