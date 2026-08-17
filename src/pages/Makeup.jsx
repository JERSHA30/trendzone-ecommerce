const products = [
  {
    id: 1,
    name: "Lipstick",
    price: "₹999",
    image: "/images/Lipstick.jpg"
  },
  {
    id: 2,
    name: "Makeup Kit",
    price: "₹2499",
    image: "/images/makeupkit.jpg"
  },
  {
    id: 3,
    name: "Perfume",
    price: "₹1999",
    image: "/images/perfume.jpg"
  },
  {
  id: 4,
  name: "Face Cream",
  price: "₹899",
  image: "/images/facecream.jpg"
}
];

function Makeup({ search = "", addToCart }) {
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products">
      {filteredProducts.map((item) => (
        <div className="card" key={item.id}>
          <img src={item.image} alt={item.name} />

          <h2>{item.name}</h2>

<p>{item.price}</p>

<p className="stars">
  ⭐⭐⭐⭐⭐ (4.9)
</p>

<button onClick={() => addToCart(item)}>
  Add to Cart
</button>
        </div>
      ))}
    </div>
  );
}

export default Makeup;