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

      <div className="min-h-screen bg-gray-100">

        <main className="p-6">

          {/* Title */}
          <div className="flex justify-between items-center mb-8">

            <div>
              <h1 className="text-3xl font-bold">
                Other Ledgers
              </h1>

              <p className="text-gray-500 mt-1">
                Manage secondary accounts,
                expenses and liabilities
              </p>
            </div>

            <button className="bg-black text-white px-5 py-3 rounded-lg flex items-center gap-2">
              <span className="material-symbols-outlined">
                add
              </span>

              New Ledger
            </button>

          </div>

          {/* Metrics */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">

            {metrics.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl p-6 shadow"
              >

                <div className="flex justify-between mb-4">

                  <p className="text-gray-500">
                    {item.title}
                  </p>

                  <span className="material-symbols-outlined">
                    {item.icon}
                  </span>

                </div>

                <h2
                  className={`text-2xl font-bold ${
                    item.error
                      ? "text-red-500"
                      : ""
                  }`}
                >
                  {item.value}
                </h2>

                <p className="text-gray-500 text-sm mt-2">
                  {item.subtitle}
                </p>

              </div>
            ))}

          </div>

          {/* Ledger Table */}
          <div className="bg-white rounded-xl shadow overflow-hidden">

            <div className="p-5 border-b flex justify-between">

              <h2 className="font-bold">
                Active Ledgers
              </h2>

              <div className="flex gap-2">

                <button>
                  <span className="material-symbols-outlined">
                    filter_list
                  </span>
                </button>

                <button>
                  <span className="material-symbols-outlined">
                    download
                  </span>
                </button>

              </div>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-gray-50">

                  <tr>
                    <th className="p-4 text-left">
                      Ledger Name
                    </th>

                    <th>Category</th>
                    <th>Balance</th>
                    <th>Last Entry</th>
                    <th>Action</th>
                  </tr>

                </thead>

                <tbody>

                  {ledgers.map((ledger) => (
                    <tr
                      key={ledger.id}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="p-4">
                        {ledger.name}
                      </td>

                      <td>{ledger.category}</td>
                      <td>{ledger.balance}</td>
                      <td>{ledger.lastEntry}</td>

                      <td>
                        <button className="text-blue-500 hover:underline">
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