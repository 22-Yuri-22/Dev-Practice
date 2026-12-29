// props = read only properties that are shared between components.
//         A parent componet can send data to a child component.
//         <Component key=value>


function Student(props){
    return(
        <div>
            <h1>{props.School}</h1>
            <p>Name      : {props.name}</p>
            <p>Age       : {props.age}</p>
            <p>Gender    : {props.gender}</p>
            <p>School ID : {props.school_id} </p>
            <p>Enrolled  : {props.isEnrolled ? "Yes" : "No"}</p>
            

            
        </div>
    );
}

Student.defaultProps = {School: "University of the Cordilleras"}

export default Student;