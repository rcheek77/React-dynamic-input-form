import React from 'react';
import { useState } from 'react';

const CreateJob=()=> {

  const [inputValue, setInputValue] = useState("")
  const MAX_LIMIT = 50;

   const handleResetEvent =()=> {
    setInputValue("")
   }

  const handleChange = (event)=> {  // event object passed into function
    setInputValue(event.target.value)
  }

  const maxLimitMessage = ()=> {
    if(inputValue.length>MAX_LIMIT) {
      return "Max number of characters exceeded!"
    } else {
      return (`Character count: ${inputValue.length} / ${MAX_LIMIT}`)
    }
  }
  
  return (
    <div>
      <input type='text' onChange={handleChange} value={inputValue}></input><br></br>   {/* The value={inputValue} is what resets the input box to nothing on clicking reset */}              
      <button onClick={handleResetEvent} maxLength={MAX_LIMIT} value="Reset job">Reset</button> <br></br>
      <h1>Current Input: {inputValue}</h1>
      <h2>  
        <span style={{ fontSize: '16px', textAlign: 'right', color: inputValue.length >= MAX_LIMIT ? 'red' : 'black' }}>
        {maxLimitMessage()}
        </span>
      </h2>
    </div>
    )
}

export default CreateJob;