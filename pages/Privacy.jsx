import React from "react";
import LegalPage, { Section, List, ContactBlock, COMPANY } from "@/components/LegalPage";

const Privacy = () => {
  return (
    <LegalPage
      title="Privacy Policy"
      subtitle="We value your privacy and are committed to protecting your data"
      intro={`This Privacy Policy explains how ${COMPANY.legalName} ("NOXALGO", "we", "us") collects, uses, shares and protects personal data when you visit ${COMPANY.website}, contact us, apply for a job, or buy our services. It applies to NOXALGO and to brands operated by NOXALGO LLP, except where a brand publishes its own privacy policy. We process personal data in line with the Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000.`}>
      <Section title="1. Information We Collect">
        <p className="font-medium text-white">Information you give us</p>
        <List
          items={[
            "Enquiries: your name, email address, phone number, company name and the details of your project when you use our contact form or write to us.",
            "Job applications: your name, email address, the position you apply for, your cover letter and your resume/CV.",
            "Clients: billing name, billing address, GSTIN (if applicable) and the communication and project material we exchange while delivering services.",
          ]}
        />
        <p className="font-medium text-white">Information collected automatically</p>
        <List
          items={[
            "Technical data such as IP address, browser type, device and operating system.",
            "Usage data such as pages visited and time spent, collected through cookies and Google Analytics.",
          ]}
        />
        <p className="font-medium text-white">Payment information</p>
        <p>
          Payments are processed by our payment partner, Razorpay, over a
          secure connection. We never see or store your full card number, CVV,
          UPI PIN or net-banking credentials. We only receive the payment
          status, amount, transaction reference and the contact details you
          enter at checkout.
        </p>
      </Section>

      <Section title="2. How We Use Your Information">
        <List
          items={[
            "To respond to your enquiries and prepare proposals and quotations.",
            "To deliver, invoice and support the services you purchase.",
            "To process payments, issue receipts and handle refunds.",
            "To evaluate job applications and contact candidates.",
            "To improve our website and understand how it is used.",
            "To send you updates about our services, only where you have agreed to receive them. You can opt out at any time.",
            "To meet legal, tax, accounting and regulatory obligations and to prevent fraud.",
          ]}
        />
      </Section>

      <Section title="3. Sharing Your Information">
        <p>
          We do not sell or rent your personal data. We share it only with
          service providers who help us run our business, and only as much as
          they need:
        </p>
        <List
          items={[
            "Payment processing: Razorpay.",
            "Website hosting and infrastructure: Vercel.",
            "Database hosting: MongoDB Atlas.",
            "Email delivery and analytics providers, including Google Analytics.",
            "Government authorities, courts or regulators where required by law.",
          ]}
        />
        <p>
          These providers are required to keep your data secure and use it
          only to provide their services to us. Some of them may store data on
          servers outside India.
        </p>
      </Section>

      <Section title="4. Cookies">
        <p>
          We use cookies that are necessary for the website to work and
          analytics cookies that help us understand visits. You can block or
          delete cookies in your browser settings; parts of the website may not
          work as intended if you do.
        </p>
      </Section>

      <Section title="5. Data Retention">
        <List
          items={[
            "Enquiries: up to 2 years after our last communication, unless they become a client engagement.",
            "Client and payment records: as long as required by tax and accounting laws (generally 8 years).",
            "Job applications: up to 12 months, so we can consider you for other openings, unless you ask us to delete them sooner.",
          ]}
        />
      </Section>

      <Section title="6. Security">
        <p>
          We use reasonable technical and organisational safeguards, including
          encrypted (HTTPS) connections and restricted access, to protect your
          data. No method of transmission or storage is completely secure, but
          we work to protect your information and will notify you and the
          authorities of a personal data breach where the law requires it.
        </p>
      </Section>

      <Section title="7. Your Rights">
        <p>Subject to applicable law, you may:</p>
        <List
          items={[
            "Ask for a summary of the personal data we hold about you.",
            "Ask us to correct, complete or update your data.",
            "Ask us to erase your data where we no longer need it.",
            "Withdraw consent you have given, for example to marketing emails.",
            "Nominate another person to exercise these rights on your behalf.",
            "Raise a grievance with us, and if unresolved, with the Data Protection Board of India.",
          ]}
        />
        <p>
          To exercise any of these rights, email us at{" "}
          <a href={`mailto:${COMPANY.email}`} className="text-blue-400 hover:text-blue-300">
            {COMPANY.email}
          </a>
          . We will respond within 30 days.
        </p>
      </Section>

      <Section title="8. Children">
        <p>
          Our services are meant for businesses and adults. We do not knowingly
          collect personal data from anyone under 18 without verifiable
          parental consent.
        </p>
      </Section>

      <Section title="9. Changes to This Policy">
        <p>
          We may update this policy from time to time. The latest version will
          always be on this page with its “Last updated” date.
        </p>
      </Section>

      <ContactBlock intro="For questions, requests or grievances about this Privacy Policy, contact our Grievance Officer:" />
    </LegalPage>
  );
};

export default Privacy;
