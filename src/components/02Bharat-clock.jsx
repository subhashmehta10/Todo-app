


function BharatClock(){
    let time = new Date()
    return(
        <>
            <center className="todo-container">
                <div className="contents">
                    <h1>Bharat Clock</h1>
                    <p className="lead">This is the clock that shows the time in bharat at all times</p>

                    <p className="lead">this is the current time: <span> {time.toLocaleDateString()} - {time.toLocaleTimeString()}</span> </p>
                </div>
            </center>
        </>
    )
}

export default BharatClock