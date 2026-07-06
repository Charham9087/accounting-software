import DashboardSubPage from "@/components/dashboardSubPage";

export default function BorderNewPurchasePage() {
  return (
    <DashboardSubPage
      eyebrow="Border"
      title="New Border Purchase"
      description="UI-only border purchase form for future supplier and gate workflow."
      backHref="/BorderSection"
      backLabel="Back to Border Dashboard"
      actions={[{ label: "Create Preview", icon: "post_add", primary: true }]}
      fields={[
        { label: "Supplier", placeholder: "Select supplier", icon: "store", options: ["Titan Mfg Inc.", "Oasis Energy Fleet", "Delta Gas Suppliers", "Apex Logistics"] },
        { label: "Border Point", placeholder: "Select border point", icon: "pin_drop", options: ["Taftan Gate", "Torkham Gate", "Chaman Gate", "Wagah Gate"] },
        { label: "Vehicle", placeholder: "Select vehicle", icon: "local_shipping", options: ["T-882", "T-883", "O-104", "B-221"] },
        { label: "Volume", placeholder: "Enter quantity", icon: "scale" },
        { label: "Document No.", placeholder: "GD / slip number", icon: "description" },
        { label: "Arrival Time", placeholder: "Expected time", icon: "schedule" },
      ]}
    />
  );
}
