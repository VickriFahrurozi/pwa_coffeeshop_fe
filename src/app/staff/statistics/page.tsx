"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Category = "Coffee" | "Non-coffee" | "Pastries";

type Product = {
  name: string;
  category: Category;
  price: number;
};

type DailySales = {
  date: string;
  sales: number;
  units: number[];
};

const products: Product[] = [
  { name: "Caramel Cloud Latte", category: "Coffee", price: 42000 },
  { name: "Classic Cappuccino", category: "Coffee", price: 36000 },
  { name: "Matcha Coconut", category: "Non-coffee", price: 40000 },
  { name: "Butter Croissant", category: "Pastries", price: 28000 },
  { name: "Chocolate Brownie", category: "Pastries", price: 32000 },
];

const dailyUnitSales: number[][] = [
  [10, 7, 5, 8, 5],
  [12, 8, 6, 9, 6],
  [8, 6, 4, 7, 3],
  [14, 10, 7, 10, 7],
  [11, 8, 6, 8, 5],
  [16, 11, 8, 12, 8],
  [13, 9, 6, 10, 6],
  [9, 7, 5, 7, 4],
  [18, 13, 9, 14, 9],
  [15, 10, 7, 11, 7],
  [12, 8, 6, 9, 5],
  [20, 14, 10, 15, 10],
  [17, 12, 8, 12, 8],
  [14, 10, 7, 10, 7],
  [22, 16, 11, 17, 12],
];

const dailySalesData: DailySales[] = dailyUnitSales.map((units, index) => {
  const date = `2026-12-${String(index + 1).padStart(2, "0")}`;
  const sales = products.reduce(
    (total, product, productIndex) =>
      total + product.price * (units[productIndex] ?? 0),
    0,
  );
  return { date, sales, units };
});

const categories: Category[] = ["Coffee", "Non-coffee", "Pastries"];
const categoryColors: Record<Category, string> = {
  Coffee: "#a86f45",
  "Non-coffee": "#9da982",
  Pastries: "#d7ad84",
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

const formatCompactCurrency = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);

const formatShortDate = (value: string) =>
  new Intl.DateTimeFormat("en", { day: "numeric", month: "short" }).format(
    new Date(`${value}T00:00:00`),
  );

const ChartEmptyState = () => (
  <div className="flex h-[280px] items-center justify-center rounded-xl bg-[#faf8f5] text-center text-sm text-[#81766e]">
    No sales found for this date range.
  </div>
);

