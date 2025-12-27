import { ASSETS } from "@/lib/constants";
import { AssetDashboard } from "@/components/dashboard/AssetDashboard";

export default function IndexFundsPage() {
    return <AssetDashboard asset={ASSETS['index-funds']} />;
}
