import DashboardSubPage from "@/components/dashboardSubPage";

export default function PurchasePaymentSlipPage() {
  return (
    <DashboardSubPage
      eyebrow="Purchase"
      title="Purchase Payment Slip"
      description="UI-only supplier payment slip screen for bank payment details and invoice matching."
      backHref="/purchaseLedgerSection"
      backLabel="Back to Purchase Dashboard"
      actions={[
        { label: "Save Slip", icon: "payments", primary: true },

      ]}
      metrics={[
        { label: "Payment Amount", value: "$0.00", note: "Draft payment", icon: "payments", tone: "warning" },
        { label: "Matched Bills", value: "0", note: "Supplier invoices", icon: "rule" },
        { label: "Slip Status", value: "Draft", note: "Awaiting posting", icon: "pending_actions" },
      ]}
      fields={[
        { label: "Supplier", placeholder: "Select supplier", icon: "store", options: ["Titan Mfg Inc.", "Oasis Energy Fleet", "Delta Gas Suppliers", "Apex Logistics"] },
        { label: "Invoice Reference", placeholder: "Select purchase invoice", icon: "receipt_long", options: ["PI-4092", "PI-4091", "PI-4088"] },
        { label: "Slip Number", placeholder: "Enter payment slip no.", icon: "tag" },
        { label: "Paid From Bank", placeholder: "Select bank account", icon: "account_balance", options: ["HBL Purchase Account", "Meezan Operations Account", "UBL Main Account"] },
        { label: "Payment Amount", placeholder: "Enter amount", icon: "payments" },
        { label: "Payment Date", placeholder: "Select date", icon: "event" },
      ]}
      sideTitle="Payment Flow"
      sideItems={["Record supplier payment", "Match slip with purchase invoice", "Backend will post bank and payable entries"]}
    />
  );
}
