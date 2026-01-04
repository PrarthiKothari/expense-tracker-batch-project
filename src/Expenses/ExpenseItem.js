import './ExpenseItem.css'
import ExpenseDate from './ExpenseDate';
// import React, { useState } from 'react';
import Card from '../UI/Card';

const ExpenseItem = (props) => {
    // let title = props.title;

    // const [title, setTitle] = useState(props.title);
    // const [newTitle, setNewTitle] = useState('');

    // function changeTitle(){
    //     // alert("Event Clicked !");
    //     // title = "New Title";
    //     // console.log(title);

    //     // title = "New Title using hook";

    //     // setTitle("Title change using hook");

    //     setTitle(newTitle);
    // }

    // function changeHandler(event){
    //     setNewTitle(event.target.value);
    // }

    return(
        <Card className="expense-item">
            <ExpenseDate date = {new Date(props.date)}></ExpenseDate>
            {/* <div>{props.date.toISOString()}</div> */}

            <div className="expense-item__description">
                {/* <h2>{title}</h2> */}
            
                <h2>{props.title}</h2>
                <div className="expense-item__price">${props.amount}</div>
            </div>
            
            {/* <input type='text' value={newTitle} onChange={changeHandler}></input>
            <button onClick={changeTitle}>ChangeTitle</button> */}
        </Card>
    );
}

export default ExpenseItem;