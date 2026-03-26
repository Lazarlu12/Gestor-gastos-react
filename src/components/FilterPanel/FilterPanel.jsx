// FilterPanel.jsx
import React from "react";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "../../data/categories";
import "./FilterPanel.css";

export const FilterPanel = ({ filters, onChange }) => {
  const listaUnificada = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

  // helpers
  const toggleType = (value) => onChange({ type: value });
  const toggleCategory = (catId) =>
    onChange({ category: filters.category === catId ? "all" : catId });

  return (
    <div className="fp-card">
      <div className="fp-header">
        <div className="fp-header-left">
          <span className="fp-icon" aria-hidden>🔎</span>
          <h3>Filtros</h3>
        </div>
      </div>

      <div className="fp-body">
        {/* FECHAS */}
        <div className="fp-row fp-dates">
          <label className="fp-field">
            <span className="fp-label">Desde</span>
            <input
              className="fp-input"
              type="date"
              value={filters.dateFrom || ""}
              onChange={(e) => onChange({ dateFrom: e.target.value })}
            />
          </label>

          <label className="fp-field">
            <span className="fp-label">Hasta</span>
            <input
              className="fp-input"
              type="date"
              value={filters.dateTo || ""}
              onChange={(e) => onChange({ dateTo: e.target.value })}
            />
          </label>
        </div>

        {/* TIPO (toggle) */}
        <div className="fp-row fp-type">
          <div className="fp-type-group" role="tablist" aria-label="Tipo">
            <button
              type="button"
              className={`fp-toggle ${filters.type === "all" ? "active" : ""}`}
              onClick={() => toggleType("all")}
              aria-pressed={filters.type === "all"}
            >
              Todos
            </button>
            <button
              type="button"
              className={`fp-toggle ${filters.type === "ingreso" ? "active" : ""}`}
              onClick={() => toggleType("ingreso")}
              aria-pressed={filters.type === "ingreso"}
            >
              Ingresos
            </button>
            <button
              type="button"
              className={`fp-toggle ${filters.type === "gasto" ? "active" : ""}`}
              onClick={() => toggleType("gasto")}
              aria-pressed={filters.type === "gasto"}
            >
              Gastos
            </button>
          </div>
        </div>

        {/* CATEGORÍAS (chips) */}
        <div className="fp-row fp-categories">
          {listaUnificada.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`fp-chip ${filters.category === cat.id ? "selected" : ""}`}
              onClick={() => toggleCategory(cat.id)}
            >
              <span className="fp-chip-icon">{cat.icon}</span>
              <span className="fp-chip-label">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* EXTRAS: montos y búsqueda */}
        <div className="fp-row fp-extras">
          <input
            className="fp-input fp-input-small"
            type="number"
            min="0"
            value={filters.minAmount || ""}
            onChange={(e) => onChange({ minAmount: e.target.value })}
            placeholder="Monto mínimo"
          />
          <input
            className="fp-input fp-input-small"
            type="number"
            min="0"
            value={filters.maxAmount || ""}
            onChange={(e) => onChange({ maxAmount: e.target.value })}
            placeholder="Monto máximo"
          />
          <input
            className="fp-input fp-search"
            type="text"
            value={filters.descrip || ""}
            onChange={(e) => onChange({ descrip: e.target.value })}
            placeholder="Buscar descripción..."
          />
        </div>
      </div>
    </div>
  );
};