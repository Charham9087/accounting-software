"use client";

import Head from "next/head";
import React from "react";

export default function PurchaseDashboard() {
  const purchaseDeals = [
    {
      id: "PD-4092",
      date: "Oct 24, 2023",
      supplier: "Titan Mfg Inc.",
      volume: "18,000 L",
      amount: "$12,500",
    },
    {
      id: "PD-4091",
      date: "Oct 23, 2023",
      supplier: "Oasis Energy Fleet",
      volume: "22,000 L",
      amount: "$15,200",
    },
    {
      id: "PD-4088",
      date: "Oct 21, 2023",
      supplier: "Delta Gas Suppliers",
      volume: "36,000 L",
      amount: "$24,800",
    },
    {
      id: "PD-4085",
      date: "Oct 19, 2023",
      supplier: "Apex Logistics",
      volume: "18,000 L",
      amount: "$12,100",
    },
  ];

  const arrivals = [
    {
      id: "T-882",
      time: "08:30 AM",
      supplier: "Titan Mfg Inc.",
    },
    {
      id: "T-883",
      time: "11:45 AM",
      supplier: "Titan Mfg Inc.",
    },
    {
      id: "O-104",
      time: "02:15 PM (Est)",
      supplier: "Oasis Energy Fleet",
    },
  ];

  return (
    <>
      <Head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1"
        />
      </Head>

      <div className="min-h-screen bg-gray-100">

        {/* Header */}

        <header className="bg-white border-b px-6 py-4 flex justify-between items-center sticky top-0 z-50">

          <div className="relative hidden md:block w-80">

            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              search
            </span>

            <input
              type="text"
              placeholder="Search suppliers..."
              className="w-full border rounded-lg pl-10 pr-4 py-2"
            />

          </div>

          <div className="flex items-center gap-4">

            <button>
              <span className="material-symbols-outlined">
                notifications
              </span>
            </button>

            <button>
              <span className="material-symbols-outlined">
                settings
              </span>
            </button>

            <img
              src="https://i.pravatar.cc/40"
              className="w-10 h-10 rounded-full"
              alt=""
            />

          </div>

        </header>

        {/* Main */}

        <main className="p-6 max-w-7xl mx-auto">

          {/* Title */}

          <div className="flex justify-between items-center mb-8">

            <div>
              <h1 className="text-3xl font-bold">
                Purchase Dashboard
              </h1>

              <p className="text-gray-500 mt-2">
                Manage suppliers, deliveries,
                and purchase activity
              </p>
            </div>

            <button className="bg-black text-white px-5 py-3 rounded-lg flex items-center gap-2">

              <span className="material-symbols-outlined">
                post_add
              </span>

              New Purchase

            </button>

          </div>

          {/* Metrics */}

          <div className="grid md:grid-cols-3 gap-6 mb-8">

            <div className="bg-white rounded-xl p-6 shadow">

              <div className="flex justify-between mb-4">

                <p className="text-gray-500">
                  Total Purchases
                </p>

                <span className="material-symbols-outlined">
                  payments
                </span>

              </div>

              <h2 className="text-3xl font-bold">
                120.76 MT
              </h2>

              <p className="text-green-600 mt-2">
                ↑ 8.5%
              </p>

            </div>

            <div className="bg-white rounded-xl p-6 shadow">

              <div className="flex justify-between mb-4">

                <p className="text-gray-500">
                  Pending Delivery
                </p>

                <span className="material-symbols-outlined">
                  local_shipping
                </span>

              </div>

              <h2 className="text-3xl font-bold">
                520 MT
              </h2>

            </div>

            <div className="bg-white rounded-xl p-6 shadow">

              <div className="flex justify-between mb-4">

                <p className="text-gray-500">
                  Active Suppliers
                </p>

                <span className="material-symbols-outlined">
                  store
                </span>

              </div>

              <h2 className="text-3xl font-bold">
                15
              </h2>

              <p className="text-gray-500">
                Partners
              </p>

            </div>

          </div>

          {/* Main Grid */}

          <div className="grid lg:grid-cols-3 gap-6">

            {/* Purchase Table */}

            <div className="lg:col-span-2 bg-white rounded-xl shadow overflow-hidden">

              <div className="p-5 border-b flex justify-between">

                <h3 className="font-bold">
                  Completed Purchase Deals
                </h3>

                <a
                  href="#"
                  className="text-blue-500"
                >
                  View Ledger
                </a>

              </div>

              <table className="w-full">

                <thead className="bg-gray-100">

                  <tr>
                    <th className="p-4 text-left">
                      Deal
                    </th>

                    <th>Date</th>
                    <th>Supplier</th>
                    <th>Volume</th>
                    <th>Amount</th>
                  </tr>

                </thead>

                <tbody>

                  {purchaseDeals.map((deal) => (
                    <tr
                      key={deal.id}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="p-4">
                        {deal.id}
                      </td>

                      <td>{deal.date}</td>
                      <td>{deal.supplier}</td>
                      <td>{deal.volume}</td>
                      <td>{deal.amount}</td>
                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

            {/* Arrivals */}

            <div className="bg-white rounded-xl shadow">

              <div className="p-5 border-b">

                <h3 className="font-bold">
                  Arrivals Today
                </h3>

              </div>

              <div className="p-5 space-y-4">

                {arrivals.map((arrival) => (
                  <div
                    key={arrival.id}
                    className="border rounded-lg p-4"
                  >
                    <div className="flex justify-between">

                      <div className="flex gap-2">

                        <span className="material-symbols-outlined">
                          local_shipping
                        </span>

                        <div>

                          <h4 className="font-semibold">
                            {arrival.id}
                          </h4>

                          <p className="text-sm text-gray-500">
                            {arrival.supplier}
                          </p>

                        </div>

                      </div>

                      <div className="text-sm text-gray-500 flex gap-1">

                        <span className="material-symbols-outlined text-sm">
                          schedule
                        </span>

                        {arrival.time}

                      </div>

                    </div>
                  </div>
                ))}

              </div>

            </div>

          </div>

        </main>

        {/* Mobile Bottom Navigation */}

        <nav className="md:hidden fixed bottom-0 w-full bg-white border-t flex justify-around py-3">

          {[
            ["local_shipping", "Tracking"],
            ["payments", "Purchase"],
            ["account_balance", "Finance"],
            ["more_horiz", "More"],
          ].map(([icon, text]) => (
            <a
              key={text}
              href="#"
              className="flex flex-col items-center"
            >
              <span className="material-symbols-outlined">
                {icon}
              </span>

              <span className="text-xs">
                {text}
              </span>
            </a>
          ))}

        </nav>

      </div>
    </>
  );
}