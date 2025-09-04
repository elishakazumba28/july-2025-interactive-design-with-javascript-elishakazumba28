document.getElementById("check-age-btn").addEventListener("click", function() {
  let memberAge = Number(document.getElementById("age-input").value);
  let membershipMessage;

  if (memberAge >= 18) {
    membershipMessage = "Access granted! Enjoy our exclusive Galaxy Lounge.";
  } else {
    membershipMessage = "Access denied. Must be 18+ to enter the Galaxy Lounge.";
  }

  document.getElementById("conditional-output").textContent = membershipMessage;
});

function dailySpecial() {
  let specials = ["Galaxy Latte", "Meteor Muffin", "Starry Smoothie"];
  let randomIndex = Math.floor(Math.random() * specials.length);
  return `Today's special: ${specials[randomIndex]}`;
}

function calculatePoints(orderCount) {
  return orderCount * 10;
}

document.getElementById("greet-btn").addEventListener("click", function() {
  document.getElementById("greet-output").textContent = dailySpecial();
});

let menuItems = ["Cosmic Coffee", "Lunar Latte", "Nebula Nectar"];
let loopList = document.getElementById("loop-list");

for (let i = 0; i < menuItems.length; i++) {
  let li = document.createElement("li");
  li.textContent = `Menu Item ${i+1}: ${menuItems[i]}`;
  loopList.appendChild(li);
}

let specialsCount = 1;
while (specialsCount <= 3) {
  let li = document.createElement("li");
  li.textContent = `Special Combo ${specialsCount}`;
  loopList.appendChild(li);
  specialsCount++;
}

document.getElementById("change-title-btn").addEventListener("click", function() {
  document.getElementById("main-title").textContent = "Galaxy Café - Dashboard Updated!";
});

document.getElementById("dom-btn").addEventListener("click", function() {
  document.getElementById("dom-text").textContent = "🚀 New arrivals in the menu today!";
});

document.getElementById("part4").style.backgroundColor = "#e0f7fa";
