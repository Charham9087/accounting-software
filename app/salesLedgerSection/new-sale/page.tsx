import DashboardSubPage from "@/components/dashboardSubPage";

export default function NewSalePage() {
  return (
    <DashboardSubPage
      eyebrow="Sales"
      title="New Sale"
      description="UI-only sale entry screen prepared for invoice, customer, and payment details."
      backHref="/salesLedgerSection"
      backLabel="Back to Sales Dashboard"
      actions={[
        { label: "Save Draft", icon: "draft", primary: true },
        { label: "Export", icon: "download" },
      ]}
      metrics={[
        { label: "Draft Amount", value: "$0.00", note: "Awaiting backend data", icon: "payments" },
        { label: "Customer Balance", value: "$0.00", note: "Preview only", icon: "account_balance_wallet" },
        { label: "Invoice Status", value: "Draft", note: "Not submitted", icon: "receipt_long" },
      ]}
      fields={[
        { label: "Customer", placeholder: "Select customer", icon: "person_search", options: ["Apex Energy", "Nexus Gas", "Global Propane", "City Gas Co."] },
        { label: "Invoice Number", placeholder: "Auto generated", icon: "tag" },
        { label: "Product", placeholder: "Select product", icon: "local_gas_station", options: ["LPG", "Diesel", "Petrol", "CNG"] },
        { label: "Quantity", placeholder: "Enter volume", icon: "scale" },
        { label: "Rate", placeholder: "Enter rate", icon: "paid" },
        { label: "Payment Terms", placeholder: "Select payment terms", icon: "event", options: ["Cash", "Credit - 7 Days", "Credit - 15 Days", "Credit - 30 Days"] },
      ]}
    />
  );
}
