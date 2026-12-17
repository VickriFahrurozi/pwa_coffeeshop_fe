"use client";

import { useMemo, useState } from "react";

type Category = "Coffee" | "Non-coffee" | "Pastries";
type CategoryFilter = "All items" | Category;

type MenuItem = {
  id: number;
  name: string;
  description: string;
  category: Category;
  price: number;
  icon: string;
  color: string;
};

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Caramel Cloud Latte",
    description: "Espresso, steamed milk, and a soft caramel finish.",
    category: "Coffee",
    price: 42000,
    icon: "☕",
    color: "from-[#f1dfcf] to-[#e6c6a9]",
  },
  {
    id: 2,
    name: "Classic Cappuccino",
    description: "A balanced double shot topped with silky milk foam.",
    category: "Coffee",
    price: 36000,
    icon: "☕",
    color: "from-[#eadccf] to-[#d7bea8]",
  },
  {
    id: 4,
    name: "Matcha Coconut",
    description: "Ceremonial-style matcha shaken with creamy coconut milk.",
    category: "Non-coffee",
    price: 40000,
    icon: "🍵",
    color: "from-[#e2ead9] to-[#cbd9ba]",
  },
  {
    id: 5,
    name: "Butter Croissant",
    description: "Flaky, golden layers baked fresh every morning.",
    category: "Pastries",
    price: 28000,
    icon: "🥐",
    color: "from-[#f3e5c9] to-[#e7d0a6]",
  },
  {
    id: 6,
    name: "Chocolate Brownie",
    description: "A rich, fudgy brownie with a crisp top.",
    category: "Pastries",
    price: 32000,
    icon: "🍫",
    color: "from-[#ead6c9] to-[#d3b39e]",
  },
];

