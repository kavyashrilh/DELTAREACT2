import { useState } from "react";
 import { useFormik } from 'formik';
  const validate = values => {
   const errors = {};
   if (!values.username) {
     errors.username = 'Required username cannot be empty';
   } 
 
   return errors;
 };

export default function CommentsForm({addNewComment}){
    // let [formData,setFormData]=useState({
    //     username:"",
    //     remarks:"",
    //     rating:5,
    // })
    const formik = useFormik({
     initialValues: {
       username: '',
       remarks: '',
       rating: 5,
     },
     validate,
     onSubmit: values => {
       alert(JSON.stringify(values, null, 2));
     },
   });
    
    // let handleInputChange=(event)=>{
    //     setFormData((currData)=>{
    //          return{...currData,[event.target.name]:event.target.value}
    //     })
       
    // }
    // let handleSubmit=(event)=>{
       
    //     console.log(formData);
    //     addNewComment(formData)
    //     event.preventDefault();
    //     setFormData({
    //          username:"",
    //     remarks:"",
    //     rating:5,
    //     })
    // }
    return(
        <div>Give a comment!
            <form onSubmit={formik.handleSubmit}>
                <label htmlFor="username">Username</label>
                <input placeholder="username" type="text" value={formik.values.username} id="username" name="username"    onChange={formik.handleChange}/>
                {formik.errors.username ? <div>{formik.errors.username}</div> : null}
                <br></br><br></br>
                <label htmlFor="remarks">Remarks</label>
                <textarea value={formik.values.remarks} placeholder="add few remarks" id="remarks" name="remarks"    onChange={formik.handleChange}></textarea>
                 {/* {formik.errors.remarks ? <div>{formik.errors.remarks}</div> : null} */}
                 <br></br><br></br>
                 <label htmlFor="rating">Rating</label>
                  <input placeholder="rating" type="number" min={1} max={5} value={formik.values.rating} id="rating" name="rating"    onChange={formik.handleChange} />
                   <br></br><br></br>
                   <button type="submit">Add comment</button>
            </form>

        </div>
    )
}