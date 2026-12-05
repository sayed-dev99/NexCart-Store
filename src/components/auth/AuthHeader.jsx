import { Link } from "react-router-dom";

import DarkMode from "../DarkMode/DarkMode";
import { ROUTES } from "../../routes/routePaths";

const AuthHeader = () => {
  return (
    <header className="nc-auth-header">
      <Link to={ROUTES.HOME} className="nc-auth-back">
        <i className="fa-solid fa-arrow-left" />
        <span>Back to store</span>
      </Link>

      <DarkMode size="md" showIndicator={false} />
    </header>
  );
};

export default AuthHeader;
