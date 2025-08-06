import React from "react"


const Form = ()=> {
    return(
        <div class= "container" >
            <h4>Contact Form</h4>
            <input type="text" 
            placeholder="Enter Your Name"
            required
            id="name"
            />Name

            <input type="text"
            placeholder="Your Contact Number"
            required
            id="number"
            />Phone Number
            <button id="btn">Submit</button>
            <h3>We will contact you Shortly, Thanks for Your effort to shape your healthy life</h3>
        </div>
    )
}


export default Form;