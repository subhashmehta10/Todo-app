import React from "react"


function Todo () {
    return(
    <>
        <center className="todo-container">
            <div className="content">
                <h1>Todo App</h1>
                <div class="row kg-row">
                    <div class='col-6'>
                    <input type="text" placeholder="Enter Todo here" />
                    </div>
                    <div class='col-4'>
                        <input type="date" />
                    </div>
                    <div class='col-2'>
                        <button type="button" class="btn btn-success kg-button">Add</button>
                    </div>
                </div>
                <div className="todu-items">
                    <div class="row kg-row">
                    <div class='col-6'>Buy milk</div>
                    <div class='col-4'>01/06/2025 </div>
                    <div class='col-2'>
                        <button type="button" class="btn btn-danger kg-button">Delete</button>
                    </div>
                </div>
                <div class="row kg-row">
                    <div class='col-6'>Buy milk</div>
                    <div class='col-4'>01/06/2025 </div>
                    <div class='col-2'>
                        <button type="button" class="btn btn-danger kg-button">Delete</button>
                    </div>
                </div>
                </div>
            </div>
            
        </center>
    </>
    )
}

export default Todo