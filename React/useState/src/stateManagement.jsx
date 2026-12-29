import React, {useState} from "react";

const StateManagement = () => {
    const[name,setName] = useState('John');

    const [buttonClicked, setButtonClicked] = useState(false);

    const updatedName = () => {
        setName('John Doe');
        setButtonClicked(true);
    }

    return(
        <>
        <h1>State Management usin useState</h1>
        <p>The name is {name}</p>
        <button onClick={updatedName} disabled = {buttonClicked}> Click to update name</button>
        </>
    )
}

export default StateManagement