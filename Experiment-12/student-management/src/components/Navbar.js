import React from "react";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <b>24WH1A05C5_SAMEEKSHA</b>
      </div>

      <div style={styles.right}>
        <Link to="/">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}
const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#ccc",
    padding: "10px 20px"
  },
  left: {
    fontWeight: "bold"
  },
  right: {
    display: "flex",
    gap: "20px"  
  }
};
export default Navbar;