import { ASSETS } from "@/lib/constants";
import { AssetDashboard } from "@/components/dashboard/AssetDashboard";

export default function BondsPage() {
    return <AssetDashboard asset={ASSETS.bonds} />;
}
