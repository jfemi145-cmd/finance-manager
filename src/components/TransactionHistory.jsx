import Transaction from "./Transaction";

function TransactionHistory({ transactions }) {

  return (

    <div className="transaction-history">

      <h2>Transaction History</h2>

      {
        transactions.length === 0 ? (

          <p className="empty">
            No transactions yet.
          </p>

        ) : (

          transactions.map((transaction) => (

            <Transaction
              key={transaction.id}
              transaction={transaction}
            />

          ))

        )
      }

    </div>

  );

}

export default TransactionHistory;