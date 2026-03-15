import { useState } from "react"

export default function Form(){
    let [formData,setFormData]=useState({
        fullName:"",
        userName:"",
        password:"",
    });
    // let [fullName,setFullName]=useState("");
    //  let [userName,setUserName]=useState("");
    // let handleNameChange=(event)=>{ 
    //     setFullName(event.target.value)
    // }
    // let handleUsername=(event)=>{ 
    //     setUserName(event.target.value)
    // }
    let handleInputChange=(event)=>{
        let fieldName=event.target.name;
        let newValue=event.target.value;
        setFormData((currData)=>{
            // currData[fieldName]=newValue;
            // return{...currData}
            return{...currData,[fieldName]:newValue}//return{...currData,[event.target.name]:event.target.value}
        })
    }
    let handleSubmit=(event)=>{
        event.preventDefault();
        console.log(formData)
        setFormData({
            fullName:"",
        userName:"",
         password:"",
        })
    }
    return(
        <form onSubmit={handleSubmit}>
            <label htmlFor="fullName">Full Name:</label>
            <input placeholder="Enter ur full name" type="text" value={formData.fullName} name="fullName" onChange={handleInputChange} id="fullName"></input>
           
            <br></br><br></br>
            <label htmlFor="userName">User Name:</label>
            <input placeholder="Enter ur user name" type="text" value={formData.userName} name="userName" onChange={handleInputChange} id="userName"></input>
             <br></br><br></br>
            <label htmlFor="password">Enter password:</label>
            <input placeholder="Enter password" type="password" value={formData.password} name="password" onChange={handleInputChange} id="password"></input>
            <button>Submit</button>
        
        </form>
    )
}