import './ExpenseForm.css';
import React, { useState } from 'react';

function ExpenseForm(props){

    // MULTI-STATE
    const[enteredTitle, setEnteredTitle] = useState('');
    const[enteredAmount, setEnteredAmount] = useState('');
    const[enteredDate, setEnteredDate] = useState('');

    const titleChangeHandler = (event) => {
        // console.log(event.target.value);
        setEnteredTitle(event.target.value);

    }
    const amountChangeHandler = (event) => {
        // console.log(event.target.value);
        setEnteredAmount(event.target.value);
    }
    const dateChangeHandler = (event) => {
        // console.log(event.target.value);
        setEnteredDate(event.target.value);
    }

    const submitHandler = (event) => {
        event.preventDefault();

        const expenseData = {
            title: enteredTitle,
            amount: enteredAmount,
            date: new Date(enteredDate)
        }

        console.log(expenseData);
        props.onSaveExpenseData(expenseData);

        // TWO-WAY BINDING
        setEnteredTitle('');
        setEnteredAmount('');
        setEnteredDate('');

    }

    return(
            <form onSubmit={submitHandler}>
                <div className='new-expense__controls'>
                    <div>
                        <label>Title: </label>
                        <input type='text' value={enteredTitle} onChange={titleChangeHandler}></input>
                    </div>
                    <div>
                        <label>Amount: </label>
                        <input type='number' value={enteredAmount} onChange={amountChangeHandler}></input>
                    </div>
                    <div>
                        <label>Date: </label>
                        <input type='date' value={enteredDate} onChange={dateChangeHandler}></input>
                    </div>
                </div>
                <div className='new-expense__actions'>
                    <button type='submit'>Add Expense</button>
                </div>
            </form>
    );
}

export default ExpenseForm;