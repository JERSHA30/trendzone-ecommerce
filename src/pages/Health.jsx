const healthProducts = [
  {
    id: 1,
    name: "Protein Powder",
    price: "₹2,499",
    image: "/images/protein.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.8)"
  },
  {
    id: 2,
    name: "Yoga Mat",
    price: "₹999",
    image: "/images/yogamat.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.7)"
  },
  {
    id: 3,
    name: "Dumbbells Set",
    price: "₹1,999",
    image: "/images/dumbbells.jpg",
    rating: "⭐⭐⭐⭐ (4.6)"
  },
  {
    id: 4,
    name: "Fitness Band",
    price: "₹2,999",
    image: "/images/fitnessband.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.9)"
  }
];

function Health({ search = "", addToCart }) {

  const filteredProducts = healthProducts.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <h1 className="section-title">
        🏋️ Health & Fitness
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

export default Health;