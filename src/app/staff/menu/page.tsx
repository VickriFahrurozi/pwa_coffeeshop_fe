"use client";

import { useMemo, useState, type FormEvent } from "react";

type Category = "Coffee" | "Non-coffee" | "Pastries";

type MenuItem = {
  id: number;
  name: string;
  description: string;
  category: Category;
  price: number;
  available: boolean;
};

type DialogState =
  | { type: "form"; itemId?: number }
  | { type: "delete"; item: MenuItem }
  | null;

type MenuForm = {
  name: string;
  description: string;
  category: Category;
  price: string;
};

const initialItems: MenuItem[] = [
  {
    id: 1,
    name: "Caramel Cloud Latte",
    description: "Espresso, steamed milk, and a soft caramel finish.",
    category: "Coffee",
    price: 42000,
    available: true,
  },
  {
    id: 2,
    name: "Classic Cappuccino",
    description: "A balanced double shot topped with silky milk foam.",
    category: "Coffee",
    price: 36000,
    available: true,
  },
  {
    id: 3,
    name: "Brown Sugar Oat Latte",
    description: "Our signature espresso with oat milk and brown sugar.",
    category: "Coffee",
    price: 45000,
    available: false,
  },
  {
    id: 4,
    name: "Matcha Coconut",
    description: "Ceremonial-style matcha shaken with creamy coconut milk.",
    category: "Non-coffee",
    price: 40000,
    available: true,
  },
  {
    id: 5,
    name: "Butter Croissant",
    description: "Flaky, golden layers baked fresh every morning.",
    category: "Pastries",
    price: 28000,
    available: true,
  },
  {
    id: 6,
    name: "Chocolate Brownie",
    description: "A rich, fudgy brownie with a crisp top.",
    category: "Pastries",
    price: 32000,
    available: true,
  },
];

