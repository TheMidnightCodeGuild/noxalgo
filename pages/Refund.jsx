import React from "react";
import LegalPage, { Section, List, ContactBlock, COMPANY } from "@/components/LegalPage";

const Refund = () => {
  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      subtitle="How cancellations and refunds work for our services"
      intro={`This policy explains how you can cancel a service purchased from ${COMPANY.legalName} and when you are eligible for a refund. Because our work is custom and delivered in stages, refunds depend on how much work has been done.`}>
      <Section title="1. Cancelling a Project">
        <p>
          You can cancel a project at any time by emailing{" "}
          <a href={`mailto:${COMPANY.email}`} className="text-blue-400 hover:text-blue-300">
            {COMPANY.email}
          </a>{" "}
          with your name, invoice or payment reference and the reason for
          cancelling. We will confirm the cancellation within 2 business days.
        </p>
      </Section>

      <Section title="2. Refund Eligibility">
        <List
          items={[
            "Cancelled within 48 hours of payment and before work has started: full refund.",
            "Cancelled after work has started: refund of the amount paid minus the value of work completed up to the date of cancellation, based on the milestones in your proposal.",
            "Milestones you have approved, and work already delivered, are not refundable.",
            "If we are unable to deliver the agreed service, you will receive a full refund of the amount paid for the undelivered part.",
            "Payments made by mistake or charged twice for the same invoice are refunded in full.",
          ]}
        />
      </Section>

      <Section title="3. Non-Refundable Items">
        <List
          items={[
            "Third-party costs bought on your behalf with your approval, such as domain names, hosting, paid plugins, themes or licences.",
            "Consultation sessions that have already taken place.",
          ]}
        />
      </Section>

      <Section title="4. Refund Process and Timeline">
        <List
          items={[
            "Approved refunds are processed within 5–7 business days of approval.",
            "Refunds go back to the original payment method (card, UPI, net banking or wallet) through Razorpay. Your bank may take a few additional days to show the credit.",
            "Payments made by bank transfer are refunded to the same bank account.",
          ]}
        />
      </Section>

      <Section title="5. Changes in Scope">
        <p>
          If you want to change the scope of a project rather than cancel it,
          contact us. We will send a revised quotation, and any difference will
          be adjusted against your next payment or refunded as described
          above.
        </p>
      </Section>

      <ContactBlock intro="For cancellation or refund requests, contact us:" />
    </LegalPage>
  );
};

export default Refund;
