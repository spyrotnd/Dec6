// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables - const for name and city, let for visits, then a template string
const myName = "Tim";
const myCity = "Toronto";
let visits = 0;
visits = visits + 1;
show(`Hello, ${myName} from ${myCity}. Visits: ${visits}.`);

// Task 2: Function and if - returns a ticket type based on age
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}
show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Array - count the places, show the last one, then list each with for...of
const places = ["Library", "Gym", "Cafeteria", "Student Centre", "Bookstore"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places) {
  show(`Place: ${place}`);
}

// Task 4: Objects - an array of menu objects, shown as "Title: $price"
const menu = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Muffin", category: "Snacks", price: 3 },
  { title: "Pasta", category: "Meals", price: 9 },
  { title: "Green Tea", category: "Drinks", price: 2 },
];
for (const dish of menu) {
  show(`${dish.title}: $${dish.price}`);
}

// Task 5: Function with a loop - adds up the price of every object in an array
function totalPrice(list) {
  let total = 0;
  for (const entry of list) {
    total = total + entry.price;
  }
  return total;
}
show(`Total price: $${totalPrice(menu)}`);
