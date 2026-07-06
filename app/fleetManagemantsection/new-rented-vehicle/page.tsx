import DashboardSubPage from "@/components/dashboardSubPage";

export default function NewRentedVehiclePage() {
  return (
    <DashboardSubPage
      eyebrow="Fleet"
      title="Add Rented Vehicle"
      description="UI-only rented fleet onboarding for transporter vehicles, regions, tax, and compliance status."
      backHref="/fleetManagemantsection"
      backLabel="Back to Fleet Overview"
      actions={[{ label: "Save Rented Vehicle", icon: "rv_hookup", primary: true }]}
      metrics={[
        { label: "Transporters", value: "8", note: "Active partners", icon: "groups" },
        { label: "Rented Units", value: "12", note: "Current fleet", icon: "local_shipping" },
        { label: "Compliance", value: "2 Holds", note: "Pending tax/docs", icon: "gpp_maybe", tone: "warning" },
      ]}
      fields={[
        { label: "Transporter", placeholder: "Select transporter", icon: "business", options: ["Global Logistics Ltd.", "United Transport", "Oasis Energy Fleet", "Apex Logistics"] },
        { label: "Vehicle Number", placeholder: "Enter vehicle number", icon: "tag" },
        { label: "Driver", placeholder: "Select driver", icon: "person", options: ["Marcus Cole", "Usman Shah", "Hamza Ali", "Ahmed Khan"] },
        { label: "Operating Region", placeholder: "Select region", icon: "map", options: ["Gulf Coast Region", "South Region", "North Region", "Border Corridor"] },
        { label: "Tax Status", placeholder: "Select tax status", icon: "receipt_long", options: ["Paid", "Pending Tax", "Exempt", "Under Review"] },
        { label: "Contract Terms", placeholder: "Select terms", icon: "contract", options: ["Trip Based", "Monthly Rental", "Dedicated Fleet", "Spot Hire"] },
      ]}
      sideTitle="Rental Flow"
      sideItems={["Select transporter", "Attach vehicle and driver", "Backend will post rental ledger later"]}
    />
  );
}