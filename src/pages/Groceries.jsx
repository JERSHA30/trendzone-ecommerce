const groceries = [
  {
    id: 1,
    name: "Rice (5kg)",
    price: "₹350",
    image: "/images/rice.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.8)"
  },
  {
    id: 2,
    name: "Cooking Oil (1L)",
    price: "₹180",
    image: "/images/oil.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.7)"
  },
  {
    id: 3,
    name: "Sugar (1kg)",
    price: "₹55",
    image: "/images/sugar.jpg",
    rating: "⭐⭐⭐⭐ (4.6)"
  },
  {
    id: 4,
    name: "Milk (1L)",
    price: "₹60",
    image: "/images/milk.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.9)"
  }
];

function Groceries({ search = "", addToCart }) {

  const filteredProducts = groceries.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <h1 className="section-title">
        🛒 Groceries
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

          <h2>No groceries found</h2>

        )}

      </div>

    </div>
  );
}

export default Groceries;