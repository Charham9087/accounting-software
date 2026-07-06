import DashboardSubPage from "@/components/dashboardSubPage";

export default function NewPurchasePage() {
  return (
    <DashboardSubPage
      eyebrow="Purchase"
      title="New Purchase"
      description="UI-only purchase entry screen for supplier, delivery, and cost details."
      backHref="/purchaseLedgerSection"
      backLabel="Back to Purchase Dashboard"
      actions={[{ label: "Create Preview", icon: "post_add", primary: true }]}
      fields={[
        { label: "Supplier", placeholder: "Select supplier", icon: "store", options: ["Titan Mfg Inc.", "Oasis Energy Fleet", "Delta Gas Suppliers", "Apex Logistics"] },
        { label: "Purchase Deal", placeholder: "PD auto code", icon: "tag" },
        { label: "Volume", placeholder: "Enter MT / liters", icon: "scale" },
        { label: "Rate", placeholder: "Supplier rate", icon: "paid" },
        { label: "Expected Arrival", placeholder: "Select date", icon: "event" },
        { label: "Transporter", placeholder: "Select transporter", icon: "local_shipping", options: ["Apex Logistics", "Fast Track Carriers", "Northern Freight", "City Tankers"] },
      ]}
      metrics={[
        { label: "Purchase Value", value: "$0.00", note: "Draft calculation", icon: "payments" },
        { label: "Pending Delivery", value: "0 MT", note: "Preview only", icon: "local_shipping" },
        { label: "Supplier Balance", value: "$0.00", note: "Backend pending", icon: "account_balance" },
      ]}
    />
  );
}
