import { useState} from "react";
import {useNavigate} from 'react-router-dom'
import axios from "axios";
import '../css/signup.css';
const Signup = () => {
    
    let navigate=useNavigate();

    let [user, setUser] = useState({
    name: "",
    password: "",
    email: ""
  });


  const handlechange = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    setUser({ ...user, [name]: value });
  };

  async function handlesubmit(e) {
    e.preventDefault();

    try {
      let req = await axios.post(
        "http://localhost:3001/user",
        user
      );
      console.log("User added:", req.data);
      alert("Data Saved SucessFully");
      setUser({
        name:"",
        email:"",
        password:""
      })
      navigate("/login")
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <>
    <div className="signup">
        <div className="sign-left">

        </div>
        
        <div className="sign-right">

      <form onSubmit={handlesubmit} className="sign-form">
        <h3 id="sign-logo">Sign Up</h3>
        <input   autoComplete="off" id="sign-user" type="text" name="name" value={user.name} onChange={handlechange} placeholder="Enter the name" />
        <input   autoComplete="off" id="sign-password" type="password" name="password" value={user.password} onChange={handlechange} placeholder="Enter the password" />
        <input   autoComplete="off" id="sign-email" type="email" name="email" value={user.email} onChange={handlechange} placeholder="Enter the email" />
        <button  id="submit-button" type="submit">Submit</button>
      </form>
  </div>
      </div>
    </>
  );
};
export default Signup;
