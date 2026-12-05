import AuthBrandPanel from "./AuthBrandPanel";
import AuthHeader from "./AuthHeader";

const AuthLayout = ({ children }) => {
  return (
    <main className="nc-auth-layout">
      <AuthBrandPanel />

      <section className="nc-auth-content">
        <AuthHeader />

        <div className="nc-auth-form-wrapper">{children}</div>

        <footer className="nc-auth-footer">
          © {new Date().getFullYear()} NexCart. All rights reserved.
        </footer>
      </section>
    </main>
  );
};

export default AuthLayout;
