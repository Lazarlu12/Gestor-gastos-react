import { useTransactionStats } from "../../hooks/useTransactionStats"; // Ajusta la ruta
import "./transactionsInfo.css";

export const TransactionsInfo = ({ transaction }) => {
  // Consumimos nuestro Custom Hook
  const { income, expense, totalBalance, transactionCount } = useTransactionStats(transaction);

  return (
    <div className="container">
      {/* Tu HTML sigue exactamente igual */}
      <div className="div-info balance">
        <div className="info-text">
          <h3>Balance</h3>
          <p>${totalBalance}</p>
        </div>
        <div className="icon">💼</div>
      </div>
      <div className="div-info income">
        <div className="info-text">
          <h3>Ingresos</h3>
          <p>${income}</p>
        </div>
        <div className="icon">📈</div>
      </div>
      <div className="div-info expense">
        <div className="info-text">
          <h3>Gastos</h3>
          <p>${expense}</p>
        </div>
        <div className="icon">📉</div>
      </div>
      <div className="div-info count">
        <div className="info-text">
          <h3>Transacciones</h3>
          <p>{transactionCount}</p>
        </div>
        <div className="icon">📊</div>
      </div>
    </div>
  );
};