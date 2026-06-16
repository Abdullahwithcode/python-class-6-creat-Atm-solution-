// ─── ATM STATE ───────────────────────────────────────────
let pin = "1234";
let balance = 50000;
let attempts = 0;
const MAX_ATTEMPTS = 3;
let pinBuffer = "";

// ─── HELPERS ─────────────────────────────────────────────
function fmt(amount) {
  return "PKR " + Number(amount).toLocaleString("en-PK");
}

function updateBalanceDisplays() {
  document.getElementById("balanceDisplay").textContent = fmt(balance);
  document.getElementById("balanceAmt").textContent = fmt(balance);
}

function showMsg(id, text, type) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = "msg-box " + type;
  if (type === "success") {
    setTimeout(() => { el.textContent = ""; el.className = "msg-box"; }, 3000);
  }
}

// ─── PIN KEYPAD (for PIN input field) ────────────────────
function keyPress(digit) {
  const active = document.querySelector(".screen-content:not(.hidden)");
  // Only use keypad buffer on the main PIN screen
  if (active && active.id === "pinScreen") {
    if (pinBuffer.length < 4) {
      pinBuffer += digit;
      document.getElementById("pinInput").value = pinBuffer;
      updateDots(pinBuffer.length);
    }
  }
}

function clearPin() {
  pinBuffer = "";
  const pinInput = document.getElementById("pinInput");
  if (pinInput) { pinInput.value = ""; updateDots(0); }
  document.getElementById("pinError").textContent = "";
}

function backspace() {
  const active = document.querySelector(".screen-content:not(.hidden)");
  if (active && active.id === "pinScreen") {
    pinBuffer = pinBuffer.slice(0, -1);
    document.getElementById("pinInput").value = pinBuffer;
    updateDots(pinBuffer.length);
  }
}

function updateDots(count) {
  for (let i = 1; i <= 4; i++) {
    const dot = document.getElementById("dot" + i);
    dot.className = i <= count ? "dot filled" : "dot";
  }
}

// Support typing in PIN input directly
document.addEventListener("DOMContentLoaded", () => {
  const pinInput = document.getElementById("pinInput");
  pinInput.addEventListener("input", () => {
    pinBuffer = pinInput.value.replace(/\D/g, "").slice(0, 4);
    pinInput.value = pinBuffer;
    updateDots(pinBuffer.length);
  });
  pinInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") verifyPIN();
  });
});

// ─── PIN VERIFICATION ─────────────────────────────────────
function verifyPIN() {
  const entered = (document.getElementById("pinInput").value || pinBuffer).trim();

  if (entered.length !== 4) {
    document.getElementById("pinError").textContent = "⚠️ Please enter a 4-digit PIN.";
    return;
  }

  if (entered === pin) {
    attempts = 0;
    pinBuffer = "";
    document.getElementById("pinInput").value = "";
    updateDots(0);
    document.getElementById("pinError").textContent = "";
    document.getElementById("menuWelcome").textContent = "👋 Welcome to Abdullah Bank!";
    updateBalanceDisplays();
    switchScreen("menuScreen");
    document.getElementById("screenHeader").textContent = "● SESSION ACTIVE";
  } else {
    attempts++;
    clearPin();
    if (attempts >= MAX_ATTEMPTS) {
      switchScreen("blockedScreen");
      document.getElementById("screenHeader").textContent = "⛔ CARD BLOCKED";
    } else {
      const left = MAX_ATTEMPTS - attempts;
      document.getElementById("pinError").textContent =
        `❌ Incorrect PIN. ${left} attempt${left !== 1 ? "s" : ""} remaining.`;
      // Shake animation
      const screen = document.querySelector(".atm-screen");
      screen.style.animation = "none";
      screen.offsetHeight;
      screen.style.animation = "shake 0.4s ease";
    }
  }
}

// Add shake keyframe dynamically
const style = document.createElement("style");
style.textContent = `
  @keyframes shake {
    0%,100%{transform:translateX(0)}
    20%{transform:translateX(-6px)}
    40%{transform:translateX(6px)}
    60%{transform:translateX(-4px)}
    80%{transform:translateX(4px)}
  }
`;
document.head.appendChild(style);

