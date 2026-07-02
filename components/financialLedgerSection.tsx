"use client";

import React, { useState } from "react";

export default function FinancialLedgers() {
  const [banks] = useState([
    {
      id: "hbl",
      name: "Habib Bank",
      balance: "$1,245,600.00",
      verified: true,
    },
    {
      id: "meezan",
      name: "Meezan Bank",
      balance: "$450,000.00",
      verified: false,
    },
  ]);

  const [selectedTimeframe, setSelectedTimeframe] =
    useState("Current Month");

  return (
    <div className="bg-surface text-on-surface min-h-screen w-full">

      {/* Main Content */}
      <main className="p-8 bg-background flex-1">

        {/* Page Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">

          <div>
            <h2 className="text-3xl font-bold text-primary mb-1">
              Financial Ledgers
            </h2>

            <p className="text-on-surface-variant">
              Comprehensive view of bank balances,
              business ledger, and outstanding payments.
            </p>
          </div>

          <div className="flex items-center gap-3">

            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded hover:opacity-90">
              <span className="material-symbols-outlined text-[18px]">
                add
              </span>

              New Sales Entry
            </button>

            <button className="flex items-center gap-2 px-4 py-2 border rounded">
              <span className="material-symbols-outlined text-[18px]">
                download
              </span>

              Export Statement
            </button>

            <div className="relative">

              <select
                value={selectedTimeframe}
                onChange={(e) =>
                  setSelectedTimeframe(e.target.value)
                }
                className="appearance-none border rounded pl-4 pr-10 py-2"
              >
                <option>Current Month</option>
                <option>Last 30 Days</option>
                <option>Q3 2023</option>
                <option>YTD 2023</option>
              </select>

              <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                arrow_drop_down
              </span>

            </div>

          </div>

        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* Bank Balances */}
          <div className="bg-white border rounded-lg p-6 flex flex-col gap-4 md:col-span-6">

            <div className="flex justify-between items-center">

              <div className="flex items-center gap-2">

                <h3 className="font-bold text-xl">
                  Bank Balances
                </h3>

                <span className="material-symbols-outlined">
                  account_balance_wallet
                </span>

              </div>

              <button
                className="flex items-center gap-1 px-3 py-2 bg-primary text-on-primary rounded hover:opacity-90 text-sm"
              >
                <span className="material-symbols-outlined text-[18px]">
                  add
                </span>

                Add Bank
              </button>

            </div>

            {/* Total Liquidity */}
            <div className="p-4 bg-gray-100 rounded">

              <span className="uppercase text-sm block mb-2">
                Total Liquidity
              </span>

              <div className="text-2xl font-bold">
                $1,695,600.00
              </div>

            </div>

            {/* Bank List */}
            {banks.map((bank) => (
              <div
                key={bank.id}
                className="p-4 border rounded"
              >
                <div className="flex justify-between">

                  <span className="font-medium">
                    {bank.name}
                  </span>

                  {bank.verified && (
                    <span className="material-symbols-outlined text-green-500">
                      verified
                    </span>
                  )}

                </div>

                <div className="text-xl font-bold mt-2">
                  {bank.balance}
                </div>

              </div>
            ))}

          </div>

          {/* Monthly Summary */}
          <div className="bg-white border rounded-lg overflow-hidden md:col-span-6">

            <div className="p-6 border-b flex justify-between">

              <h3 className="font-bold text-xl">
                Monthly Financial Summary
              </h3>

              <span className="bg-gray-100 px-2 py-1 rounded">
                Nov 2023
              </span>

            </div>

            <div className="p-6 grid sm:grid-cols-2 gap-6">

              <div>

                <span className="uppercase text-sm block mb-1">
                  Total Income
                </span>

                <div className="text-green-600 text-2xl font-bold">
                  $842,500.00
                </div>

                <div className="flex items-center gap-1 mt-2 text-sm">

                  <span className="material-symbols-outlined text-[16px]">
                    trending_up
                  </span>

                  +4.2% vs last month

                </div>

              </div>

              <div>

                <span className="uppercase text-sm block mb-1">
                  Total Expenses
                </span>

                <div className="text-red-500 text-2xl font-bold">
                  $610,200.00
                </div>

                <div className="flex items-center gap-1 mt-2 text-sm">

                  <span className="material-symbols-outlined text-[16px]">
                    trending_down
                  </span>

                  -1.5% vs last month

                </div>

              </div>

            </div>

            <div className="p-6">

              <div className="bg-gray-100 rounded h-40 flex items-center justify-center">

                <div className="text-center">

                  <span className="block">
                    Net Cash Flow
                  </span>

                  <span className="text-3xl font-bold">
                    $232,300.00
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}