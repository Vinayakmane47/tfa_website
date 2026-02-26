import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "TFA Legal website disclaimer - important information about the limitations of content on this website.",
};

export default function DisclaimerPage() {
  return (
    <>
      <section className="py-14 md:py-20" style={{ backgroundColor: "var(--color-tfa-cream)" }}>
        <div className="container-wide section-padding">
          <Badge className="mb-4 bg-[var(--color-tfa-sage-light)] text-[var(--color-tfa-navy)] border-0">
            Legal
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Disclaimer</h1>
          <p className="text-sm text-muted-foreground">Last updated: January 2025</p>
        </div>
      </section>

      <section className="py-14 md:py-18">
        <div className="container-wide section-padding">
          <div className="prose-tfa max-w-3xl">
            <h2>General Information Only</h2>
            <p>
              The information on this website is provided by TFA Legal Pty Ltd (ABN 00 000 000 000)
              for general informational purposes only. It does not constitute legal advice, and you
              should not rely on it as such. Your individual circumstances are unique, and the
              information on this website may not apply to your situation.
            </p>

            <h2>No Lawyer-Client Relationship</h2>
            <p>
              Accessing this website, submitting an enquiry, or using any of the tools on this website
              (including TFA Assist) does not create a lawyer-client relationship between you and TFA
              Legal. A lawyer-client relationship is only established when you formally engage our
              services and we confirm that engagement in writing.
            </p>

            <h2>No Guarantee of Outcomes</h2>
            <p>
              Any examples, case studies, or outcomes described on this website are illustrative only
              and do not guarantee that similar results will be achieved in your matter. Legal outcomes
              depend on the specific facts and circumstances of each case.
            </p>

            <h2>TFA Assist (AI Tools)</h2>
            <p>
              The AI-assisted tools on this website (&quot;TFA Assist&quot;) are provided as a convenience
              for preliminary information purposes only. They do not provide legal advice. All outputs
              from TFA Assist are reviewed by a qualified lawyer before being relied upon. You should
              not act on the output of these tools without obtaining independent legal advice.
            </p>

            <h2>Accuracy of Information</h2>
            <p>
              While we endeavour to keep the information on this website current and accurate, we make
              no representations or warranties about the completeness, accuracy, reliability, or
              suitability of the information. Laws and regulations change frequently, and information
              on this website may not reflect the most recent developments.
            </p>

            <h2>External Links</h2>
            <p>
              This website may contain links to external websites. We are not responsible for the content,
              accuracy, or availability of external websites. Inclusion of a link does not imply
              endorsement of the linked website.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, TFA Legal excludes all liability for any loss or
              damage (including indirect or consequential loss) arising from or in connection with your
              use of this website or reliance on any information contained on it.
            </p>

            <h2>Professional Standards</h2>
            <p>
              TFA Legal is an incorporated legal practice. Liability limited by a scheme approved under
              Professional Standards Legislation.
            </p>

            <h2>Governing Law</h2>
            <p>
              This disclaimer is governed by the laws of the State of Victoria, Australia. You submit
              to the non-exclusive jurisdiction of the courts of Victoria.
            </p>

            <h2>Contact</h2>
            <p>
              If you have questions about this disclaimer, please contact us at
              hello@tfalegal.com.au or call (03) 9123 4567.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
