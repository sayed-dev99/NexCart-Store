import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowLeft, LockKeyhole, ShoppingBag } from "lucide-react";

import { useAuth } from "../../hooks/useAuth";
import { useCart } from "../../hooks/useCart";

import { ORDER_PAYMENT_METHODS, placeOrder } from "../../api/orders";
import { calculateCartPricing } from "../../utils/cartPricing";

import {
  createCheckoutAddress,
  loadCheckoutAddresses,
  persistCheckoutAddresses,
  validateCheckoutAddress,
} from "../../utils/checkoutHelpers";

import ShippingAddressSelector from "../../components/checkout/ShippingAddressSelector";
import CheckoutAddressForm from "../../components/checkout/CheckoutAddressForm";
import CheckoutSummary from "../../components/checkout/CheckoutSummary";
import PaymentMethodSelector from "../../components/checkout/PaymentMethodSelector";
import DemoCardPaymentForm from "../../components/checkout/DemoCardPaymentForm";
import DemoPaymentMethodPanel from "../../components/checkout/DemoPaymentMethodPanel";
import SavedCardsList from "../../components/checkout/SavedCardsList";
import {
  deleteSavedCard,
  getDefaultSavedCard,
  getSavedCards,
  saveCardMetadata,
  setDefaultSavedCard,
} from "../../utils/savedCards";
const CheckOutPage = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const {
    items,
    subtotal,
    discountAmount,
    total,
    isLoading: isCartLoading,
    refreshCart,
  } = useCart();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [editingAddress, setEditingAddress] = useState(null);
  const [isAddressFormOpen, setIsAddressFormOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [isPaymentReady, setIsPaymentReady] = useState(false);
  const [savedCards, setSavedCards] = useState([]);
  const [selectedSavedCardId, setSelectedSavedCardId] = useState("");
  const [newCardMetadata, setNewCardMetadata] = useState(null);
  const [customerNote, setCustomerNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [addressError, setAddressError] = useState("");

  useEffect(() => {
    if (import.meta.env.DEV) {
      console.debug("[Checkout] Selected payment method:", paymentMethod);
    }
  }, [paymentMethod]);

  // Load this customer's saved addresses.
  useEffect(() => {
    if (!user) return;

    let cancelled = false;

    try {
      const savedAddresses = loadCheckoutAddresses(user);
      const defaultAddress =
        savedAddresses.find((address) => address.defaultAddress) ??
        savedAddresses[0];

      Promise.resolve().then(() => {
        if (cancelled) return;
        setAddresses(savedAddresses);
        setSelectedAddressId(defaultAddress?.id ?? "");
      });
    } catch (error) {
      console.error("Checkout address loading failed:", error);
      Promise.resolve().then(() => {
        if (!cancelled) setAddressError(error.message);
      });
    }

    return () => {
      cancelled = true;
    };
  }, [user]);

  useEffect(() => {
    const cards = getSavedCards();
    const defaultCard = getDefaultSavedCard();
    setSavedCards(cards);
    setSelectedSavedCardId(defaultCard?.id || "");
  }, []);

  const selectedSavedCard = useMemo(
    () => savedCards.find((card) => card.id === selectedSavedCardId) || null,
    [savedCards, selectedSavedCardId],
  );

  const handleSelectSavedCard = (cardId) => {
    setSelectedSavedCardId(cardId);
    setNewCardMetadata(null);
    setIsPaymentReady(false);
  };

  const handleAddNewCard = () => {
    setSelectedSavedCardId("");
    setNewCardMetadata(null);
    setIsPaymentReady(false);
  };

  const handleDeleteSavedCard = (card) => {
    if (!window.confirm(`Delete the demo card ending in ${card.last4}?`))
      return;
    const nextCards = deleteSavedCard(card.id);
    setSavedCards(nextCards);
    if (selectedSavedCardId === card.id) {
      setSelectedSavedCardId(
        nextCards.find((item) => item.isDefault)?.id || "",
      );
      setIsPaymentReady(false);
    }
  };

  const handleSetDefaultCard = (cardId) => {
    setSavedCards(setDefaultSavedCard(cardId));
  };

  const handleCardMetadataChange = useCallback((metadata) => {
    setNewCardMetadata(metadata);
  }, []);

  const selectedAddress = useMemo(
    () =>
      addresses.find(
        (address) => String(address.id) === String(selectedAddressId),
      ) ?? null,
    [addresses, selectedAddressId],
  );

  const pricing = useMemo(
    () =>
      calculateCartPricing({
        subtotal,
        discountAmount,
        total,
      }),
    [subtotal, discountAmount, total],
  );

  const addressValidationErrors = useMemo(
    () =>
      selectedAddress
        ? validateCheckoutAddress(selectedAddress, user)
        : { address: "Select a delivery address." },
    [selectedAddress, user],
  );

  const hasValidShippingAddress =
    Boolean(selectedAddress) &&
    Object.keys(addressValidationErrors).length === 0;

  const handleAddressSave = (values) => {
    try {
      const isFirstAddress = addresses.length === 0;

      const newAddress = {
        ...(editingAddress || {}),
        ...createCheckoutAddress(values),
        id: editingAddress?.id || undefined,
        defaultAddress: isFirstAddress || values.defaultAddress,
      };

      // Preserve the original ID when editing.
      if (editingAddress) {
        newAddress.id = editingAddress.id;
      }

      const nextAddresses = [
        ...addresses.filter((address) => address.id !== newAddress.id),
        newAddress,
      ].map((address) => ({
        ...address,
        defaultAddress: newAddress.defaultAddress
          ? address.id === newAddress.id
          : address.defaultAddress,
      }));

      const saved = persistCheckoutAddresses(user, nextAddresses);

      setAddresses(saved);
      setSelectedAddressId(newAddress.id);
      setEditingAddress(null);
      setIsAddressFormOpen(false);

      toast.success(
        editingAddress
          ? "Delivery address updated successfully."
          : "New delivery address saved successfully.",
      );
    } catch (error) {
      console.error("Address saving failed:", error);
      toast.error(error.message || "Unable to save this address.");
    }
  };

  const handleEditAddress = (address) => {
    setEditingAddress(address);
    setIsAddressFormOpen(true);
  };

  const handleAddAddress = () => {
    setEditingAddress(null);
    setIsAddressFormOpen(true);
  };

  const handlePlaceOrder = async () => {
    if (isSubmitting) return;

    if (!isAuthenticated) {
      toast.info("Please sign in before placing your order.");
      return;
    }

    if (!items.length) {
      toast.error("Your cart is empty.");
      return;
    }

    if (!selectedAddress) {
      toast.error("Please select a delivery address.");
      return;
    }

    const validationErrors = addressValidationErrors;

    if (Object.keys(validationErrors).length) {
      toast.error(Object.values(validationErrors)[0]);
      return;
    }

    if (paymentMethod !== "cash" && !isPaymentReady) {
      toast.error(
        "Complete the selected payment demo before placing your order.",
      );
      return;
    }

    if (!ORDER_PAYMENT_METHODS.includes(paymentMethod)) {
      toast.error("Please select a valid payment method.");
      return;
    }

    if (import.meta.env.DEV) {
      console.debug("[Checkout] Before order submission:", paymentMethod);
    }

    setIsSubmitting(true);

    try {
      const shippingAddress = {
        fullName: user.username.trim(),
        phone: user.phone.trim(),
        country: selectedAddress.country.trim(),
        city: selectedAddress.city.trim(),
        address: [selectedAddress.street, selectedAddress.building]
          .filter(Boolean)
          .join(", "),
        postalCode: selectedAddress.postalCode.trim(),
      };

      const orderData = {
        shippingAddress,
        paymentMethod,
        customerNote: customerNote.trim() || undefined,
      };

      if (import.meta.env.DEV) {
        console.debug(
          "[Checkout] Submitting payment method:",
          orderData.paymentMethod,
        );
      }

      const response = await placeOrder(orderData);

      const order = response?.order;

      if (import.meta.env.DEV) {
        console.debug("[Checkout] Payment method request/response:", {
          requested: orderData.paymentMethod,
          returned: order?.paymentMethod,
        });
        if (
          order?.paymentMethod &&
          order.paymentMethod !== orderData.paymentMethod
        ) {
          console.warn(
            "[Checkout] Backend returned a different payment method.",
          );
        }
      }

      if (!response?.success || !order?._id) {
        throw new Error(
          response?.message || "The order could not be confirmed.",
        );
      }

      if (
        paymentMethod === "stripe" &&
        !selectedSavedCard &&
        newCardMetadata?.saveCard &&
        isPaymentReady
      ) {
        try {
          const nextCards = saveCardMetadata(newCardMetadata);
          setSavedCards(nextCards);
        } catch (saveError) {
          console.error("Demo card metadata saving failed:", saveError);
          toast.info(
            "Order placed, but the demo card profile could not be saved.",
          );
        }
      }

      // The backend has confirmed the order.
      toast.success("Your order has been placed successfully!");

      // Refresh the cart from the backend after order creation.
      // Do not treat a refresh failure as an order failure.
      try {
        await refreshCart();
      } catch (refreshError) {
        console.error("Cart refresh after order failed:", refreshError);
      }

      navigate("/order-success", {
        replace: true,
        state: { order },
      });
    } catch (error) {
      console.error("Order placement failed:", error);

      toast.error(
        error.response?.data?.errors?.find?.(
          (message) => typeof message === "string"
        ) ||
          error.response?.data?.message ||
          error.message ||
          "We couldn't place your order. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isCartLoading) {
    return (
      <main className="min-h-screen bg-(--nc-bg-primary) px-4 py-16">
        <div className="mx-auto max-w-7xl animate-pulse space-y-5">
          <div className="h-10 w-64 rounded-xl bg-(--nc-bg-elevated)" />
          <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
            <div className="h-96 rounded-2xl bg-(--nc-bg-card)" />
            <div className="h-80 rounded-2xl bg-(--nc-bg-card)" />
          </div>
        </div>
      </main>
    );
  }

  if (!items.length) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-(--nc-bg-primary) px-4 py-16">
        <div className="max-w-md text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-(--nc-primary)/10 text-(--nc-primary)">
            <ShoppingBag size={29} />
          </span>

          <h1 className="mt-5 text-2xl font-black text-(--nc-text-primary)">
            Your cart is waiting for you
          </h1>

          <p className="mt-2 text-sm leading-6 text-(--nc-text-muted)">
            Add some products to your cart before heading to checkout.
          </p>

          <button
            type="button"
            onClick={() => navigate("/shop")}
            className="mt-6 rounded-xl bg-(--nc-primary) px-6 py-3 text-sm font-extrabold text-[#071521]"
          >
            Explore the shop
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-(--nc-bg-primary) px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="border-b border-(--nc-border) pb-6">
          <button
            type="button"
            onClick={() => navigate("/cart")}
            className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-(--nc-text-muted) transition hover:text-(--nc-primary)"
          >
            <ArrowLeft size={16} />
            Back to cart
          </button>

          <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[.24em] text-(--nc-primary)">
            <LockKeyhole size={14} />
            Secure checkout
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight text-(--nc-text-primary) sm:text-4xl">
            Complete your order
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-(--nc-text-secondary)">
            Just a few more details and your NexCart order will be on its way.
          </p>
        </header>
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_390px]">
          <div className="min-w-0 space-y-8">
            <section className="space-y-4">
              {addressError && (
                <div className="rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-400">
                  {addressError}
                </div>
              )}

              <ShippingAddressSelector
                addresses={addresses}
                selectedAddressId={selectedAddressId}
                onSelect={setSelectedAddressId}
                onAdd={handleAddAddress}
                onEdit={handleEditAddress}
              />

              {isAddressFormOpen && (
                <CheckoutAddressForm
                  initialAddress={editingAddress}
                  onSave={handleAddressSave}
                  onCancel={() => {
                    setIsAddressFormOpen(false);
                    setEditingAddress(null);
                  }}
                />
              )}
            </section>

            <PaymentMethodSelector
              value={paymentMethod}
              onChange={(method) => {
                if (import.meta.env.DEV) {
                  console.debug(
                    "[PaymentSelector] Clicked payment method:",
                    method,
                  );
                }
                setPaymentMethod(method);
                setIsPaymentReady(false);
                setNewCardMetadata(null);

                if (method !== "stripe") {
                  setSelectedSavedCardId("");
                } else {
                  setSelectedSavedCardId(getDefaultSavedCard()?.id || "");
                }
              }}
            />

            {paymentMethod === "stripe" && (
              <div className="mt-8" data-testid="demo-card-payment-form">
                <SavedCardsList
                  cards={savedCards}
                  selectedCardId={selectedSavedCardId}
                  onSelect={handleSelectSavedCard}
                  onAddNew={handleAddNewCard}
                  onDelete={handleDeleteSavedCard}
                  onSetDefault={handleSetDefaultCard}
                />
                <div className="mt-5">
                  <DemoCardPaymentForm
                    key={selectedSavedCardId || "new-card"}
                    savedCard={selectedSavedCard}
                    onValidityChange={setIsPaymentReady}
                    onCardMetadataChange={handleCardMetadataChange}
                  />
                </div>
              </div>
            )}

            {(paymentMethod === "paypal" || paymentMethod === "paymob") && (
              <div className="mt-8">
                <DemoPaymentMethodPanel
                  key={paymentMethod}
                  method={paymentMethod}
                  onValidityChange={setIsPaymentReady}
                />
              </div>
            )}

            <section className="space-y-3">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-(--nc-primary)">
                  Delivery instructions
                </p>

                <h2 className="mt-1 text-xl font-black text-(--nc-text-primary)">
                  Anything we should know?
                </h2>
              </div>

              <textarea
                value={customerNote}
                onChange={(event) => setCustomerNote(event.target.value)}
                maxLength={500}
                rows={3}
                placeholder="Example: Please call me when you arrive..."
                className="w-full resize-y rounded-xl border border-(--nc-border) bg-(--nc-bg-card) px-4 py-3 text-sm text-(--nc-text-primary) outline-none transition placeholder:text-(--nc-text-muted) focus:border-(--nc-primary) focus:ring-2 focus:ring-(--nc-primary)/15"
              />

              <p className="text-right text-[11px] text-(--nc-text-muted)">
                {customerNote.length}/500 characters
              </p>
            </section>
          </div>

          <div className="space-y-4 lg:sticky lg:top-6">
            <CheckoutSummary
              items={items}
              subtotal={pricing.subtotal}
              discountAmount={pricing.discountAmount}
              taxAmount={pricing.taxAmount}
              estimatedTotal={pricing.estimatedTotal}
              isSubmitting={isSubmitting}
              onPlaceOrder={handlePlaceOrder}
              canPlaceOrder={
                hasValidShippingAddress &&
                !isAddressFormOpen &&
                !addressError &&
                (paymentMethod === "cash" || isPaymentReady)
              }
            />

            <p className="rounded-xl border border-(--nc-border) bg-(--nc-bg-card) p-4 text-xs leading-5 text-(--nc-text-muted)">
              By placing your order, you confirm that your delivery information
              is correct and agree to the selected payment method. Card details
              are for this front-end demo only; no real payment is processed.
              The final shipping fee, tax, and order total are confirmed by the
              backend.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CheckOutPage;
