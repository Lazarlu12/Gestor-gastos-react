import { useForm } from "react-hook-form";
// Ajusta la ruta a tus categorías
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "../../data/categories"; 
import { useState, useEffect } from "react";
import "./transactionForm.css"; // Importamos los estilos

export const TransactionForm = ({ onAddTransaction, onClose, initialData, isEditing }) => {
  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: {
      monto: initialData?.amount || "",
      fecha: initialData?.date || "",
      descripcion: initialData?.description || "",
      categoria: initialData?.category || ""
    }
  });
  
  const [typeActive, setTypeActive] = useState(initialData?.type || "gasto");

  useEffect(() => {
    if (initialData) {
      setValue("monto", initialData.amount);
      setValue("fecha", initialData.date);
      setValue("descripcion", initialData.description);
      setValue("categoria", initialData.category);
      setTypeActive(initialData.type);
    }
  }, [initialData, setValue]);

  const categoryMostrar = typeActive === "gasto" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const onSubmit = (formData) => {
    onAddTransaction({ ...formData, tipo: typeActive });
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <h2>{isEditing ? "Editar Transacción" : "Nueva Transacción"}</h2>
        <button type="button" className="btn-close" onClick={onClose} aria-label="Cerrar">
          ✕
        </button>
      </div>

      <div className="type-tabs">
        <button 
          type="button" 
          className={`tab-btn ${typeActive === "gasto" ? "active" : ""}`} 
          onClick={() => setTypeActive("gasto")}
        >
          Gasto
        </button>
        <button 
          type="button" 
          className={`tab-btn ${typeActive === "ingreso" ? "active" : ""}`} 
          onClick={() => setTypeActive("ingreso")}
        >
          Ingreso
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="custom-form">
        <div className="form-row">
          {/* Monto */}
          <div className="form-group">
            <label htmlFor="inputMonto">Monto</label>
            <input 
              type="number" 
              step="0.01"
              id="inputMonto" 
              placeholder="0.00" 
              {...register("monto", { 
                required: "El monto es obligatorio",
                min: { value: 0, message: "No se permiten negativos" },
                valueAsNumber: true
               })} 
            />
          {errors.monto && <span className="error-message">{errors.monto.message}</span>}
          </div>


          {/* Categoría */}
          <div className="form-group">
            <label htmlFor="inputCategoria">Categoría</label>
            <select id="inputCategoria" {...register("categoria", { required: true })}>
              <option value="" disabled>Selecciona una opción</option>
              {categoryMostrar.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.icon} {cat.label}</option>
              ))}
            </select>
          </div>

          {/* Fecha */}
          <div className="form-group">
            <label htmlFor="inputFecha">Fecha</label>
            <input 
              type="date" 
              id="inputFecha" 
              {...register("fecha", { required: true })}
            />
          </div>
        </div>

        {/* Descripción */}
        <div className="form-group description-full">
          <label htmlFor="inputDescripcion">Descripción</label>
          <input 
            type="text" 
            id="inputDescripcion" 
            placeholder="Ej: Almuerzo en restaurante"  
            {...register("descripcion")}
          />
        </div>

        {/* Botones de acción */}
        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="btn-primary">
            {isEditing ? "Actualizar" : "Guardar"}
          </button>
        </div>
      </form>
    </div>
  );
};