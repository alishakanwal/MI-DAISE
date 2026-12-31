import ProductCard from "./ProductCard";

function ProductList({ id, title, items, onAdd, onViewAll, favs, toggleFav }) {
  return (
    <section className="section" id={id}>
      <div className="section-head">
        <h2>{title}</h2>
        {onViewAll && <button onClick={onViewAll}>View all</button>}
      </div>
      {items.length === 0 && <p>No outfit here yet.</p>}
      <div className="grid">
        {items.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={onAdd}
            liked={favs.includes(product.id)}
            onLike={() => toggleFav(product.id)}
            favs={favs} toggleFav={toggleFav}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;