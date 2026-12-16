"use client";

import { useMemo, useState, type FormEvent } from "react";

type AccountRole = "owner" | "staff";

type Account = {
  id: number;
  name: string;
  username: string;
  role: AccountRole;
  active: boolean;
  joinedAt: string;
  hasPassword: boolean;
};

type DialogState =
  | { type: "form"; accountId?: number }
  | { type: "delete"; account: Account }
  | null;

type AccountForm = {
  name: string;
  username: string;
  password: string;
  role: AccountRole;
};

const initialAccounts: Account[] = [
  {
    id: 1,
    name: "Avery Morgan",
    username: "avery.m",
    role: "owner",
    active: true,
    joinedAt: "12 Jan 2025",
    hasPassword: true,
  },
  {
    id: 2,
    name: "Jamie Rivera",
    username: "jamie.r",
    role: "staff",
    active: true,
    joinedAt: "04 Mar 2025",
    hasPassword: true,
  },
  {
    id: 3,
    name: "Taylor Chen",
    username: "taylor.c",
    role: "staff",
    active: true,
    joinedAt: "18 Apr 2025",
    hasPassword: true,
  },
];

const roles = ["All accounts", "owner", "staff"] as const;
const roleLabels: Record<AccountRole, string> = {
  owner: "Owner",
  staff: "Staff",
};
const roleStyles: Record<AccountRole, string> = {
  owner: "bg-[#f5e8d8] text-[#8b5e32]",
  staff: "bg-[#e9e9dc] text-[#626c45]",
};
const avatarStyles: Record<AccountRole, string> = {
  owner: "from-[#d9ae85] to-[#a86f45]",
  staff: "from-[#b7bea0] to-[#7d8964]",
};

const emptyForm: AccountForm = {
  name: "",
  username: "",
  password: "",
  role: "staff",
};

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

