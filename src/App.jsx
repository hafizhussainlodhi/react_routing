import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Content from "./pages/content";
import Navbar from "./Componenets/navabar";
import { color, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { style } from "framer-motion/client";
import Job from "./pages/job";


// Professional Home Component with Animations
function Home() {

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const heroStyle = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0b1120 0%, #1a2639 100%)",
    color: "white",
    fontFamily: "'Poppins', sans-serif",
    overflow: "hidden"
  };

  const containerStyle = {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "80px 5%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "40px"
  };

  const contentStyle = {
    flex: "1",
    minWidth: "350px",
    maxWidth: "600px"
  };

  const imageStyle = {
    flex: "1",
    minWidth: "350px",
    textAlign: "center",
    position: "relative"
  };

  const badgeStyle = {
    backgroundColor: "rgba(245, 158, 11, 0.15)",
    color: "#f59e0b",
    padding: "8px 16px",
    borderRadius: "30px",
    fontSize: "0.9rem",
    fontWeight: "500",
    display: "inline-block",
    marginBottom: "20px",
    border: "1px solid rgba(245, 158, 11, 0.3)"
  };

  const titleStyle = {
    fontSize: "clamp(2.5rem, 5vw, 4rem)",
    fontWeight: "700",
    lineHeight: "1.2",
    marginBottom: "20px",
    background: "linear-gradient(to right, #ffffff, #e2e8f0)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  };

  const descriptionStyle = {
    fontSize: "1.1rem",
    color: "#94a3b8",
    lineHeight: "1.8",
    marginBottom: "30px",
    maxWidth: "500px"
  };

  const priceStyle = {
    fontSize: "2.5rem",
    fontWeight: "700",
    color: "#f59e0b",
    marginBottom: "30px"
  };

  const buttonContainerStyle = {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap"
  };

  const primaryButtonStyle = {
    padding: "14px 35px",
    fontSize: "1rem",
    fontWeight: "600",
    backgroundColor: "#f59e0b",
    color: "#0b1120",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 10px 20px rgba(245, 158, 11, 0.2)"
  };

  const secondaryButtonStyle = {
    padding: "14px 35px",
    fontSize: "1rem",
    fontWeight: "600",
    backgroundColor: "transparent",
    color: "#ffffff",
    border: "2px solid #f59e0b",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.3s ease"
  };

  const featuresContainerStyle = {
    display: "flex",
    gap: "30px",
    marginTop: "50px",
    flexWrap: "wrap"
  };

  const featureStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "#94a3b8"
  };

  const floatingElementsStyle = {
    position: "absolute",
    top: "20%",
    right: "-10%",
    width: "200px",
    height: "200px",
    background: "radial-gradient(circle, rgba(245,158,11,0.1) 0%, transparent 70%)",
    borderRadius: "50%",
    zIndex: "0"
  };


  // Removed navigation handlers, buttons are now just UI elements

  return (
    <div style={heroStyle}>
      <div style={containerStyle}>
        {/* Left Content */}
        <motion.div
          style={contentStyle}
          initial={{ opacity: 0, x: -50 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            style={badgeStyle}
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            ⚡ PREMIUM COLLECTION 2024
          </motion.span>

          <motion.h1
            style={titleStyle}
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Luxury Timepiece <br />For Discerning Gentlemen
          </motion.h1>

          <motion.p
            style={descriptionStyle}
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Discover our exclusive collection of Swiss-automatic mechanical watches.
            Each timepiece represents the perfect fusion of traditional craftsmanship
            and contemporary design.
          </motion.p>

          <motion.div
            style={priceStyle}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <span style={{ fontSize: "1rem", color: "#94a3b8", marginRight: "10px" }}>Starting from</span>
            $299.00
          </motion.div>

          <motion.div
            style={buttonContainerStyle}
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.button
              style={secondaryButtonStyle}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(245, 158, 11, 0.1)" }}
              whileTap={{ scale: 0.95 }}
            >
              <Link style={{ color: "white", textDecoration: 'none' }} to="/signup">🚀 Get Started</Link>
            </motion.button>
          </motion.div>

          {/* Features */}
          <motion.div
            style={featuresContainerStyle}
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div style={featureStyle}>
              <span style={{ color: "#f59e0b", fontSize: "1.2rem" }}>✓</span>
              <span>Free Shipping</span>
            </div>
            <div style={featureStyle}>
              <span style={{ color: "#f59e0b", fontSize: "1.2rem" }}>✓</span>
              <span>2 Year Warranty</span>
            </div>
            <div style={featureStyle}>
              <span style={{ color: "#f59e0b", fontSize: "1.2rem" }}>✓</span>
              <span>100% Authentic</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          style={imageStyle}
          initial={{ opacity: 0, x: 50 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div style={floatingElementsStyle}></div>
          <motion.img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
            alt="Luxury Watch"
            style={{
              width: "100%",
              maxWidth: "500px",
              filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.4))",
              borderRadius: "20px"
            }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 2, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />

          {/* Floating Badge - Removed as it was commented out */}
        </motion.div>
      </div>

      {/* Brand Strip */}
      <motion.div
        style={{
          width: "100%",
          padding: "20px 0",
          backgroundColor: "rgba(255,255,255,0.02)",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          marginTop: "50px"
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <div style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "30px",
          padding: "0 5%"
        }}>
          {["Rolex", "Omega", "Tag Heuer", "Patek Philippe", "Cartier"].map((brand, index) => (
            <motion.span
              key={index}
              style={{
                color: "#94a3b8",
                fontSize: "1.2rem",
                fontWeight: "500",
                letterSpacing: "1px"
              }}
              whileHover={{ color: "#f59e0b", scale: 1.1 }}
            >
              {brand}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}


function App() {
  return (
    <BrowserRouter>

      {/* <Link to="/" style={{marginRight: '15px', color: 'white', textDecoration: 'none'}}>Home</Link> */}
      {/* <Link to="/Contact" ></Link> */}


      <Routes>

        {/* tab karte hain jab humein poora ek Dashboard ya Panel banana ho */}
        {/* <Route path="/" element={<Navbar><Home /></Navbar>} /> */}

        {/* tab karte hain jab humein poora ek Dashboard ya Panel banana ho */}
        <Route path="/navbar" element={<Navbar />} >
          <Route path="home" element={<Home />}  ></Route>
        </Route>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        {/* <Route path="/jobs/:id" element={<Job/>}></Route> */}
          <Route path="/jobs/:id" element={<Job/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;