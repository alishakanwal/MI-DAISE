
import { useEffect, useState } from "react";
import { products } from "../data";

const slides = [
  "/image/hero.png",
  "/image/hero2.png",
  "/image/hero3.png",
  "/image/hero4.png",
  "/image/hero5.png",
];

function Hero() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCount((c) => c + 1), 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-word" aria-hidden="true">
        {"MÍ DAISÉ".split("").map((letter, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.06}s` }}>
            {letter}
          </span>
        ))}
      </div>

      {count > 0 && (
        <img
          key={`out${count}`}
          className="hero-girl slide-out"
          src={slides[(count - 1) % slides.length]}
          alt=""
        />
      )}

      <img
        key={`in${count}`}
        className="hero-girl slide-in"
        src={slides[count % slides.length]}
        alt="Kids outfit"
      />

      <div className="hero-text">
        <h1>
          {"Less fuss, more childhood.".split(" ").map((word, i) => (
            <span key={i}>
              <span className="word" style={{ animationDelay: `${i * 0.1}s` }}>
                {word}
              </span>{" "}
            </span>
          ))}
        </h1>

        <p>
          {"Mix-and-match essentials designed for every play, timeless neutrals, cozy sets, and effortless layers that grow with them."
            .split(" ")
            .map((word, i) => (
              <span key={i}>
                <span className="word" style={{ animationDelay: `${i * 0.05}s` }}>
                  {word}
                </span>{" "}
              </span>
            ))}
        </p>

        <a href="#new" className="btn dark">See New Arrivals</a>
        <a href="#categories" className="btn">Shop by Category</a>
      </div>

      <div className="hero-note">MODERN<br />WARDROBE<br />✦</div>
    </section>
  );
}

export function SaleBanner() {
  return (
    <section className="sale" id="sale">
      <div>
        <small>LIMITED TIME ONLY</small>
        <h2>Season Sale</h2>
        <p>Up to 40% off on selected items</p>
        <a href="#new" className="btn">Shop the Sale</a>
      </div>

      <div className="sale-images">
        <img src={products[3].image} alt={products[3].name} />
        <img src={products[5].image} alt={products[5].name} />
      </div>

      <strong>40%<span>OFF</span></strong>
    </section>
  );
}

export default Hero;

const steps = [
  ["Pick a Design", "Look through our collection and choose the outfit your little girl will love."],
  ["Select Age Size", "Choose a size from 1 to 15 years, or share your own measurements."],
  ["We Stitch & Deliver", "We arrange the fabric, stitch your outfit, check it and send it to your door."],
];

export function HowItWorks() {
  return (
    <>
      <section className="intro">
        <small>MADE FOR LITTLE GIRLS</small>
        <h2>
          You choose the design.<br />
          We stitch and <span>deliver.</span>
        </h2>
        <a href="#steps" className="btn">How It Works</a>
      </section>

      <img
        className="rail"
        src="/image/rail.png"
        alt="Girls’ outfits hanging on a clothing rail"
      />

      <section className="steps" id="steps">
        <h2>Order in 3 Easy Steps</h2>
        <p>No tailor visits. No fabric hunting. No stress.</p>

        <div className="step-cards">
          {steps.map(([title, text], i) => (
            <div key={title}>
              <span>{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <a href="#new">See New Arrivals →</a>
      </section>
    </>
  );
}