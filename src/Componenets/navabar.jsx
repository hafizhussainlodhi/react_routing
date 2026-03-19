import { Link, Outlet } from "react-router-dom";

function Navbar({children}) {
  // Simple Styles object
  const styles = {
    nav: {
      background: "#111",
      color: "white",
      padding: "15px 20px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    logo: {
      fontSize: "22px",
      fontWeight: "bold",
      margin: 0,
    },
    menuIcon: {
      fontSize: "24px",
      cursor: "pointer",
    },
    singup: {
      color: "white",
      textDecoration: "none",
      marginRight: "10px",
      fontSize: "20px"
    },
    login: {
      color: "white",
      textDecoration: "none",
      marginRight: "90px",
      fontSize: "20px"
    }
  };

  return (
    <>
    <nav style={styles.nav}>
      {/* Logo Section */}
      <h2 style={styles.logo}>ShopX</h2>

      <Link to="/signup" style={styles.singup}>Signup</Link>
      <Link to="/login" style={styles.login}>Login</Link>
    </nav>

    {/*Manual wrapping tab karte hain jab humein sirf kisi ek adha page ka design badalna ho 
    or ye url change nahi kerta */}
    {/* {children} */}

    {/* tab karte hain jab humein poora ek Dashboard ya Panel banana ho */}
    <Outlet></Outlet>
    </>     
  );
}

export default Navbar;