// import React from 'react';
// import ExpenseItem from './ExpenseItem';
// import './ExpenseList.css';

// const ExpenseList = ({ expenses }) => {
//   return (
//     <div className="expense-list">
//       <h2>🧾 Your Expenses</h2>
//       {expenses.length === 0 ? (
//         <p className="no-expenses">No expenses added yet.</p>
//       ) : (
//         expenses.map((exp) => <ExpenseItem key={exp.id} expense={exp} />)
//       )}
//     </div>
//   );
// };

// export default ExpenseList;


import React from 'react';
import './ExpenseList.css';

const ExpenseList = ({ expenses, onDelete }) => {
  return (
    <div className="expense-list">
      <h2>Your Expenses</h2>
      {expenses.length === 0 ? (
        <p>No expenses added yet.</p>
      ) : (
        <ul>
          {expenses.map((expense) => (
            <li key={expense._id}>
              <strong>{expense.title}</strong> — ₹{expense.amount} [{expense.category}]
              <button onClick={() => onDelete(expense._id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ExpenseList;
