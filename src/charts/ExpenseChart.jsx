import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useTransactionStats } from "../hooks/useTransactionStats"; // Ajusta la ruta

export const ExpenseChart = ({ transactions }) => {
  // Extraemos SOLO los datos de categorías que el hook ya calculó por nosotros
  const { expensesByCategory } = useTransactionStats(transactions);

  if (expensesByCategory.length === 0) {
    return <div className="card-placeholder">No hay gastos para graficar.</div>;
  }

  return (
    <div className="chart-card">
      <h3 className="chart-title">Gastos por Categoría</h3>
      
      {/* ResponsiveContainer hace que el gráfico se adapte al tamaño de la pantalla */}
      {/* <div className="chart-container"> */}
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 300, height: 300 }}>
        <PieChart>
          <Pie
            data={expensesByCategory}
            cx="50%" // Centrado horizontal
            cy="50%" // Centrado vertical
            innerRadius={60} // Esto hace que sea una Dona en lugar de un pastel entero
            outerRadius={80}
            paddingAngle={5} // Espacio entre las porciones
            dataKey="value" // La propiedad que tiene el número
          >
            {/* Iteramos para darle el color correspondiente a cada porción */}
            {expensesByCategory.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `$${value}`} />
          <Legend verticalAlign="bottom" height={36}/>
        </PieChart>
      </ResponsiveContainer>
      </div>
    // </div>
  );
};