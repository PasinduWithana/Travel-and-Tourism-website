import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import "./addEmployee.css";
import axios from "axios";
import toast from 'react-hot-toast';



const AddEmployee = () => {

    const employees = {
        empname:"",
        empcategory:"",
        emppassword:"",
        empdate:"",
        empdept:"",
        empage:"",
    }

    const [employee, setEmployee] = useState(employees);
    const navigate = useNavigate();

    const inputHandler = (e) =>{
        const {name, value} = e.target;
        setEmployee({...employee, [name]:value});
        
        
    }

    const submitForm = async(e) =>{
       e.preventDefault();
       await axios.post("http://localhost:3002/api/employee/createemp",employee)
       .then((response)=>{
        toast.success(response.data.msg, {position:"top-right"} )
        /*Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your work has been saved",
            showConfirmButton: false,
            timer: 1500
          });*/
        navigate("/")
       }).catch(error => console.log(error))
        
    }
    return (
        <div className='addOrder'>
            <Link to={"/"}>Back</Link>
            <h3>Create Reservation</h3>
            <form className='addOrderForm' onSubmit={submitForm}>
                <div className="inputGroup">
                    <label htmlFor="name">Customer Name</label>
                    <input type="text" onChange={inputHandler}  id="empname" name="empname" autoComplete='off' placeholder='Enter Customers Name' />
                </div>

                <div className="inputGroup">
                    <label htmlFor="brand">Location</label>
                    <input type="text" onChange={inputHandler} id="emppassword" name="emppassword" autoComplete='off' placeholder='Enter Location' />
                </div>
                <div className="inputGroup">
                    <label htmlFor="brand">Bording Date</label>
                    <input type="date" onChange={inputHandler} id="empdate" name="empdate" autoComplete='off' placeholder='Enter Date' />
                </div>
                
                <div className="inputRow">
    {/* Job Title */}
    <div className="inputGroup">
        <label htmlFor="empcategory">Select Package</label>
        <select onChange={inputHandler} id="empcategory" name="empcategory">
            <option value="">Select Package</option>
            <option value="Room Only">Room Only</option>
            <option value="Bed & Breakfast (B&B)">Bed & Breakfast (B&B)</option>
            <option value="Half Board">Half Board</option>
            <option value="Full Board">Full Board</option>
            <option value="All Inclusive">All Inclusive</option>
            <option value="Honeymoon Package">Honeymoon Package</option>
            <option value="Ultra All Inclusive">Ultra All Inclusive</option>
        </select>
    </div>

    {/* Department */}
    <div className="inputGroup">
        <label htmlFor="empdept">Room Type</label>
        <select onChange={inputHandler} id="empdept" name="empdept">
            <option value="">Select Room Type</option>
            <option value="Standard Room">Standard Room</option>
            <option value="Finance Department">Finance Department</option>
            <option value="Super Deluxe">Super Deluxe</option>
            <option value="Executive Room">Executive Room</option>
            <option value="Premium Room">Premium Room</option>
            
        </select>
    </div>
</div>


                <div className="inputGroup">
                    <label htmlFor="quantity">People Count</label>
                    <input type="quantity" onChange={inputHandler} id="empage" name="empage" autoComplete='off' placeholder='Enter Age' />
                </div>




                <div className="inputGroup">
                    <button type="submit">Make Appointment</button>
                </div>
            </form>
        </div>
    )
}

export default AddEmployee