import { MembersOnly, PageHeader, Section, Card } from "@/components/ui";
import { Field, Input, Textarea } from "@/components/ui/form";
import { ActionForm } from "@/components/resources/action-form";
import { SignInHint } from "@/components/resources/resources-header";
import { getCurrentUser } from "@/lib/session";
import { addVenue } from "../funding/actions";

export const metadata = { title: "Venue" };
const PATH = "/venue";

export default async function VenuePage() {
  const user = await getCurrentUser();
  if (!user) return <MembersOnly eyebrow="Venue" title="Venue" next={PATH} />;
  return (
    <main>
      <PageHeader
        sketch="waag" sketchWidth={300} sketchTimed
        eyebrow="Venue"
        title="De Waag"
        lede="Friday 22 January 2027, 13:00 to 17:00, at Waag Futurelab (Waag Society) on the Nieuwmarkt in Amsterdam."
      />
      <Section title="Getting there">
        <p className="eyebrow">Address</p>
        <p className="mt-1">De Waag<br />Nieuwmarkt 4<br />1012 CR Amsterdam</p>
        <p className="mt-4">
          <a href="https://www.google.com/maps/search/?api=1&query=De+Waag%2C+Nieuwmarkt+4%2C+1012+CR+Amsterdam" target="_blank" rel="noreferrer" className="text-signal underline">Open in Google Maps ↗</a>
        </p>
      </Section>
      <Section>
        <Card>
          <h3 className="display mb-4 text-2xl">Interested in being the venue for our future events?</h3>
          {user ? (
            <ActionForm action={addVenue} submitLabel="Add candidate">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" htmlFor="v-name">
                  <Input id="v-name" name="name" required />
                </Field>
                <Field label="City" htmlFor="v-city">
                  <Input id="v-city" name="city" required defaultValue="Amsterdam" />
                </Field>
                <Field label="Address" htmlFor="v-addr">
                  <Input id="v-addr" name="address" />
                </Field>
                <Field label="Website" htmlFor="v-web">
                  <Input id="v-web" name="website" type="url" placeholder="https://" />
                </Field>
                <Field label="Capacity (people)" htmlFor="v-cap">
                  <Input id="v-cap" name="capacity" inputMode="numeric" />
                </Field>
                <Field label="Cost estimate (€)" htmlFor="v-cost">
                  <Input id="v-cost" name="costEstimate" inputMode="numeric" />
                </Field>
              </div>
              <Field label="Description" htmlFor="v-desc">
                <Textarea id="v-desc" name="description" rows={3} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Pros" htmlFor="v-pros">
                  <Textarea id="v-pros" name="pros" rows={3} />
                </Field>
                <Field label="Cons / open questions" htmlFor="v-cons">
                  <Textarea id="v-cons" name="cons" rows={3} />
                </Field>
              </div>
            </ActionForm>
          ) : (
            <SignInHint next={PATH} what="suggest a venue" />
          )}
        </Card>
      </Section>
    </main>
  );
}
