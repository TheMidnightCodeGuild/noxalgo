import React from "react";
import Link from "next/link";
import LegalPage, { Section, List, ContactBlock, COMPANY } from "@/components/LegalPage";

const Terms = () => {
  return (
    <LegalPage
      title="Terms & Conditions"
      subtitle="The terms that govern use of our website and services"
      intro={`These Terms & Conditions ("Terms") apply to your use of ${COMPANY.website} and to services purchased from ${COMPANY.legalName} ("NOXALGO", "we", "us"). By using the website or paying for our services, you agree to these Terms.`}>
      <Section title="1. About Us">
        <p>
          {COMPANY.legalName} is a limited liability partnership registered in
          India. We provide web development, e-commerce development and
          consultation, and AI &amp; automation services. Mindalgo
          (mindalgo.noxalgo.in) is a brand of {COMPANY.legalName} and has its
          own terms of use.
        </p>
      </Section>

      <Section title="2. Services, Quotations and Pricing">
        <List
          items={[
            "Our services are custom. Before any work begins we share a written proposal or quotation describing the scope, deliverables, timeline and price.",
            "All prices are in Indian Rupees (INR) and exclusive of GST and other applicable taxes unless stated otherwise.",
            "The scope and price in the accepted proposal, invoice or payment link are what you pay for. Work outside that scope is quoted and billed separately.",
          ]}
        />
      </Section>

      <Section title="3. Payments">
        <List
          items={[
            "Payments can be made online through Razorpay (credit/debit card, UPI, net banking and wallets) or by bank transfer against our invoice.",
            "Projects are usually billed in milestones, with an advance before work starts. The schedule is set out in your proposal.",
            "We may pause work if a payment is overdue, and resume once it is received.",
            "You are responsible for any charges your bank applies.",
          ]}
        />
      </Section>

      <Section title="4. Your Responsibilities">
        <List
          items={[
            "Provide accurate information, content, feedback and approvals on time.",
            "Make sure any content, logos or material you give us does not infringe anyone else’s rights.",
            "Keep any access credentials we share with you secure.",
          ]}
        />
      </Section>

      <Section title="5. Intellectual Property">
        <p>
          Once you have paid in full, you own the final deliverables created
          specifically for you, unless the proposal says otherwise.
          Third-party software, libraries, fonts, images and our own
          pre-existing tools remain the property of their owners and are
          licensed to you under their own terms. We may show the project in
          our portfolio unless you ask us not to.
        </p>
        <p>
          All content on this website, including text, graphics and logos,
          belongs to {COMPANY.legalName} and may not be copied without our
          written permission.
        </p>
      </Section>

      <Section title="6. Cancellations and Refunds">
        <p>
          Cancellations and refunds are governed by our{" "}
          <Link href="/Refund" className="text-blue-400 hover:text-blue-300">
            Refund &amp; Cancellation Policy
          </Link>
          . How services are delivered is described in our{" "}
          <Link href="/Shipping" className="text-blue-400 hover:text-blue-300">
            Shipping &amp; Delivery Policy
          </Link>
          .
        </p>
      </Section>

      <Section title="7. Confidentiality">
        <p>
          Each party will keep the other’s confidential business information
          private and use it only for the project, except where disclosure is
          required by law.
        </p>
      </Section>

      <Section title="8. Limitation of Liability">
        <p>
          We deliver our services with reasonable skill and care. To the extent
          permitted by law, we are not liable for indirect or consequential
          losses such as loss of profit, revenue or data, and our total
          liability for any claim is limited to the amount you paid us for the
          service the claim relates to.
        </p>
      </Section>

      <Section title="9. Use of the Website">
        <p>
          You agree not to misuse the website, attempt to gain unauthorised
          access to it, or use it for any unlawful purpose. Links to
          third-party websites are provided for convenience and we are not
          responsible for their content.
        </p>
      </Section>

      <Section title="10. Governing Law">
        <p>
          These Terms are governed by the laws of India. Any dispute will first
          be resolved through good-faith discussion and, failing that, will be
          subject to the exclusive jurisdiction of the courts at Ujjain, Madhya Pradesh.
        </p>
      </Section>

      <Section title="11. Changes to These Terms">
        <p>
          We may update these Terms from time to time. The version on this page
          at the time you accept a proposal or make a payment applies to that
          engagement.
        </p>
      </Section>

      <ContactBlock intro="If you have any questions about these Terms, contact us:" />
    </LegalPage>
  );
};

export default Terms;
