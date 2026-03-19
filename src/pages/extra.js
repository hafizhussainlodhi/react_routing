import { useEffect, useState } from "react";
import "./App.css";
import products from "../utils/product";
import Card from "../Componenets/Card";

function App() {
  // LocalStorage se initial state load karna
  const [productData, setProductsData] = useState([]);
  const [isClick, setIsClick] = useState(false);

  const [cartItem, setCartItem] = useState(() => {
    const savedCart = localStorage.getItem("AddCard");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [cardNumber, setCardNumber] = useState(() => {
    const savedNumber = localStorage.getItem("CardNumber");
    return savedNumber ? JSON.parse(savedNumber) : 0;
  });

  async function fetchProductsData() {
    const product = await products();
    setProductsData([...product]);
  }

  useEffect(() => {
    fetchProductsData();
  }, []);

  useEffect(() => {
    console.log(productData);
  }, [productData]);

  function addCart(item) {
    const updatedCart = [...cartItem, item];
    const updatedNumber = cardNumber + 1;

    setCartItem(updatedCart);
    setCardNumber(updatedNumber);

    // LocalStorage me save karna
    localStorage.setItem("AddCard", JSON.stringify(updatedCart));
    localStorage.setItem("CardNumber", JSON.stringify(updatedNumber));
  }

  // toggle condition
  function cartClick() {
    setIsClick(prev => !prev);
  }

  return (
    <>
      <div id="firstPage">
        <nav className="navbar">
          <div className="nav-container">
            <a href="#" className="logo">
              The Vibe Store
            </a>
            <div className="nav-actions">
              <button id="logoutBtn" className="btn-logout" title="Logout">
                <svg
                  width={22}
                  height={22}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1={21} y1={12} x2={9} y2={12} />
                </svg>
              </button>
              <div id="cardIcon" className="cart-icon">
                <svg
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  onClick={cartClick}
                >
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <line x1={3} y1={6} x2={21} y2={6} />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <span id="cardCounter" className="cart-badge">
                  {cardNumber}
                </span>
              </div>
            </div>
          </div>
        </nav>
        <header className="container header-spacing">
          <h1 className="title">Elite Arrivals</h1>
          <p className="subtitle">Precision-picked gear to elevate your pace.</p>
        </header>
        <main className="container">
          {isClick ? (
            <div id="menCard" className="product-grid">
              {cartItem.map((item, index) => {
                const { title, images, description, price } = item;
                return (
                  <Card
                    key={index}
                    title={title}
                    images={images[0]}
                    description={description}
                    price={price}
                    click={() => addCart(item)}
                    disabled={true}
                    
                  />
                );
              })}
            </div>
          ) : (
            <div id="menCard" className="product-grid">
              {productData.map((item, index) => {
                const isToCard = cartItem.findIndex((product) => product.id === item.id) !== -1
                const { title, images, description, price } = item;
                return (
                  <Card
                    key={index}
                    title={title}
                    images={images[0]}
                    description={description}
                    price={price}
                    click={() => addCart(item)}
                    isAddSToCard={isToCard}
                    


                  />
                );
              })}
            </div>
          )}
        </main>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
        <footer className="footer">
          <div className="container footer-grid">
            <div className="footer-brand">
              <h2 className="footer-logo">The Vibe Store</h2>
              <p>
                Your one-stop destination for premium products. We deliver
                quality, speed, and trust at your doorstep.
              </p>
              <div className="social-icons">
                <a
                  href="https://www.instagram.com/hasanlodhi123/"
                  target="_blank"
                  className="social-link"
                >
                  <i className="fa-brands fa-instagram" />
                </a>
                <a
                  href="https://www.linkedin.com/in/hafizhussainlodhi/"
                  target="_blank"
                  className="social-link"
                >
                  <i className="fa-brands fa-linkedin-in" />
                </a>
                <a
                  href="https://github.com/hafizhussainlodhi"
                  target="_blank"
                  className="social-link"
                >
                  <i className="fa-brands fa-github" />
                </a>
              </div>
            </div>
            <div className="footer-nav">
              <h3>Quick Shop</h3>
              <ul>
                <li>
                  <a href="#">Men's Clothing</a>
                </li>
                <li>
                  <a href="#">Women's Fashion</a>
                </li>
                <li>
                  <a href="#">Electronics</a>
                </li>
                <li>
                  <a href="#">Jewelry</a>
                </li>
              </ul>
            </div>
            <div className="footer-nav">
              <h3>Support</h3>
              <ul>
                <li>
                  <a href="#">About Us</a>
                </li>
                <li>
                  <a href="#">Contact Support</a>
                </li>
                <li>
                  <a href="#">Privacy Policy</a>
                </li>
                <li>
                  <a href="#">Terms of Service</a>
                </li>
              </ul>
            </div>
            <div className="footer-newsletter">
              <h3>Stay Updated</h3>
              <p>Subscribe to get special offers and first look at new products.</p>
              <div className="subscribe-box">
                <input type="email" placeholder="Enter your email" />
                <button>Join</button>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="container bottom-flex">
              <p>© 2026 Velocity Inc. Designed by Hasan Lodhi.</p>
              <div className="payment-methods">
                <i className="fa-brands fa-cc-visa" />
                <i className="fa-brands fa-cc-mastercard" />
                <i className="fa-brands fa-cc-paypal" />
              </div>
            </div>
          </div>
        </footer>
      </div>
      <div id="secondPageClass" className="secondPage" style={{ display: "none" }}>
        <button id="returnPageUiBtn" className="back-btn">
          <i className="fa-solid fa-arrow-left" /> <span>Back to Store</span>
        </button>
        <div id="secondPage" />
        <div className="checkout-section">
          <div className="total-row">
            <h3>Total</h3>
            <p>
              $<span id="grandTotal">0.00</span>
            </p>
          </div>
          <button className="checkout-btn">Checkout</button>
        </div>
      </div>
    </>
  );
}

export default App;