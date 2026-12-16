import { DarkroomHero } from "@/components/home/DarkroomHero";
import { ChooseSide } from "@/components/home/ChooseSide";
import { Arsenal } from "@/components/home/Arsenal";
import { Manifesto } from "@/components/home/Manifesto";
import { LevelSelect } from "@/components/home/LevelSelect";
import { Method } from "@/components/home/Method";
import { FinalGate } from "@/components/home/FinalGate";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "CyberDarkRoom | Cybersecurity Services & Professional Training",
  description:
    "CyberDarkRoom provides cybersecurity services including VAPT, ethical hacking, API security, SOC and incident response, alongside practical cybersecurity training programs.",
  path: "/",
});

/** Visual-first homepage: seven scenes, very little text. Detail lives on the service and course pages. */
export default function HomePage() {
  return (
    <>
      <DarkroomHero />
      <ChooseSide />
      <Arsenal />
      <Manifesto />
      <LevelSelect />
      <Method />
      <FinalGate />
    </>
  );
}
