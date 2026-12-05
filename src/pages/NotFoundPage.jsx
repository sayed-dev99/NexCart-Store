import { Link, NavLink } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import { ROUTES } from "../routes/routePaths";

const NotFoundPage = () => {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16 bg-(--nc-bg-primary)">
      <div className="max-w-lg w-full text-center space-y-7">
        <div className="relative">
          <h1 className="text-9xl font-black tracking-tighter text-(--nc-primary) opacity-15">
            404
          </h1>

          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-5xl font-bold text-(--nc-text-primary)">
              Oops!
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-(--nc-text-primary)">
            Page Not Found
          </h2>

          <p className="text-sm leading-7 text-(--nc-text-secondary)">
            The page you're looking for doesn't exist, has been moved, or the
            URL may be incorrect.
          </p>
        </div>

        <NavLink
          to={ROUTES.HOME}
          className="
            inline-flex items-center justify-center gap-2
            rounded-xl px-6 py-3
            bg-var(--nc-primary)
            text-[#071521] font-bold text-sm
            hover:brightness-110
            active:scale-95
            transition-all duration-200
          "
        >
          <Home size={17} />
          Back to Home
        </NavLink>
      </div>
    </main>
  );
};

export default NotFoundPage;
