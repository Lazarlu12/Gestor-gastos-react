import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useTransactionStats } from "../hooks/useTransactionStats"; // Ajusta la ruta

export const MonthlyComparisonChart = ({ transactions }) => {
  // Extraemos los datos mensuales ya procesados por el hook
  const { monthlyComparisonData } = useTransactionStats(transactions);

  if (monthlyComparisonData.length === 0) {
    return <div className="card-placeholder">Añade transacciones para ver la comparación mensual.</div>;
  }

  // Formateador de moneda para el eje Y y tooltips
  const formatCurrency = (value) => `$${value.toLocaleString()}`;

  return (
    <div className="chart-card">
      <h3 className="chart-title">Ingresos vs Gastos por Mes</h3>
      
      {/* ResponsiveContainer hace que el gráfico se adapte al tamaño de la pantalla */}
      {/* <div className="chart-container"> */}
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 300, height: 300 }}>
        {/* 'data' prop recibe nuestro array procesado */}
        <BarChart
          data={monthlyComparisonData}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#eee" /> {/* Líneas de cuadrícula sutiles */}
          <XAxis dataKey="name" stroke="#666" /> {/* Eje X con nombres de meses */}
          <YAxis tickFormatter={formatCurrency} stroke="#666" /> {/* Eje Y formateado como moneda */}
          <Tooltip formatter={formatCurrency} cursor={{ fill: 'rgba(238, 238, 238, 0.4)' }} /> {/* Tooltip al pasar el ratón */}
          <Legend verticalAlign="bottom" height={36} /> {/* Leyenda para identificar barras */}
          
          {/* Barra de Ingresos (color verde oscuro) */}
          <Bar dataKey="ingresos" fill="#000000" name="Ingresos" radius={[4, 4, 0, 0]} />
          
          {/* Barra de Gastos (color rojo oscuro) */}
          <Bar dataKey="gastos" fill="#302f2f" name="Gastos" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      {/* </div> */}
    </div>
  );
};