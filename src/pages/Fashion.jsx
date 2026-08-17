function Fashion({ search = "", addToCart }) {
  const products = [
    {
      id: 1,
      name: "Shoes",
      price: "₹2999",
      image: "/images/shoe.jpg"
    },
    {
      id: 2,
      name: "T-Shirt",
      price: "₹799",
      image: "/images/Tshirt.jpg"
    },
    {
      id: 3,
      name: "Jeans",
      price: "₹1499",
      image: "/images/Jeans.jpg"
    },
    {
  id: 4,
  name: "Jacket",
  price: "₹2,499",
  image: "/images/jacket.jpg"
}
  ];

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products">
      {filteredProducts.length > 0 ? (
        filteredProducts.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <h2>{item.name}</h2>

<p>{item.price}</p>

<p className="stars">
  ⭐⭐⭐⭐ (4.6)
</p>

<button onClick={() => addToCart(item)}>
  Add to Cart
</button>
          </div>
        ))
      ) : (
        <h2>No products found</h2>
      )}
    </div>
  );
}

export default Fashion;