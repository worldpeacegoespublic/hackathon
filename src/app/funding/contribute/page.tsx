import { Section } from "@/components/ui";
import { ResourcesHeader } from "@/components/resources/resources-header";

export const metadata = { title: "Contribute" };

export default function ContributePage() {
  return (
    <main>
      <ResourcesHeader active="/funding/contribute" title="Contribute" />
      <Section>
        <p className="display text-3xl">More to come</p>
      </Section>
    </main>
  );
}
