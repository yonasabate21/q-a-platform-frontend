import "./Footer.css";

function Footer(){
  return (
    <footer className="footer">
      {/* LEFT: LOGO + SOCIAL */}
      <div className="footer-left">
        <h2 className="logo">
          <span className="e">Q</span>&A FORUM
        </h2>

        <div className="social-icons">
          <i className="fab fa-facebook-f"></i>
          <i className="fab fa-instagram"></i>
          <i className="fab fa-youtube"></i>
          <i className="fab fa-telegram"></i>
        </div>
      </div>

      {/* CENTER: LINKS */}
      <div className="footer-center">
        <h3>Useful Link</h3>
        <p>How it works</p>
        <p>Terms of Service</p>
        <p>Privacy policy</p>
      </div>

      {/* RIGHT: CONTACT */}
      <div className="footer-right">
        <h3>Contact Info</h3>
        <p>Programming Networks</p>
        <p>support@yoni.com</p>
        <p>+251961598643</p>
      </div>
    </footer>
  );
};

export default Footer;