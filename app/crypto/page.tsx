import { ASSETS } from "@/lib/constants";
import { AssetDashboard } from "@/components/dashboard/AssetDashboard";

export default function CryptoPage() {
    return <AssetDashboard asset={ASSETS.crypto} />;
}
