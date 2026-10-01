import CabsPage from "@/components/CabsPage";
import CabsHero from "@/components/CabsHero";
import CabsLoading from "@/components/CabsLoading";
import { Suspense } from "react";

export const metadata = {
  title: "Available Cabs | Shivay Safar",
  description: "Explore a wide range of cab options available for your journey with Shivay Safar in Gandhidham.",
  keywords: "cab types Gandhidham, shivay safar cabs, book cab Gandhidham, sedan cab, suv cab, hatchback cab, shivay safar, shivay safar cabs, cabs in gandhidham",
};

export default function page() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-background to-background/90">
      <CabsHero />
      <Suspense fallback={<CabsLoading />}>
        <CabsPage />
      </Suspense>
    </section>
  )
}
