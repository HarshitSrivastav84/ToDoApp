import { useState } from "react";
import { BiMessageAdd } from "react-icons/bi";


function AddItems({ onNewItem }) {

  const [todoName, setTodoName] = useState('');
  const [todoDueDate, setDueDate] = useState('');

  const handleNameChange = (event) => {
    setTodoName(event.target.value)
  }
  const handleDateChange = (event) => {
    setDueDate(event.target.value)
  }

  const handleAddButtonClicked = () => {
    // Then also one delete btn appear
    if(todoName === "" || todoDueDate === ""){
      return;
    }else{
    onNewItem(todoName, todoDueDate);
    setDueDate("");
    setTodoName("");
    }
  }

  return (
    <div className="container addBtnLeft">
      <div className="row kg-row">
        <div className="col-6">
          <input 
          type="text" 
          placeholder="Enter ToDo here" 
          value={todoName}
          onChange={handleNameChange}
          />
        </div>
        <div className="col-4">
          <input 
          type="date" 
          value={todoDueDate}
          onChange={handleDateChange}
          />
        </div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-success kg-button"
            onClick={handleAddButtonClicked}
          >
            <BiMessageAdd />
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddItems;