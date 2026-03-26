import { useCallback, useEffect, useMemo, useState } from "react";
import { createTransaction } from "./models/TransactionModel";
import { TransactionsList } from "./components/TransactionsList/TransactionsList";
import { FilterPanel } from "./components/FilterPanel/FilterPanel";
import { NavBar } from "./components/NavBar/NavBar";
import { TransactionsInfo } from "./components/MainTransactions/TransactionsInfo";
import { AddTransaction } from "./components/ButtonAddTransaction/AddTransaction";
import { ExpenseChart } from "./charts/ExpenseChart"; 
import { MonthlyComparisonChart } from "./charts/MonthlyComparisonChart";
import "./charts/charts-styles.css";

export const App = () => {
  const [transactions, setTransactions] = useState(() => {
    const datos = localStorage.getItem("transactionsTotal");
    return datos ? JSON.parse(datos) : [];
  });

  const [contTransaccions, setContTransaccions] = useState(0);
  const [transactionToEdit, setTransactionToEdit] = useState(null); //Guardar la transacción en edición

  const onAdd = (formData) => {
    const transaction = createTransaction(formData);

    setTransactions((prev) => [...prev, transaction]);
    setContTransaccions(prev => prev + 1);
  };

  // Estado que agrupa todos los filtros
  const [filters, setFilters] = useState({
    type: "all",           // "all" | "income" | "expense"
    category: "all",       // "all" o nombre de categoría
    dateFrom: "",          // "YYYY-MM-DD" o ""
    dateTo: "",
    minAmount: "",         // número o ""
    maxAmount: "",
    descrip: ""        // búsqueda por descripción
  });

  const handlerFilterChange = useCallback((partial) => {
    setFilters((prev) => ({...prev, ...partial}))
  })

  const filteredTransactions = useMemo(() => {
    return transactions.filter(transaction => {

      if (filters.type !== "all" && transaction.type !== filters.type) return false;

      if (filters.category !== "all" && transaction.category !== filters.category) return false;

       if (filters.descrip && !transaction.description.toLowerCase().includes(filters.descrip.toLowerCase())) return false;

      // filtro por monto
      const amount = Number(transaction.amount ?? 0);
      if (filters.minAmount !== "" && amount < Number(filters.minAmount)) return false;
      if (filters.maxAmount !== "" && amount > Number(filters.maxAmount)) return false;

      // filtro por fecha (asumimos strings ISO "YYYY-MM-DD")
      if (filters.dateFrom) {
        if (!transaction.date) return false;
        if (new Date(transaction.date) < new Date(filters.dateFrom)) return false;
      }
      if (filters.dateTo) {
        if (!transaction.date) return false;
        // incluir el día final => set hora a fin del día
        const transactionDate = new Date(transaction.date);
        const dateToEnd = new Date(filters.dateTo);
        dateToEnd.setHours(23,59,59,999);
        if (transactionDate > dateToEnd) return false;
      }

      return true;
    })
  }, [transactions, filters]);

  const handleDelete = (id) => {
    const updatedTransactions = transactions.filter(item => item.id !== id)

    setTransactions(updatedTransactions);
  }

  const handleOpenEdit = (transaction) => {
    setTransactionToEdit(transaction);
  };

  const handleEdit = (id, changes) => {
    setTransactions(prev => prev.map(item => item.id === id ? {...item, ...changes} : item));
    setTransactionToEdit(null);
  };

  useEffect(() => {
    localStorage.setItem("transactionsTotal", JSON.stringify(transactions))
  }, [transactions])
  

  return (
    <div>
      <NavBar />
      <TransactionsInfo transaction={transactions} count={contTransaccions} />
      <div className="container-graficos">
         <MonthlyComparisonChart transactions={transactions} />
         <ExpenseChart transactions={transactions} />
      </div>
      <FilterPanel filters={filters} onChange={handlerFilterChange} />
      <TransactionsList onDelete={handleDelete} onEdit={handleOpenEdit} list={filteredTransactions} />
      <AddTransaction onAddTransaction={onAdd} transactionToEdit={transactionToEdit} onEditTransaction={handleEdit} onCloseEdit={() => setTransactionToEdit(null)} />
    </div>
  );
};
