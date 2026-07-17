import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import BalanceCard from "./components/BalanceCard";
import Popup from "./components/Popup";
import TransactionHistory from "./components/TransactionHistory";

import useTransaction from "./hooks/useTransaction";

function App() {

  // Custom Hook
  const {
    balance,
    setBalance,
    withdrawLimit,
    setWithdrawLimit,
    transactions,
    setTransactions,
  } = useTransaction();

  // Controls popup visibility
  const [showPopup, setShowPopup] = useState(false);

  // Stores whether the popup is for credit or withdrawal
  const [action, setAction] = useState("");

  return (
    <>
      <Navbar />

      <div className="container">

        <BalanceCard
          balance={balance}
          setShowPopup={setShowPopup}
          setAction={setAction}
        />

        <TransactionHistory
          transactions={transactions}
        />

      </div>

      {showPopup && (
        <Popup
          action={action}
          balance={balance}
          setBalance={setBalance}
          withdrawLimit={withdrawLimit}
          setWithdrawLimit={setWithdrawLimit}
          transactions={transactions}
          setTransactions={setTransactions}
          setShowPopup={setShowPopup}
        />
      )}
    </>
  );
}

export default App;