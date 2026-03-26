import { useMemo } from "react";
import { TransactionItem } from "./TransactionItem";
import "./transactionsList.css"; // Asegúrate de importar tu CSS

export const TransactionsList = ({ list, onDelete, onEdit }) => {
  const transaccionesAgrupadas = useMemo(() => {
    return list.reduce((grupos, item) => {
      const fechaClave = new Date(item.date).toLocaleDateString("es-AR", {
        day: "numeric",
        month: "short",
        year: "numeric"
      }); // Formato: "3 mar 2026" como en tu imagen

      if (!grupos[fechaClave]) {
        grupos[fechaClave] = [];
      }
      grupos[fechaClave].push(item);
      return grupos;
    }, {});
  }, [list]);

  return (
    <div className="transactions-container">
      {list.length === 0 ? (
        <div className="empty-state-card">
          <h3>No hay transacciones</h3>
          <p>Añade tu primera transacción para comenzar</p>
        </div>
      ) : (
        <div className="transactions-list">
          <h2 className="list-title">Transacciones Recientes</h2>

          {Object.entries(transaccionesAgrupadas).map(([fecha, items]) => (
            <div key={fecha} className="transaction-group">
              <h4 className="group-date">{fecha}</h4>

              <ul className="group-items">
                {items.map((item) => (
                  <TransactionItem key={item.id} transaction={item} onDelete={onDelete} onEdit={onEdit} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};