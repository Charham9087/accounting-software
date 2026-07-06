"use client";

import Head from "next/head";
import Link from "next/link";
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
    <>
      <Head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1"
        />
      </Head>

      <div className="bg-slate-50/50 text-slate-900 font-sans antialiased min-h-screen w-full">
        {/* Main Content Workspace */}
        <main className="p-8 max-w-7xl mx-auto flex-1">
          
          {/* Executive Page Header */}
          <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-1.5">
                Financial Ledgers
              </h2>
              <p className="text-sm text-slate-500">
                Comprehensive view of bank balances, business ledger, and outstanding payments.
              </p>
            </div>

            {/* Quick Actions Bar */}
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <Link href="/financialLedgersSection/new-sales-entry" className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm rounded-lg shadow-sm transition-all duration-150"><span className="material-symbols-outlined text-[18px]">add</span>New Entry</Link>

              <Link href="/financialLedgersSection/export-statement" className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium text-sm rounded-lg shadow-sm transition-all duration-150"><span className="material-symbols-outlined text-[18px]">download</span>Export Statement</Link>

              <div className="relative w-full sm:w-auto min-w-[150px]">
                <select
                  value={selectedTimeframe}
                  onChange={(e) => setSelectedTimeframe(e.target.value)}
                  className="w-full appearance-none bg-white border border-slate-200 text-slate-700 font-medium text-sm rounded-lg pl-3 pr-10 py-2.5 shadow-sm outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400/20 transition-all"
                >
                  <option>Current Month</option>
                  <option>Last 30 Days</option>
                  <option>Q3 2023</option>
                  <option>YTD 2023</option>
                </select>
                <span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-[20px]">
                  arrow_drop_down
                </span>
              </div>
            </div>
          </div>

          {/* Master Information Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Account Allocation & Bank Balances */}
            <div className="bg-white border border-slate-200/80 rounded-xl p-6 flex flex-col gap-5 md:col-span-6 shadow-sm">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-slate-50 border border-slate-100 rounded-lg text-slate-600 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">
                      account_balance_wallet
                    </span>
                  </div>
                  <h3 className="font-semibold text-slate-900 text-base">
                    Bank Balances
                  </h3>
                </div>

                <Link href="/financialLedgersSection/add-bank" className="flex items-center gap-1 px-3 py-1.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium rounded-lg text-xs transition-colors duration-150"><span className="material-symbols-outlined text-[16px]">add</span>Add Bank</Link>
              </div>

              {/* Aggregated Pool Data */}
              <div className="p-5 bg-slate-600 text-white rounded-xl shadow-inner relative overflow-hidden">
                <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-5 pointer-events-none">
                  <span className="material-symbols-outlined text-[120px]">payments</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                  Total Liquidity
                </span>
                <div className="text-2xl font-bold tracking-tight font-mono">
                  $1,695,600.00
                </div>
              </div>

              {/* Dynamic Ledger Subsections */}
              <div className="space-y-3">
                {banks.map((bank) => (
                  <div
                    key={bank.id}
                    className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm hover:border-slate-200 transition-colors duration-150"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-sm text-slate-700">
                        {bank.name}
                      </span>

                      {bank.verified ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-100">
                          <span className="material-symbols-outlined text-[13px] fill-current">
                            verified
                          </span>
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center text-[11px] font-medium bg-slate-50 text-slate-400 px-2 py-0.5 rounded-full border border-slate-100">
                          Unverified
                        </span>
                      )}
                    </div>

                    <div className="text-xl font-bold tracking-tight font-mono text-slate-900 mt-2">
                      {bank.balance}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cyclical Performance Summary Container */}
            <div className="bg-white border border-slate-200/80 rounded-xl overflow-hidden md:col-span-6 shadow-sm flex flex-col">
              <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-white">
                <h3 className="font-semibold text-slate-900 text-base">
                  Monthly Financial Summary
                </h3>
                <span className="text-[11px] font-bold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md uppercase tracking-wider">
                  Nov 2023
                </span>
              </div>

              {/* Inflow vs Outflow Metric Panels */}
              <div className="p-6 grid sm:grid-cols-2 gap-6 border-b border-slate-100/80">
                <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                    Total Income
                  </span>
                  <div className="text-emerald-600 text-xl font-bold tracking-tight font-mono">
                    $842,500.00
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-emerald-600">
                    <span className="material-symbols-outlined text-[14px]">
                      trending_up
                    </span>
                    <span>+4.2%</span>
                    <span className="text-slate-400 font-normal ml-0.5">vs last month</span>
                  </div>
                </div>

                <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                    Total Expenses
                  </span>
                  <div className="text-red-500 text-xl font-bold tracking-tight font-mono">
                    $610,200.00
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-red-500">
                    <span className="material-symbols-outlined text-[14px]">
                      trending_down
                    </span>
                    <span>-1.5%</span>
                    <span className="text-slate-400 font-normal ml-0.5">vs last month</span>
                  </div>
                </div>
              </div>

              {/* Primary Derived Calculation Display */}
              <div className="p-6 mt-auto">
                <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-5 flex items-center justify-center text-center relative overflow-hidden">
                  <div>
                    <span className="text-xs font-medium text-slate-500 block mb-1">
                      Net Cash Flow
                    </span>
                    <span className="text-2xl font-bold tracking-tight font-mono text-slate-900">
                      $232,300.00
                    </span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </main>
      </div>
    </>
  );
}