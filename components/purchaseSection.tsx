"use client";

import Head from "next/head";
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

      <div className="min-h-screen bg-gray-100 p-8">

        <div className="flex justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold">
              Sales Management Dashboard
            </h2>

            <p className="text-gray-500">
              Comprehensive sales overview
            </p>
          </div>

          <div className="flex gap-3">
            <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2">
              <span className="material-symbols-outlined">
                add
              </span>
              New Sale
            </button>

            <button className="border px-4 py-2 rounded-lg flex items-center gap-2">
              <span className="material-symbols-outlined">
                download
              </span>
              Export
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-6">

          <div className="md:col-span-8 bg-white rounded-xl p-6 shadow">
            <h3 className="font-bold mb-4">
              Monthly Financial Summary
            </h3>

            <div className="h-48 rounded-xl bg-gray-100 flex items-center justify-center">
              <div className="text-center">
                <p className="text-gray-500">
                  Net Cash Flow
                </p>

                <h2 className="text-3xl font-bold">
                  $232,300
                </h2>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 bg-white rounded-xl p-6 shadow">
            <h3 className="font-bold mb-4">
              Outstanding Payments
            </h3>

            <div className="space-y-4">
              {outstandingPayments.map((payment) => (
                <div
                  key={payment.id}
                  className="border rounded-lg p-4"
                >
                  <div className="flex justify-between">
                    <div>
                      <h4 className="font-semibold">
                        {payment.customer}
                      </h4>

                      <p className="text-sm text-gray-500">
                        {payment.id}
                      </p>
                    </div>

                    <strong>{payment.amount}</strong>
                  </div>

                  <p
                    className={`text-sm mt-2 ${
                      payment.overdue
                        ? "text-red-500"
                        : "text-gray-500"
                    }`}
                  >
                    {payment.status}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-12 bg-white rounded-xl shadow overflow-hidden">
            <table className="w-full">

              <thead className="bg-black text-white">
                <tr>
                  <th className="p-4 text-left">
                    Customer
                  </th>
                  <th>Total Invoices</th>
                  <th>Amount Received</th>
                  <th>Outstanding</th>
                </tr>
              </thead>

              <tbody>
                {receivables.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-4">
                      {row.name}
                    </td>

                    <td>{row.invoices}</td>
                    <td>{row.received}</td>

                    <td className={row.isError ? "text-red-500" : ""}>
                      {row.outstanding}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </div>

      </div>
    </>
  );
} 