
const sizeGroups = [
  ["1-2 Years", "30–36 in"],
  ["3-4 Years", "37–41 in"],
  ["5-6 Years", "42–46 in"],
  ["7-8 Years", "47–51 in"],
  ["9-10 Years", "52–56 in"],
  ["11-12 Years", "57–60 in"],
  ["13-14 Years", "61–63 in"],
  ["15 Years", "63–65 in"],
];

const arrow = "M50 6v48M46 10l4-4 4 4M46 50l4 4 4-4";
const body = "M22 8h16l6 10-3 36H19l-3-36z";

const measures = [
  ["Height", "Required", `M22 5a5 5 0 1 1-.1 0M22 15v23M14 23h16M22 38l-7 16M22 38l7 16${arrow}`,
    "Stand your child straight against a wall without shoes. Measure from the floor to the top of the head."],
  ["Chest", "Required", `${body}M16 21c0 7 28 7 28 0s-28-7-28 0`,
    "Take the tape around the widest part of the chest, just under the arms, and keep it level."],
  ["Waist", "Required", `${body}M18 36c0 6 24 6 24 0s-24-6-24 0`,
    "Measure around the waist, just above the belly button. Leave room for one finger."],
  ["Shirt Length", "Optional", `M14 8h16l9 9-5 5-3-3v35H13V19l-3 3-5-5z${arrow}`,
    "Measure from the top of the shoulder, near the neck, down to where the shirt should end."],
  ["Sleeve Length", "Optional", `M18 10l14-4 6 10-8 38-10-2 5-34z${arrow}`,
    "With the arm relaxed, measure from the shoulder tip down to the wrist."],
  ["Trouser Length", "Optional", `M10 6h26l3 22-5 26h-8l-3-28-3 28h-8L7 28z${arrow}`,
    "Measure from the waist down the side of the leg to the ankle."],
];
const faqs = [
  ["General", [
    ["What is MÍ DAISÉ?", "MÍ DAISÉ makes made-to-order outfits for girls aged 1 to 15. You pick the design and size, we do the rest."],
    ["Are your outfits ready-made?", "No, we start stitching once you place your order."],
    ["Do I have to send fabric?", "Not at all. Fabric and trims are arranged by us."],
    ["What does Daisé take care of?", "Fabric, stitching, finishing, checking, packing and delivery."],
  ]],
  ["Ordering", [
    ["How can I place an order?", "Choose a design, select a size and add it to your cart."],
    ["What must I choose before adding to cart?", "An age size, or your own measurements through custom stitching."],
    ["Can I ask something before ordering?", "Yes, contact us about sizing, design or delivery."],
    ["Can I order from the website?", "You can select outfits and add them to your cart. Online checkout is coming soon."],
  ]],
  ["Lace Placement", [
    ["Which lace options can I ask for?", "No lace, sleeves, hem, or both sleeves and hem."],
    ["Do I have to choose lace?", "No. If you don’t mention it, we follow the design."],
    ["Does lace change the price?", "It can. Any extra charge is confirmed before stitching."],
    ["How do I request lace?", "Write it with your measurements in the custom stitching box."],
  ]],
  ["Timeline & Delivery", [
    ["How long will my order take?", "Around 10 to 16 working days."],
    ["What happens in that time?", "Fabric arrangement, stitching, quality check and delivery."],
    ["Can it take longer?", "Yes, fabric availability, busy seasons or your location may cause delays."],
    ["Will I know the timeline before ordering?", "The usual estimate is given here, and you can ask us for your city."],
  ]],
  ["Brand Fabric & Sourcing", [
    ["Are these designer brand outfits?", "No, MÍ DAISÉ is independent and not linked with any other brand."],
    ["Where does the fabric come from?", "We buy it from local suppliers for each design."],
    ["Will it look exactly like the photo?", "It will be close, but shade, print placement and trims may differ a little."],
    ["Can I ask about the fabric?", "Yes, contact us and we will share the details of your design."],
  ]],
  ["Returns & Exchanges", [
    ["Can I return a custom outfit?", "Custom measurement outfits cannot be returned."],
    ["What if I picked the wrong size?", "Please check the size guide first. Between two sizes, take the bigger one."],
    ["What if my order has a problem?", "Contact us with your order details and clear photos."],
    ["Where can I read the return rules?", "They are explained here in this FAQ section."],
  ]],
];
function SizeGuide() {
  return (
    <section className="guide">
      <h2>Our Size Categories</h2>
      <p>Eight easy age groups. Pick the one closest to your child.</p>
      <div className="size-grid">
        {sizeGroups.map(([age, height]) => (
          <div className="guide-card" key={age}>
            <h3>{age}</h3>
            <b>{height}</b>
            <p>Best for children in this age range. Please check height and body measurements for the best fit.</p>
          </div>
        ))}
      </div>

      <h2>How to Measure Your Child</h2>
      <p>Need a perfect fit? Choose “Custom stitching” on any outfit and share these measurements.</p>
      <div className="tip">
        <b>Before you start:</b> use a soft measuring tape, measure over light clothing,
        keep the tape snug but not tight, and let your child stand relaxed.
      </div>
      <div className="measure-grid">
        {measures.map(([name, type, drawing, text]) => (
          <div className="guide-card" key={name}>
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" stroke="#c08a3e" strokeWidth="2">
              <path d={drawing} />
            </svg>
            <h3>{name} <span>{type}</span></h3>
            <p>{text}</p>
          </div>
        ))}
      </div>

      <div className="faq">
        <div className="faq-head">
          <small>FAQS</small>
          <h2>Frequently Asked Questions</h2>
          <p>Have a question before ordering? Find answers about sizing, stitching, fabric and delivery.</p>
          <b>Daisé keeps ordering simple, clear and easy to understand.</b>
        </div>

        <div className="faq-grid">
          {faqs.map(([category, questions]) => (
            <div key={category}>
              <h3>{category}</h3>
              {questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
const quickLinks = [
  ["Shop", "#new"],
  ["Categories", "#categories"],
  ["Best Sellers", "#best"],
  ["How It Works", "#steps"],
  ["Sale", "#sale"],
  ["Size Guide", "#guide"],
  ["FAQ", "#faq"],
  ["Back to Top", "#home"],
];

function Footer() {
  return (
    <>
      <SizeGuide />
      <footer className="big-footer">
        <div className="footer-top">
          <div>
            <h3>MÍ DAISÉ </h3>
            <p>
              Outfits for girls aged 1 to 15, stitched to order with care, so every
              little one can play and celebrate in comfort.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <div className="footer-links">
              {quickLinks.map(([name, link]) => (
                <a key={name} href={link}>{name}</a>
              ))}
            </div>
          </div>

          <div>
            <h3>Get In Touch</h3>
            <p><b>Email:</b> your-email@example.com</p>
            <p><b>Address:</b> Your address, Karachi</p>
            <p><b>WhatsApp:</b> 03XX-XXXXXXX</p>
            <p><b>Delivery:</b> All over Pakistan</p>
            <p className="social">
              <b>Follow Us:</b>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">f</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">ig</a>
            </p>
          </div>
        </div>

        <div className="footer-thanks">
        Thank you for visiting MÍ DAISÉ. See you again soon! 🌸
        </div>
      </footer>
    </>
  );
}

export default Footer;