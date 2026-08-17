const stationaryProducts = [
  {
    id: 1,
    name: "Notebook",
    price: "₹99",
    image: "/images/notebook.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.8)"
  },
  {
    id: 2,
    name: "Pen Set",
    price: "₹149",
    image: "/images/pen.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.7)"
  },
  {
    id: 3,
    name: "Pencil Box",
    price: "₹199",
    image: "/images/pencilbox.jpg",
    rating: "⭐⭐⭐⭐ (4.6)"
  },
  {
    id: 4,
    name: "Sketch Pens",
    price: "₹249",
    image: "/images/sketchpen.jpg",
    rating: "⭐⭐⭐⭐⭐ (4.9)"
  }
];

function Stationary({ search = "", addToCart }) {

  const filteredProducts = stationaryProducts.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <h1 className="section-title">
        📚 Stationary Products
      </h1>

      <div className="products">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((product) => (

            <div className="card" key={product.id}>

              <img
                src={product.image}
                alt={product.name}
              />

              <h2>{product.name}</h2>

              <p>{product.price}</p>

              <p className="stars">
                {product.rating}
              </p>

              <button onClick={() => addToCart(product)}>
                Add to Cart 🛒
              </button>

            </div>

          ))

        ) : (

          <h2>No Stationary Products Found</h2>

        )}

      </div>

    </div>
  );
}

export default Stationary;