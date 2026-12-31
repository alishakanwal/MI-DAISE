
function Cart({ items, changeQty, close, type = "cart", onRemove }) {
  const isFav = type === "favourites";

  const total = items.reduce(
    (sum, item) => sum + item.price * (item.qty || 1),
    0
  );

  return (
    <div className="overlay" onClick={close}>
      <aside className="cart" onClick={(e) => e.stopPropagation()}>
        <div className="section-head">
          <h2>{isFav ? "My Favourites ♡" : "Your Cart"}</h2>
          <button onClick={close}>Close ✕</button>
        </div>

        {items.length === 0 && (
          <p>
            {isFav
              ? "No favourites yet. Add your favourite outfit."
              : "Your cart is empty. Add an outfit to start."}
          </p>
        )}

        {items.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div>
              <b>{item.name}</b>
              <p>Rs. {item.price.toLocaleString()}</p>

              {isFav ? (
                <button onClick={() => onRemove(item.id)}>
                  Remove ♡
                </button>
              ) : (
                <div className="qty">
                  <button onClick={() => changeQty(item.id, -1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => changeQty(item.id, 1)}>+</button>
                  <button onClick={() => changeQty(item.id, -item.qty)}>
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {!isFav && (
          <h3 className="total">
            Total: Rs. {total.toLocaleString()}
          </h3>
        )}
      </aside>
    </div>
  );
}

export default Cart;
