function Home({ addToCart ,search,addToWishlist}) {

 const allProducts = [

  { id: 1, name: "Shoes", price: "₹2999", image: "/images/shoe.jpg" },
  { id: 2, name: "iPhone 15", price: "₹79999", image: "/images/iphone.jpg" },
  { id: 3, name: "Lipstick", price: "₹999", image: "/images/Lipstick.jpg" },
  { id: 4, name: "MacBook Air", price: "₹114999", image: "/images/macbook.jpg" },
  { id: 5, name: "Smart Watch", price: "₹4999", image: "/images/watch.jpg" },
  { id: 6, name: "Rice", price: "₹350", image: "/images/rice.jpg" },
  { id: 7, name: "Headphones", price: "₹2999", image: "/images/headphone.jpg" },
  { id: 8, name: "Notebook", price: "₹99", image: "/images/notebook.jpg" },
  { id: 9, name: "Perfume", price: "₹1999", image: "/images/perfume.jpg" },
  { id: 10, name: "Samsung Galaxy S24", price: "₹74999", image: "/images/samsung.jpg" },
  { id: 11, name: "Jeans", price: "₹1499", image: "/images/Jeans.jpg" },
  { id: 12, name: "Yoga Mat", price: "₹999", image: "/images/yogamat.jpg" },

  { id: 13, name: "OnePlus 12", price: "₹64999", image: "/images/oneplus.jpg" },
  { id: 14, name: "Redmi Note 13 Pro", price: "₹24999", image: "/images/redmi.jpg" },
  { id: 15, name: "HP Pavilion", price: "₹59999", image: "/images/hp.jpg" },
  { id: 16, name: "Dell Inspiron", price: "₹64999", image: "/images/dell.jpg" },
  { id: 17, name: "Lenovo IdeaPad", price: "₹54999", image: "/images/lenovo.jpg" },
  { id: 18, name: "Bluetooth Speaker", price: "₹3499", image: "/images/speaker.jpg" },
  { id: 19, name: "Gaming Mouse", price: "₹1499", image: "/images/mouse.jpg" },
  { id: 20, name: "T-Shirt", price: "₹799", image: "/images/Tshirt.jpg" },
  { id: 21, name: "Jacket", price: "₹2499", image: "/images/jacket.jpg" },
  { id: 22, name: "Makeup Kit", price: "₹2499", image: "/images/makeupkit.jpg" },
  { id: 23, name: "Face Cream", price: "₹899", image: "/images/facecream.jpg" },
  { id: 24, name: "Protein Powder", price: "₹2499", image: "/images/protein.jpg" },
  { id: 25, name: "Dumbbells Set", price: "₹1999", image: "/images/dumbbells.jpg" },
  { id: 26, name: "Fitness Band", price: "₹2999", image: "/images/fitnessband.jpg" },
  { id: 27, name: "Cooking Oil", price: "₹180", image: "/images/oil.jpg" },
  { id: 28, name: "Sugar", price: "₹55", image: "/images/sugar.jpg" },
  { id: 29, name: "Milk", price: "₹60", image: "/images/milk.jpg" },
  { id: 30, name: "Pen Set", price: "₹149", image: "/images/pen.jpg" },
  { id: 31, name: "Pencil Box", price: "₹199", image: "/images/pencilbox.jpg" },
  { id: 32, name: "Sketch Pens", price: "₹249", image: "/images/sketchpen.jpg" }

];
  const randomProducts = [...allProducts].sort(
  () => Math.random() - 0.5
);
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};
const filteredProducts = allProducts.filter((item) =>
  item.name.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div className="home">

     <div className="carousel">

  <div className="offer-text">
    🔥 Mega Sale - Up to 50% OFF on All Products 🔥
  </div>

  <div className="slider">

    <img src="/images/dell.jpg" alt="Dell" />
    <img src="/images/Lipstick.jpg" alt="Lipstick" />
    <img src="/images/shoe.jpg" alt="Shoes" />
    <img src="/images/Jeans.jpg" alt="Jeans" />
    <img src="/images/iphone.jpg" alt="iPhone" />

  </div>

</div>

      <h2 className="section-title">
        Amazing Products: 🔥
      </h2>
      <div className="products">

  {filteredProducts.length > 0 ? (

    filteredProducts.map((item) => (

      <div className="card" key={item.id}>

        <img src={item.image} alt={item.name} />

        <h2>{item.name}</h2>

        <p>{item.price}</p>

        <p className="stars">⭐⭐⭐⭐⭐</p>

        <button onClick={() => addToCart(item)}>
          Add to Cart 🛒
        </button>
        <button
  onClick={() => addToWishlist(item)}
>
  ❤️ Wishlist
</button>

      </div>

    ))

  ) : (

    <h2 className="empty-message">
      😔 No Products Found
    </h2>

  )}

</div>

      <h2 className="section-title">
        Customer Reviews ⭐
      </h2>

      <div className="reviews-section">

        <div className="review-card">
          <h3>Priya</h3>
          <p className="stars">⭐⭐⭐⭐⭐</p>
          <p>Amazing shopping experience.</p>
        </div>

        <div className="review-card">
          <h3>Rahul</h3>
          <p className="stars">⭐⭐⭐⭐⭐</p>
          <p>Fast delivery and good quality.</p>
        </div>

        <div className="review-card">
          <h3>Anitha</h3>
          <p className="stars">⭐⭐⭐⭐</p>
          <p>Easy to use website.</p>
        </div>

        <div className="review-card">
          <h3>Kavin</h3>
          <p className="stars">⭐⭐⭐⭐⭐</p>
          <p>Affordable prices.</p>
        </div>

        <div className="review-card">
          <h3>Meena</h3>
          <p className="stars">⭐⭐⭐⭐⭐</p>
          <p>Best shopping app experience.</p>
        </div>

      </div>

      <footer>

        <h2>🛍️ TrendZone</h2>

        <br />

        <p>
          Mobiles | Laptops | Electronics | Fashion |
          Makeup | Health | Groceries | Stationery
        </p>

        <br />

        <p>Email: support@trendzone.com</p>

        <p>Phone: +91 9876543210</p>

        <br />

        <p>
          © 2026 TrendZone. All Rights Reserved.
        </p>

      </footer>
      <button
  className="scroll-top-btn"
  onClick={scrollToTop}
>
  ⬆
</button>

    </div>
  );
}

export default Home;