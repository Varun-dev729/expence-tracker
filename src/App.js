// import React, { useEffect, useState } from 'react';
// import './App.css';
// import ExpenseForm from './components/ExpenseForm';
// import ExpenseList from './components/ExpenseList';
// import ExpenseChart from './components/ExpenseChart';

// function App() {
//   const [expenses, setExpenses] = useState([]);

//   const fetchExpenses = async () => {
//     try {
//       const res = await fetch('http://localhost:5000/api/expenses');
//       const data = await res.json();
//       setExpenses(data);
//     } catch (error) {
//       console.error('Failed to fetch expenses:', error);
//     }
//   };

//   const addExpense = async (expense) => {
//     try {
//       const res = await fetch('http://localhost:5000/api/expenses', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(expense),
//       });
//       const newExpense = await res.json();
//       setExpenses([...expenses, newExpense]);
//     } catch (error) {
//       console.error('Failed to add expense:', error);
//     }
//   };

//   const deleteExpense = async (id) => {
//     try {
//       await fetch(`http://localhost:5000/api/expenses/${id}`, {
//         method: 'DELETE',
//       });
//       setExpenses(expenses.filter(exp => exp._id !== id));
//     } catch (error) {
//       console.error('Failed to delete expense:', error);
//     }
//   };

//   useEffect(() => {
//     fetchExpenses();
//   }, []);

//   return (
//     <div className="App">
//       <h1>💸 Expense Tracker</h1>
//       <ExpenseForm onAdd={addExpense} />
//       <ExpenseList expenses={expenses} onDelete={deleteExpense} />
//       <ExpenseChart expenses={expenses} />
//     </div>
//   );
// }

// export default App;




import React, { useEffect, useState } from 'react';
import './App.css';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseChart from './components/ExpenseChart';

function App() {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/expenses');
      const data = await res.json();
      setExpenses(data);
    } catch (error) {
      console.error('Failed to fetch expenses:', error);
    }
  };

  const addExpense = async (expense) => {
    try {
      const res = await fetch('http://localhost:5000/api/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expense),
      });
      const newExpense = await res.json();
      setExpenses([...expenses, newExpense]);
    } catch (error) {
      console.error('Failed to add expense:', error);
    }
  };

  const deleteExpense = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/expenses/${id}`, {
        method: 'DELETE',
      });
      setExpenses(expenses.filter(exp => exp._id !== id));
    } catch (error) {
      console.error('Failed to delete expense:', error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div className="App">
      <h1>💸 Expense Tracker</h1>
      <ExpenseForm onAddExpense={addExpense} />
      <ExpenseList expenses={expenses} onDelete={deleteExpense} />
      <ExpenseChart expenses={expenses} />
    </div>
  );
}

export default App;
