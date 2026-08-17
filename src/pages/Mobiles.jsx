const mobiles = [
  {
    id: 1,
    name: "iPhone 15",
    price: "₹79,999",
    image: "/images/iphone.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.9)"
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    price: "₹74,999",
    image: "/images/samsung.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.8)"
  },
  {
    id: 3,
    name: "OnePlus 12",
    price: "₹64,999",
    image: "/images/oneplus.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.7)"
  },
  {
    id: 4,
    name: "Redmi Note 13 Pro",
    price: "₹24,999",
    image: "/images/redmi.jpg",
    rating: "⭐⭐⭐⭐ (4.5)"
  }
];

function Mobiles({ search = "", addToCart }) {

  const filteredMobiles = mobiles.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <h1 className="section-title">
        📱 Mobile Phones
      </h1>

      <div className="products">

        {filteredMobiles.length > 0 ? (

          filteredMobiles.map((item) => (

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

          <h2>No mobiles found</h2>

        )}

      </div>

    </div>
  );
}

export default Mobiles;