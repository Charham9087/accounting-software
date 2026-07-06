"use client";

import Head from "next/head";
import React, { useState } from "react";

export default function OtherLedgersDashboard() {
  const metrics = [
    {
      id: "opex",
      title: "Operating Expenses",
      value: "$142,500.00",
      subtitle: "Current Period",
      icon: "account_balance_wallet",
      error: false,
    },
    {
      id: "fuel",
      title: "Fuel Logs",
      value: "12,450 L",
      subtitle: "Total Volume Logged",
      icon: "local_gas_station",
      error: false,
    },
    {
      id: "tax",
      title: "Tax Liabilities",
      value: "$34,210.50",
      subtitle: "Pending Remittance",
      icon: "receipt_long",
      error: true,
    },
  ];

  const [ledgers] = useState([
    {
      id: 1,
      name: "Office Rent",
      category: "Operating Expense",
      balance: "$12,000.00",
      lastEntry: "Oct 01, 2023",
    },
    {
      id: 2,
      name: "Staff Salaries",
      category: "Payroll",
      balance: "$85,400.00",
      lastEntry: "Sep 28, 2023",
    },
    {
      id: 3,
      name: "Utility Bills",
      category: "Operating Expense",
      balance: "$3,250.75",
      lastEntry: "Oct 05, 2023",
    },
    {
      id: 4,
      name: "Vehicle Insurance",
      category: "Liability",
      balance: "$24,000.00",
      lastEntry: "Jan 15, 2023",
    },
    {
      id: 5,
      name: "Maintenance Supplies",
      category: "Inventory",
      balance: "$8,920.30",
      lastEntry: "Oct 10, 2023",
    },
  ]);

  return (
    <>
      <Head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1"
        />
      </Head>

      <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans antialiased">
        <main className="p-8">

          {/* Title Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                Other Ledgers
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Manage secondary accounts, expenses and liabilities
              </p>
            </div>

            <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3">
              <button
                type="button"
                className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all duration-150"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  add
                </span>
                New Ledger
              </button>

              <button
                type="button"
                className="w-full sm:w-auto bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 font-medium text-sm px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all duration-150"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  edit_note
                </span>
                New Entry
              </button>
            </div>
          </div>

          {/* Metrics Row */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {metrics.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between"
              >
                <div className="flex justify-between items-start mb-4">
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                    {item.title}
                  </p>
                  <span className="material-symbols-outlined text-slate-400 text-[20px]">
                    {item.icon}
                  </span>
                </div>

                <div>
                  <h2
                    className={`text-2xl font-bold tracking-tight ${item.error ? "text-rose-600" : "text-slate-900"
                      }`}
                  >
                    {item.value}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1.5 font-medium">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Ledger Core Data Table */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">

            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-white">
              <h2 className="font-semibold text-slate-900 text-base">
                Active Ledgers
              </h2>

              <div className="flex gap-2">
                <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-500 transition-colors duration-150 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">
                    filter_list
                  </span>
                </button>

                <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-500 transition-colors duration-150 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">
                    download
                  </span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                  <tr>
                    <th className="p-4 font-semibold text-slate-600">Ledger Name</th>
                    <th className="p-4 font-semibold text-slate-600">Category</th>
                    <th className="p-4 font-semibold text-slate-600 text-right">Balance</th>
                    <th className="p-4 font-semibold text-slate-600 text-center">Last Entry</th>
                    <th className="p-4 font-semibold text-slate-600 text-right">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 text-sm">
                  {ledgers.map((ledger) => (
                    <tr
                      key={ledger.id}
                      className="hover:bg-slate-50/60 transition-colors duration-150"
                    >
                      <td className="p-4 font-medium text-slate-900">
                        {ledger.name}
                      </td>

                      <td className="p-4 text-slate-600">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                          {ledger.category}
                        </span>
                      </td>

                      <td className="p-4 text-right font-mono text-slate-700 font-medium">
                        {ledger.balance}
                      </td>

                      <td className="p-4 text-center font-mono text-slate-500 text-xs">
                        {ledger.lastEntry}
                      </td>

                      <td className="p-4 text-right">
                        <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </main>
      </div>
    </>
  );
}