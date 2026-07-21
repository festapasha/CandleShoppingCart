import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <h4>Contact</h4>
          <p>hello@wickandbloom.com</p>
          <p>+1 (555) 019-2837</p>
        </div>
        <div className="footer-col">
          <h4>Ingredients</h4>
          <p>Soy wax blend</p>
          <p>Cotton &amp; wood wicks</p>
        </div>
        <div className="footer-col">
          <h4>Scents</h4>
          <p>24 signature scents</p>
          <p>Seasonal collections</p>
        </div>
        <div className="footer-col">
          <h4>History</h4>
          <p>Family-run since 2014</p>
          <p>Handmade in small batches</p>
        </div>
        <div className="footer-col">
          <h4>Sales</h4>
          <p>Seasonal promotions</p>
          <p>Sign up for our newsletter</p>
        </div>
        <div className="footer-col">
          <h4>Find a Store</h4>
          <p>Store locator</p>
          <p>Wholesale inquiries</p>
        </div>
      </div>
      <div className="footer-bottom">
        Same footer on all pages &mdash; © {new Date().getFullYear()} Wick &amp; Bloom
      </div>
    </footer>
  );
}