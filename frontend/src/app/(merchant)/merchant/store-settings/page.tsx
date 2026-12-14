import MerchantPageShell from "@/components/MerchantDashboard/MerchantPageShell";
import StoreSettingsForm from "@/components/Merchant/StoreSettings";
import { getServerMerchantCountries } from "@/lib/api/getServerMerchantCountries";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Store Settings | Selectify Seller",
  description: "Manage your store details and logo",
};

export default async function StoreSettingsPage() {
  const countries = await getServerMerchantCountries();

  return (
    <main>
      <MerchantPageShell>
        <h1 className="mb-6 text-2xl font-medium text-dark">Store Settings</h1>
        <StoreSettingsForm countries={countries} />
      </MerchantPageShell>
    </main>
  );
}
