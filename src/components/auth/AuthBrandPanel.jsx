import { Link } from "react-router-dom";
import { ROUTES } from "../../routes/routePaths";

const AuthBrandPanel = () => {
  return (
    <aside className="nc-auth-brand-panel">
      <div className="nc-brand-content">
        <Link to={ROUTES.HOME} className="nc-brand-logo">
          <span className="nc-brand-icon">
            <i className="fa-solid fa-bag-shopping" />
          </span>
          <span>
            Nex<span>Cart</span>
          </span>
        </Link>

        <div className="nc-brand-message">
          <span className="nc-brand-eyebrow">
            <i className="fa-solid fa-sparkles" />
            YOUR NEXT FAVORITE STORE
          </span>

          <h2>
            Shopping made
            <span> smarter.</span>
            Living made better.
          </h2>

          <p>
            Discover products you'll love, enjoy a seamless shopping experience,
            and find everything you need in one place.
          </p>
        </div>

        <div className="nc-brand-features">
          <div className="nc-brand-feature">
            <span className="nc-feature-icon">
              <i className="fa-solid fa-truck-fast" />
            </span>
            <div>
              <strong>Fast Delivery</strong>
              <span>Your favorites, delivered.</span>
            </div>
          </div>

          <div className="nc-brand-feature">
            <span className="nc-feature-icon">
              <i className="fa-solid fa-shield-halved" />
            </span>
            <div>
              <strong>Secure Shopping</strong>
              <span>Your security comes first.</span>
            </div>
          </div>

          <div className="nc-brand-feature">
            <span className="nc-feature-icon">
              <i className="fa-solid fa-heart" />
            </span>
            <div>
              <strong>Made for You</strong>
              <span>A shopping experience you'll love.</span>
            </div>
          </div>
        </div>

        <div className="nc-brand-bottom">
          <div className="nc-brand-decoration">
            <i className="fa-solid fa-bag-shopping" />
            <span>Everything you need. One destination.</span>
          </div>
        </div>
      </div>

      <div className="nc-brand-glow nc-brand-glow-one" />
      <div className="nc-brand-glow nc-brand-glow-two" />
    </aside>
  );
};

export default AuthBrandPanel;
