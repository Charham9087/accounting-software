"use client";
import React, { useState } from "react";

export default function LpgFleetDashboard() {
  const [metrics] = useState([
    {
      id: "loaded",
      label: "Loaded",
      mainValue: "28 Vehicles",
      subText: "Currently in Transit",
    },
    {
      id: "inbound",
      label: "Inbound / Coming",
      mainValue: "12 Vehicles",
      subText: "Heading to Depot",
    },
    {
      id: "bounded",
      label: "Bound Vehicles",
      mainValue: "5 Vehicles",
      subText: "Bound for Maintenance",
    },
  ]);

  const [ownedFleet] = useState([
    {
      id: "TRK-9021",
      model: "Volvo FH16 (Owned)",
      driver: "James Wilson",
      phone: "+92310 7831185",
      gd: "GD-84729",
      location: "Interstate 80, Mile 42",
      isOffline: false,
      isZebra: false,
    },
    {
      id: "RNT-4451",
      model: "Scania R500 (Rented)",
      driver: "Marcus Cole",
      phone: "+92336 8821044",
      gd: "GD-84730",
      location: "Terminal B, Houston",
      isOffline: false,
      isZebra: true,
    },
    {
      id: "TRK-9024",
      model: "Volvo FH16 (Owned)",
      driver: "David Chen",
      phone: "+92334 3920012",
      gd: "--",
      location: "At Depot (Maintenance)",
      isOffline: true,
      isZebra: false,
    },
  ]);

  const [rentedFleet] = useState([
    {
      transporter: "Global Logistics Ltd.",
      vehicleId: "RNT-4451",
      status: "Pending Tax",
      region: "Gulf Coast Region",
    },
  ]);

  return (
    <div className="bg-background min-h-screen w-full">

      <main className="p-8">

        {/* Page Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">

          <div>
            <h2 className="text-3xl font-bold mb-2">
              Fleet Overview
            </h2>

            <p className="text-gray-500">
              Manage and monitor your active LPG transport assets.
            </p>
          </div>

          <div className="flex gap-3">

            <button className="px-4 py-2 border rounded-lg flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">
                receipt_long
              </span>
              View Vehicle Ledgers
            </button>

            <button className="px-4 py-2 border rounded-lg">
              Export Status
            </button>

            <button className="px-4 py-2 bg-black text-white rounded-lg flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">
                filter_list
              </span>
              Filter View
            </button>

          </div>

        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          {metrics.map((card) => (
            <div
              key={card.id}
              className="bg-white border rounded-xl p-4 shadow"
            >
              <p className="uppercase text-sm text-gray-500 mb-1">
                {card.label}
              </p>

              <h4 className="text-2xl font-bold">
                {card.mainValue}
              </h4>

              <p className="text-gray-500">
                {card.subText}
              </p>

            </div>
          ))}

        </div>

        {/* Fleet Table */}
        <div className="bg-white border rounded-xl overflow-hidden shadow">

          <div className="px-6 py-4 border-b">
            <h3 className="font-bold">
              Owned Fleet
            </h3>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-black text-white">
                <tr>
                  <th className="px-6 py-4 text-left">
                    Vehicle
                  </th>
                  <th>Driver</th>
                  <th>Load GD</th>
                  <th>Location</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>

                {ownedFleet.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold">
                          {row.id}
                        </p>

                        <p className="text-sm text-gray-500">
                          {row.model}
                        </p>
                      </div>
                    </td>

                    <td>
                      <p>{row.driver}</p>
                      <p className="text-sm text-gray-500">
                        {row.phone}
                      </p>
                    </td>

                    <td>{row.gd}</td>
                    <td>{row.location}</td>

                    <td>
                      <button>
                        <span className="material-symbols-outlined">
                          more_vert
                        </span>
                      </button>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* Rented Fleet */}
        <div className="bg-white border rounded-xl overflow-hidden shadow mt-8">

          <div className="px-6 py-4 border-b">
            <h3 className="font-bold">
              Rented Fleet Details
            </h3>
          </div>

          <table className="w-full">

            <thead className="bg-black text-white">
              <tr>
                <th className="px-6 py-4 text-left">
                  Transporter
                </th>
                <th>Vehicle</th>
                <th>Status</th>
                <th>Region</th>
              </tr>
            </thead>

            <tbody>

              {rentedFleet.map((row, i) => (
                <tr
                  key={i}
                  className="border-b"
                >
                  <td className="px-6 py-4">
                    {row.transporter}
                  </td>

                  <td>{row.vehicleId}</td>
                  <td>{row.status}</td>
                  <td>{row.region}</td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </main>

    </div>
  );
}