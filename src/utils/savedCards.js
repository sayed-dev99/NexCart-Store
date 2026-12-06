const SAVED_CARDS_KEY = "nexcart-saved-demo-cards";

const cleanText = (value) => (typeof value === "string" ? value.trim() : "");

const normalizeCard = (card) => {
  if (!card || typeof card !== "object") return null;

  const last4 = cleanText(card.last4).replace(/\D/g, "").slice(-4);
  const expiryMonth = Number(card.expiryMonth);
  const expiryYear = Number(card.expiryYear);
  const cardholder = cleanText(card.cardholder);
  const brand = ["Visa", "Mastercard", "Generic"].includes(card.brand)
    ? card.brand
    : "Generic";

  if (
    !card.id ||
    cardholder.length < 2 ||
    last4.length !== 4 ||
    !Number.isInteger(expiryMonth) ||
    expiryMonth < 1 ||
    expiryMonth > 12 ||
    !Number.isInteger(expiryYear) ||
    expiryYear < 2000
  ) {
    return null;
  }

  return {
    id: String(card.id),
    cardholder,
    brand,
    last4,
    expiryMonth,
    expiryYear,
    createdAt: card.createdAt || new Date().toISOString(),
    isDefault: Boolean(card.isDefault),
  };
};

const readCards = () => {
  try {
    const stored = window.localStorage.getItem(SAVED_CARDS_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    if (!Array.isArray(parsed)) return [];

    const cards = parsed.map(normalizeCard).filter(Boolean);
    const defaultIndex = cards.findIndex((card) => card.isDefault);
    return cards.map((card, index) => ({
      ...card,
      isDefault: defaultIndex === -1 ? index === 0 : index === defaultIndex,
    }));
  } catch (error) {
    console.warn("Unable to read saved demo cards:", error);
    return [];
  }
};

const writeCards = (cards) => {
  const normalized = cards.map(normalizeCard).filter(Boolean);
  const defaultIndex = normalized.findIndex((card) => card.isDefault);
  const withDefault = normalized.map((card, index) => ({
    ...card,
    isDefault: defaultIndex === -1 ? index === 0 : index === defaultIndex,
  }));
  window.localStorage.setItem(SAVED_CARDS_KEY, JSON.stringify(withDefault));
  return withDefault;
};

// Demo metadata persistence only. This is not real payment-method storage.
export const getSavedCards = () => readCards();

// Only non-sensitive display metadata is persisted. PAN and CVC are excluded.
export const saveCardMetadata = (card) => {
  const normalized = normalizeCard(card);
  if (!normalized) throw new Error("Invalid demo card metadata.");

  const cards = readCards();
  const duplicate = cards.find(
    (saved) =>
      saved.brand === normalized.brand &&
      saved.last4 === normalized.last4 &&
      saved.cardholder.toLowerCase() === normalized.cardholder.toLowerCase() &&
      saved.expiryMonth === normalized.expiryMonth &&
      saved.expiryYear === normalized.expiryYear,
  );

  if (duplicate) return cards;

  return writeCards([
    ...cards,
    { ...normalized, isDefault: cards.length === 0 },
  ]);
};

export const deleteSavedCard = (cardId) =>
  writeCards(readCards().filter((card) => card.id !== String(cardId)));

export const setDefaultSavedCard = (cardId) =>
  writeCards(
    readCards().map((card) => ({
      ...card,
      isDefault: card.id === String(cardId),
    })),
  );

export const getDefaultSavedCard = () =>
  readCards().find((card) => card.isDefault) || null;

