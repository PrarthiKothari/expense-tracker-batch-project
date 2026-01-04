import ExpenseForm from './ExpenseForm';
import './NewExpenses.css';

function NewExpenses(props){

    const saveExpenseDataHandler = (enteredExpenseData) => {

        const expenseData = {
            ...enteredExpenseData,
            id: Math.random().toString()
        }

        // console.log(enteredExpenseData);
        console.log(expenseData);
        props.onAddExpense(expenseData);

    }

    return(
        <div className='new-expense'>
            <ExpenseForm onSaveExpenseData = {saveExpenseDataHandler}></ExpenseForm>
        </div>
    );
}

export default NewExpenses;