import { useState } from "react";
import Header from "./components/Header";
import Hero, { SaleBanner, HowItWorks } from "./components/Hero";
import Categories from "./components/Categories";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import { products } from "./data";
import "./App.css";
function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [favs, setFavs] = useState([]);
  const [isFavOpen, setFavOpen] = useState(false);
  const addToCart = (product) => {
    const exists = cart.some((item) => item.id === product.id);
    if (exists) {
      changeQty(product.id, 1);
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
    setCartOpen(true);
  };

  const changeQty = (id, amount) => {
    setCart((items) =>
      items
        .map((item) => (item.id === id ? { ...item, qty: item.qty + amount } : item))
        .filter((item) => item.qty > 0)
    );
  };

  // dil dabane par add, dobara dabane par remove
  const toggleFav = (id) => {
    setFavs(favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id]);
  };
    const showAll = () => {
  setSearch("");
  setCategory("");
};

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const isFiltering = search !== "" || category !== "";
  const results = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "" || p.category === category)
  );
  const cardProps = { onAdd: addToCart, favs, toggleFav };

  return (
    <>
      <Header
        search={search}
        setSearch={(value) => {
          setSearch(value);
        }}
        cartCount={cartCount}
        openCart={() => setCartOpen(true)}
        favCount={favs.length}
        openFavs={() => setFavOpen(true)}
        showAll={showAll}
      />
      <Hero />
      <HowItWorks />
      <Categories
        selected={category}
        onSelect={(name) => {
          setCategory(name);
        }}
      />
      {isFiltering ? (
  <ProductList title="Results" items={results} onViewAll={showAll} {...cardProps} />
) : (
  <>
    <ProductList id="best" title="Best Sellers" items={products.filter((p) => p.type === "best")} {...cardProps} />
    <SaleBanner />
    <ProductList id="new" title="Featured New Arrivals" items={products.filter((p) => p.type === "new")} {...cardProps} />
  </>
)}
      <Footer />
      {isCartOpen && <Cart items={cart} changeQty={changeQty} close={() => setCartOpen(false)} />}
        {isFavOpen && (
  <Cart
    type="favourites"
    items={products.filter((p) => favs.includes(p.id))}
    onRemove={toggleFav}
    close={() => setFavOpen(false)}
  />
)}
    </>
  );
}

export default App;