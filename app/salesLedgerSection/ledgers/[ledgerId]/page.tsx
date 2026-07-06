import DashboardSubPage from "@/components/dashboardSubPage";

const ledgers = {
  "apex-energy": {
    customer: "Apex Energy",
    code: "SL-1001",
    balance: "$45,000.00",
    received: "$12,500.00",
    status: "Due in 2 days",
    rows: [
      ["Oct 18, 2023", "Inv-LPG-4031", "Sale Invoice", "$45,000.00", "$45,000.00"],
      ["Oct 20, 2023", "RCPT-1182", "Receipt", "$12,500.00", "$32,500.00"],
      ["Oct 24, 2023", "Inv-LPG-4040", "Sale Invoice", "$12,500.00", "$45,000.00"],
    ],
  },
  "nexus-gas": {
    customer: "Nexus Gas",
    code: "SL-1002",
    balance: "$125,000.00",
    received: "$0.00",
    status: "Overdue 5 days",
    rows: [
      ["Oct 14, 2023", "Inv-LPG-4030", "Sale Invoice", "$125,000.00", "$125,000.00"],
      ["Oct 19, 2023", "AGE-4030", "Aging Mark", "$0.00", "$125,000.00"],
      ["Oct 24, 2023", "REM-221", "Reminder", "$0.00", "$125,000.00"],
    ],
  },
  "global-propane": {
    customer: "Global Propane",
    code: "SL-1003",
    balance: "$0.00",
    received: "$88,000.00",
    status: "Cleared",
    rows: [
      ["Oct 16, 2023", "Inv-LPG-4032", "Sale Invoice", "$88,000.00", "$88,000.00"],
      ["Oct 22, 2023", "RCPT-1190", "Receipt", "$88,000.00", "$0.00"],
      ["Oct 24, 2023", "CLS-4032", "Closing Entry", "$0.00", "$0.00"],
    ],
  },
  "city-gas-co": {
    customer: "City Gas Co.",
    code: "SL-1004",
    balance: "$18,500.00",
    received: "$6,000.00",
    status: "Open",
    rows: [
      ["Oct 11, 2023", "Inv-LPG-4022", "Sale Invoice", "$24,500.00", "$24,500.00"],
      ["Oct 15, 2023", "RCPT-1168", "Receipt", "$6,000.00", "$18,500.00"],
      ["Oct 24, 2023", "BAL-1004", "Balance Forward", "$0.00", "$18,500.00"],
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(ledgers).map((ledgerId) => ({ ledgerId }));
}

export default async function SalesLedgerDetailPage({
  params,
}: PageProps<"/salesLedgerSection/ledgers/[ledgerId]">) {
  const { ledgerId } = await params;
  const ledger = ledgers[ledgerId as keyof typeof ledgers] ?? ledgers["apex-energy"];

  return (
    <DashboardSubPage
      eyebrow="Sales Ledger"
      title={ledger.customer}
      description={`Customer ledger statement ${ledger.code} with static UI rows for backend integration.`}
      backHref="/salesLedgerSection"
      backLabel="Back to Sales Dashboard"
      actions={[
        { label: "New Sale", href: "/salesLedgerSection/new-sale", icon: "add", primary: true },
        { label: "All Ledgers", href: "/salesLedgerSection/view-ledgers", icon: "receipt_long" },
      ]}
      metrics={[
        { label: "Ledger Code", value: ledger.code, note: "Customer account", icon: "tag" },
        { label: "Outstanding", value: ledger.balance, note: ledger.status, icon: "payments", tone: ledger.balance === "$0.00" ? "success" : "warning" },
        { label: "Received", value: ledger.received, note: "Posted receipts", icon: "task_alt", tone: "success" },
      ]}
      table={{
        title: "Ledger Statement",
        description: "Customer-specific statement preview. Data is static until backend wiring.",
        columns: ["Date", "Reference", "Particulars", "Amount", "Balance"],
        rows: ledger.rows,
      }}
      sideTitle="Ledger Actions"
      sideItems={[
        "Review customer balance",
        "Check invoice and receipt rows",
        "Connect backend ledger API later",
      ]}
    />
  );
}
