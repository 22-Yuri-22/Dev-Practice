import React, {useState} from "react";

const ToggleMessage = () => {
    const [isVisible, setIsVisible] = useState(true);

    const hide = () => {
        setIsVisible(!isVisible);
    };

    return(
        <div>
            <h2>My Messgae</h2>
            <button onClick={hide}>
                {isVisible ? 'Hello' : 'The message is now hidden'}
            </button>

            {isVisible && " This is my message"}
        </div>
    );


}

export default ToggleMessage;