import { useEffect, useState } from "react";
import { CreditCard, ShieldCheck } from "lucide-react";
import CreditCardPreview from "./CreditCardPreview";
import CheckoutSecurityNote from "./CheckoutSecurityNote";

const onlyDigits = (value) => value.replace(/\D/g, "");
const formatCardNumber = (value) =>
  onlyDigits(value)
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");
const formatExpiry = (value) => {
  const digits = onlyDigits(value).slice(0, 4);
  return digits.length > 2
    ? `${digits.slice(0, 2)}/${digits.slice(2)}`
    : digits;
};
const isUnexpired = (match) => {
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  const now = new Date();
  return (
    new Date(year, month, 1) > new Date(now.getFullYear(), now.getMonth(), 1)
  );
};
const getBrand = (digits) =>
  digits.startsWith("4")
    ? "Visa"
    : /^(5[1-5]|2[2-7])/.test(digits)
      ? "Mastercard"
      : "Generic";

const DemoCardPaymentForm = ({
  savedCard = null,
  onValidityChange,
  onCardMetadataChange,
}) => {
  const isSavedCard = Boolean(savedCard);
  const [cardholder, setCardholder] = useState(savedCard?.cardholder || "");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [focusedField, setFocusedField] = useState("");
  const [saveCard, setSaveCard] = useState(false);

  const numberDigits = onlyDigits(cardNumber);
  const expiryMatch = expiry.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
  const expiryValue = expiryMatch?.[0] || "";
  const cvcValid = /^\d{3,4}$/.test(cvc);
  const numberValid = /^\d{16}$/.test(numberDigits);
  const expiryValid = Boolean(expiryMatch) && isUnexpired(expiryMatch);
  const newCardValid =
    cardholder.trim().length >= 2 && numberValid && expiryValid && cvcValid;
  const valid = isSavedCard ? cvcValid : newCardValid;

  useEffect(() => {
    onValidityChange?.(valid);
  }, [valid, onValidityChange]);

  useEffect(() => {
    if (isSavedCard || !onCardMetadataChange) return;
    const metadataExpiryMatch = expiryValue.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
    const metadata =
      metadataExpiryMatch && numberDigits.length >= 4
        ? {
            id: `demo_card_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
            cardholder: cardholder.trim(),
            brand: getBrand(numberDigits),
            last4: numberDigits.slice(-4),
            expiryMonth: Number(metadataExpiryMatch[1]),
            expiryYear: 2000 + Number(metadataExpiryMatch[2]),
            createdAt: new Date().toISOString(),
            isDefault: false,
            saveCard,
          }
        : null;
    onCardMetadataChange(metadata);
  }, [
    cardholder,
    numberDigits,
    expiryValue,
    saveCard,
    isSavedCard,
    onCardMetadataChange,
  ]);

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-(--nc-border) bg-(--nc-bg-primary) px-4 py-3 text-sm text-(--nc-text-primary) outline-none transition placeholder:text-(--nc-text-muted) focus:border-(--nc-primary) focus:ring-2 focus:ring-(--nc-primary)/15";
  const expiryDisplay = isSavedCard
    ? `${String(savedCard.expiryMonth).padStart(2, "0")}/${String(savedCard.expiryYear).slice(-2)}`
    : expiry;
  const maskedNumber = isSavedCard ? `•••• •••• •••• ${savedCard.last4}` : "";

  return (
    <section className="space-y-5 rounded-2xl border border-(--nc-border) bg-(--nc-bg-card) p-4 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-(--nc-primary)/10 text-(--nc-primary)">
          <CreditCard size={21} />
        </span>
        <div>
          <h2 className="font-extrabold text-(--nc-text-primary)">
            {isSavedCard ? "Confirm saved card" : "Add a demo card"}
          </h2>
          <p className="text-xs text-(--nc-text-muted)">
            {isSavedCard
              ? "Enter your CVC again to continue."
              : "Use fictional test details only. Never enter real banking card information."}
          </p>
        </div>
        <span className="ml-auto rounded-full bg-amber-400/10 px-2.5 py-1 text-[10px] font-bold text-amber-500">
          DEMO
        </span>
      </div>
      <CreditCardPreview
        cardholder={isSavedCard ? savedCard.cardholder : cardholder}
        cardNumber={cardNumber}
        maskedNumber={maskedNumber}
        expiry={expiryDisplay}
        brand={isSavedCard ? savedCard.brand : getBrand(numberDigits)}
        cvc={cvc}
        isFlipped={focusedField === "cvc"}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {!isSavedCard && (
          <>
            <label className="sm:col-span-2">
              <span className="text-xs font-bold text-(--nc-text-secondary)">
                Cardholder name
              </span>
              <input
                aria-label="Cardholder name"
                autoComplete="off"
                value={cardholder}
                onChange={(event) =>
                  setCardholder(
                    event.target.value
                      .replace(/[^a-zA-Z .'-]/g, "")
                      .slice(0, 40),
                  )
                }
                onFocus={() => setFocusedField("cardholder")}
                onBlur={() => setFocusedField("")}
                placeholder="e.g. Alex Morgan"
                className={inputClass}
              />
              {cardholder && cardholder.trim().length < 2 && (
                <span className="mt-1 block text-xs text-red-400">
                  Enter at least two characters.
                </span>
              )}
            </label>
            <label className="sm:col-span-2">
              <span className="text-xs font-bold text-(--nc-text-secondary)">
                Card number
              </span>
              <input
                aria-label="Card number"
                inputMode="numeric"
                autoComplete="off"
                value={cardNumber}
                onChange={(event) =>
                  setCardNumber(formatCardNumber(event.target.value))
                }
                onFocus={() => setFocusedField("number")}
                onBlur={() => setFocusedField("")}
                placeholder="1234 5678 9012 3456"
                className={inputClass}
              />
              {cardNumber && !numberValid && (
                <span className="mt-1 block text-xs text-red-400">
                  Enter exactly 16 digits.
                </span>
              )}
            </label>
            <label>
              <span className="text-xs font-bold text-(--nc-text-secondary)">
                Expiry date
              </span>
              <input
                aria-label="Expiry date"
                inputMode="numeric"
                autoComplete="off"
                value={expiry}
                onChange={(event) =>
                  setExpiry(formatExpiry(event.target.value))
                }
                onFocus={() => setFocusedField("expiry")}
                onBlur={() => setFocusedField("")}
                placeholder="MM/YY"
                className={inputClass}
              />
              {expiry && !expiryValid && (
                <span className="mt-1 block text-xs text-red-400">
                  Enter a future expiry in MM/YY format.
                </span>
              )}
            </label>
          </>
        )}
        <label className={isSavedCard ? "sm:col-span-2" : ""}>
          <span className="text-xs font-bold text-(--nc-text-secondary)">
            CVC / CVV
          </span>
          <input
            aria-label="CVC or CVV"
            inputMode="numeric"
            autoComplete="off"
            type="password"
            value={cvc}
            onChange={(event) =>
              setCvc(onlyDigits(event.target.value).slice(0, 4))
            }
            onFocus={() => setFocusedField("cvc")}
            onBlur={() => setFocusedField("")}
            placeholder="•••"
            className={inputClass}
          />
          {cvc && !cvcValid && (
            <span className="mt-1 block text-xs text-red-400">
              Enter 3 or 4 digits.
            </span>
          )}
        </label>
      </div>
      {!isSavedCard && (
        <label className="flex items-start gap-3 rounded-xl border border-(--nc-border) bg-(--nc-bg-primary) p-3 text-xs text-(--nc-text-secondary)">
          <input
            type="checkbox"
            checked={saveCard}
            onChange={(event) => setSaveCard(event.target.checked)}
            className="mt-0.5 accent-(--nc-primary)"
          />{" "}
          <span>
            <strong className="text-(--nc-text-primary)">
              Save this card for future demo checkouts
            </strong>
            <span className="mt-1 block text-(--nc-text-muted)">
              Only the brand, last four digits, name and expiry are saved after
              a successful order.
            </span>
          </span>
        </label>
      )}
      <div className="flex items-start gap-2 rounded-xl bg-(--nc-bg-primary) p-3 text-xs leading-5 text-(--nc-text-muted)">
        <ShieldCheck
          size={15}
          className="mt-0.5 shrink-0 text-(--nc-primary)"
        />
        The form validates demo formatting only. It does not authorize or
        process a transaction.
      </div>
      <CheckoutSecurityNote />
    </section>
  );
};

export default DemoCardPaymentForm;