const categories: CategoryFilter[] = [
  "All items",
  "Coffee",
  "Non-coffee",
  "Pastries",
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

export default function CustomerPage() {
  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>("All items");
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredItems = useMemo(
    () =>
      menuItems.filter(
        (item) =>
          activeCategory === "All items" || item.category === activeCategory,
      ),
    [activeCategory],
  );

  const cartItems = useMemo(
    () =>
      menuItems
        .filter((item) => quantities[item.id] > 0)
        .map((item) => ({ ...item, quantity: quantities[item.id] })),
    [quantities],
  );

  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const changeQuantity = (id: number, amount: number) => {
    setCheckoutMessage("");
    setQuantities((current) => {
      const nextQuantity = (current[id] ?? 0) + amount;
      if (nextQuantity <= 0) {
        const next = { ...current };
        delete next[id];
        return next;
      }
      return { ...current, [id]: nextQuantity };
    });
  };

  return (
    <main className="min-h-dvh bg-main px-4 py-8 pb-32 text-secondary sm:px-6 sm:py-10 sm:pb-32">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.18em] text-custombrown">
              FRESHLY MADE FOR YOU
            </p>
            <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Find your new favorite
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#81766e]">
              Good coffee, little treats, and a moment just for youu.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex h-11 w-fit items-center justify-center gap-2 rounded-xl bg-custombrown px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#8f5b36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-custombrown"
          >
            <span aria-hidden="true">🛒</span>
            Your cart
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
              {itemCount}
            </span>
          </button>
        </header>

        <section aria-labelledby="menu-heading">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 id="menu-heading" className="font-heading text-xl font-semibold">
                Our menu
              </h2>
              <p className="text-xs text-[#968b82]">
                {filteredItems.length} items
              </p>
            </div>

            <div
              className="mb-5 flex gap-2 overflow-x-auto pb-1"
              aria-label="Filter menu by category"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeCategory === category
                      ? "bg-secondary text-white"
                      : "bg-white text-[#81766e] hover:bg-[#eee6df]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-[#eee6df] bg-white"
                >
                  <div
                    className={`flex h-32 items-center justify-center bg-gradient-to-br ${item.color}`}
                  >
                    <span
                      aria-hidden="true"
                      className="text-6xl drop-shadow-sm"
                    >
                      {item.icon}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-custombrown">
                          {item.category}
                        </p>
                        <h3 className="mt-1 truncate font-semibold">
                          {item.name}
                        </h3>
                        <p className="mt-1 min-h-10 text-xs leading-5 text-[#81766e]">
                          {item.description}
                        </p>
                      </div>
                      <p className="shrink-0 pt-4 text-sm font-bold text-custombrown">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => changeQuantity(item.id, 1)}
                      className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#e6d5c7] text-sm font-semibold text-custombrown transition hover:bg-[#fbf3eb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-custombrown"
                    >
                      <span aria-hidden="true" className="text-lg leading-none">
                        +
                      </span>
                      Add to cart
                      {quantities[item.id] > 0 && (
                        <span className="rounded-full bg-[#f5e8d8] px-2 py-0.5 text-xs">
                          {quantities[item.id]} in cart
                        </span>
                      )}
                    </button>
                  </div>
                </article>
              ))}
            </div>
        </section>
      </div>

      <button
        type="button"
        onClick={() => {
          setCheckoutMessage("");
          setIsCartOpen(true);
        }}
        aria-label={`Open cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-custombrown text-white shadow-lg shadow-custombrown/30 transition hover:bg-[#8f5b36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-custombrown sm:bottom-6 sm:right-6"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-6 w-6"
        >
          <path d="M3 4h2l2.2 11.1a2 2 0 002 1.6h8.9a2 2 0 001.9-1.4L22 8H6" />
          <circle cx="10" cy="20" r="1" />
          <circle cx="18" cy="20" r="1" />
        </svg>
        <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-main bg-secondary px-1 text-[10px] font-bold text-white">
          {itemCount}
        </span>
      </button>

      {isCartOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#211811]/45 p-4 backdrop-blur-sm">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-dialog-title"
            className="flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#f1ece7] p-5 sm:p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-custombrown">
                  Your order
                </p>
                <h2
                  id="cart-dialog-title"
                  className="mt-1 font-heading text-2xl font-semibold"
                >
                  Your cart
                </h2>
                <p className="mt-1 text-xs text-[#81766e]" aria-live="polite">
                  {itemCount} {itemCount === 1 ? "item" : "items"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
                className="rounded-lg px-2 py-1 text-xl leading-none text-[#81766e] hover:bg-[#f5f1ed]"
              >
                ×
              </button>
            </div>

            {cartItems.length > 0 ? (
              <>
                <ul className="divide-y divide-[#f1ece7] overflow-y-auto px-5 sm:px-6">
                  {cartItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-3 py-4"
                    >
                      <div
                        aria-hidden="true"
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-2xl ${item.color}`}
                      >
                        {item.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-semibold">
                              {item.name}
                            </h3>
                            <p className="mt-1 text-xs text-[#81766e]">
                              {formatPrice(item.price)} each
                            </p>
                          </div>
                          <p className="shrink-0 text-sm font-semibold">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => changeQuantity(item.id, -1)}
                              aria-label={`Remove one ${item.name}`}
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#e8e0d9] text-lg text-[#746960] hover:bg-[#faf8f5]"
                            >
                              −
                            </button>
                            <span className="min-w-4 text-center text-sm font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => changeQuantity(item.id, 1)}
                              aria-label={`Add one ${item.name}`}
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#e8e0d9] text-lg text-[#746960] hover:bg-[#faf8f5]"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              changeQuantity(item.id, -item.quantity)
                            }
                            className="text-xs font-semibold text-[#a15f52] hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-[#f1ece7] p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-sm font-semibold">Total</span>
                    <span className="font-heading text-lg font-semibold text-custombrown">
                      {formatPrice(cartTotal)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setCheckoutMessage(
                        "Payment checkout is not connected yet. Your cart has not been submitted.",
                      )
                    }
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-custombrown px-4 text-sm font-semibold text-white transition hover:bg-[#8f5b36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-custombrown"
                  >
                    Continue to payment
                    <span aria-hidden="true">→</span>
                  </button>
                  {checkoutMessage && (
                    <p
                      role="status"
                      className="mt-3 rounded-xl bg-[#fbf3eb] px-3 py-2.5 text-xs leading-5 text-[#8b5e32]"
                    >
                      {checkoutMessage}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div className="px-5 py-12 text-center sm:px-6">
                <span aria-hidden="true" className="text-4xl">
                  🛍
                </span>
                <h3 className="mt-3 text-sm font-semibold">
                  Your cart is empty
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#81766e]">
                  Add something delicious from the menu to get started.
                </p>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="mt-4 text-sm font-semibold text-custombrown hover:underline"
                >
                  Browse menu
                </button>
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
