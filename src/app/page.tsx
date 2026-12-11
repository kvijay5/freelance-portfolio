
import Hero from "@/components/sections/Hero";
import { Services } from "@/components/Services";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { TechStack } from "@/components/sections/TechStack";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Services />
      <SelectedWork />
      <TechStack />
      <Approach />
      <Contact />
    </main>
  );
}
