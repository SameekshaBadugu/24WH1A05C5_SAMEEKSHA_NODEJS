import React, { useState } from "react";
function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const handleLogin = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("student"));
    if (user && user.email === data.email && user.password === data.password) {
      alert("Login Successful");
    } else {
      alert("Invalid Credentials");
    }
  };
  return (
    <div style={containerStyle}>
      <h2>Login</h2>
      <h4>24WH1A05C5_SAMEEKSHA</h4>

      <form onSubmit={handleLogin}>
        <input name="email" placeholder="Enter Email" onChange={handleChange} /><br /><br />
        <input type="password" name="password" placeholder="Enter Password" onChange={handleChange} /><br /><br />
        <button type="submit">Login</button>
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
export default Login;