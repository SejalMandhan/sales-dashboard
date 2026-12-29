import SalesDashboard from "@/components/organisms/SalesDashboard";
import DashboardTemplate from "@/components/templates/DashboardTemplate";

export default function DashboardPage() {
  return (
    <DashboardTemplate title="Sales dashboard">
      <SalesDashboard />
    </DashboardTemplate>
  );
}
