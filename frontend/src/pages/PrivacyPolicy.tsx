import { Mail, AlertCircle } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div style={{ minHeight: '100vh', background: '#f7f9fc', paddingTop: 100, paddingBottom: 60, paddingLeft: 16, paddingRight: 16 }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontSize: 'clamp(28px, 8vw, 36px)', fontWeight: 700, marginBottom: 12, color: 'var(--primary)' }}>Privacy Policy</h1>
          <p style={{ color: '#666', fontSize: 'clamp(12px, 3vw, 14px)', lineHeight: 1.6 }}>Last Updated: January 2026 | Effective Date: January 1, 2026</p>
        </div>

        {/* Content */}
        <div style={{ background: 'white', borderRadius: 12, padding: 'clamp(20px, 5vw, 40px)', lineHeight: 1.8, color: '#333' }}>
          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 'clamp(18px, 5vw, 22px)', fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>1. Introduction</h2>
            <p style={{ fontSize: 'clamp(14px, 2vw, 16px)' }}>
              JanSetu ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
            </p>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>2. Information We Collect</h2>
            <strong style={{ display: 'block', marginBottom: 8 }}>Personal Information:</strong>
            <ul style={{ marginLeft: 20, marginBottom: 16 }}>
              <li>Name, email address, phone number (optional)</li>
              <li>Location (ward, district, state)</li>
              <li>Age, occupation, income (optional)</li>
              <li>Account credentials and authentication data</li>
            </ul>

            <strong style={{ display: 'block', marginBottom: 8 }}>Complaint Data:</strong>
            <ul style={{ marginLeft: 20, marginBottom: 16 }}>
              <li>Complaint title, description, and category</li>
              <li>Uploaded photos and documents</li>
              <li>Complaint status and updates</li>
              <li>Geographic location coordinates</li>
            </ul>

            <strong style={{ display: 'block', marginBottom: 8 }}>Technical Information:</strong>
            <ul style={{ marginLeft: 20 }}>
              <li>IP address, browser type, operating system</li>
              <li>Device information and crash reports</li>
              <li>Cookies and session data</li>
            </ul>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>3. How We Use Your Information</h2>
            <ul style={{ marginLeft: 20 }}>
              <li>To create and maintain your account</li>
              <li>To process and track your complaints</li>
              <li>To communicate status updates and notifications</li>
              <li>To improve our services and user experience</li>
              <li>To comply with legal obligations</li>
              <li>To prevent fraud and ensure security</li>
            </ul>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>4. Data Security</h2>
            <p>
              We implement industry-standard encryption (SSL/TLS), secure authentication, and regular security audits to protect your data. However, no transmission over the internet is 100% secure. We encourage you to use strong passwords and enable two-factor authentication.
            </p>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>5. Data Retention</h2>
            <p>
              We retain personal information as long as your account is active or as required by law. Complaint data may be retained indefinitely for government accountability and public records purposes.
            </p>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>6. Your Rights</h2>
            <ul style={{ marginLeft: 20 }}>
              <li><strong>Access:</strong> Request a copy of your personal data</li>
              <li><strong>Rectification:</strong> Correct inaccurate information</li>
              <li><strong>Deletion:</strong> Request data deletion (subject to legal holds)</li>
              <li><strong>Portability:</strong> Export your data in standard formats</li>
              <li><strong>Opt-out:</strong> Unsubscribe from communications</li>
            </ul>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>7. Third-Party Services</h2>
            <p>
              We use third-party services (Firebase for authentication, Cloudinary for image storage, Groq/Gemini for AI) which have their own privacy policies. We are not responsible for their practices.
            </p>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>8. Contact Us</h2>
            <div style={{ background: '#f0f4f8', padding: 16, borderRadius: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
              <Mail size={20} style={{ color: 'var(--primary)' }} />
              <div>
                <strong>Privacy Concerns?</strong>
                <br />
                Email: privacy@jansetu.app
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
