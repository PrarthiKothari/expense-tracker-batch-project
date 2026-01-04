import Expenses from './Expenses/Expenses';
import NewExpenses from './NewExpenses/NewExpenses';
import React, { useState , useEffect } from 'react';

let DUMMY_EXPENSE = [
    // { id: 'e1',
    //   title: "Car Insurance",
    //   date: new Date(2025, 4, 11),
    //   amount: 1200
    // },
    // { id: 'e2',
    //   title: "House Rent",
    //   date: new Date(2025, 5, 12),
    //   amount: 100
    // },
    // { id: 'e3',
    //   title: "Tution Fees",
    //   date: new Date(2025, 6, 15),
    //   amount: 500
    // },
    // { id: 'e4',
    //   title: "College Fees",
    //   date: new Date(2025, 7, 15),
    //   amount: 4500
    // }
  ];

const App = () => {
  // let expenseDate = new Date(2025, 4, 11);
  // let expenseTitle = 'Car Insurance';
  // let expensePrice = 300;

  // let expenses = [
  //   { id: 'e1',
  //     title: "Car Insurance",
  //     date: new Date(2025, 4, 11),
  //     amount: 1200
  //   },
  //   { id: 'e2',
  //     title: "House Rent",
  //     date: new Date(2025, 5, 12),
  //     amount: 100
  //   },
  //   { id: 'e3',
  //     title: "Tution Fees",
  //     date: new Date(2025, 6, 15),
  //     amount: 500
  //   },
  //   { id: 'e4',
  //     title: "College Fees",
  //     date: new Date(2025, 7, 15),
  //     amount: 4500
  //   }
  // ];

  const [expenses, setExpenses] = useState(DUMMY_EXPENSE);

  function FetchData() {
    fetch('http://localhost:5000/expenses')
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        console.log(data);
        setExpenses(data);
      })
      .catch((error) => {
        console.error("Failed to fetch expenses:", error);
      });
  }

  useEffect(() => {
    FetchData();
  }, []);

      
  const addExpenseHandler = (expense) => (
    // const updateExpense = [expense, ...expenses]
    // setExpenses(updateExpense);

    // console.log(expenses);

    fetch('http://localhost:5000/expenses', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(expense),
    })
    .then(
      (response) => {
        FetchData();
    }
    )
  )

  return(
    <div>
      <NewExpenses onAddExpense = {addExpenseHandler}></NewExpenses>
      <Expenses item = {expenses}></Expenses>
    </div>
  );
}

export default App;