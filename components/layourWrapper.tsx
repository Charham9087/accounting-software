"use client";

import { usePathname } from "next/navigation";
import SideNavBar from "@/components/sidebar";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const showSidebar = pathname !== "/";

  return (
    <>
      {showSidebar && <SideNavBar />}

      <main className={showSidebar ? "md:ml-64" : ""}>
        {children}
      </main>
    </>
  );
}