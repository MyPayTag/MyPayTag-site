import { EnterPaytagPage } from "@/components/pay/enter-paytag-page";

export const metadata = {
  robots: { index: false, follow: false, noarchive: true },
  title: "Enter Paytag",
  description: "Connect a wallet and preview MyPayTag payment options for a Paytag.",
};

export default function PayByPaytagPage() {
  return <EnterPaytagPage />;
}
