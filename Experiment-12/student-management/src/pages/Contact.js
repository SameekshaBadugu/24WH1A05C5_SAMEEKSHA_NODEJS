import React from "react";
function Contact() {
  return (
    <div style={containerStyle}>
      <h2>Contact</h2>
      <h4>24WH1A05C5_SAMEEKSHA</h4>

      <p>Email: 24wh1a05c5@bvritderabad.edu.in</p>
      <p>Phone: 9876543210</p>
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
export default Contact;