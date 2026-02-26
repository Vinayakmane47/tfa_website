import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "TFA Legal privacy policy - how we collect, use, and protect your personal information.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="py-14 md:py-20" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <Badge className="mb-4 bg-[var(--color-tfa-sage-light)] text-[var(--color-tfa-navy)] border-0">
            Legal
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground">Last updated: January 2025</p>
        </div>
      </section>

      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          <div className="prose-tfa max-w-3xl">
            <h2>1. Introduction</h2>
            <p>
              TFA Legal Pty Ltd (ABN 00 000 000 000) (&quot;TFA Legal&quot;, &quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is committed to
              protecting the privacy of your personal information. This Privacy Policy explains how we
              collect, use, disclose, and protect personal information in accordance with the Australian
              Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs).
            </p>

            <h2>2. Information We Collect</h2>
            <p>We may collect the following types of personal information:</p>
            <ul>
              <li>Name, address, phone number, and email address</li>
              <li>Date of birth and identification documents</li>
              <li>Financial information relevant to your legal matter</li>
              <li>Information about your legal matter or enquiry</li>
              <li>Health or wellbeing information (with your consent, where relevant to our integrated services)</li>
              <li>Information provided through our website forms, email, or phone communications</li>
            </ul>

            <h2>3. How We Collect Information</h2>
            <p>We collect personal information:</p>
            <ul>
              <li>Directly from you when you contact us, complete a form, or engage our services</li>
              <li>From third parties with your consent (e.g., other legal practitioners, courts, medical professionals)</li>
              <li>Through our website analytics (non-identifying information such as browser type and pages visited)</li>
            </ul>

            <h2>4. How We Use Your Information</h2>
            <p>We use your personal information to:</p>
            <ul>
              <li>Provide legal services and wellbeing support</li>
              <li>Communicate with you about your matter</li>
              <li>Process bookings and enquiries</li>
              <li>Comply with our legal and regulatory obligations</li>
              <li>Improve our services and website</li>
              <li>Send you information about our services (with your consent)</li>
            </ul>

            <h2>5. Disclosure of Information</h2>
            <p>
              We may disclose your personal information to third parties only where necessary to provide
              our services, where required by law, or with your consent. This may include:
            </p>
            <ul>
              <li>Courts and tribunals</li>
              <li>Other parties to your legal matter (as instructed by you)</li>
              <li>Our wellbeing team (with your consent)</li>
              <li>Regulatory authorities (where required by law)</li>
              <li>Service providers who assist us in operating our business (subject to confidentiality obligations)</li>
            </ul>

            <h2>6. Legal Professional Privilege</h2>
            <p>
              Communications between you and your lawyer at TFA Legal are protected by legal professional
              privilege. We will not disclose privileged information without your consent, except where
              required by law.
            </p>

            <h2>7. Security</h2>
            <p>
              We take reasonable steps to protect your personal information from misuse, interference,
              loss, unauthorised access, modification, or disclosure. This includes physical, electronic,
              and procedural safeguards.
            </p>

            <h2>8. Access and Correction</h2>
            <p>
              You have the right to request access to your personal information and to request corrections
              if you believe the information we hold is inaccurate, incomplete, or out of date. Please
              contact us to make a request.
            </p>

            <h2>9. Complaints</h2>
            <p>
              If you believe we have breached the Australian Privacy Principles, you may lodge a complaint
              with us. We will investigate and respond within 30 days. If you are not satisfied with our
              response, you may escalate your complaint to the Office of the Australian Information
              Commissioner (OAIC).
            </p>

            <h2>10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. The current version will always be
              available on our website. We encourage you to review it periodically.
            </p>

            <h2>11. Contact</h2>
            <p>
              If you have any questions about this Privacy Policy or wish to make a request regarding your
              personal information, please contact us:
            </p>
            <ul>
              <li>Email: privacy@tfalegal.com.au</li>
              <li>Phone: (03) 9123 4567</li>
              <li>Post: Privacy Officer, TFA Legal, Level 12, 180 Collins Street, Melbourne VIC 3000</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
