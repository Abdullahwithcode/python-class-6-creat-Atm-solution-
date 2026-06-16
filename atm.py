"""
╔══════════════════════════════════════╗
║        ABDULLAH BANK ATM SYSTEM        ║
║     Python Console Simulation        ║
╚══════════════════════════════════════╝
"""

import time
import os

# ─── INITIAL STATE ───────────────────────────────────────────
pin = "1234"
balance = 50000
MAX_ATTEMPTS = 3


# ─── HELPERS ─────────────────────────────────────────────────
def clear():
    os.system("cls" if os.name == "nt" else "clear")


def fmt(amount):
    return f"PKR {amount:,.0f}"


def separator():
    print("─" * 42)


def header():
    print()
    print("╔══════════════════════════════════════════╗")
    print("║         🏦  ABDULLAH BANK ATM              ║")
    print("╚══════════════════════════════════════════╝")
    print()


# ─── PIN ENTRY ───────────────────────────────────────────────
def enter_pin():
    global pin
    attempts = 0

    while attempts < MAX_ATTEMPTS:
        clear()
        header()
        remaining = MAX_ATTEMPTS - attempts
        if attempts > 0:
            print(f"  ⚠️  Wrong PIN! {remaining} attempt(s) remaining.\n")

        entered = input("  🔐 Enter your 4-digit PIN: ").strip()

        if len(entered) != 4 or not entered.isdigit():
            print("\n  ❌ PIN must be exactly 4 digits.")
            time.sleep(1.5)
            attempts += 1
            continue

        if entered == pin:
            clear()
            header()
            print("  ✅ PIN Verified! Welcome to Abdullah Bank.")
            time.sleep(1)
            return True
        else:
            attempts += 1

    # Blocked
    clear()
    header()
    separator()
    print("  🔒 CARD BLOCKED")
    separator()
    print("  Too many incorrect PIN attempts.")
    print("  Please contact Abdullah Bank support:")
    print("  📞  0800-ABDULLAH  |  111-888-999")
    separator()
    return False


# ─── CHECK BALANCE ───────────────────────────────────────────
def check_balance():
    clear()
    header()
    separator()
    print("  💰  ACCOUNT BALANCE")
    separator()
    print(f"  Available Balance:  {fmt(balance)}")
    print("  Account Type:       Abdullah Savings")
    separator()
    input("\n  Press ENTER to return to menu...")


# ─── DEPOSIT ─────────────────────────────────────────────────
def deposit():
    global balance

    clear()
    header()
    separator()
    print("  ⬆️   DEPOSIT MONEY")
    separator()
    print(f"  Current Balance:  {fmt(balance)}\n")

    try:
        amount_str = input("  Enter amount to deposit (PKR): ").strip()
        amount = float(amount_str)
    except ValueError:
        print("\n  ❌ Invalid amount. Please enter a number.")
        time.sleep(1.5)
        return

    if amount <= 0:
        print("\n  ❌ Amount must be greater than 0.")
        time.sleep(1.5)
        return

    balance += amount
    print(f"\n  ✅ {fmt(amount)} deposited successfully!")
    print(f"  New Balance: {fmt(balance)}")
    time.sleep(2)


# ─── WITHDRAW ────────────────────────────────────────────────
def withdraw():
    global balance

    clear()
    header()
    separator()
    print("  ⬇️   WITHDRAW MONEY")
    separator()
    print(f"  Available Balance:  {fmt(balance)}\n")

    try:
        amount_str = input("  Enter amount to withdraw (PKR): ").strip()
        amount = float(amount_str)
    except ValueError:
        print("\n  ❌ Invalid amount. Please enter a number.")
        time.sleep(1.5)
        return

    if amount <= 0:
        print("\n  ❌ Amount must be greater than 0.")
        time.sleep(1.5)
        return

    if amount > balance:
        print(f"\n  ❌ Insufficient Balance!")
        print(f"  Requested:  {fmt(amount)}")
        print(f"  Available:  {fmt(balance)}")
        time.sleep(2)
        return

    balance -= amount
    print(f"\n  ✅ {fmt(amount)} withdrawn successfully!")
    print(f"  Remaining Balance: {fmt(balance)}")
    time.sleep(2)


# ─── CHANGE PIN ──────────────────────────────────────────────
def change_pin():
    global pin

    clear()
    header()
    separator()
    print("  🔐  CHANGE PIN")
    separator()

    old = input("  Enter current PIN: ").strip()
    if old != pin:
        print("\n  ❌ Current PIN is incorrect.")
        time.sleep(1.5)
        return

    new_pin = input("  Enter new 4-digit PIN: ").strip()
    if len(new_pin) != 4 or not new_pin.isdigit():
        print("\n  ❌ New PIN must be exactly 4 digits.")
        time.sleep(1.5)
        return

    if new_pin == old:
        print("\n  ❌ New PIN cannot be the same as current PIN.")
        time.sleep(1.5)
        return

    confirm = input("  Confirm new PIN: ").strip()
    if new_pin != confirm:
        print("\n  ❌ PINs do not match. Try again.")
        time.sleep(1.5)
        return

    pin = new_pin
    print("\n  ✅ PIN changed successfully!")
    time.sleep(1.5)


# ─── MAIN MENU ───────────────────────────────────────────────
def main_menu():
    while True:
        clear()
        header()
        separator()
        print(f"  Balance: {fmt(balance)}")
        separator()
        print("  Choose an option:\n")
        print("    1️⃣   Check Balance")
        print("    2️⃣   Deposit Money")
        print("    3️⃣   Withdraw Money")
        print("    4️⃣   Change PIN")
        print("    5️⃣   Exit / Logout")
        separator()

        choice = input("  Enter choice (1-5): ").strip()

        if choice == "1":
            check_balance()
        elif choice == "2":
            deposit()
        elif choice == "3":
            withdraw()
        elif choice == "4":
            change_pin()
        elif choice == "5":
            clear()
            header()
            print("  👋 Thank you for using Abdullah Bank ATM.")
            print("  Please take your card.")
            separator()
            time.sleep(2)
            break
        else:
            print("\n  ⚠️  Invalid option. Please choose 1–5.")
            time.sleep(1.2)


# ─── ENTRY POINT ─────────────────────────────────────────────
if __name__ == "__main__":
    if enter_pin():
        main_menu()
