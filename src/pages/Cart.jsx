import React,{useEffect}from "react";
import "./Cart.css";

function Cart({ cart, removeFromCart }) {
  useEffect(() => {

  const popup = document.createElement("div");

  popup.innerHTML = `
    <div style="font-size:35px;">🛒</div>
    <div>Welcome to Your Cart</div>
  `;

  popup.style.position = "fixed";
  popup.style.top = "100px";
  popup.style.right = "30px";
  popup.style.background =
    "linear-gradient(135deg,#2874f0,#00c853)";
  popup.style.color = "white";
  popup.style.padding = "25px 40px";
  popup.style.borderRadius = "20px";
  popup.style.fontSize = "24px";
  popup.style.fontWeight = "bold";
  popup.style.textAlign = "center";
  popup.style.zIndex = "9999";

  document.body.appendChild(popup);

  setTimeout(() => {
    popup.remove();
  }, 2500);

}, []);
  return (
    <div className="cart-page">

      {/* HEADER */}
      <h1 className="cart-title">🛒 Welcome to Cart</h1>

      {/* EMPTY CART MESSAGE */}
      {cart.length === 0 ? (
        <div className="empty-cart">
          Your cart is empty 😢
        </div>
      ) : (
        <div className="cart-items">

          {/* CART ITEMS */}
          {cart.map((item) => (
            <div className="cart-card" key={item.id}>

              <h2 className="item-name">{item.name}</h2>

              <p className="item-price">₹ {item.price}</p>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove ❌
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Cart;