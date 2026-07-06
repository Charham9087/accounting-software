import DashboardSubPage from "@/components/dashboardSubPage";

export default function NewOwnedVehiclePage() {
  return (
    <DashboardSubPage
      eyebrow="Fleet"
      title="Add Owned Vehicle"
      description="UI-only owned vehicle registration for tankers, drivers, documents, and operating status."
      backHref="/fleetManagemantsection"
      backLabel="Back to Fleet Overview"
      actions={[{ label: "Save Vehicle", icon: "local_shipping", primary: true }]}
      metrics={[
        { label: "Owned Fleet", value: "28", note: "Active records", icon: "local_shipping" },
        { label: "Documents", value: "3 Pending", note: "Dummy compliance queue", icon: "description", tone: "warning" },
        { label: "Status", value: "Draft", note: "Not posted", icon: "edit_note" },
      ]}
      fields={[
        { label: "Vehicle Number", placeholder: "Enter vehicle number", icon: "tag" },
        { label: "Vehicle Type", placeholder: "Select vehicle type", icon: "local_shipping", options: ["LPG Bowser", "Fuel Tanker", "Prime Mover", "Service Vehicle"] },
        { label: "Driver", placeholder: "Select driver", icon: "person", options: ["James Wilson", "David Chen", "Ahmed Khan", "Bilal Raza"] },
        { label: "Current Status", placeholder: "Select status", icon: "pending_actions", options: ["Loaded", "Inbound", "At Depot", "Maintenance"] },
        { label: "GD Number", placeholder: "Enter GD number", icon: "receipt_long" },
        { label: "Current Location", placeholder: "Select location", icon: "location_on", options: ["Terminal A", "Terminal B", "At Depot", "Interstate 80, Mile 42"] },
      ]}
      sideTitle="Vehicle Setup"
      sideItems={["Register owned asset", "Assign driver and documents", "Backend will replace dummy master data"]}
    />
  );
}