import { useState } from 'react';
import Student from './Student.jsx'

function App(){

  const gender = "male"
  const Idgen = "254522820"
  return(
    
    <>
      <Student name = "Yuri" age = "20" gender = {gender} school_id = {Idgen} isEnrolled = {true}/>,
    </>

  );

}

export default App