"use client";

import Head from "next/head";
import Link from "next/link";
import React from "react";
import { handleDummyAction } from "@/components/componentFunctions";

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

      <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans antialiased pb-20 md:pb-0">
        
        {/* Navigation / Global Header */}
        <header className="bg-white border-b border-slate-200/80 px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm/50 backdrop-blur-md bg-white/95">
          <div className="relative hidden md:block w-80">
            <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[20px]">
              search
            </span>
            <input
              type="text"
              placeholder="Search suppliers..."
              className="w-full border border-slate-200 bg-slate-50/50 rounded-lg pl-9 pr-4 py-2 text-sm outline-none placeholder-slate-400 focus:bg-white focus:border-slate-400 transition-all duration-150"
            />
          </div>

          <div className="flex items-center gap-5 ml-auto">
            <button type="button" onClick={() => handleDummyAction("Notifications", { section: "Border" })} className="text-slate-500 hover:text-slate-800 transition-colors p-1 flex items-center justify-center relative">
              <span className="material-symbols-outlined text-[22px]">notifications</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-600 rounded-full" />
            </button>

            <button type="button" onClick={() => handleDummyAction("Settings", { section: "Border" })} className="text-slate-500 hover:text-slate-800 transition-colors p-1 flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]">settings</span>
            </button>

            <div className="h-5 w-[1px] bg-slate-200" />

            <img
              src="https://i.pravatar.cc/40"
              className="w-8 h-8 rounded-full ring-2 ring-slate-100 object-cover"
              alt="User profile"
            />
          </div>
        </header>

        {/* Dashboard Frame Area */}
        <main className="p-8 max-w-7xl mx-auto">
          
          {/* Main Title Banner */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                Purchase Dashboard
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Manage suppliers, deliveries, and purchase activity
              </p>
            </div>

            <div className="flex flex-wrap gap-3 w-full sm:w-auto">
              <Link
                href="/BorderSection/new-purchase"
                className="flex-1 sm:flex-none bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all duration-150"
              >
                <span className="material-symbols-outlined text-[18px]">post_add</span>
                New Purchase
              </Link>
              <Link
                href="/BorderSection/new-vehicle"
                className="flex-1 sm:flex-none bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium text-sm px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all duration-150"
              >
                <span className="material-symbols-outlined text-[18px]">local_shipping</span>
                New Vehicle
              </Link>
            </div>
          </div>

          {/* High-Level Metrics Row */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            
            <div className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Total Purchases
                </p>
                <span className="material-symbols-outlined text-slate-400 text-[20px]">
                  payments
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  120.76 MT
                </h2>
                <p className="text-xs font-semibold text-emerald-600 mt-1.5 flex items-center gap-0.5">
                  <span>&uarr;</span> 8.5% <span className="text-slate-400 font-normal ml-1">vs last month</span>
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Pending Delivery
                </p>
                <span className="material-symbols-outlined text-slate-400 text-[20px]">
                  local_shipping
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  520 MT
                </h2>
                <p className="text-xs text-slate-400 mt-1.5 font-medium">
                  In-transit volume
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Active Suppliers
                </p>
                <span className="material-symbols-outlined text-slate-400 text-[20px]">
                  store
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  15
                </h2>
                <p className="text-xs text-slate-400 mt-1.5 font-medium">
                  Verified partners
                </p>
              </div>
            </div>

          </div>

          {/* Master Grid Split Workspace */}
          <div className="grid lg:grid-cols-3 gap-6">

            {/* Core Ledger Data Table */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-white">
                <h3 className="font-semibold text-slate-900 text-base">
                  Completed Purchase Deals
                </h3>
                <a
                  href="/BorderSection/arrivals"
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                  View Ledger
                </a>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                    <tr>
                      <th className="p-4 font-semibold text-slate-600">Deal</th>
                      <th className="p-4 font-semibold text-slate-600">Date</th>
                      <th className="p-4 font-semibold text-slate-600">Supplier</th>
                      <th className="p-4 font-semibold text-slate-600 text-right">Volume</th>
                      <th className="p-4 font-semibold text-slate-600 text-right">Amount</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100 text-sm">
                    {purchaseDeals.map((deal) => (
                      <tr
                        key={deal.id}
                        className="hover:bg-slate-50/60 transition-colors duration-150"
                      >
                        <td className="p-4 font-mono font-medium text-indigo-600 text-xs tracking-wide">
                          {deal.id}
                        </td>
                        <td className="p-4 text-slate-500 text-xs whitespace-nowrap">
                          {deal.date}
                        </td>
                        <td className="p-4 font-medium text-slate-900">
                          {deal.supplier}
                        </td>
                        <td className="p-4 text-right font-mono font-medium text-slate-700">
                          {deal.volume}
                        </td>
                        <td className="p-4 text-right font-mono font-semibold text-slate-900">
                          {deal.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Logistics/Arrivals Stream Container */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm flex flex-col">
              <div className="p-5 border-b border-slate-100">
                <h3 className="font-semibold text-slate-900 text-base">
                  Arrivals Today
                </h3>
              </div>

              <div className="p-5 space-y-3 overflow-y-auto max-h-[380px]">
                {arrivals.map((arrival) => (
                  <div
                    key={arrival.id}
                    className="border border-slate-100 bg-white rounded-xl p-4 shadow-sm hover:border-slate-200 transition-colors flex items-start justify-between gap-4"
                  >
                    <div className="flex gap-3">
                      <div className="p-2 bg-slate-50 border border-slate-100 text-slate-500 rounded-lg flex items-center justify-center self-start">
                        <span className="material-symbols-outlined text-[20px]">
                          local_shipping
                        </span>
                      </div>

                      <div>
                        <h4 className="font-semibold text-sm text-slate-900 tracking-wide">
                          {arrival.id}
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {arrival.supplier}
                        </p>
                      </div>
                    </div>

                    <div className="text-xs font-medium text-slate-400 bg-slate-50 border border-slate-100 px-2 py-1 rounded-md flex items-center gap-1 shrink-0 whitespace-nowrap">
                      <span className="material-symbols-outlined text-[14px]">
                        schedule
                      </span>
                      {arrival.time}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </main>

        {/* Executive Fixed Mobile Bottom Navigation Bar */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 border-t border-slate-200 flex justify-around py-2.5 backdrop-blur-md z-50 shadow-lg">
          {[
            ["local_shipping", "Tracking"],
            ["payments", "Purchase"],
            ["account_balance", "Finance"],
            ["more_horiz", "More"],
          ].map(([icon, text]) => (
            <a
              key={text}
              href="/BorderSection/arrivals"
              className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-slate-900 transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">{icon}</span>
              <span className="text-[10px] font-medium tracking-wide">{text}</span>
            </a>
          ))}
        </nav>

      </div>
    </>
  );
}