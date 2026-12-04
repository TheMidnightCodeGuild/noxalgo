import React from "react";
import LegalPage, { Section, List, ContactBlock, COMPANY } from "@/components/LegalPage";

const Shipping = () => {
  return (
    <LegalPage
      title="Shipping & Delivery Policy"
      subtitle="How our services are delivered"
      intro={`${COMPANY.legalName} provides digital services only. We do not sell or ship physical goods, so no physical shipping or shipping charges apply.`}>
      <Section title="1. How We Deliver">
        <List
          items={[
            "Websites and applications are delivered online: deployed to your hosting or domain, or handed over through a code repository, as agreed in your proposal.",
            "Designs, documents, reports and other files are delivered by email or through a shared online link.",
            "Consultation and support are delivered over video calls, phone or email.",
          ]}
        />
      </Section>

      <Section title="2. Delivery Timelines">
        <List
          items={[
            "We confirm your order by email within 1 business day of receiving payment.",
            "Work starts on the date agreed in your proposal, usually within 3–5 business days of the advance payment.",
            "Each project has a delivery schedule with milestones in its proposal. Typical projects take 1–8 weeks depending on scope.",
            "Delays caused by pending content, feedback or approvals from your side extend the timeline by the same period.",
          ]}
        />
      </Section>

      <Section title="3. Delivery Confirmation">
        <p>
          We notify you by email when each milestone and the final deliverable
          is ready. A deliverable counts as delivered when it is made available
          to you online or sent to your registered email address.
        </p>
      </Section>

      <Section title="4. Problems With Delivery">
        <p>
          If you have not received a deliverable by the agreed date, or cannot
          access it, email{" "}
          <a href={`mailto:${COMPANY.email}`} className="text-blue-400 hover:text-blue-300">
            {COMPANY.email}
          </a>
          . We will respond within 2 business days.
        </p>
      </Section>

      <ContactBlock intro="For questions about delivery, contact us:" />
    </LegalPage>
  );
};

export default Shipping;
