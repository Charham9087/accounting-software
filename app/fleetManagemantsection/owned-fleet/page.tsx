import DashboardSubPage from "@/components/dashboardSubPage";

export default function OwnedFleetPage() {
  return (
    <DashboardSubPage
      eyebrow="Fleet"
      title="Owned Fleet"
      description="UI view for owned vehicle status, documents, driver details, and operational records."
      backHref="/fleetManagemantsection"
      backLabel="Back to Fleet Overview"
      actions={[{ label: "Add Vehicle", href: "/fleetManagemantsection/new-owned-vehicle", icon: "add", primary: true }]}
      metrics={[
        { label: "Loaded", value: "28 Vehicles", note: "Currently in transit", icon: "local_shipping", tone: "success" },
        { label: "Inbound", value: "12 Vehicles", note: "Heading to depot", icon: "route" },
        { label: "Maintenance", value: "5 Vehicles", note: "Bound vehicles", icon: "build", tone: "warning" },
      ]}
      table={{
        title: "Owned Fleet Status",
        columns: ["Vehicle", "Driver", "GD", "Location", "Status"],
        rows: [
          ["TRK-9021", "James Wilson", "GD-84729", "Interstate 80, Mile 42", "In Transit"],
          ["TRK-9024", "David Chen", "GD Pending", "At Depot", "Maintenance"],
          ["TRK-9030", "Ahmed Khan", "GD-84733", "Terminal A", "Loaded"],
        ],
      }}
    />
  );
}