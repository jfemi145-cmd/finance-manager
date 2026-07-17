function Transaction({ transaction }) {

  return (

    <div className="transaction">

      <div>

        <h4>
          {transaction.type}
        </h4>

        <small>
          {transaction.date}
        </small>

      </div>

      <h4
        className={
          transaction.type === "Credit"
            ? "credit-text"
            : "withdraw-text"
        }
      >

        {
          transaction.type === "Credit"
            ? "+"
            : "-"
        }

        ${transaction.amount.toLocaleString()}

      </h4>

    </div>

  );

}

export default Transaction;