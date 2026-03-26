import { useState, useEffect } from "react";
import { TransactionForm } from "./TransactionForm"; // Ajusta la ruta según tu proyecto
import "./transactionForm.css"; // Importamos los estilos

export const AddTransaction = ({ onAddTransaction, transactionToEdit, onEditTransaction, onCloseEdit }) => {
  const [handleState, setHandleState] = useState(false);

  useEffect(() => {
    if (transactionToEdit) {
      setHandleState(true);
    }
  }, [transactionToEdit]);

  const handleClose = () => {
    setHandleState(false);
    onCloseEdit?.();
  };

  const handleFormSubmit = (formData) => {
    const transformedData = {
      description: formData.descripcion,
      amount: Number(formData.monto),
      category: formData.categoria,
      date: formData.fecha,
      type: formData.tipo
    };

    if (transactionToEdit) {
      onEditTransaction(transactionToEdit.id, transformedData);
    } else {
      onAddTransaction(formData);
    }
    handleClose();
  };

  return (
    <div className="add-transaction-wrapper">
      {/* Solo mostramos el botón si el formulario NO está abierto */}
      {!handleState && (
        <button 
          className="btn-add-dashed" 
          onClick={() => setHandleState(true)}
        >
          <span className="plus-icon">+</span>
          <span className="plus-text">Añadir Transacción</span>
        </button>
      )}

      {/* Mostramos el formulario cuando handleState es true */}
      {handleState && (
        <TransactionForm 
          tipo="gasto" 
          onAddTransaction={handleFormSubmit}
          onClose={handleClose}
          initialData={transactionToEdit}
          isEditing={!!transactionToEdit}
        />
      )}
    </div>
  );
};