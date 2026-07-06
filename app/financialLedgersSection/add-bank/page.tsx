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
        { label: "Bank Name", placeholder: "Enter bank name", icon: "account_balance" },
        { label: "Account Title", placeholder: "Account holder", icon: "badge" },
        { label: "Account Number", placeholder: "Bank account number", icon: "tag" },
        { label: "Opening Balance", placeholder: "Initial balance", icon: "payments" },
        { label: "Branch", placeholder: "Branch name", icon: "location_on" },
        { label: "Verification", placeholder: "Verified / unverified", icon: "verified" },
      ]}
      metrics={[
        { label: "Total Banks", value: "2", note: "Current setup", icon: "account_balance" },
        { label: "Total Liquidity", value: "$1,695,600", note: "Existing accounts", icon: "payments" },
        { label: "Verification", value: "1 Pending", note: "Setup queue", icon: "gpp_maybe", tone: "warning" },
      ]}
    />
  );
}
