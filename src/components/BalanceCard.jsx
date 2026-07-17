function BalanceCard({
  balance,
  setShowPopup,
  setAction,
}) {

  function handleCredit() {
    setAction("credit");
    setShowPopup(true);
  }

  function handleWithdraw() {
    setAction("withdraw");
    setShowPopup(true);
  }

  return (
    <div className="card">

      <h3>Current Balance</h3>

      <h1>
        ${balance.toLocaleString()}
      </h1>

      <div className="buttons">

        <button
          className="credit"
          onClick={handleCredit}
        >
          Credit
        </button>

        <button
          className="withdraw"
          onClick={handleWithdraw}
        >
          Withdraw
        </button>

      </div>

    </div>
  );
}

export default BalanceCard;