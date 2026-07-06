"use client";

import Head from "next/head";
import Link from "next/link";
import React, { useState } from "react";

export default function PurchaseDashboard() {
  const [receivables] = useState([
    {
      id: 1,
      name: "Apex Energy",
      invoices: 12,
      received: "$450,000.00",
      outstanding: "$45,000.00",
      isError: false,
    },
    {
      id: 2,
      name: "Nexus Gas",
      invoices: 8,
      received: "$280,000.00",
      outstanding: "$125,000.00",
      isError: true,
    },
    {
      id: 3,
      name: "Global Propane",
      invoices: 5,
      received: "$150,000.00",
      outstanding: "$0.00",
      isError: false,
    },
    {
      id: 4,
      name: "City Gas Co.",
      invoices: 15,
      received: "$620,000.00",
      outstanding: "$18,500.00",
      isError: false,
    },
  ]);

  const outstandingPayments = [
    {
      customer: "Nexus Gas",
      id: "Inv-LPG-4030",
      amount: "$125,000.00",
      status: "Overdue 5 days",
      overdue: true,
    },
    {
      customer: "Apex Energy",
      id: "Inv-LPG-4031",
      amount: "$45,000.00",
      status: "Due in 2 days",
      overdue: false,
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

      <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans antialiased p-8">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              Sales Management Dashboard
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Comprehensive sales overview
            </p>
          </div>

          <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            <Link
              href="/purchaseLedgerSection/new-purchase"
              className="flex-1 sm:flex-none bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm px-4 py-2 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all duration-150"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              New Purchase
            </Link>

       

            <Link
              href="/purchaseLedgerSection/payment-slip"
              className="flex-1 sm:flex-none bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium text-sm px-4 py-2 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all duration-150"
            >
              <span className="material-symbols-outlined text-[18px]">payments</span>
              Payment Slip
            </Link>

            <Link
              href="/purchaseLedgerSection/view-ledger"
              className="flex-1 sm:flex-none bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium text-sm px-4 py-2 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all duration-150"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
              Export
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-6">

          {/* Monthly Financial Summary Card */}
          <div className="md:col-span-8 bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
            <h3 className="font-semibold text-slate-900 mb-6 text-sm tracking-wide uppercase text-slate-400">
              Monthly Financial Summary
            </h3>

            <div className="h-48 rounded-xl border border-slate-100 bg-slate-50/30 flex items-center justify-center w-full">
              <div className="text-center">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Net Cash Flow
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 mt-2">
                  $232,300
                </h2>
              </div>
            </div>
          </div>

          {/* Outstanding Payments Sidebar */}
          <div className="md:col-span-4 bg-white rounded-xl border border-slate-200/80 p-6 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-4 text-sm tracking-wide uppercase text-slate-400">
              Outstanding Payments
            </h3>

            <div className="space-y-3">
              {outstandingPayments.map((payment) => (
                <div
                  key={payment.id}
                  className="border border-slate-100 bg-white hover:border-slate-200 rounded-xl p-4 transition-all duration-150"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-800">
                        {payment.customer}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5 font-mono">
                        {payment.id}
                      </p>
                    </div>
                    <strong className="text-sm font-semibold text-slate-900">
                      {payment.amount}
                    </strong>
                  </div>

                  <div className="flex items-center gap-1.5 mt-3">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        payment.overdue ? "bg-amber-500" : "bg-slate-400"
                      }`}
                    />
                    <p
                      className={`text-xs font-medium ${
                        payment.overdue ? "text-amber-600" : "text-slate-500"
                      }`}
                    >
                      {payment.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Ledger Data Table */}
          <div className="md:col-span-12 bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="max-h-[450px] overflow-y-auto overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs font-semibold uppercase tracking-wider sticky top-0 z-10">
                  <tr>
                    <th className="p-4 font-semibold text-slate-600">Customer</th>
                    <th className="p-4 font-semibold text-slate-600 text-center">Total Invoices</th>
                    <th className="p-4 font-semibold text-slate-600 text-right">Amount Received</th>
                    <th className="p-4 font-semibold text-slate-600 text-right">Outstanding</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 text-sm">
                  {receivables.map((row) => (
                    <tr
                      key={row.id}
                      className="hover:bg-slate-50/60 transition-colors duration-150"
                    >
                      <td className="p-4 font-medium text-slate-900">
                        {row.name}
                      </td>
                      
                      <td className="p-4 text-center font-mono text-slate-600">
                        {row.invoices}
                      </td>
                      
                      <td className="p-4 text-right font-mono text-slate-700">
                        {row.received}
                      </td>

                      <td
                        className={`p-4 text-right font-mono ${
                          row.isError
                            ? "text-rose-600 font-semibold"
                            : "text-slate-700"
                        }`}
                      >
                        {row.outstanding}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}