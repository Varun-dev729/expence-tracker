import React from 'react';
import './ExpenseItem.css';

const ExpenseItem = ({ expense }) => {
  return (
    <div className="expense-item">
      <div className="expense-info">
        <h3>{expense.title}</h3>
        <p>{expense.category}</p>
      </div>
      <div className="expense-meta">
        <span className="expense-amount">₹{expense.amount}</span>
        <span className="expense-date">{expense.date}</span>
      </div>
    </div>
  );
};

export default ExpenseItem;
