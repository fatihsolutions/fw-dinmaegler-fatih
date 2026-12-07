import Image from "next/image";
import Hero from "@/components/hero"
import AboutSection from "@/components/about"
import FeaturedHomes from "@/components/featuredhomes"
import NewsLetter from "@/components/newsletter"
import getAgents from "@/data-access-layer/agents"
import FeaturedAgents from "@/components/featuredagents"
import getHomes from "@/data-access-layer/homes"
import AppPromotion from "@/components/apppromotion"
import Footer from "@/components/footer"

export default async function Home() {

  const agents = await getAgents();
  const homes = await getHomes();






  return (
    <>
      <Hero />
      <AboutSection />
      <FeaturedHomes filteredHomes={homes.data} />
      <NewsLetter />
      <FeaturedAgents agents={agents} />
      <AppPromotion />
      <Footer />

    </>


  );

}