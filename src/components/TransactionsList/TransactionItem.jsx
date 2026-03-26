export const TransactionItem = ({ transaction, onDelete, onEdit }) => {
  const isGasto = transaction.type === "gasto";

  // Formateador de moneda para que se vea como en tu imagen ($213,213.00)
  const montoFormateado = Math.abs(transaction.amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  return (
    <li className="transaction-item">
      {/* Lado izquierdo: Icono + Textos */}
      <div className="tx-left-content">
        <div className={`tx-icon ${isGasto ? "icon-gasto" : "icon-ingreso"}`} aria-hidden>
          {/* Flecha hacia abajo/derecha para gasto, arriba/derecha para ingreso */}
          <span>{isGasto ? "↘" : "↗"}</span>
        </div>
        
        <div className="tx-details">
          <span className="tx-description">
            {transaction.description.length > 20 ? transaction.description.slice(0, 20) + "..." : transaction.description}
          </span>
          <span className="tx-category">{transaction.category}</span>
        </div>
      </div>

      {/* Lado derecho: Monto + Botones de acción */}
      <div className="tx-right-content">
        <span className={`tx-amount ${isGasto ? "amount-gasto" : "amount-ingreso"}`}>
          {isGasto ? "-" : "+"}${montoFormateado}
        </span>
        
        <div className="tx-actions">
          <button className="btn-action" aria-label="Editar" onClick={() => onEdit(transaction)}>
            ✏️
          </button>
          <button className="btn-action btn-delete" aria-label="Eliminar" onClick={() => onDelete(transaction.id)}>
            🗑️
          </button>
        </div>
      </div>
    </li>
  );
};
