import { useEffect, useRef, useState } from "react";

const links = [
  ["Home", "#home"],
  ["Categories", "#categories"],
  ["Best Sellers", "#best"],
  ["New In", "#new"],
  ["Sale", "#sale"],
];

function Header({ search, setSearch, cartCount, openCart, favCount, openFavs, showAll }) {
  const [active, setActive] = useState("Home");
  const [searchOpen, setSearchOpen] = useState(false);
  const [line, setLine] = useState({});
  const navRef = useRef(null);

  // line ko click wale link ke neeche le jata hai
  useEffect(() => {
    const link = navRef.current.querySelector(".active");
    setLine({ left: link.offsetLeft, width: link.offsetWidth });
  }, [active]);

  return (
    <>
      <div className="topbar">Free shipping on orders over Rs. 8,000 | Easy 30-day returns</div>
      <header className="header">
        <a href="#home" className="logo">MÍ DAIS<span>É</span></a>

        <div className="header-right">
          <nav ref={navRef}>
            {links.map(([name, link]) => (
              <a
                key={name}
                href={link}
                className={active === name ? "active" : ""}
                onClick={() => {
                  setActive(name);
                  if (name !== "Categories") showAll();
                }}
              >
                {name}
              </a>
            ))}
            <span className="nav-line" style={line} />
          </nav>

          {searchOpen ? (
            <input
              type="search"
              placeholder="Search outfits"
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onBlur={() => setSearchOpen(false)}
            />
          ) : (
            <button aria-label="Search" onClick={() => setSearchOpen(true)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M16 16l5 5" />
              </svg>
            </button>
          )}
         <button
  onClick={openFavs}
  aria-label="My Favourites"
  style={{
    fontSize: "30px",
    fontWeight: "bold",
    lineHeight: "1",
    cursor: "pointer"
  }}
>
  ♡
</button>
 <button className="bag" onClick={openCart}>
  🛒 <span>{cartCount}</span>
</button>
        </div>
      </header>
    </>
  );
}

export default Header;