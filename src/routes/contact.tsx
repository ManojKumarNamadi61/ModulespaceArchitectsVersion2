import { createFileRoute } from "@tanstack/react-router";
import { company } from "@/data/company";
import { Field, SectionHeading } from "@/components/site/Field";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Module Space Architects, Hyderabad" },
      { name: "description", content: "Start your project with Module Space Architects. Send a project enquiry to the Hyderabad studio." },
      { property: "og:title", content: "Contact Module Space Architects" },
      { property: "og:description", content: "Tell us about your project and we'll get back to you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const c = company.contact;
  const details: [string, string][] = [
    ["Email address", c.email],
    ["Phone number", c.phone],
    ["Office address", c.address],
    ["Working hours", c.hours],
  ];

  return (
    <section className="container-site pt-28 sm:pt-36 md:pt-44">
      <Reveal>
        <SectionHeading eyebrow="Project Enquiry" title="Start Your Project" lead="Tell us about your project and we’ll get back to you." />
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <EnquiryForm />
          </div>
          <aside className="glass rounded-2xl p-6 md:p-8 lg:col-span-4">
            <p className="eyebrow">Official Contact Details</p>
            <dl className="mt-6 divide-y divide-hairline text-sm">
              {details.map(([label, value]) => (
                <div key={label} className="py-5">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="mt-2 leading-relaxed text-foreground"><Field>{value}</Field></dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Reveal>
    </section>
  );
}
