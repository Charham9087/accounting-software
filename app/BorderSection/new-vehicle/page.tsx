import DashboardSubPage from "@/components/dashboardSubPage";

export default function BorderNewVehiclePage() {
  return (
    <DashboardSubPage
      eyebrow="Border"
      title="New Vehicle"
      description="UI-only vehicle arrival entry for border operations. Dummy data is ready to be replaced with backend values later."
      backHref="/BorderSection"
      backLabel="Back to Border Dashboard"
      actions={[{ label: "Save Vehicle", icon: "local_shipping", primary: true }]}
      fields={[
        { label: "Vehicle Number", placeholder: "Enter vehicle number", icon: "tag" },
        { label: "Driver", placeholder: "Select driver", icon: "person", options: ["Ahmed Khan", "Bilal Raza", "Hamza Ali", "Usman Shah"] },
        { label: "Supplier", placeholder: "Select supplier", icon: "store", options: ["Titan Mfg Inc.", "Oasis Energy Fleet", "Delta Gas Suppliers", "Apex Logistics"] },
        { label: "Border Point", placeholder: "Select border point", icon: "pin_drop", options: ["Taftan Gate", "Torkham Gate", "Chaman Gate", "Wagah Gate"] },
        { label: "Arrival Time", placeholder: "Expected time", icon: "schedule" },
        { label: "Status", placeholder: "Select status", icon: "pending_actions", options: ["Expected", "Checked In", "Cleared", "On Hold"] },
      ]}
      metrics={[
        { label: "Vehicle Status", value: "Draft", note: "Not posted", icon: "pending_actions" },
        { label: "Gate Queue", value: "3", note: "Dummy arrivals", icon: "local_shipping", tone: "warning" },
        { label: "Cleared Today", value: "1", note: "Preview only", icon: "verified", tone: "success" },
      ]}
      sideTitle="Vehicle Flow"
      sideItems={["Register vehicle arrival", "Assign supplier and border point", "Backend will replace dummy vehicle records"]}
    />
  );
}