import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Signup() {
  const [isVisible, setIsVisible] = useState(true);

  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #0b1120 0%, #1a2639 100%)",
    fontFamily: "'Poppins', sans-serif",
    padding: "20px"
  };

  const signupCardStyle = {
    display: "flex",
    maxWidth: "1000px",
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 25px 50px rgba(0, 0, 0, 0.3)",
    border: "1px solid rgba(255, 255, 255, 0.1)"
  };

  const leftPanelStyle = {
    flex: "1",
    padding: "50px 40px",
    background: "linear-gradient(145deg, rgba(245, 158, 11, 0.1) 0%, rgba(0, 0, 0, 0.3) 100%)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    borderRight: "1px solid rgba(255, 255, 255, 0.1)"
  };

  const rightPanelStyle = {
    flex: "1",
    padding: "50px 40px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  };

  const titleStyle = {
    fontSize: "2rem",
    fontWeight: "700",
    marginBottom: "10px",
    background: "linear-gradient(to right, #ffffff, #f59e0b)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  };

  const subtitleStyle = {
    fontSize: "0.95rem",
    color: "#94a3b8",
    marginBottom: "30px",
    lineHeight: "1.6"
  };

  const inputGroupStyle = {
    marginBottom: "20px"
  };

  const labelStyle = {
    display: "block",
    color: "#e2e8f0",
    fontSize: "0.9rem",
    fontWeight: "500",
    marginBottom: "8px"
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 16px",
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "10px",
    color: "white",
    fontSize: "1rem",
    outline: "none",
    transition: "all 0.3s ease"
  };

  const checkboxStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "25px",
    color: "#94a3b8",
    fontSize: "0.9rem"
  };

  const signupButtonStyle = {
    width: "100%",
    padding: "14px",
    backgroundColor: "#f59e0b",
    color: "#0b1120",
    border: "none",
    borderRadius: "10px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 10px 20px rgba(245, 158, 11, 0.2)",
    marginBottom: "20px"
  };

  const dividerStyle = {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "20px",
    color: "#94a3b8",
    fontSize: "0.9rem"
  };

  const lineStyle = {
    flex: "1",
    height: "1px",
    backgroundColor: "rgba(255, 255, 255, 0.1)"
  };

  const socialButtonStyle = {
    width: "100%",
    padding: "12px",
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "10px",
    color: "white",
    fontSize: "1rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "15px"
  };

  const loginLinkStyle = {
    textAlign: "center",
    color: "#94a3b8",
    fontSize: "0.95rem"
  };

  const featureIconStyle = {
    width: "50px",
    height: "50px",
    backgroundColor: "rgba(245, 158, 11, 0.15)",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "15px",
    border: "1px solid rgba(245, 158, 11, 0.3)"
  };

  const watchImageStyle = {
    width: "100%",
    maxWidth: "250px",
    margin: "30px auto",
    display: "block",
    filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.5))"
  };

  return (
    <div style={containerStyle}>
      <motion.div 
        style={signupCardStyle}
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        {/* Left Panel - Benefits */}
        <div style={leftPanelStyle}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 style={titleStyle}>Join Us Today!</h2>
            <p style={subtitleStyle}>
              Create an account and get access to exclusive offers and premium collections.
            </p>

            <div style={{ marginTop: "40px" }}>
              {/* Feature 1 */}
              <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "25px" }}>
                <div style={featureIconStyle}>
                  <span style={{ color: "#f59e0b", fontSize: "1.5rem" }}>✓</span>
                </div>
                <div>
                  <h4 style={{ color: "white", margin: "0 0 5px 0" }}>Exclusive Offers</h4>
                  <p style={{ color: "#94a3b8", margin: "0", fontSize: "0.9rem" }}>
                    Get 20% off on your first purchase
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "25px" }}>
                <div style={featureIconStyle}>
                  <span style={{ color: "#f59e0b", fontSize: "1.5rem" }}>⚡</span>
                </div>
                <div>
                  <h4 style={{ color: "white", margin: "0 0 5px 0" }}>Early Access</h4>
                  <p style={{ color: "#94a3b8", margin: "0", fontSize: "0.9rem" }}>
                    Be first to know about new collections
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "25px" }}>
                <div style={featureIconStyle}>
                  <span style={{ color: "#f59e0b", fontSize: "1.5rem" }}>🛡️</span>
                </div>
                <div>
                  <h4 style={{ color: "white", margin: "0 0 5px 0" }}>Secure Shopping</h4>
                  <p style={{ color: "#94a3b8", margin: "0", fontSize: "0.9rem" }}>
                    100% secure payment & data protection
                  </p>
                </div>
              </div>
            </div>

            {/* Watch Image */}
            <motion.img 
              src="https://images.unsplash.com/photo-1548171915-e5a4f31acff7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" 
              alt="Luxury Watch" 
              style={watchImageStyle}
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 1, 0]
              }}
              transition={{ 
                duration: 5,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
          </motion.div>
        </div>

        {/* Right Panel - Signup Form */}
        <div style={rightPanelStyle}>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 style={{ ...titleStyle, fontSize: "1.8rem" }}>Create Account</h2>
            <p style={subtitleStyle}>
              Please fill in your details to get started
            </p>

            {/* Form */}
            <div>
              {/* Name Input */}
              <div style={inputGroupStyle}>
                <label style={labelStyle}>Full Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your full name"
                  style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = "#f59e0b"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255, 255, 255, 0.1)"}
                />
              </div>

              {/* Email Input */}
              <div style={inputGroupStyle}>
                <label style={labelStyle}>Email Address</label>
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = "#f59e0b"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255, 255, 255, 0.1)"}
                />
              </div>

              {/* Password Input */}
              <div style={inputGroupStyle}>
                <label style={labelStyle}>Password</label>
                <input 
                  type="password" 
                  placeholder="Create a password"
                  style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = "#f59e0b"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255, 255, 255, 0.1)"}
                />
              </div>

              {/* Confirm Password */}
              <div style={inputGroupStyle}>
                <label style={labelStyle}>Confirm Password</label>
                <input 
                  type="password" 
                  placeholder="Confirm your password"
                  style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = "#f59e0b"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255, 255, 255, 0.1)"}
                />
              </div>

              {/* Terms Checkbox */}
              <div style={checkboxStyle}>
                <input 
                  type="checkbox" 
                  id="terms" 
                  style={{ 
                    width: "18px", 
                    height: "18px", 
                    cursor: "pointer",
                    accentColor: "#f59e0b"
                  }} 
                />
                <label htmlFor="terms">
                  I agree to the <span style={{ color: "#f59e0b", cursor: "pointer" }}>Terms of Service</span> and <span style={{ color: "#f59e0b", cursor: "pointer" }}>Privacy Policy</span>
                </label>
              </div>

              {/* Signup Button */}
              <motion.button 
                style={signupButtonStyle}
                whileHover={{ scale: 1.02, boxShadow: "0 15px 30px rgba(245, 158, 11, 0.3)" }}
                whileTap={{ scale: 0.98 }}
              >
                Sign Up
              </motion.button>

              {/* Divider */}
              <div style={dividerStyle}>
                <span style={lineStyle}></span>
                <span>or sign up with</span>
                <span style={lineStyle}></span>
              </div>

              {/* Social Buttons */}
              <motion.button 
                style={socialButtonStyle}
                whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                whileTap={{ scale: 0.98 }}
              >
                <span style={{ fontSize: "1.2rem" }}>G</span>
                Google
              </motion.button>

              <motion.button 
                style={socialButtonStyle}
                whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                whileTap={{ scale: 0.98 }}
              >
                <span style={{ fontSize: "1.2rem" }}>f</span>
                Facebook
              </motion.button>

              {/* Login Link */}
              <p style={loginLinkStyle}>
                Already have an account?{" "}
                <Link to="/login" style={{ color: "#f59e0b", textDecoration: "none", fontWeight: "500" }}>
                  Log in
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default Signup;