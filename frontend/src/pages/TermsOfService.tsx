import { AlertCircle } from 'lucide-react';

export default function TermsOfService() {
  return (
    <div style={{ minHeight: '100vh', background: '#f7f9fc', paddingTop: 100, paddingBottom: 60, paddingLeft: 16, paddingRight: 16 }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontSize: 'clamp(28px, 8vw, 36px)', fontWeight: 700, marginBottom: 12, color: 'var(--primary)' }}>Terms of Service</h1>
          <p style={{ color: '#666', fontSize: 'clamp(12px, 3vw, 14px)', lineHeight: 1.6 }}>Last Updated: January 2026 | Effective Date: January 1, 2026</p>
        </div>

        {/* Content */}
        <div style={{ background: 'white', borderRadius: 12, padding: 'clamp(20px, 5vw, 40px)', lineHeight: 1.8, color: '#333' }}>
          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 'clamp(18px, 5vw, 22px)', fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>1. Service Overview</h2>
            <p style={{ fontSize: 'clamp(14px, 2vw, 16px)' }}>
              JanSetu is a civic engagement platform that enables citizens to file complaints about local issues, track resolutions, and access government information. By using our services, you agree to these terms.
            </p>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>2. User Eligibility</h2>
            <ul style={{ marginLeft: 20 }}>
              <li>You must be at least 18 years old or have parental consent</li>
              <li>You must be a resident of India or have authorized access</li>
              <li>You must provide accurate and complete information</li>
              <li>You are responsible for maintaining account confidentiality</li>
            </ul>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>3. Acceptable Use</h2>
            <p style={{ marginBottom: 12 }}>You agree NOT to:</p>
            <ul style={{ marginLeft: 20 }}>
              <li>File false, defamatory, or abusive complaints</li>
              <li>Upload illegal, copyrighted, or explicit content</li>
              <li>Impersonate other users or officials</li>
              <li>Attempt to hack, attack, or disrupt the platform</li>
              <li>Use automated tools for scraping or spamming</li>
              <li>Violate any applicable laws or regulations</li>
            </ul>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>4. Content Rights</h2>
            <p>
              By submitting complaints and content, you grant JanSetu a non-exclusive, royalty-free license to use, modify, and display such content for civic engagement and transparency purposes. Your personal information will be handled per our Privacy Policy.
            </p>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>5. Limitation of Liability</h2>
            <p style={{ marginBottom: 12 }}>
              JanSetu is provided "as is" without warranties. We are not liable for:
            </p>
            <ul style={{ marginLeft: 20 }}>
              <li>Service interruptions or downtime</li>
              <li>Data loss or corruption</li>
              <li>Government inaction on complaints</li>
              <li>Indirect or consequential damages</li>
              <li>Third-party service failures</li>
            </ul>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>6. Intellectual Property</h2>
            <p>
              All content, logos, designs, and brand elements are owned by JanSetu or our partners. You may not reproduce, distribute, or use them without permission.
            </p>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>7. Termination</h2>
            <p>
              We reserve the right to suspend or terminate your account if you violate these terms. You may delete your account anytime through settings.
            </p>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>8. Changes to Terms</h2>
            <p>
              We may update these terms periodically. Continued use of the service constitutes acceptance of the updated terms.
            </p>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>9. Governing Law</h2>
            <p>
              These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of Indian courts.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>10. Contact</h2>
            <p>
              For questions about these terms: legal@jansetu.app
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
