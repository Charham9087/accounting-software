"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { handleDummyAction } from "@/components/componentFunctions";

export default function SideNavBar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const links = [
    { name: "Fleet Tracking", href: "/fleetManagemantsection", icon: "local_shipping" },
    { name: "Sales", href: "/salesLedgerSection", icon: "point_of_sale" },
    { name: "Purchase", href: "/purchaseLedgerSection", icon: "currency_exchange" },
    { name: "Border", href: "/BorderSection", icon: "transit_ticket" },
    { name: "Banks", href: "/financialLedgersSection", icon: "account_balance" },
    { name: "Other Ledgers", href: "/otherLedgerSection", icon: "receipt_long" },
  ];

  return (
    <nav
      className={`
        fixed left-0 top-0 h-screen
        bg-surface-container-lowest border-r
        hidden md:flex flex-col
        transition-all duration-300
        ${collapsed ? "w-20" : "w-64"}
      `}
    >

      {/* Header */}
      <div className="px-4 py-6 flex justify-between items-center">

        {!collapsed && (
          <div>
            <h1 className="font-bold text-lg">
              Qaswa Petroleum Pvt Ltd
            </h1>

            <p className="text-sm text-gray-500">
              Accounts Team
            </p>
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg hover:bg-gray-100"
        >
          <span className="material-symbols-outlined">
            {collapsed ? "menu_open" : "menu"}
          </span>
        </button>

      </div>

      {/* Navigation */}
      <div className="flex-1 px-3 space-y-2">

        {links.map((link) => {
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`
                flex items-center
                ${collapsed ? "justify-center" : "gap-3"}
                px-4 py-3 rounded-lg transition-all
                ${
                  isActive
                    ? "bg-gray-100 font-semibold"
                    : "hover:bg-gray-50"
                }
              `}
            >
              <span
                className="material-symbols-outlined"
                style={{
                  fontVariationSettings: isActive
                    ? '"FILL" 1'
                    : '"FILL" 0',
                }}
              >
                {link.icon}
              </span>

              {!collapsed && (
                <span>{link.name}</span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-auto px-3 pb-6 space-y-2">

        <button
          type="button"
          onClick={() => handleDummyAction("Settings", { section: "Sidebar" })}
          className={`flex items-center ${
            collapsed ? "justify-center" : "gap-3"
          } w-full px-4 py-3 rounded-lg hover:bg-gray-50`}
        >
          <span className="material-symbols-outlined">
            settings
          </span>

          {!collapsed && "Settings"}
        </button>

        <button
          type="button"
          onClick={() => handleDummyAction("Support", { section: "Sidebar" })}
          className={`flex items-center ${
            collapsed ? "justify-center" : "gap-3"
          } w-full px-4 py-3 rounded-lg hover:bg-gray-50`}
        >
          <span className="material-symbols-outlined">
            help
          </span>

          {!collapsed && "Support"}
        </button>

      </div>

    </nav>
  );
}