export default function AccountsPage() {
  const [accounts, setAccounts] = useState(initialAccounts);
  const [search, setSearch] = useState("");
  const [activeRole, setActiveRole] =
    useState<(typeof roles)[number]>("All accounts");
  const [dialog, setDialog] = useState<DialogState>(null);
  const [form, setForm] = useState<AccountForm>(emptyForm);
  const [showPassword, setShowPassword] = useState(false);

  const filteredAccounts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return accounts.filter((account) => {
      const matchesRole =
        activeRole === "All accounts" || account.role === activeRole;
      const matchesSearch =
        !query ||
        account.name.toLowerCase().includes(query) ||
        account.username.toLowerCase().includes(query);
      return matchesRole && matchesSearch;
    });
  }, [accounts, activeRole, search]);

  const activeCount = accounts.filter((account) => account.active).length;
  const teamCount = accounts.filter(
    (account) => account.role === "owner" || account.role === "staff",
  ).length;

  const openCreateDialog = () => {
    setForm(emptyForm);
    setShowPassword(false);
    setDialog({ type: "form" });
  };

  const openEditDialog = (account: Account) => {
    setForm({
      name: account.name,
      username: account.username,
      password: "",
      role: account.role,
    });
    setShowPassword(false);
    setDialog({ type: "form", accountId: account.id });
  };

  const saveAccount = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (dialog?.type !== "form") return;

    const updatedAccount = {
      name: form.name.trim(),
      username: form.username.trim(),
      role: form.role,
    };

    if (dialog.accountId !== undefined) {
      setAccounts((currentAccounts) =>
        currentAccounts.map((account) =>
          account.id === dialog.accountId
            ? {
                ...account,
                ...updatedAccount,
                hasPassword: form.password ? true : account.hasPassword,
              }
            : account,
        ),
      );
    } else {
      setAccounts((currentAccounts) => [
        ...currentAccounts,
        {
          id: Date.now(),
          ...updatedAccount,
          active: true,
          hasPassword: Boolean(form.password),
          joinedAt: new Intl.DateTimeFormat("en", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }).format(new Date()),
        },
      ]);
    }

    setDialog(null);
  };

  const deleteAccount = () => {
    if (dialog?.type !== "delete") return;
    setAccounts((currentAccounts) =>
      currentAccounts.filter((account) => account.id !== dialog.account.id),
    );
    setDialog(null);
  };

  const toggleAccountStatus = (id: number) => {
    setAccounts((currentAccounts) =>
      currentAccounts.map((account) =>
        account.id === id ? { ...account, active: !account.active } : account,
      ),
    );
  };

  return (
    <section className="min-h-[calc(100dvh-5rem)] bg-main px-4 py-8 text-secondary sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.18em] text-custombrown">
              STAFF / PEOPLE
            </p>
            <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Account management
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#81766e]">
              Manage owner and staff access to your coffee shop.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreateDialog}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-custombrown px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#8f5b36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-custombrown"
          >
            <span aria-hidden="true" className="text-lg leading-none">+</span>
            Add account
          </button>
        </div>

        <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#eee6df] bg-white p-4 sm:p-5">
            <p className="text-sm text-[#81766e]">Total accounts</p>
            <p className="mt-2 text-2xl font-semibold">{accounts.length}</p>
            <p className="mt-1 text-xs text-[#a0968f]">Owners and staff</p>
          </div>
          <div className="rounded-2xl border border-[#eee6df] bg-white p-4 sm:p-5">
            <p className="text-sm text-[#81766e]">Active accounts</p>
            <p className="mt-2 text-2xl font-semibold">{activeCount}</p>
            <p className="mt-1 text-xs text-[#a0968f]">Currently enabled</p>
          </div>
          <div className="rounded-2xl border border-[#eee6df] bg-white p-4 sm:p-5">
            <p className="text-sm text-[#81766e]">Shop team</p>
            <p className="mt-2 text-2xl font-semibold">{teamCount}</p>
            <p className="mt-1 text-xs text-[#a0968f]">Owners and staff</p>
          </div>
        </div>

        <div className="mb-5 rounded-2xl border border-[#eee6df] bg-white p-3 sm:p-4">
          <label className="relative block">
            <span className="sr-only">Search accounts</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-[#a0968f]"
            >
              ⌕
            </span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              placeholder="Search by name or username..."
              className="h-11 w-full rounded-xl border border-[#eee6df] bg-[#faf8f5] pl-10 pr-4 text-sm outline-none transition placeholder:text-[#aaa099] focus:border-[#c89b79] focus:ring-2 focus:ring-custombrown/10"
            />
          </label>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Filter by account role">
            {roles.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setActiveRole(role)}
                aria-pressed={activeRole === role}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${
                  activeRole === role
                    ? "bg-secondary text-white"
                    : "bg-[#f5f1ed] text-[#81766e] hover:bg-[#eee6df]"
                }`}
              >
                {role === "All accounts" ? role : roleLabels[role]}
                {role === "All accounts" && (
                  <span className="ml-1.5 opacity-70">{accounts.length}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold">Listed accounts</h2>
          <p className="text-xs text-[#968b82]">
            Showing {filteredAccounts.length} of {accounts.length}
          </p>
        </div>

        {filteredAccounts.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filteredAccounts.map((account) => (
              <article
                key={account.id}
                className={`rounded-2xl border bg-white p-4 transition sm:p-5 ${
                  account.active
                    ? "border-[#eee6df]"
                    : "border-[#e8e2dd] opacity-75"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    aria-hidden="true"
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br font-heading text-sm font-semibold text-white shadow-sm ${avatarStyles[account.role]}`}
                  >
                    {getInitials(account.name)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate font-semibold">{account.name}</h3>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${roleStyles[account.role]}`}
                      >
                        {roleLabels[account.role]}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-sm text-[#81766e]">
                      @{account.username}
                    </p>
                    <p className="mt-2 text-xs text-[#a0968f]">
                      Joined {account.joinedAt}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#f1ece7] pt-3">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={account.active}
                    aria-label={`${account.active ? "Disable" : "Enable"} ${account.name}'s account`}
                    onClick={() => toggleAccountStatus(account.id)}
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#746960]"
                  >
                    <span
                      className={`relative h-5 w-9 rounded-full transition ${
                        account.active ? "bg-[#6b8b65]" : "bg-[#c9c1bb]"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition ${
                          account.active ? "left-4" : "left-0.5"
                        }`}
                      />
                    </span>
                    {account.active ? "Active" : "Disabled"}
                  </button>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => openEditDialog(account)}
                      className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#746960] transition hover:bg-[#f5f1ed] hover:text-secondary"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDialog({ type: "delete", account })}
                      className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#a15f52] transition hover:bg-[#fbefed]"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#dfd4ca] bg-white px-5 py-14 text-center">
            <span aria-hidden="true" className="text-4xl">👤</span>
            <h3 className="mt-3 font-semibold">No accounts found</h3>
            <p className="mt-1 text-sm text-[#81766e]">
              Try a different search or role, or add a new account.
            </p>
            <button
              type="button"
              onClick={openCreateDialog}
              className="mt-4 text-sm font-semibold text-custombrown hover:underline"
            >
              Add your first account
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
              aria-labelledby="account-dialog-title"
              className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl sm:p-7"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-custombrown">
                    Account details
                  </p>
                  <h2
                    id="account-dialog-title"
                    className="mt-1 font-heading text-2xl font-semibold"
                  >
                    {dialog.accountId === undefined
                      ? "Add account"
                      : "Edit account"}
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
              <form onSubmit={saveAccount} className="space-y-4">
                <label className="block text-sm font-medium">
                  Full Name
                  <input
                    required
                    maxLength={80}
                    value={form.name}
                    onChange={(event) =>
                      setForm({ ...form, name: event.currentTarget.value })
                    }
                    placeholder="e.g. Alex Morgan"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#e8e0d9] px-3 text-sm outline-none focus:border-[#c89b79] focus:ring-2 focus:ring-custombrown/10"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Username
                  <input
                    required
                    maxLength={40}
                    pattern="[^\s]+"
                    value={form.username}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        username: event.currentTarget.value.replace(/\s/g, ""),
                      })
                    }
                    title="Username cannot contain spaces."
                    autoComplete="username"
                    placeholder="e.g. alex.morgan"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#e8e0d9] px-3 text-sm outline-none focus:border-[#c89b79] focus:ring-2 focus:ring-custombrown/10"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Password
                  <span className="relative mt-1.5 block">
                    <input
                      required={dialog.accountId === undefined}
                      type={showPassword ? "text" : "password"}
                      minLength={8}
                      autoComplete="new-password"
                      value={form.password}
                      onChange={(event) =>
                        setForm({ ...form, password: event.currentTarget.value })
                      }
                      placeholder={
                        dialog.accountId === undefined
                          ? "At least 8 characters"
                          : "Leave blank to keep current password"
                      }
                      className="h-11 w-full rounded-xl border border-[#e8e0d9] px-3 pr-12 text-sm outline-none focus:border-[#c89b79] focus:ring-2 focus:ring-custombrown/10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((visible) => !visible)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      aria-pressed={showPassword}
                      className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-xl text-[#81766e] hover:text-secondary focus-visible:outline-2 focus-visible:outline-custombrown"
                    >
                      {showPassword ? (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          className="h-5 w-5"
                        >
                          <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8" />
                          <path d="M9.9 5.2A10.7 10.7 0 0112 5c5.5 0 9 7 9 7a14.8 14.8 0 01-3.1 3.8M6.2 6.2C3.9 7.7 2 12 2 12s3.5 7 10 7a10.5 10.5 0 004.1-.8" />
                        </svg>
                      ) : (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          className="h-5 w-5"
                        >
                          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </span>
                </label>
                <label className="block text-sm font-medium">
                  Account role
                  <select
                    value={form.role}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        role: event.currentTarget.value as AccountRole,
                      })
                    }
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#e8e0d9] bg-white px-3 text-sm outline-none focus:border-[#c89b79] focus:ring-2 focus:ring-custombrown/10"
                  >
                    {(["owner", "staff"] as const).map((role) => (
                      <option key={role} value={role}>
                        {roleLabels[role]}
                      </option>
                    ))}
                  </select>
                </label>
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
                    {dialog.accountId === undefined
                      ? "Add account"
                      : "Save changes"}
                  </button>
                </div>
              </form>
            </section>
          ) : (
            <section
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-account-dialog-title"
              className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#fbefed] text-xl text-[#a15f52]">
                !
              </div>
              <h2
                id="delete-account-dialog-title"
                className="font-heading text-xl font-semibold"
              >
                Delete this account?
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#81766e]">
                <span className="font-semibold text-secondary">
                  {dialog.account.name}
                </span>{" "}
                will be removed from the account list. This can’t be undone.
              </p>
              <div className="mt-6 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDialog(null)}
                  className="h-10 rounded-xl border border-[#e8e0d9] px-4 text-sm font-semibold text-[#746960] hover:bg-[#faf8f5]"
                >
                  Keep account
                </button>
                <button
                  type="button"
                  onClick={deleteAccount}
                  className="h-10 rounded-xl bg-[#a15f52] px-4 text-sm font-semibold text-white hover:bg-[#884c41]"
                >
                  Delete account
                </button>
              </div>
            </section>
          )}
        </div>
      )}
    </section>
  );
}
