import { useState } from "react";
import { saleIds, DISCOUNT, ratings } from "../data";

// [age, height]
const sizes = [
  ["1-2 Years", "30-36 in"],
  ["3-4 Years", "37-41 in"],
  ["5-6 Years", "42-46 in"],
  ["7-8 Years", "47-51 in"],
  ["9-10 Years", "52-56 in"],
  ["11-12 Years", "57-60 in"],
  ["13-14 Years", "61-63 in"],
  ["15 Years", "63-65 in"],
];

const details = {
  "Co-ord Sets": "A matching top and bottom set, easy to wear for outings and playtime.",
  Dresses: "A pretty everyday dress that is simple to put on and style.",
  "Kurta Sets": "A kurta with matching bottoms, lovely for family days.",
  Festive: "A dressy outfit for Eid, weddings and celebrations.",
  Summer: "A light, cheerful outfit for warm sunny days.",
};

function ProductCard({ product, onAdd, liked, onLike }) {
  const [isOpen, setOpen] = useState(false);
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");

  const price = (
    <div className="price">
      <b>Rs. {product.price.toLocaleString()}</b>
      {product.oldPrice && (
        <div>
          <del>Rs. {product.oldPrice.toLocaleString()}</del>
          <span>-{DISCOUNT}%</span>
        </div>
      )}
    </div>
  );

  const rating = ratings[product.id] && (
    <div className="rating">
      <span>{"★".repeat(Math.round(ratings[product.id][0]))}</span>
      {ratings[product.id][0]} ({ratings[product.id][1]})
    </div>
  );

  // age chunte hi us ki height khud lag jati hai, badal bhi sakte hain
  const chooseAge = (value) => {
    setAge(value);
    const match = sizes.find((s) => s[0] === value);
    setHeight(match ? match[1] : "");
  };

  const addWithSize = () => {
    const label = `${age}, ${height}`;
    onAdd({ ...product, id: `${product.id}-${label}`, name: `${product.name} (${label})` });
    setOpen(false);
  };

  return (
    <article className="card">
      <div className="card-image">
        <img src={product.image} alt={product.name} onClick={() => setOpen(true)} />
        {saleIds.includes(product.id) && <span className="sale-badge">SALE</span>}
        <button className="heart" aria-label="Wishlist" onClick={onLike}>
          {liked ? "♥" : "♡"}
        </button>
      </div>

      <h3>{product.name}</h3>
      <p>{product.category}</p>
      {rating}

      <div className="card-bottom">
        {price}
        <button className="btn dark" onClick={() => setOpen(true)}>Add to Cart</button>
      </div>

      {isOpen && (
        <div className="overlay popup" onClick={() => setOpen(false)}>
          <div className="details" onClick={(e) => e.stopPropagation()}>
            <img src={product.image} alt={product.name} />
            <div>
              <button className="close" onClick={() => setOpen(false)}>✕</button>
              <h3>{product.name}</h3>
              {rating}
              <p>{details[product.category]}</p>
              {price}

              <div className="size-columns">
                <label>
                  <b>Age</b>
                  <select value={age} onChange={(e) => chooseAge(e.target.value)}>
                    <option value="">Select age</option>
                    {sizes.map(([a]) => <option key={a}>{a}</option>)}
                  </select>
                </label>

                <label>
                  <b>Height</b>
                  <select value={height} onChange={(e) => setHeight(e.target.value)}>
                    <option value="">Select height</option>
                    {sizes.map(([, h]) => <option key={h}>{h}</option>)}
                  </select>
                </label>
              </div>

              <button className="btn dark" disabled={!age || !height} onClick={addWithSize}>
                {age && height ? "Add to Cart" : "Select age and height"}
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

export default ProductCard;