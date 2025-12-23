import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";

import { Contact } from "@/components/sections/Contact";
import { Tools } from "@/components/sections/Tools";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Tools />
      <ProjectsGrid />
      <Contact />
    </>
  );
}
