import { Section } from "@/components/ui";
import { ResourcesHeader } from "@/components/resources/resources-header";

export const metadata = { title: "Partners" };

export default function PartnersPage() {
  return (
    <main>
      <ResourcesHeader active="/funding/partners" title="Partners" />
      <Section>
        <p className="display text-3xl">More to come</p>
      </Section>
    </main>
  );
}
