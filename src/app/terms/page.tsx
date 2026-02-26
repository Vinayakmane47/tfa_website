import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms and conditions for using the TFA Legal website and services.",
};

export default function TermsPage() {
  return (
    <>
      <section className="py-14 md:py-20" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <Badge className="mb-4 bg-[var(--color-tfa-sage-light)] text-[var(--color-tfa-navy)] border-0">
            Legal
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Terms of Use</h1>
          <p className="text-sm text-muted-foreground">Last updated: January 2025</p>
        </div>
      </section>

      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          <div className="prose-tfa max-w-3xl">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using the TFA Legal website (www.tfalegal.com.au), you agree to be
              bound by these Terms of Use. If you do not agree to these terms, please do not use
              this website.
            </p>

            <h2>2. Use of Website</h2>
            <p>You agree to use this website only for lawful purposes and in a manner that:</p>
            <ul>
              <li>Does not infringe the rights of any third party</li>
              <li>Does not restrict or inhibit any other person from using the website</li>
              <li>Is not unlawful, threatening, abusive, or otherwise objectionable</li>
              <li>Does not involve the transmission of unsolicited commercial communications</li>
            </ul>

            <h2>3. Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, logos, images, and software, is
              the property of TFA Legal or its content suppliers and is protected by Australian and
              international intellectual property laws. You may not reproduce, distribute, or create
              derivative works from any content on this website without our prior written consent.
            </p>

            <h2>4. Website Content</h2>
            <p>
              The content on this website is provided for general informational purposes only and does
              not constitute legal advice. Please refer to our Disclaimer for further details.
            </p>

            <h2>5. TFA Assist (AI Tools)</h2>
            <p>
              TFA Assist tools are provided on an &quot;as is&quot; basis for informational purposes
              only. By using these tools, you acknowledge that:
            </p>
            <ul>
              <li>The tools do not provide legal advice</li>
              <li>Outputs are generated using automated processes and may not be accurate</li>
              <li>All outputs should be reviewed by a qualified lawyer before being relied upon</li>
              <li>Use of these tools does not create a lawyer-client relationship</li>
              <li>We may modify, suspend, or discontinue these tools at any time</li>
            </ul>

            <h2>6. User Submissions</h2>
            <p>
              When you submit information through our website (including booking forms and contact
              forms), you consent to our collection and use of that information in accordance with
              our Privacy Policy.
            </p>

            <h2>7. Third-Party Links</h2>
            <p>
              This website may contain links to third-party websites. These links are provided for
              your convenience only. We have no control over, and accept no responsibility for, the
              content or practices of third-party websites.
            </p>

            <h2>8. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, TFA Legal and its directors, employees, and
              agents will not be liable for any direct, indirect, incidental, special, or consequential
              damages arising from your use of, or inability to use, this website.
            </p>

            <h2>9. Indemnity</h2>
            <p>
              You agree to indemnify and hold harmless TFA Legal from any claims, losses, damages,
              liabilities, and expenses (including legal fees) arising from your use of this website
              or breach of these Terms of Use.
            </p>

            <h2>10. Modifications</h2>
            <p>
              We reserve the right to modify these Terms of Use at any time. Changes will be effective
              when posted on this website. Your continued use of the website following any changes
              constitutes acceptance of the modified terms.
            </p>

            <h2>11. Governing Law</h2>
            <p>
              These Terms of Use are governed by the laws of the State of Victoria, Australia. You
              submit to the non-exclusive jurisdiction of the courts of Victoria.
            </p>

            <h2>12. Contact</h2>
            <p>
              If you have questions about these Terms of Use, please contact us at
              hello@tfalegal.com.au or call (03) 9123 4567.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
