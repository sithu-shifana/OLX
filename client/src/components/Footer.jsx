import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-main">

        {/* Left */}
        <div className="footer-left">
          <h2>
            Car<span className="circle">T</span>radeTech
          </h2>
          <p>GROUP</p>
        </div>

        {/* Vertical Line */}
        <div className="footer-divider"></div>

        {/* Right Logos */}
        <div className="footer-right">
          <span>OLX</span>
          <span>carwale</span>
          <span>bikewale</span>
          <span>CarTrade</span>
          <span>MOBILITY OUTLOOK</span>
        </div>

      </div>

      {/* Bottom Row */}
      <div className="footer-bottom">
        <div>Sitemap</div>
        <div>Free Classifieds in India . © 2006-2026 OLX</div>
      </div>

    </footer>
  );
}

export default Footer;
