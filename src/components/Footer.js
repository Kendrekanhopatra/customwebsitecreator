import React from "react";

const Footer = () => {
  const footerStyle = {
    background: "#2C3E50",
    color: "white",
    textAlign: "center",
    padding: "20px 10px",
    position: "relative",
    bottom: "0",
    width: "100%",
    fontSize: "16px",
    boxShadow: "0px -5px 10px rgba(0, 0, 0, 0.2)",
  };

  const footerContentStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const footerLinksStyle = {
    listStyle: "none",
    padding: "0",
    marginTop: "10px",
    display: "flex",
    gap: "15px",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
    transition: "color 0.3s ease",
  };

  return (
    <footer style={footerStyle}>
      <div style={footerContentStyle}>
        <p>&copy; {new Date().getFullYear()} Website Creator. All rights reserved.</p>
        <ul style={footerLinksStyle}>
          <li><a href="/about" style={linkStyle}>About</a></li>
          <li><a href="/privacy" style={linkStyle}>Privacy Policy</a></li>
          <li><a href="/terms" style={linkStyle}>Terms of Service</a></li>
          <li><a href="/contact" style={linkStyle}>Contact</a></li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
