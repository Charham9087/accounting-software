import DashboardSubPage from "@/components/dashboardSubPage";

export default function RentedFleetPage() {
  return (
    <DashboardSubPage
      eyebrow="Fleet"
      title="Third-Party & Rented Fleet"
      description="Transporter-linked fleet view with operating regions and compliance status."
      backHref="/fleetManagemantsection"
      backLabel="Back to Fleet Overview"
      actions={[{ label: "Add Rented Vehicle", href: "/fleetManagemantsection/new-rented-vehicle", icon: "add", primary: true }]}
      table={{
        title: "Rented Fleet Records",
        columns: ["Transporter", "Vehicle", "Region", "Tax", "Status"],
        rows: [
          ["Global Logistics Ltd.", "RNT-4451", "Gulf Coast Region", "$980.00", "Pending Tax"],
          ["United Transport", "RNT-5532", "South Region", "$760.00", "Active"],
          ["Oasis Energy Fleet", "O-104", "North Region", "$1,120.00", "Estimated"],
        ],
      }}
      metrics={[
        { label: "Transporters", value: "8", note: "Active partners", icon: "groups" },
        { label: "Vehicles", value: "12", note: "Rented units", icon: "local_shipping" },
        { label: "Compliance Holds", value: "2", note: "Pending tax/docs", icon: "gpp_maybe", tone: "warning" },
      ]}
    />
  );
}