const products = [
  {
    id: 1,
    name: "Headphones",
    price: "₹2,999",
    image: "/images/headphone.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.8)"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "₹4,999",
    image: "/images/watch.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.7)"
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: "₹3,499",
    image: "/images/speaker.jpg",
    rating: "⭐⭐⭐⭐ (4.6)"
  },
  {
    id: 4,
    name: "Gaming Mouse",
    price: "₹1,499",
    image: "/images/mouse.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.8)"
  }
];

function Electronics({ search = "", addToCart }) {

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <h1 className="section-title">
        🎧 Electronics
      </h1>

      <div className="products">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((item) => (

            <div className="card" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
              />

              <h2>{item.name}</h2>

              <p>{item.price}</p>

              <p className="stars">
                {item.rating}
              </p>

              <button
                onClick={() => addToCart(item)}
              >
                Add to Cart 🛒
              </button>

            </div>

          ))

        ) : (

          <h2>No products found</h2>

        )}

      </div>

    </div>
  );
}

export default Electronics;