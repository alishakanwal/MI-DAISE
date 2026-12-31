import { categories, products } from "../data";

const reasons = [
  ["Soft Fabrics", "Breathable, skin-friendly cloth that stays comfortable all day."],
  ["Easy Fits", "Relaxed cuts and gentle waistbands, so dressing up is quick."],
  ["Play Ready", "Made to run, jump and sit on the floor without any fuss."],
  ["Festive Prints", "Florals and embroidery for Eid, weddings and family days."],
];

function Categories({ selected, onSelect }) {
  return (
    <>
      <div className="strip">
        <h2>Why MÍ DAISÉ </h2>
        {reasons.map(([title, text]) => (
          <div key={title}>
            <b>{title}</b>
            <p>{text}</p>
          </div>
        ))}
      </div>

      <section className="section categories-section" id="categories">
        <h2>Shop by Category</h2>
        <div className="categories">
          {categories.map((name) => (
            <button
              key={name}
              className={selected === name ? "category active" : "category"}
              onClick={() => onSelect(selected === name ? "" : name)}
            >
              <div className="category-image">
                <img src={products.find((p) => p.category === name).image} alt="" />
              </div>
              {name}
            </button>
          ))}
        </div>
      </section>
    </>
  );
}

export default Categories;