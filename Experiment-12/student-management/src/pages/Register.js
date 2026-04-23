import React, { useState } from "react";
function Register() {
  const [data, setData] = useState({ name: "", email: "", password: "" });
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("student", JSON.stringify(data));
    alert("Registration Successful");
  };
  return (
    <div style={containerStyle}>
      <h2>Register</h2>
      <h4>24WH1A05C5_SAMEEKSHA</h4>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Enter Name" onChange={handleChange} /><br /><br />
        <input name="email" placeholder="Enter Email" onChange={handleChange} /><br /><br />
        <input type="password" name="password" placeholder="Enter Password" onChange={handleChange} /><br /><br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
const containerStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "80vh"
};
export default Register;