import { useEffect, useState } from "react";

function useTransaction() {

    // Load balance from localStorage
    const [balance, setBalance] = useState(() => {
        const savedBalance = localStorage.getItem("balance");

        return savedBalance ? JSON.parse(savedBalance) : 0;
    });

    // Load withdraw limit from localStorage
    const [withdrawLimit, setWithdrawLimit] = useState(() => {
        const savedLimit = localStorage.getItem("withdrawLimit");

        return savedLimit ? JSON.parse(savedLimit) : 0;
    });

    // Load transaction history
    const [transactions, setTransactions] = useState(() => {
        const savedTransactions = localStorage.getItem("transactions");

        return savedTransactions
            ? JSON.parse(savedTransactions)
            : [];
    });

    // Save balance
    useEffect(() => {
        localStorage.setItem(
            "balance",
            JSON.stringify(balance)
        );
    }, [balance]);

    // Save withdraw limit
    useEffect(() => {
        localStorage.setItem(
            "withdrawLimit",
            JSON.stringify(withdrawLimit)
        );
    }, [withdrawLimit]);

    // Save transactions
    useEffect(() => {
        localStorage.setItem(
            "transactions",
            JSON.stringify(transactions)
        );
    }, [transactions]);

    return {
        balance,
        setBalance,
        withdrawLimit,
        setWithdrawLimit,
        transactions,
        setTransactions
    };

}

export default useTransaction;