// ─── SCREEN NAVIGATION ───────────────────────────────────
function switchScreen(id) {
  document.querySelectorAll(".screen-content").forEach(s => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

function showScreen(id) {
  // Reset messages before showing
  ["depositMsg", "withdrawMsg", "pinChangeMsg"].forEach(m => {
    const el = document.getElementById(m);
    if (el) { el.textContent = ""; el.className = "msg-box"; }
  });
  ["depositAmt", "withdrawAmt", "oldPin", "newPin", "confirmPin"].forEach(f => {
    const el = document.getElementById(f);
    if (el) el.value = "";
  });
  updateBalanceDisplays();
  switchScreen(id);
}

function goBack() {
  updateBalanceDisplays();
  switchScreen("menuScreen");
}

// ─── DEPOSIT ─────────────────────────────────────────────
function doDeposit() {
  const raw = document.getElementById("depositAmt").value.trim();
  const amount = parseFloat(raw);

  if (!raw || isNaN(amount)) {
    showMsg("depositMsg", "⚠️ Please enter a valid amount.", "error"); return;
  }
  if (amount <= 0) {
    showMsg("depositMsg", "❌ Amount must be greater than 0.", "error"); return;
  }
  if (!Number.isInteger(amount)) {
    showMsg("depositMsg", "⚠️ Please enter a whole number amount.", "error"); return;
  }

  balance += amount;
  updateBalanceDisplays();
  document.getElementById("depositAmt").value = "";
  showMsg("depositMsg", `✅ ${fmt(amount)} deposited successfully! New balance: ${fmt(balance)}`, "success");
}

// ─── WITHDRAW ────────────────────────────────────────────
function doWithdraw() {
  const raw = document.getElementById("withdrawAmt").value.trim();
  const amount = parseFloat(raw);

  if (!raw || isNaN(amount)) {
    showMsg("withdrawMsg", "⚠️ Please enter a valid amount.", "error"); return;
  }
  if (amount <= 0) {
    showMsg("withdrawMsg", "❌ Amount must be greater than 0.", "error"); return;
  }
  if (!Number.isInteger(amount)) {
    showMsg("withdrawMsg", "⚠️ Please enter a whole number amount.", "error"); return;
  }
  if (amount > balance) {
    showMsg("withdrawMsg", `❌ Insufficient Balance! Available: ${fmt(balance)}`, "error"); return;
  }

  balance -= amount;
  updateBalanceDisplays();
  document.getElementById("withdrawAmt").value = "";
  showMsg("withdrawMsg", `✅ ${fmt(amount)} withdrawn successfully! Remaining: ${fmt(balance)}`, "success");
}

// ─── CHANGE PIN ──────────────────────────────────────────
function doChangePin() {
  const oldPin = document.getElementById("oldPin").value.trim();
  const newPin = document.getElementById("newPin").value.trim();
  const confirmPin = document.getElementById("confirmPin").value.trim();

  if (!oldPin || !newPin || !confirmPin) {
    showMsg("pinChangeMsg", "⚠️ Please fill in all fields.", "error"); return;
  }
  if (oldPin !== pin) {
    showMsg("pinChangeMsg", "❌ Current PIN is incorrect.", "error"); return;
  }
  if (newPin.length !== 4 || !/^\d{4}$/.test(newPin)) {
    showMsg("pinChangeMsg", "❌ New PIN must be exactly 4 digits.", "error"); return;
  }
  if (newPin === oldPin) {
    showMsg("pinChangeMsg", "❌ New PIN cannot be the same as the current PIN.", "error"); return;
  }
  if (newPin !== confirmPin) {
    showMsg("pinChangeMsg", "❌ New PIN and Confirm PIN do not match.", "error"); return;
  }

  pin = newPin;
  document.getElementById("oldPin").value = "";
  document.getElementById("newPin").value = "";
  document.getElementById("confirmPin").value = "";
  showMsg("pinChangeMsg", "✅ PIN changed successfully!", "success");
}

// ─── LOGOUT ──────────────────────────────────────────────
function logout() {
  pinBuffer = "";
  updateDots(0);
  document.getElementById("pinInput").value = "";
  document.getElementById("pinError").textContent = "";
  document.getElementById("screenHeader").textContent = "ATM TERMINAL";
  switchScreen("pinScreen");
}
