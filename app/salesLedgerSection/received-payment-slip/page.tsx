import DashboardSubPage from "@/components/dashboardSubPage";

export default function SalesReceivedPaymentSlipPage() {
  return (
    <DashboardSubPage
      eyebrow="Sales"
      title="Received Payment Slip"
      description="UI-only received payment slip entry for customer receipts, bank deposit details, and invoice references."
      backHref="/salesLedgerSection"
      backLabel="Back to Sales Dashboard"
      actions={[
        { label: "Save Slip", icon: "payments", primary: true },

      ]}
      metrics={[
        { label: "Received Amount", value: "$0.00", note: "Draft receipt", icon: "payments", tone: "success" },
        { label: "Pending Match", value: "0", note: "Invoice references", icon: "rule" },
        { label: "Slip Status", value: "Draft", note: "Awaiting posting", icon: "pending_actions" },
      ]}
      fields={[
        { label: "Customer", placeholder: "Select customer", icon: "person_search", options: ["Apex Energy", "Nexus Gas", "Global Propane", "City Gas Co."] },
        { label: "Invoice Reference", placeholder: "Select invoice", icon: "receipt_long", options: ["Inv-LPG-4030", "Inv-LPG-4031", "Inv-LPG-4032"] },
        { label: "Slip Number", placeholder: "Enter payment slip no.", icon: "tag" },
        { label: "Bank Account", placeholder: "Select receiving bank", icon: "account_balance", options: ["HBL Main Account", "Meezan Collection Account", "UBL Sales Account"] },
        { label: "Received Amount", placeholder: "Enter amount", icon: "payments" },
        { label: "Received Date", placeholder: "Select date", icon: "event" },
      ]}
      sideTitle="Receipt Flow"
      sideItems={["Capture customer payment", "Match slip with invoice", "Backend will post ledger entries"]}
    />
  );
}
