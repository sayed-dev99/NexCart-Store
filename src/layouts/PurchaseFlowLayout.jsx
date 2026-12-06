import { Outlet, useLocation } from "react-router-dom";
// import PurchaseProgress from "../components/purchase-flow/PurchaseProgress";
import { ROUTES } from "../routes/routePaths";

const PurchaseFlowLayout = () => {
  const { pathname } = useLocation();

  const currentStep =
    pathname === ROUTES.ACCOUNT.ORDER_SUCCESS
      ? "confirmation"
      : pathname === ROUTES.ACCOUNT.CHECKOUT
        ? "checkout"
        : "cart";

  return (
    <div className="min-h-screen bg-(--nc-bg-primary)">
      <div className="mx-auto w-full max-w-7xl px-4 pb-12 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <div className="mb-7">
          <PurchaseProgress currentStep={currentStep} />
        </div>
        <Outlet />
      </div>
    </div>
  );
};

export default PurchaseFlowLayout;
