import { Section } from "@/components/ui";
import { ResourcesHeader } from "@/components/resources/resources-header";

export const metadata = { title: "Budget" };

export default function BudgetPage() {
  return (
    <main>
      <ResourcesHeader active="/funding/budget" title="Budget" />
      <Section>
        <p className="display text-3xl">More to come</p>
      </Section>
    </main>
  );
}
