"use client";
import Link from "next/link";
import React, { useState } from "react";
import { handleDummyAction } from "@/components/componentFunctions";

export default function LpgFleetDashboard() {
  const [ownedSearch, setOwnedSearch] = useState("");
  const [rentedSearch, setRentedSearch] = useState("");

  const [metrics] = useState([
    {
      id: "loaded",
      label: "Loaded",
      mainValue: "28 Vehicles",
      subText: "Currently in Transit",
      accent: "emerald",
    },
    {
      id: "inbound",
      label: "Inbound / Coming",
      mainValue: "12 Vehicles",
      subText: "Heading to Depot",
      accent: "blue",
    },
    {
      id: "bounded",
      label: "Bound Vehicles",
      mainValue: "5 Vehicles",
      subText: "Bound for Maintenance",
      accent: "amber",
    },
  ]);

  const [ownedFleet] = useState([
    {
      id: "TRK-9021",
      model: "Volvo FH16 (Owned)",
      driver: "James Wilson",
      phone: "+92 310 7831185",
      gd: "GD-84729",
      location: "Interstate 80, Mile 42",
      status: "In Transit",
      statusType: "success",
    },
    {
      id: "RNT-4451",
      model: "Scania R500 (Rented)",
      driver: "Marcus Cole",
      phone: "+92 336 8821044",
      gd: "GD-84730",
      location: "Terminal B, Houston",
      status: "In Transit",
      statusType: "success",
    },
    {
      id: "TRK-9024",
      model: "Volvo FH16 (Owned)",
      driver: "David Chen",
      phone: "+92 334 3920012",
      gd: "—",
      location: "At Depot (Maintenance)",
      status: "Maintenance",
      statusType: "warning",
    },
  ]);

  const [rentedFleet] = useState([
    {
      transporter: "Global Logistics Ltd.",
      vehicleId: "RNT-4451",
      status: "Pending Tax",
      region: "Gulf Coast Region",
    },
    {
      transporter: "United Transport",
      vehicleId: "RNT-5532",
      status: "Active",
      region: "South Region",
    },
  ]);

  const filteredOwnedFleet = ownedFleet.filter(
    (item) =>
      item.id.toLowerCase().includes(ownedSearch.toLowerCase()) ||
      item.driver.toLowerCase().includes(ownedSearch.toLowerCase())
  );

  const filteredRentedFleet = rentedFleet.filter(
    (item) =>
      item.transporter
        .toLowerCase()
        .includes(rentedSearch.toLowerCase()) ||
      item.vehicleId
        .toLowerCase()
        .includes(rentedSearch.toLowerCase())
  );

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen w-full font-sans antialiased">
      <main className="max-w-7xl mx-auto p-6 md:p-10">

        {/* Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-slate-200 pb-6">

          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Fleet Overview
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Real-time monitoring and logistics management of active LPG transport assets.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">

            <Link href="/fleetManagemantsection/view-ledgers" className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-white text-slate-700 border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50"><span className="material-symbols-outlined text-lg mr-2 text-slate-400">receipt_long</span>View Ledgers</Link>

            <Link href="/fleetManagemantsection/view-ledgers" className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-white text-slate-700 border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50">Export Report</Link>

          </div>

        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          {metrics.map((card) => (
            <div
              key={card.id}
              className="relative bg-white border rounded-xl p-6 shadow-sm overflow-hidden"
            >

              <div
                className={`absolute top-0 left-0 right-0 h-1 ${card.accent === "emerald"
                    ? "bg-emerald-500"
                    : card.accent === "blue"
                      ? "bg-blue-500"
                      : "bg-amber-500"
                  }`}
              />

              <p className="text-xs uppercase font-semibold text-slate-400 mb-2">
                {card.label}
              </p>

              <h4 className="text-3xl font-bold">
                {card.mainValue}
              </h4>

              <p className="text-sm text-slate-500">
                {card.subText}
              </p>

            </div>
          ))}

        </div>

        {/* Owned Fleet */}
        <div className="bg-white border rounded-xl shadow-sm overflow-hidden mb-10">

          <div className="px-6 py-5 border-b bg-slate-50/50 flex flex-col md:flex-row justify-between gap-4">

            <h3 className="font-semibold text-base">
              Owned Fleet Status
            </h3>

            <div className="flex gap-3 flex-wrap">

              <Link href="/fleetManagemantsection/new-owned-vehicle" className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-white text-slate-700 border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50"><span className="material-symbols-outlined text-lg mr-2 text-slate-400">add</span>Add</Link>
              <button type="button" onClick={() => handleDummyAction("Edit fleet record", { section: "Fleet" })} className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-white text-slate-700 border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50 transition-colors"
              >
                <span
                  className="material-symbols-outlined text-lg mr-2 text-slate-400"
                  aria-hidden="true"
                >
                  edit
                </span>
                Edit
              </button>

              <button type="button" onClick={() => handleDummyAction("Filter fleet view", { section: "Fleet" })} className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-slate-900 text-white rounded-lg shadow-sm hover:bg-slate-800">
                <span className="material-symbols-outlined text-lg mr-2 text-slate-400">
                  filter_list
                </span>
                Filter View
              </button>

              <div className="relative">

                <span className="material-symbols-outlined absolute left-3 top-2 text-slate-400">
                  search
                </span>

                <input
                  value={ownedSearch}
                  onChange={(e) => setOwnedSearch(e.target.value)}
                  placeholder="Search vehicles..."
                  className="border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm outline-none"
                />

              </div>

            </div>

          </div>

          <div className="overflow-auto max-h-[45vh] sm:max-h-[50vh] lg:max-h-[55vh]">

            <table className="w-full text-sm">

              <thead className="sticky top-0 z-10 bg-slate-50">
                <tr className="border-b">
                  <th className="px-6 py-4 text-left">Vehicle Details</th>
                  <th className="px-6 py-4 text-left">Driver Contact</th>
                  <th className="px-6 py-4 text-left">Load GD</th>
                  <th className="px-6 py-4 text-left">Location</th>
                  <th className="px-6 py-4 text-left">Status</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>

                {filteredOwnedFleet.map((row) => (
                  <tr key={row.id} className="border-b hover:bg-slate-50">

                    <td className="px-6 py-4">
                      <div className="font-semibold">{row.id}</div>
                      <div className="text-xs text-slate-500">{row.model}</div>
                    </td>

                    <td className="px-6 py-4">
                      <div>{row.driver}</div>
                      <div className="text-xs text-slate-400">{row.phone}</div>
                    </td>

                    <td className="px-6 py-4">{row.gd}</td>
                    <td className="px-6 py-4">{row.location}</td>
                    <td className="px-6 py-4">{row.status}</td>

                    <td className="px-6 py-4">
                      <button type="button" onClick={() => handleDummyAction("Vehicle row menu", { section: "Fleet" })}><span className="material-symbols-outlined">more_vert</span></button>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* Rented Fleet */}
        <div className="bg-white border rounded-xl shadow-sm overflow-hidden">

          <div className="px-6 py-5 border-b bg-slate-50/50 flex flex-col md:flex-row justify-between gap-4">

            <h3 className="font-semibold text-base">
              Third-Party & Rented Fleet
            </h3>

            <div className="flex gap-3 flex-wrap">

              <Link href="/fleetManagemantsection/new-rented-vehicle" className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-white text-slate-700 border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50"><span className="material-symbols-outlined text-lg mr-2 text-slate-400">add</span>Add</Link>
                 <button type="button" onClick={() => handleDummyAction("Edit fleet record", { section: "Fleet" })} className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-white text-slate-700 border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50 transition-colors"
              >
                <span
                  className="material-symbols-outlined text-lg mr-2 text-slate-400"
                  aria-hidden="true"
                >
                  edit
                </span>
                Edit
              </button>

              <button type="button" onClick={() => handleDummyAction("Filter fleet view", { section: "Fleet" })} className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-slate-900 text-white rounded-lg shadow-sm hover:bg-slate-800">
                <span className="material-symbols-outlined text-lg mr-2 text-slate-400">
                  filter_list
                </span>
                Filter View
              </button>

              <div className="relative">

                <span className="material-symbols-outlined absolute left-3 top-2 text-slate-400">
                  search
                </span>

                <input
                  value={rentedSearch}
                  onChange={(e) => setRentedSearch(e.target.value)}
                  placeholder="Search vehicles..."
                  className="border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm outline-none"
                />

              </div>

            </div>

          </div>

          <div className="overflow-auto max-h-[45vh] sm:max-h-[50vh] lg:max-h-[55vh]">

            <table className="w-full text-sm">

              <thead className="sticky top-0 z-10 bg-slate-50">
                <tr className="border-b">
                  <th className="px-6 py-4 text-left">Transporter Name</th>
                  <th className="px-6 py-4 text-left">Vehicle ID</th>
                  <th className="px-6 py-4 text-left">Operational Status</th>
                  <th className="px-6 py-4 text-left">Operating Region</th>
                </tr>
              </thead>

              <tbody>

                {filteredRentedFleet.map((row, index) => (
                  <tr key={index} className="border-b hover:bg-slate-50">
                    <td className="px-6 py-4">{row.transporter}</td>
                    <td className="px-6 py-4">{row.vehicleId}</td>
                    <td className="px-6 py-4">{row.status}</td>
                    <td className="px-6 py-4">{row.region}</td>
                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

      </main>
    </div>
  );
}