export default function StatisticsPage() {
  const [dateFrom, setDateFrom] = useState(dailySalesData[0].date);
  const [dateTo, setDateTo] = useState(
    dailySalesData[dailySalesData.length - 1].date,
  );

  const selectedSales = useMemo(
    () =>
      dailySalesData.filter(
        (day) => day.date >= dateFrom && day.date <= dateTo,
      ),
    [dateFrom, dateTo],
  );

  const totalSales = selectedSales.reduce((total, day) => total + day.sales, 0);

  const bestSellingProducts = useMemo(
    () =>
      products
        .map((product, productIndex) => ({
          name: product.name,
          units: selectedSales.reduce(
            (total, day) => total + (day.units[productIndex] ?? 0),
            0,
          ),
        }))
        .sort((first, second) => second.units - first.units),
    [selectedSales],
  );

  const categorySales = useMemo(
    () =>
      categories.map((category) => ({
        category,
        sales: selectedSales.reduce(
          (total, day) =>
            total +
            products.reduce(
              (categoryTotal, product, productIndex) =>
                product.category === category
                  ? categoryTotal +
                    product.price * (day.units[productIndex] ?? 0)
                  : categoryTotal,
              0,
            ),
          0,
        ),
      })),
    [selectedSales],
  );

  const totalUnits = selectedSales.reduce(
    (total, day) =>
      total + day.units.reduce((dayTotal, quantity) => dayTotal + quantity, 0),
    0,
  );

  return (
    <main className="min-h-[calc(100dvh-5rem)] bg-main px-4 py-8 text-secondary sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.18em] text-custombrown">
              STAFF / INSIGHTS
            </p>
            <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Sales statistics
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#81766e]">
              Track sales trends, discover best sellers, and see how each
              category contributes.
            </p>
          </div>

          <div className="flex flex-wrap items-end gap-3 rounded-2xl border border-[#eee6df] bg-white p-3 sm:p-4">
            <label className="text-xs font-semibold text-[#81766e]">
              From
              <input
                type="date"
                min={dailySalesData[0].date}
                max={dailySalesData[dailySalesData.length - 1].date}
                value={dateFrom}
                onChange={(event) => setDateFrom(event.currentTarget.value)}
                className="mt-1.5 block h-10 rounded-lg border border-[#e8e0d9] bg-[#faf8f5] px-2.5 text-sm text-secondary outline-none focus:border-[#c89b79] focus:ring-2 focus:ring-custombrown/10"
              />
            </label>
            <label className="text-xs font-semibold text-[#81766e]">
              To
              <input
                type="date"
                min={dailySalesData[0].date}
                max={dailySalesData[dailySalesData.length - 1].date}
                value={dateTo}
                onChange={(event) => setDateTo(event.currentTarget.value)}
                className="mt-1.5 block h-10 rounded-lg border border-[#e8e0d9] bg-[#faf8f5] px-2.5 text-sm text-secondary outline-none focus:border-[#c89b79] focus:ring-2 focus:ring-custombrown/10"
              />
            </label>
          </div>
        </header>

        <section
          aria-label="Sales summary"
          className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          <article className="rounded-2xl border border-[#eee6df] bg-white p-4 sm:p-5">
            <p className="text-sm text-[#81766e]">Sales in period</p>
            <p className="mt-2 font-heading text-2xl font-semibold text-custombrown">
              {formatCurrency(totalSales)}
            </p>
          </article>
          <article className="rounded-2xl border border-[#eee6df] bg-white p-4 sm:p-5">
            <p className="text-sm text-[#81766e]">Products sold</p>
            <p className="mt-2 font-heading text-2xl font-semibold">
              {totalUnits.toLocaleString("id-ID")}
            </p>
          </article>
          <article className="rounded-2xl border border-[#eee6df] bg-white p-4 sm:p-5">
            <p className="text-sm text-[#81766e]">Days included</p>
            <p className="mt-2 font-heading text-2xl font-semibold">
              {selectedSales.length}
            </p>
          </article>
        </section>

        <section className="mb-5 rounded-2xl border border-[#eee6df] bg-white p-4 sm:p-6">
          <div className="mb-5">
            <h2 className="font-heading text-lg font-semibold">
              Sales over time
            </h2>
            <p className="mt-1 text-xs text-[#81766e]">
              Daily sales for the selected date range
            </p>
          </div>
          {selectedSales.length > 0 ? (
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={selectedSales}
                  margin={{ top: 8, right: 12, left: 8, bottom: 4 }}
                >
                  <CartesianGrid
                    stroke="#eee6df"
                    strokeDasharray="4 4"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="date"
                    tickFormatter={formatShortDate}
                    tick={{ fill: "#81766e", fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    minTickGap={24}
                  />
                  <YAxis
                    tickFormatter={(value: number) =>
                      formatCompactCurrency(value)
                    }
                    tick={{ fill: "#81766e", fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    width={68}
                  />
                  <Tooltip
                    labelFormatter={(label) => formatShortDate(String(label))}
                    formatter={(value) =>
                      formatCurrency(Number(value ?? 0))
                    }
                    contentStyle={{
                      border: "1px solid #eee6df",
                      borderRadius: "12px",
                      boxShadow: "0 8px 24px rgba(53,39,31,0.08)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="sales"
                    name="Sales"
                    stroke="#a86f45"
                    strokeWidth={3}
                    dot={{ r: 3, fill: "#a86f45", strokeWidth: 0 }}
                    activeDot={{ r: 5, fill: "#8f5b36" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <ChartEmptyState />
          )}
        </section>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <section className="rounded-2xl border border-[#eee6df] bg-white p-4 sm:p-6">
            <div className="mb-5">
              <h2 className="font-heading text-lg font-semibold">
                Best-selling products
              </h2>
              <p className="mt-1 text-xs text-[#81766e]">
                Units sold in the selected date range
              </p>
            </div>
            {selectedSales.length > 0 ? (
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={bestSellingProducts}
                    layout="vertical"
                    margin={{ top: 4, right: 14, left: 4, bottom: 4 }}
                  >
                    <CartesianGrid
                      stroke="#eee6df"
                      strokeDasharray="4 4"
                      horizontal={false}
                    />
                    <XAxis
                      type="number"
                      allowDecimals={false}
                      tick={{ fill: "#81766e", fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={128}
                      tick={{ fill: "#6d5e53", fontSize: 10 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      formatter={(value) => [
                        `${Number(value ?? 0).toLocaleString("id-ID")} units`,
                        "Sold",
                      ]}
                      contentStyle={{
                        border: "1px solid #eee6df",
                        borderRadius: "12px",
                        boxShadow: "0 8px 24px rgba(53,39,31,0.08)",
                      }}
                    />
                    <Bar
                      dataKey="units"
                      name="Units sold"
                      fill="#a86f45"
                      radius={[0, 7, 7, 0]}
                      barSize={24}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <ChartEmptyState />
            )}
          </section>

          <section className="rounded-2xl border border-[#eee6df] bg-white p-4 sm:p-6">
            <div className="mb-5">
              <h2 className="font-heading text-lg font-semibold">
                Sales by category
              </h2>
              <p className="mt-1 text-xs text-[#81766e]">
                Revenue share for the selected date range
              </p>
            </div>
            {totalSales > 0 ? (
              <>
                <div className="relative h-[230px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categorySales}
                        dataKey="sales"
                        nameKey="category"
                        innerRadius="58%"
                        outerRadius="82%"
                        paddingAngle={4}
                        stroke="none"
                      >
                        {categorySales.map((entry) => (
                          <Cell
                            key={entry.category}
                            fill={categoryColors[entry.category]}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value) =>
                          formatCurrency(Number(value ?? 0))
                        }
                        contentStyle={{
                          border: "1px solid #eee6df",
                          borderRadius: "12px",
                          boxShadow: "0 8px 24px rgba(53,39,31,0.08)",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[10px] text-[#81766e]">
                      Total sales
                    </span>
                    <span className="mt-1 font-heading text-sm font-semibold text-secondary">
                      {formatCompactCurrency(totalSales)}
                    </span>
                  </div>
                </div>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {categorySales.map((entry) => (
                    <li
                      key={entry.category}
                      className="flex items-center gap-2 text-xs"
                    >
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: categoryColors[entry.category] }}
                      />
                      <span className="min-w-0 truncate text-[#746960]">
                        {entry.category}
                      </span>
                      <span className="ml-auto font-semibold">
                        {totalSales > 0
                          ? `${Math.round((entry.sales / totalSales) * 100)}%`
                          : "0%"}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <ChartEmptyState />
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
