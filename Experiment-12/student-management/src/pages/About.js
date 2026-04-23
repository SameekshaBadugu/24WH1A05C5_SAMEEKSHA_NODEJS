import React from "react";
function About() {
  return (
    <div style={containerStyle}>
      <h2>About</h2>
      <h4>24WH1A05C5_SAMEEKSHA</h4>

      <p style={{ textAlign: "center", maxWidth: "400px" }}>
        This Student Management System is developed using React.
        It includes login, registration, and navigation features.
      </p>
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
export default About;