import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Login() {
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

  const loginCardStyle = {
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
    background: "linear-gradient(145deg, rgba(245, 158, 11, 0.15) 0%, rgba(0, 0, 0, 0.4) 100%)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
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

  const welcomeTitleStyle = {
    fontSize: "2.2rem",
    fontWeight: "700",
    color: "white",
    marginBottom: "15px"
  };

  const welcomeTextStyle = {
    fontSize: "1rem",
    color: "#94a3b8",
    marginBottom: "30px",
    lineHeight: "1.8"
  };

  const inputGroupStyle = {
    marginBottom: "25px"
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

  const rememberForgotStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "25px"
  };

  const checkboxStyle = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#94a3b8",
    fontSize: "0.9rem"
  };

  const forgotLinkStyle = {
    color: "#f59e0b",
    textDecoration: "none",
    fontSize: "0.9rem",
    cursor: "pointer"
  };

  const loginButtonStyle = {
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

  const signupLinkStyle = {
    textAlign: "center",
    color: "#94a3b8",
    fontSize: "0.95rem",
    marginTop: "20px"
  };

  const watchImageStyle = {
    width: "100%",
    maxWidth: "280px",
    margin: "20px auto",
    display: "block",
    filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.5))",
    borderRadius: "15px"
  };

  const quoteStyle = {
    fontSize: "1.1rem",
    color: "#e2e8f0",
    fontStyle: "italic",
    marginTop: "20px",
    padding: "20px",
    borderLeft: "3px solid #f59e0b",
    textAlign: "left",
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: "0 10px 10px 0"
  };

  return (
    <div style={containerStyle}>
      <motion.div 
        style={loginCardStyle}
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        {/* Left Panel - Welcome Back */}
        <div style={leftPanelStyle}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Watch Image */}
            <motion.img 
              src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" 
              alt="Luxury Watch" 
              style={watchImageStyle}
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 2, 0]
              }}
              transition={{ 
                duration: 5,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />

            <h2 style={welcomeTitleStyle}>Welcome Back!</h2>
            <p style={welcomeTextStyle}>
              Sign in to access your account and explore our latest luxury watch collections.
            </p>

            {/* Quote */}
            <div style={quoteStyle}>
              "Time is too slow for those who wait, too swift for those who fear, too long for those who grieve, too short for those who rejoice. But for those who love, time is eternity."
            </div>

            {/* Member Stats */}
            <div style={{ 
              display: "flex", 
              justifyContent: "space-around", 
              marginTop: "30px",
              padding: "20px 0",
              borderTop: "1px solid rgba(255,255,255,0.1)"
            }}>
              <div style={{ textAlign: "center" }}>
                <h3 style={{ color: "#f59e0b", margin: "0", fontSize: "1.5rem" }}>10K+</h3>
                <p style={{ color: "#94a3b8", margin: "5px 0 0", fontSize: "0.8rem" }}>Happy Customers</p>
              </div>
              <div style={{ textAlign: "center" }}>
                <h3 style={{ color: "#f59e0b", margin: "0", fontSize: "1.5rem" }}>500+</h3>
                <p style={{ color: "#94a3b8", margin: "5px 0 0", fontSize: "0.8rem" }}>Premium Watches</p>
              </div>
              <div style={{ textAlign: "center" }}>
                <h3 style={{ color: "#f59e0b", margin: "0", fontSize: "1.5rem" }}>50+</h3>
                <p style={{ color: "#94a3b8", margin: "5px 0 0", fontSize: "0.8rem" }}>Global Brands</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Panel - Login Form */}
        <div style={rightPanelStyle}>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 style={{ ...titleStyle, fontSize: "1.8rem" }}>Login to Account</h2>
            <p style={subtitleStyle}>
              Enter your credentials to access your account
            </p>

            {/* Form */}
            <div>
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
                  placeholder="Enter your password"
                  style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = "#f59e0b"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255, 255, 255, 0.1)"}
                />
              </div>

              {/* Remember Me & Forgot Password */}
              <div style={rememberForgotStyle}>
                <div style={checkboxStyle}>
                  <input 
                    type="checkbox" 
                    id="remember" 
                    style={{ 
                      width: "16px", 
                      height: "16px", 
                      cursor: "pointer",
                      accentColor: "#f59e0b"
                    }} 
                  />
                  <label htmlFor="remember">Remember me</label>
                </div>
                <span style={forgotLinkStyle}>
                  Forgot Password?
                </span>
              </div>

              {/* Login Button */}
              <motion.button 
                style={loginButtonStyle}
                whileHover={{ scale: 1.02, boxShadow: "0 15px 30px rgba(245, 158, 11, 0.3)" }}
                whileTap={{ scale: 0.98 }}
              >
                Log In
              </motion.button>

              {/* Divider */}
              <div style={dividerStyle}>
                <span style={lineStyle}></span>
                <span>or login with</span>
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

              {/* Signup Link */}
              <p style={signupLinkStyle}>
                Don't have an account?{" "}
                <Link to="/signup" style={{ color: "#f59e0b", textDecoration: "none", fontWeight: "500" }}>
                  Sign up
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;