import { useMemo } from 'react';
// IMPORTANTE: Asegúrate de poner la ruta correcta hacia tus archivos
import { EXPENSE_CATEGORIES } from '../data/categories'; 
import { parseISO, format, isSameYear } from 'date-fns';
import { es } from 'date-fns/locale'; // Para nombres de meses en español

export const useTransactionStats = (transactions) => {
  return useMemo(() => {
    let income = 0;
    let expense = 0;
    const categoryDataMap = {}; // Guardará las sumas usando el ID de la categoría
    const monthlyDataMap = {}; // Guardará las sumas de ingresos y gastos por mes

    transactions.forEach((t) => {
      // --- LÓGICA ANTERIOR (SE MANTIENE) ---
      if (t.type === "ingreso") {
        income += t.amount;
      } else if (t.type === "gasto") {
        expense += t.amount;
        
        // Agrupamos usando el ID de la categoría (ej: 'food', 'transport')
        if (!categoryDataMap[t.category]) {
          categoryDataMap[t.category] = 0;
        }
        categoryDataMap[t.category] += t.amount;
      }

      // --- NUEVA LÓGICA PARA EL GRÁFICO DE BARRAS ---
      if (t.date) { // Asegúrate de que haya una fecha
        // 1. Parsear la fecha string ISO a un objeto Date
        const dateObj = parseISO(t.date);
        
        // 2. Obtener el nombre del mes abreviado (ej: 'ene', 'feb', 'mar')
        // Usamos locale: es para español. 'MMM' te da el mes abreviado.
        const monthName = format(dateObj, 'MMM', { locale: es });

        // 3. Crear o actualizar la entrada para este mes en el mapa
        if (!monthlyDataMap[monthName]) {
          monthlyDataMap[monthName] = { name: monthName, ingresos: 0, gastos: 0 };
        }

        if (t.type === "ingreso") {
          monthlyDataMap[monthName].ingresos += t.amount;
        } else if (t.type === "gasto") {
          monthlyDataMap[monthName].gastos += t.amount;
        }
      }
    });

    const totalBalance = income - expense;

    // --- PREPARACIÓN DE DATOS MENSUALES PARA EL GRÁFICO (NUEVO) ---
    // Convertimos el mapa mensual en el array ordenado cronológicamente
    // monthlyDataMap es un objeto { 'mar': {name: 'mar', ingresos: ...}, 'feb': {...}, ... }
    // Primero, obtenemos los valores de los meses que tienen transacciones
    let monthlyComparisonData = Object.values(monthlyDataMap);
    
    // Opcional: Podrías ordenar los meses cronológicamente si las transacciones no vienen ordenadas.
    // Esta ordenación es alfabética 'ene', 'feb', 'mar', no cronológica.
    // Una forma simple es usar un array de referencia de meses ordenados.
    const orderedMonthNames = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    monthlyComparisonData = monthlyComparisonData.sort((a, b) => {
      return orderedMonthNames.indexOf(a.name.toLowerCase()) - orderedMonthNames.indexOf(b.name.toLowerCase());
    });
    
    // --- LÓGICA DE GASTOS POR CATEGORÍA (SE MANTIENE, CON MEJORA DE COLORES) ---
    // ... tu lógica para expensesByCategory sigue igual aquí ...
    // ... solo asegúrate de que use categoryInfo.color si está disponible ...
     const expensesByCategory = Object.entries(categoryDataMap).map(([categoryId, value]) => {
      // Buscamos la categoría completa en tu array original
      const categoryInfo = EXPENSE_CATEGORIES.find(cat => cat.id === categoryId);

      return {
        // Si la encuentra pone "Comida", si no (por error) pone el id "food"
        name: categoryInfo ? categoryInfo.label : categoryId, 
        value: value,
        // Si la encuentra usa tu color, si no usa un gris por defecto
        fill: categoryInfo ? categoryInfo.color : '#cccccc' 
      };
    });

    return {
      income,
      expense,
      totalBalance,
      expensesByCategory, 
      monthlyComparisonData, // <--- Este es el array listo para el gráfico de Barras
      transactionCount: transactions.length
    };
  }, [transactions]);
};