import { ASSETS } from "@/lib/constants";
import { AssetDashboard } from "@/components/dashboard/AssetDashboard";

export default function SavingsPage() {
    return <AssetDashboard asset={ASSETS.savings} />;
}
