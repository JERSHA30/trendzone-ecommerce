import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Mobiles from "./pages/Mobiles";
import Navbar from "./components/Navbar";
import Laptop from "./pages/Laptop";
import Health from "./pages/Health";
import Groceries from "./pages/Groceries";
import Stationary from "./pages/Stationary";
import Electronics from "./pages/Electronics";
import Makeup from "./pages/Makeup";
import Fashion from "./pages/Fashion";

import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Reviews from "./pages/Reviews";
import Home from "./pages/Home";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

 const addToCart = (product) => {
  const itemWithId = {
    ...product,
    id: Date.now(), // unique id
  };

  setCart((prev) => [...prev, itemWithId]);

  showPopup(`${product.name} added to cart 🛒`);
};
const addToWishlist = (product) => {

  setWishlist((prev) => [...prev, product]);

  showPopup(`${product.name} added to Wishlist ❤️`);
};
  const removeFromCart = (id) => {
  setCart((prev) => prev.filter((item) => item.id !== id));

  showPopup("Item removed from cart ❌");
};

  // ✅ BIG POPUP FUNCTION
  const showPopup = (message) => {
  const popup = document.createElement("div");

  popup.innerHTML = `
    <div style="
      font-size:28px;
      margin-bottom:10px;
    ">
      🎉
    </div>

    <div>${message}</div>
  `;

  popup.style.position = "fixed";
  popup.style.top = "30px";
  popup.style.right = "30px";

  popup.style.background =
    "linear-gradient(135deg,#ff6a00,#ff00cc,#00c6ff)";

  popup.style.color = "white";
  popup.style.padding = "25px 40px";
  popup.style.borderRadius = "20px";

  popup.style.fontSize = "22px";
  popup.style.fontWeight = "bold";

  popup.style.textAlign = "center";

  popup.style.boxShadow =
    "0 0 25px rgba(255,0,200,0.6)";

  popup.style.zIndex = "9999";

  popup.style.animation =
    "popupAwesome 0.6s ease";

  document.body.appendChild(popup);

  setTimeout(() => {
    popup.remove();
  }, 2500);
};
const removeFromWishlist = (id) => {

  setWishlist((prev) =>
    prev.filter((item) => item.id !== id)
  );

  showPopup("Item removed from Wishlist ❌");
};

  return (
    <BrowserRouter>
      <Navbar search={search} setSearch={setSearch} />

      <Routes>
        <Route path="/" element={<Home search={search} addToCart={addToCart} />} />
        <Route path="/laptops" element={<Laptop search={search} addToCart={addToCart} />} />
        <Route path="/groceries" element={<Groceries search={search} addToCart={addToCart} />} />
        <Route path="/mobiles" element={<Mobiles search={search} addToCart={addToCart} />} />
        <Route path="/stationary" element={<Stationary search={search} addToCart={addToCart} />} />
        <Route path="/fashion" element={<Fashion search={search} addToCart={addToCart} />} />
        <Route path="/makeup" element={<Makeup search={search} addToCart={addToCart} />} />
        <Route path="/health" element={<Health search={search} addToCart={addToCart} />} />
        <Route path="/electronics" element={<Electronics search={search} addToCart={addToCart} />} />

        {/* ✅ CART ROUTE FIX */}
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
            />
          }
        />

          <Route
  path="/wishlist"
  element={
    <Wishlist
      wishlist={wishlist}
      removeFromWishlist={removeFromWishlist}
      showPopup={showPopup}
    />
  }
/>
        <Route path="/reviews" element={<Reviews />} />
      </Routes>
    </BrowserRouter>
  );
}


export default App;