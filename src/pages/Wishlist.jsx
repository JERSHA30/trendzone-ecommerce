import { useEffect } from "react";
function Wishlist({
  wishlist,
  removeFromWishlist,
  showPopup
}) {
  useEffect(() => {

  showPopup("❤️ Welcome to Wishlist");

}, []);
return ( <div className="page">

```
  <h1>❤️ My Wishlist</h1>

  {wishlist.length === 0 ? (
    <div className="wishlist-box">
      <h2>No items in wishlist 😢</h2>
      <p>
        Add your favourite products and they will appear here.
      </p>
    </div>
  ) : (
    <div className="cart-items">

      {wishlist.map((item) => (
        <div
          className="cart-card"
          key={item.id}
        >
          <h2 className="item-name">
            {item.name}
          </h2>

          <p className="item-price">
            {item.price}
          </p>

          <button
            className="remove-btn"
            onClick={() =>
              removeFromWishlist(item.id)
            }
          >
            Remove ❌
          </button>

        </div>
      ))}

    </div>
  )}

</div>


);
}

export default Wishlist;
