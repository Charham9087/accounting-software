"use client";

import Head from "next/head";
import Link from "next/link";
import React, { useState } from "react";
import { handleDummyAction } from "@/components/componentFunctions";

export default function SalesDashboard() {
  const [search, setSearch] = useState("");

  const [receivables] = useState([
    {
      id: 1,
      name: "Apex Energy",
      outstanding: "$45,000.00",
      ledgerId: "apex-energy",
      isError: false,
    },
    {
      id: 2,
      name: "Nexus Gas",
      outstanding: "$125,000.00",
      ledgerId: "nexus-gas",
      isError: true,
    },
    {
      id: 3,
      name: "Global Propane",
      outstanding: "$0.00",
      ledgerId: "global-propane",
      isError: false,
    },
    {
      id: 4,
      name: "City Gas Co.",
      outstanding: "$18,500.00",
      ledgerId: "city-gas-co",
      isError: false,
    },
  ]);

  const outstandingPayments = [
    {
      id: 1,
      customer: "Nexus Gas",
      invoice: "Inv-LPG-4030",
      amount: "$125,000.00",
      status: "Overdue 5 days",
      overdue: true,
    },
    {
      id: 2,
      customer: "Apex Energy",
      invoice: "Inv-LPG-4031",
      amount: "$45,000.00",
      status: "Due in 2 days",
      overdue: false,
    },
    {
      id: 3,
      customer: "Global Propane",
      invoice: "Inv-LPG-4032",
      amount: "$88,000.00",
      status: "Overdue 2 days",
      overdue: true,
    },
  ];

  const filteredReceivables = receivables.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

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
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                Sales Management Dashboard
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Comprehensive sales overview and financial indicators
              </p>
            </div>

            <div className="flex flex-wrap gap-3 w-full sm:w-auto">
              <Link
                href="/salesLedgerSection/new-sale"
                className="flex-1 sm:flex-none bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all duration-150"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
                New Sale
              </Link>
              
        
              <Link
                href="/salesLedgerSection/received-payment-slip"
                className="flex-1 sm:flex-none border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all duration-150"
              >
                <span className="material-symbols-outlined text-[18px]">payments</span>
                Payment Slip
              </Link>
              
              <Link
                href="/salesLedgerSection/view-ledgers"
                className="flex-1 sm:flex-none border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all duration-150"
              >
                <span className="material-symbols-outlined text-[18px]">download</span>
                Export
              </Link>
            </div>
          </div>

          {/* Grid Content Layout */}
          <div className="grid md:grid-cols-12 gap-6">

            {/* Monthly Summary */}
            <div className="md:col-span-8 bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-6">
                  Monthly Financial Summary
                </h3>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-xl border border-slate-100 bg-slate-50/50">
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">
                      Market Balance
                    </p>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-2">
                      $232,300
                    </h2>
                  </div>

                  <div className="p-5 rounded-xl border border-slate-100 bg-slate-50/50">
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">
                      Received Today
                    </p>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-2">
                      $88,200
                    </h2>
                  </div>

                  <div className="p-5 rounded-xl border border-slate-100 bg-slate-50/50">
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">
                      Slips Today
                    </p>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-2">
                      12
                    </h2>
                  </div>
                </div>
              </div>
            </div>

            {/* Outstanding Payments Panel */}
            <div className="md:col-span-4 bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm flex flex-col">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
                Outstanding Payments
              </h3>

              <div className="space-y-3 max-h-[235px] overflow-y-auto pr-1">
                {outstandingPayments.map((payment) => (
                  <div
                    key={payment.id}
                    className="border border-slate-100 bg-white rounded-xl p-4 shadow-sm hover:border-slate-200 transition-colors"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-sm text-slate-900">
                          {payment.customer}
                        </h4>
                        <p className="text-xs font-mono text-slate-400 mt-0.5">
                          {payment.invoice}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-semibold text-slate-800">
                        {payment.amount}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-1.5">
                      <span
                        className={`inline-block w-1.5 h-1.5 rounded-full ${
                          payment.overdue ? "bg-amber-500" : "bg-emerald-500"
                        }`}
                      />
                      <p
                        className={`text-xs font-medium ${
                          payment.overdue ? "text-amber-700" : "text-slate-500"
                        }`}
                      >
                        {payment.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Table Container */}
            <div className="md:col-span-12 bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 gap-4 border-b border-slate-100 bg-white">
                <h3 className="font-semibold text-slate-900 text-base">
                  Customer Records
                </h3>

                <div className="flex gap-3 w-full sm:w-auto">
                  <button type="button" onClick={() => handleDummyAction("Filter customer records", { section: "Sales" })} className="flex items-center gap-2 border border-slate-200 hover:bg-slate-50 px-3.5 py-2 rounded-lg text-sm text-slate-600 font-medium shadow-sm transition-colors duration-150">
                    <span className="material-symbols-outlined text-[18px]">filter_list</span>
                    Filter
                  </button>

                  <div className="relative w-full sm:w-72">
                    <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[20px]">
                      search
                    </span>
                    <input
                      type="text"
                      placeholder="Search customer..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-sm bg-slate-50/50 outline-none placeholder-slate-400 focus:bg-white focus:border-slate-400 transition-all duration-150"
                    />
                  </div>
                </div>
              </div>

              {/* Table Element */}
              <div className="max-h-[450px] overflow-auto">
                <table className="w-full border-collapse text-left">
                  <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-slate-500 text-xs font-semibold uppercase tracking-wider z-10">
                    <tr>
                      <th className="p-4 font-semibold text-slate-600">Customer</th>
                      <th className="p-4 font-semibold text-slate-600 text-right">Outstanding</th>
                      <th className="p-4 font-semibold text-slate-600 text-right">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredReceivables.map((row) => (
                      <tr
                        key={row.id}
                        className="hover:bg-slate-50/60 transition-colors duration-150"
                      >
                        <td className="p-4 font-medium text-slate-900">
                          {row.name}
                        </td>
                        
                        <td className="p-4 text-right">
                          <span
                            className={`font-mono font-medium ${
                              row.isError
                                ? "inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-600 border border-rose-100"
                                : "text-slate-700"
                            }`}
                          >
                            {row.outstanding}
                          </span>
                        </td>

                        <td className="p-4 text-right">
                          <Link
                            href={`/salesLedgerSection/ledgers/${row.ledgerId}`}
                            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
                          >
                            View Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>

          </div>
        </main>
      </div>
    </>
  );
}