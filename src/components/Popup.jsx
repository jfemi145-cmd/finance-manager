import { useState } from "react";

function Popup({
  action,
  balance,
  setBalance,
  withdrawLimit,
  setWithdrawLimit,
  transactions,
  setTransactions,
  setShowPopup,
}) {
  const [amount, setAmount] = useState("");

  function handleSubmit() {
    const value = Number(amount);

    // Validate input
    if (value <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    // CREDIT
    if (action === "credit") {
      // Increase balance
      setBalance((previousBalance) => previousBalance + value);

      // Increase withdrawal limit by 70% of the credited amount
      setWithdrawLimit((previousLimit) => previousLimit + value * 0.7);

      // Create transaction
      const newTransaction = {
        id: Date.now(),
        type: "Credit",
        amount: value,
        date: new Date().toLocaleString(),
      };

      // Add transaction to history
      setTransactions([newTransaction, ...transactions]);

      // Close popup
      setShowPopup(false);
      return;
    }

    // WITHDRAW
    if (action === "withdraw") {
      // Check if balance exists
      if (balance <= 0) {
        alert("You have no balance.");
        return;
      }

      // Check available balance
      if (value > balance) {
        alert("Insufficient balance.");
        return;
      }

      // Check withdrawal limit
      if (value > withdrawLimit) {
        alert("You can only withdraw 70% of your credited amount.");
        return;
      }

      // Deduct balance
      setBalance((previousBalance) => previousBalance - value);

      // Reduce withdrawal limit
      setWithdrawLimit((previousLimit) => previousLimit - value);

      // Save transaction
      const newTransaction = {
        id: Date.now(),
        type: "Withdraw",
        amount: value,
        date: new Date().toLocaleString(),
      };

      setTransactions([newTransaction, ...transactions]);

      // Close popup
      setShowPopup(false);
    }
  }

  return (
    <div className="popup">
      <div className="popup-content">
        <h2>
          {action === "credit"
            ? "Credit Account"
            : "Withdraw Money"}
        </h2>

        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <div className="popup-buttons">
          <button id="submit" onClick={handleSubmit}>
            Submit
          </button>

          <button
            id="cancel"
            onClick={() => setShowPopup(false)}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default Popup;