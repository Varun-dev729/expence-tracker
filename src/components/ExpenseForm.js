import React, { useState } from 'react';
import './ExpenseForm.css';

const ExpenseForm = ({ onAddExpense }) => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const newExpense = {
//       id: Date.now(),
//       title,
//       amount: parseFloat(amount),
//       category,
//       date: new Date().toLocaleDateString()
//     };
//     onAddExpense(newExpense);
//     setTitle('');
//     setAmount('');
//     setCategory('Food');
//   };


const handleSubmit = async (e) => {
  e.preventDefault();

  const newExpense = {
    id: Date.now(), // optional, MongoDB generates _id automatically
    title,
    amount: parseFloat(amount),
    category,
    date: new Date().toLocaleDateString(),
  };

  try {
    const response = await fetch('http://localhost:5000/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newExpense),
    });

    if (response.ok) {
      const savedExpense = await response.json();
      onAddExpense(savedExpense);
      setTitle('');
      setAmount('');
      setCategory('Food');
    } else {
      alert('Failed to save expense');
    }
  } catch (error) {
    alert('Error: ' + error.message);
  }
};


  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <input type="text" placeholder="Expense Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} required />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Food">🍔 Food</option>
        <option value="Travel">✈️ Travel</option>
        <option value="Shopping">🛍️ Shopping</option>
        <option value="Other">📦 Other</option>
      </select>
      <button type="submit">Add Expense</button>
    </form>
  );
};

export default ExpenseForm;
