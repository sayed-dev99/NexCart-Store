import { useState } from "react";
import { Link } from "react-router-dom";

import Logo from "../common/Logo";
import "./Footer.css";
import { ROUTES } from "../../routes/routePaths";

const Footer = ({ onNewsletterSubmit, socialLinks = {} }) => {
  const [email, setEmail] = useState("");

  const currentYear = new Date().getFullYear();

  // Footer navigation configuration.
  const footerLinks = [
    {
      title: "Explore",
      links: [
        { label: "Home", path: ROUTES.HOME },
        { label: "Shop", path: ROUTES.SHOP },
        { label: "Wishlist", path: ROUTES.ACCOUNT.WISHLIST },
        { label: "My Orders", path: ROUTES.ACCOUNT.ORDERS },
      ],
    },
    {
      title: "Customer Care",
      links: [
        { label: "Contact Us", path: ROUTES.INFO.CONTACT },
        { label: "FAQs", path: ROUTES.INFO.FAQ },
        { label: "Shipping Information", path: ROUTES.INFO.SHIPPING },
        { label: "Returns & Refunds", path: ROUTES.INFO.RETURNS },
      ],
    },
  ];

  // Social media configuration.
  const socialItems = [
    {
      name: "Instagram",
      icon: "fa-instagram",
      url: socialLinks.instagram,
    },
    {
      name: "Facebook",
      icon: "fa-facebook-f",
      url: socialLinks.facebook,
    },
    {
      name: "X",
      icon: "fa-x-twitter",
      url: socialLinks.twitter,
    },
    {
      name: "YouTube",
      icon: "fa-youtube",
      url: socialLinks.youtube,
    },
  ];

  // Handle newsletter submission.
  const handleNewsletterSubmit = (event) => {
    event.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !onNewsletterSubmit) return;

    onNewsletterSubmit(trimmedEmail);
    setEmail("");
  };

  return (
    <footer className="nc-footer">
      {/* Decorative top accent */}
      <div className="nc-footer-accent" />

      <div className="nc-footer-container">
        {/* Main Footer */}
        <div className="nc-footer-main">
          {/* Brand Section */}
          <div className="nc-footer-brand">
            <div className="nc-footer-logo">
              <Logo showTagline />
            </div>

            <p className="nc-footer-description">
              Discover products you'll love and enjoy a seamless shopping
              experience. Your world. One cart.
            </p>

            {/* Social Media */}
            <div className="nc-footer-social">
              <h4 className="nc-footer-social-title">Follow our journey</h4>

              <div className="nc-footer-social-list">
                {socialItems.map((item) =>
                  item.url ? (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit NexCart on ${item.name}`}
                      title={item.name}
                      className="nc-social-link"
                    >
                      <i
                        className={`fa-brands ${item.icon}`}
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <span
                      key={item.name}
                      className="nc-social-link nc-social-disabled"
                      aria-label={`${item.name} link not configured`}
                      title={`${item.name} coming soon`}
                    >
                      <i
                        className={`fa-brands ${item.icon}`}
                        aria-hidden="true"
                      />
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Footer Navigation */}
          {footerLinks.map((section) => (
            <div key={section.title} className="nc-footer-column">
              <h3 className="nc-footer-heading">{section.title}</h3>

              <ul className="nc-footer-links">
                {section.links.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="nc-footer-link">
                      <i
                        className="fa-solid fa-angle-right"
                        aria-hidden="true"
                      />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter Section */}
          <div className="nc-footer-newsletter">
            <h3 className="nc-footer-heading">Stay in the loop</h3>

            <p className="nc-newsletter-description">
              Be the first to discover new arrivals, exclusive offers, and
              exciting deals.
            </p>
            <br />
            <form
              onSubmit={handleNewsletterSubmit}
              className="nc-newsletter-form"
            >
              <i
                className="fa-regular fa-envelope nc-newsletter-envelope"
                aria-hidden="true"
              />

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email address"
                aria-label="Email address for newsletter"
                required
              />

              <button
                type="submit"
                disabled={!onNewsletterSubmit}
                aria-label="Subscribe to newsletter"
                title="Subscribe"
              >
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="nc-footer-bottom">
          <p className="nc-footer-copyright">
            © {currentYear} <strong>NexCart</strong>. All rights reserved.
          </p>

          <div className="nc-footer-legal">
            <Link to="/privacy-policy">Privacy Policy</Link>

            <span className="nc-legal-divider" />

            <Link to="/terms">Terms & Conditions</Link>
          </div>

          <div className="nc-footer-made">
            Crafted with
            <i className="fa-solid fa-heart" />
            for better shopping.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
