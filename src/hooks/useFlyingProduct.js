import { useContext } from "react";
import { FlyingProductContext } from "../context/FlyingProductContextValue";

export const useFlyingProduct = () => {
  const context = useContext(FlyingProductContext);

  if (!context) {
    throw new Error(
      "useFlyingProduct must be used inside FlyingProductProvider.",
    );
  }

  return context;
};
