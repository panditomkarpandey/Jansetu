import { BookOpen, FileText } from 'lucide-react';

export default function RTIAct2005() {
  return (
    <div style={{ minHeight: '100vh', background: '#f7f9fc', paddingTop: 100, paddingBottom: 60, paddingLeft: 16, paddingRight: 16 }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontSize: 'clamp(28px, 8vw, 36px)', fontWeight: 700, marginBottom: 12, color: 'var(--primary)' }}>Right to Information Act, 2005</h1>
          <p style={{ color: '#666', fontSize: 'clamp(12px, 3vw, 14px)', lineHeight: 1.6 }}>Empowering Citizens with Information Access | Transparency & Accountability</p>
        </div>

        {/* Content */}
        <div style={{ background: 'white', borderRadius: 12, padding: 'clamp(20px, 5vw, 40px)', lineHeight: 1.8, color: '#333' }}>
          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 'clamp(18px, 5vw, 22px)', fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>What is RTI?</h2>
            <p style={{ fontSize: 'clamp(14px, 2vw, 16px)' }}>
              The Right to Information (RTI) Act, 2005 is a landmark legislation that empowers every citizen of India to seek information from public authorities. This law promotes transparency and accountability in governance.
            </p>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>Key Features</h2>
            <div style={{ background: '#f0f4f8', padding: 20, borderRadius: 8, marginBottom: 12 }}>
              <strong style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <FileText size={18} style={{ color: 'var(--primary)' }} />
                Right to Access
              </strong>
              <p style={{ marginLeft: 26 }}>Any citizen can request information from any public authority</p>
            </div>

            <div style={{ background: '#f0f4f8', padding: 20, borderRadius: 8, marginBottom: 12 }}>
              <strong style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <FileText size={18} style={{ color: 'var(--primary)' }} />
                30-Day Response
              </strong>
              <p style={{ marginLeft: 26 }}>Authorities must respond within 30 days (45 days in complex cases)</p>
            </div>

            <div style={{ background: '#f0f4f8', padding: 20, borderRadius: 8, marginBottom: 12 }}>
              <strong style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <FileText size={18} style={{ color: 'var(--primary)' }} />
                Low Cost
              </strong>
              <p style={{ marginLeft: 26 }}>Application fee: ₹10 (₹100 for digital copies)</p>
            </div>

            <div style={{ background: '#f0f4f8', padding: 20, borderRadius: 8 }}>
              <strong style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <FileText size={18} style={{ color: 'var(--primary)' }} />
                Appeal Process
              </strong>
              <p style={{ marginLeft: 26 }}>Can appeal to First Appellate Authority if dissatisfied</p>
            </div>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>Exemptions</h2>
            <p>Information may be exempted if it:</p>
            <ul style={{ marginLeft: 20 }}>
              <li>Threatens national security or sovereignty</li>
              <li>Violates personal privacy</li>
              <li>Is part of ongoing investigation or legal proceedings</li>
              <li>Concerns commercial secrets</li>
              <li>Is prohibited by law</li>
            </ul>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>How to File RTI with JanSetu</h2>
            <ol style={{ marginLeft: 20 }}>
              <li><strong>Go to RTI Generator:</strong> Navigate to the RTI section in our app</li>
              <li><strong>Select Department:</strong> Choose the government department/organization</li>
              <li><strong>Describe Request:</strong> Clearly specify what information you need</li>
              <li><strong>Provide Details:</strong> Add your contact information and delivery method</li>
              <li><strong>Submit:</strong> Our tool generates a formal RTI application</li>
              <li><strong>Track Status:</strong> Monitor response status in your dashboard</li>
            </ol>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>Tips for Effective RTI</h2>
            <ul style={{ marginLeft: 20 }}>
              <li>Be specific: Ask for exact documents or information</li>
              <li>Mention relevant sections if applicable</li>
              <li>Set realistic expectations on timelines</li>
              <li>Keep copies of all correspondence</li>
              <li>Appeal within 90 days if denied</li>
              <li>Consider filing with multiple departments</li>
            </ul>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>Central Information Commission</h2>
            <p>
              If your RTI request is not properly handled, you can escalate to the Central Information Commission. They oversee RTI compliance across India.
            </p>
            <p style={{ marginTop: 12 }}>
              <strong>Official Website:</strong> <a href="https://cic.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>cic.gov.in</a>
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>Additional Resources</h2>
            <ul style={{ marginLeft: 20 }}>
              <li><a href="https://rti.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>RTI.gov.in</a> - Official RTI Portal</li>
              <li><a href="https://pib.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>PIB.gov.in</a> - Press Information Bureau</li>
              <li>Local RTI Help Centers - Available in most districts</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
