import DashboardSubPage from "@/components/dashboardSubPage";

export default function BorderPurchaseDealsPage() {
  return (
    <DashboardSubPage
      eyebrow="Border"
      title="Purchase Deals"
      description="Border purchase deal listing for supplier, volume, and amount tracking."
      backHref="/BorderSection"
      backLabel="Back to Border Dashboard"
      actions={[{ label: "New Purchase", href: "/BorderSection/new-purchase", icon: "post_add", primary: true }]}
      table={{
        title: "Completed Purchase Deals",
        columns: ["Deal", "Date", "Supplier", "Volume", "Amount"],
        rows: [
          ["PD-4092", "Oct 24, 2023", "Titan Mfg Inc.", "18,000 L", "$12,500"],
          ["PD-4091", "Oct 23, 2023", "Oasis Energy Fleet", "22,000 L", "$15,200"],
          ["PD-4088", "Oct 21, 2023", "Delta Gas Suppliers", "36,000 L", "$24,800"],
        ],
      }}
      metrics={[
        { label: "Total Deals", value: "34", note: "Current month", icon: "receipt_long" },
        { label: "Volume", value: "120.76 MT", note: "Monthly purchases", icon: "scale" },
        { label: "Pending", value: "520 MT", note: "In transit", icon: "local_shipping" },
      ]}
    />
  );
}
