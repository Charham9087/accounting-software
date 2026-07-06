import DashboardSubPage from "@/components/dashboardSubPage";

export default function AddBankPage() {
  return (
    <DashboardSubPage
      eyebrow="Financial Ledgers"
      title="Add Bank"
      description="UI-only bank account setup page for balance and verification details."
      backHref="/financialLedgersSection"
      backLabel="Back to Financial Ledgers"
      actions={[{ label: "Save Bank", icon: "add", primary: true }]}
      fields={[
        { label: "Bank Name", placeholder: "Select bank", icon: "account_balance", options: ["Habib Bank", "Meezan Bank", "United Bank", "Bank Alfalah", "Cash in Hand"] },
        { label: "Account Title", placeholder: "Account holder", icon: "badge" },
        { label: "Account Number", placeholder: "Bank account number", icon: "tag" },
        { label: "Opening Balance", placeholder: "Initial balance", icon: "payments" },
        { label: "Branch", placeholder: "Select branch", icon: "location_on", options: ["Karachi Main", "Lahore Operations", "Quetta Border Desk", "Islamabad Corporate"] },
        { label: "Verification", placeholder: "Select verification", icon: "verified", options: ["Verified", "Unverified", "Pending Documents"] },
      ]}
      metrics={[
        { label: "Total Banks", value: "2", note: "Current setup", icon: "account_balance" },
        { label: "Total Liquidity", value: "$1,695,600", note: "Existing accounts", icon: "payments" },
        { label: "Verification", value: "1 Pending", note: "Setup queue", icon: "gpp_maybe", tone: "warning" },
      ]}
    />
  );
}
