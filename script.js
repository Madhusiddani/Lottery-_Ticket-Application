const ticketDisplay = document.getElementById("ticket-number");
const winningDisplay = document.getElementById("winning-number");
const resultMsg = document.getElementById("result-msg");
const prizeMsg = document.getElementById("prize-msg");
const buyBtn = document.getElementById("buy-btn");
const drawBtn = document.getElementById("draw-btn");

let userTicket = null;

// 🎁 100+ Prizes (same as before)
const prizes = [
  "🚗 Brand New Car", "🏍️ Yamaha Bike", "📱 iPhone 16 Pro", "💻 MacBook Air M3",
   "📺 Samsung Smart TV 55 inch", "⌚ Apple Watch Ultra 2", "🎮 PlayStation 5",
  "🧳 Trip to Maldives", "💰 Cash Prize ₹50,000", "💎 Gold Necklace",
  "🎧 Sony Headphones", "📷 Canon DSLR Camera", "🛵 Electric Scooter",
  "🏠 Apartment worth ₹10 Lakhs", "🎟️ Netflix 1-Year Subscription",
  "📘 Amazon Gift Card ₹5000", "🍔 Free McDonald's for 6 Months",
  "🍕 Domino's Pizza Vouchers", "🎫 Movie Tickets for a Year",
  "🎓 Free Udemy Course", "👕 Branded T-Shirt Set", "👗 Designer Dress",
  "🖥️ Dell Monitor 27 inch", "🖱️ Gaming Mouse", "⌨️ RGB Keyboard",
  "📀 Spotify Premium 1 Year", "🎤 Karaoke Mic", "🪑 Gaming Chair",
  "🎢 Amusement Park Tickets", "🛫 Free Flight Ticket",
  "🛍️ Shopping Voucher ₹10,000", "🎂 Custom Birthday Cake",
  "🍫 Chocolate Gift Hamper", "🎨 Painting Kit", "📚 Book Set",
  "🎒 College Backpack", "🕶️ Ray-Ban Sunglasses", "🧥 Leather Jacket",
  "💼 Laptop Bag", "🖋️ Parker Pen Set", "🏆 Trophy of Achievement",
  "💡 Smart Bulb Kit", "🪙 Crypto Reward ₹5000", "🎲 Board Game Set",
  "🎯 Dartboard Game", "🎹 Electronic Keyboard", "🎻 Violin", "🎸 Acoustic Guitar",
  "📡 Wi-Fi Router", "🧊 Mini Fridge", "☕ Coffee Machine", "🍳 Air Fryer",
  "🍾 Gift Basket", "🧴 Skincare Kit", "💍 Silver Ring", "🌴 Vacation in Goa",
  "🎁 Mystery Gift Box", "💵 ₹1 Lakh Cash Reward", "🏖️ Resort Stay",
  "🍱 Zomato Gold Membership", "📅 Calendar + Planner Combo",
  "📞 Bluetooth Speaker", "💐 Flower Bouquet Delivery", "🐶 Pet Care Kit",
  "🎀 Perfume Collection", "🧸 Teddy Bear Gift", "🎁 Surprise Box",
  "🎈 Birthday Party Set", "💳 Visa Gift Card ₹2000", "🎧 JBL Earphones",
  "📱 Samsung Galaxy Phone", "💻 ASUS Laptop", "📸 GoPro Camera",
  "🎽 Fitness Band", "🩳 Sportswear Kit", "🧘 Yoga Mat", "🥇 Medal of Excellence",
  "🏦 ₹5000 Bank Deposit", "🎆 Fireworks Box", "🎡 Travel Voucher ₹10,000",
  "📦 Mystery Box Worth ₹25,000"
];

// 🎟 Generate 4-digit Number
function generateNumber() {
  return Math.floor(1000 + Math.random() * 9000);
}

// 🟡 Buy Ticket
buyBtn.addEventListener("click", () => {
  userTicket = generateNumber();
  ticketDisplay.textContent = userTicket;
  winningDisplay.textContent = "----";
  resultMsg.textContent = "";
  prizeMsg.textContent = "";
});

// 🎯 Draw Lottery (with occasional wins)
drawBtn.addEventListener("click", () => {
  if (!userTicket) {
    alert("Please buy a ticket first!");
    return;
  }

  let winningNumber;

  // 🎲 20% chance to win
  const winChance = Math.random();
  if (winChance < 0.2) {
    winningNumber = userTicket; // exact match ✅
  } else {
    // generate a different number (ensure it's not the same)
    do {
      winningNumber = generateNumber();
    } while (winningNumber === userTicket);
  }

  winningDisplay.textContent = winningNumber;

  if (winningNumber === userTicket) {
    const randomPrize = prizes[Math.floor(Math.random() * prizes.length)];
    resultMsg.textContent = "🎉 Congratulations! You WON!";
    resultMsg.style.color = "#00ff99";
    prizeMsg.textContent = `🏆 You won: ${randomPrize}`;
    launchConfetti();
  } else {
    resultMsg.textContent = "😔 Better luck next time!";
    resultMsg.style.color = "#ff5555";
    prizeMsg.textContent = "";
  }
});

// 🎊 Confetti Animation
function launchConfetti() {
  const duration = 3 * 1000;
  const end = Date.now() + duration;
  const colors = ["#ff0000", "#ffffff", "#00ff00", "#ffcc00"];

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: colors,
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: colors,
    });

    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}
