import { Suspense } from "react";
import Navbar from "@/components/custom/navbar";
import Footer from "@/components/custom/footer";
import { Loader2 } from "lucide-react";
import SuccessClient from "./SuccessClient";

export default function CheckoutSuccess() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />

      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center">
            <Loader2 className="w-12 h-12 text-[#10b981] animate-spin" />
          </div>
        }
      >
        <SuccessClient />
      </Suspense>

      <Footer />
    </div>
  );
}
