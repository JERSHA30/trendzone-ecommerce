const laptops = [
  {
    id: 1,
    name: "MacBook Air M3",
    price: "₹1,14,999",
    image: "/images/macbook.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.9)"
  },
  {
    id: 2,
    name: "HP Pavilion",
    price: "₹59,999",
    image: "/images/hp.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.8)"
  },
  {
    id: 3,
    name: "Dell Inspiron 15",
    price: "₹64,999",
    image: "/images/dell.jpg",
    rating: "⭐⭐⭐⭐ (4.7)"
  },
  {
    id: 4,
    name: "Lenovo IdeaPad",
    price: "₹54,999",
    image: "/images/lenovo.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.8)"
  }
];

function Laptop({ search = "", addToCart }) {

  const filteredLaptops = laptops.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <h1 className="section-title">
        💻 Laptops
      </h1>

      <div className="products">

        {filteredLaptops.length > 0 ? (

          filteredLaptops.map((item) => (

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

          <h2>No laptops found</h2>

        )}

      </div>

    </div>
  );
}

export default Laptop;