const categories = ["All items", "Coffee", "Non-coffee", "Pastries"] as const;
const categoryStyles: Record<Category, { icon: string; color: string }> = {
  Coffee: { icon: "☕", color: "from-[#f1dfcf] to-[#e6c6a9]" },
  "Non-coffee": { icon: "🍵", color: "from-[#e2ead9] to-[#cbd9ba]" },
  Pastries: { icon: "🥐", color: "from-[#f3e5c9] to-[#e7d0a6]" },
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

const emptyForm: MenuForm = {
  name: "",
  description: "",
  category: "Coffee",
  price: "",
};

export default function MenuPage() {
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All items");
  const [dialog, setDialog] = useState<DialogState>(null);
  const [form, setForm] = useState<MenuForm>(emptyForm);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        activeCategory === "All items" || item.category === activeCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, items, search]);

  const availableCount = items.filter((item) => item.available).length;

  const openCreateDialog = () => {
    setForm(emptyForm);
    setDialog({ type: "form" });
  };

  const openEditDialog = (item: MenuItem) => {
    setForm({
      name: item.name,
      description: item.description,
      category: item.category,
      price: String(item.price),
    });
    setDialog({ type: "form", itemId: item.id });
  };

  const saveItem = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (dialog?.type !== "form") return;

    const updatedItem = {
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category,
      price: Number(form.price),
    };

    if (dialog.itemId !== undefined) {
      setItems((currentItems) =>
        currentItems.map((item) =>
          item.id === dialog.itemId ? { ...item, ...updatedItem } : item,
        ),
      );
    } else {
      setItems((currentItems) => [
        ...currentItems,
        { id: Date.now(), ...updatedItem, available: true },
      ]);
    }

    setDialog(null);
  };

  const deleteItem = () => {
    if (dialog?.type !== "delete") return;
    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== dialog.item.id),
    );
    setDialog(null);
  };

  const toggleAvailability = (id: number) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, available: !item.available } : item,
      ),
    );
  };

  return (
    <section className="min-h-[calc(100dvh-5rem)] bg-main px-4 py-8 text-secondary sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.18em] text-custombrown">
              STAFF / CATALOG
            </p>
            <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Menu management
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#81766e]">
              Keep your menu fresh. Add items, update prices, and control what
              guests can order.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreateDialog}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-custombrown px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#8f5b36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-custombrown"
          >
            <span aria-hidden="true" className="text-lg leading-none">+</span>
            Add menu item
          </button>
        </div>

        <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#eee6df] bg-white p-4 sm:p-5">
            <p className="text-sm text-[#81766e]">Total menu items</p>
            <p className="mt-2 text-2xl font-semibold">{items.length}</p>
            <p className="mt-1 text-xs text-[#a0968f]">Across all categories</p>
          </div>
          <div className="rounded-2xl border border-[#eee6df] bg-white p-4 sm:p-5">
            <p className="text-sm text-[#81766e]">Available to order</p>
            <p className="mt-2 text-2xl font-semibold">{availableCount}</p>
            <p className="mt-1 text-xs text-[#a0968f]">Visible to your guests</p>
          </div>
          <div className="rounded-2xl border border-[#eee6df] bg-white p-4 sm:p-5">
            <p className="text-sm text-[#81766e]">Categories</p>
            <p className="mt-2 text-2xl font-semibold">{categories.length - 1}</p>
            <p className="mt-1 text-xs text-[#a0968f]">Coffee, treats & more</p>
          </div>
        </div>

        <div className="mb-5 rounded-2xl border border-[#eee6df] bg-white p-3 sm:p-4">
          <label className="relative block">
            <span className="sr-only">Search menu items</span>
            <span aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-[#a0968f]">
              ⌕
            </span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              placeholder="Search menu..."
              className="h-11 w-full rounded-xl border border-[#eee6df] bg-[#faf8f5] pl-10 pr-4 text-sm outline-none transition placeholder:text-[#aaa099] focus:border-[#c89b79] focus:ring-2 focus:ring-custombrown/10"
            />
          </label>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Filter by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeCategory === category
                    ? "bg-secondary text-white"
                    : "bg-[#f5f1ed] text-[#81766e] hover:bg-[#eee6df]"
                }`}
              >
                {category}
                {category === "All items" && (
                  <span className="ml-1.5 opacity-70">{items.length}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold">Your items</h2>
          <p className="text-xs text-[#968b82]">
            Showing {filteredItems.length} of {items.length}
          </p>
        </div>

        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredItems.map((item) => {
              const style = categoryStyles[item.category];
              return (
                <article
                  key={item.id}
                  className={`overflow-hidden rounded-2xl border bg-white transition ${
                    item.available
                      ? "border-[#eee6df]"
                      : "border-[#e8e2dd] opacity-75"
                  }`}
                >
                  <div
                    className={`relative flex h-32 items-center justify-center bg-gradient-to-br ${style.color}`}
                  >
                    <span aria-hidden="true" className="text-6xl drop-shadow-sm">
                      {style.icon}
                    </span>
                    <span className="absolute left-3 top-3 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#6d5e53] backdrop-blur">
                      {item.category}
                    </span>
                    {!item.available && (
                      <span className="absolute right-3 top-3 rounded-full bg-secondary/85 px-2.5 py-1 text-[10px] font-semibold text-white">
                        Sold out
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate font-semibold">{item.name}</h3>
                        <p className="mt-1 min-h-10 text-xs leading-5 text-[#81766e]">
                          {item.description}
                        </p>
                      </div>
                      <p className="shrink-0 pt-0.5 text-sm font-bold text-custombrown">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#f1ece7] pt-3">
                      <button
                        type="button"
                        role="switch"
                        aria-checked={item.available}
                        aria-label={`${item.available ? "Disable" : "Enable"} ${item.name}`}
                        onClick={() => toggleAvailability(item.id)}
                        className="inline-flex items-center gap-2 text-xs font-medium text-[#746960]"
                      >
                        <span
                          className={`relative h-5 w-9 rounded-full transition ${
                            item.available ? "bg-[#6b8b65]" : "bg-[#c9c1bb]"
                          }`}
                        >
                          <span
                            className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition ${
                              item.available ? "left-4" : "left-0.5"
                            }`}
                          />
                        </span>
                        {item.available ? "Available" : "Unavailable"}
                      </button>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => openEditDialog(item)}
                          className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#746960] transition hover:bg-[#f5f1ed] hover:text-secondary"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDialog({ type: "delete", item })}
                          className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#a15f52] transition hover:bg-[#fbefed]"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#dfd4ca] bg-white px-5 py-14 text-center">
            <span aria-hidden="true" className="text-4xl">☕</span>
            <h3 className="mt-3 font-semibold">No menu items found</h3>
            <p className="mt-1 text-sm text-[#81766e]">
              Try a different search or category, or add a new item.
            </p>
            <button
              type="button"
              onClick={openCreateDialog}
              className="mt-4 text-sm font-semibold text-custombrown hover:underline"
            >
              Add your first menu item
            </button>
          </div>
        )}
      </div>

      {dialog && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#211811]/45 p-4 backdrop-blur-sm">
          {dialog.type === "form" ? (
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="menu-dialog-title"
              className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl sm:p-7"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-custombrown">
                    Menu details
                  </p>
                  <h2 id="menu-dialog-title" className="mt-1 font-heading text-2xl font-semibold">
                    {dialog.itemId === undefined ? "Add menu item" : "Edit menu item"}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDialog(null)}
                  aria-label="Close dialog"
                  className="rounded-lg px-2 py-1 text-xl leading-none text-[#81766e] hover:bg-[#f5f1ed]"
                >
                  ×
                </button>
              </div>
              <form onSubmit={saveItem} className="space-y-4">
                <label className="block text-sm font-medium">
                  Item name
                  <input
                    required
                    maxLength={60}
                    value={form.name}
                    onChange={(event) =>
                      setForm({ ...form, name: event.currentTarget.value })
                    }
                    placeholder="e.g. Vanilla oat latte"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#e8e0d9] px-3 text-sm outline-none focus:border-[#c89b79] focus:ring-2 focus:ring-custombrown/10"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Description
                  <textarea
                    required
                    maxLength={160}
                    rows={3}
                    value={form.description}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        description: event.currentTarget.value,
                      })
                    }
                    placeholder="A short description guests will see"
                    className="mt-1.5 w-full resize-none rounded-xl border border-[#e8e0d9] px-3 py-2.5 text-sm outline-none focus:border-[#c89b79] focus:ring-2 focus:ring-custombrown/10"
                  />
                </label>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium">
                    Category
                    <select
                      value={form.category}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          category: event.currentTarget.value as Category,
                        })
                      }
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#e8e0d9] bg-white px-3 text-sm outline-none focus:border-[#c89b79] focus:ring-2 focus:ring-custombrown/10"
                    >
                      {categories.slice(1).map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-sm font-medium">
                    Price (IDR)
                    <input
                      required
                      type="number"
                      min="1000"
                      step="1000"
                      value={form.price}
                      onChange={(event) =>
                        setForm({ ...form, price: event.currentTarget.value })
                      }
                      placeholder="35000"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#e8e0d9] px-3 text-sm outline-none focus:border-[#c89b79] focus:ring-2 focus:ring-custombrown/10"
                    />
                  </label>
                </div>
                <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setDialog(null)}
                    className="h-11 rounded-xl border border-[#e8e0d9] px-5 text-sm font-semibold text-[#746960] hover:bg-[#faf8f5]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="h-11 rounded-xl bg-custombrown px-5 text-sm font-semibold text-white hover:bg-[#8f5b36]"
                  >
                    {dialog.itemId === undefined ? "Add item" : "Save changes"}
                  </button>
                </div>
              </form>
            </section>
          ) : (
            <section
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-dialog-title"
              className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#fbefed] text-xl text-[#a15f52]">
                !
              </div>
              <h2 id="delete-dialog-title" className="font-heading text-xl font-semibold">
                Delete this item?
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#81766e]">
                <span className="font-semibold text-secondary">{dialog.item.name}</span>{" "}
                will be removed from your menu. This can’t be undone.
              </p>
              <div className="mt-6 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDialog(null)}
                  className="h-10 rounded-xl border border-[#e8e0d9] px-4 text-sm font-semibold text-[#746960] hover:bg-[#faf8f5]"
                >
                  Keep item
                </button>
                <button
                  type="button"
                  onClick={deleteItem}
                  className="h-10 rounded-xl bg-[#a15f52] px-4 text-sm font-semibold text-white hover:bg-[#884c41]"
                >
                  Delete item
                </button>
              </div>
            </section>
          )}
        </div>
      )}
    </section>
  );
}
