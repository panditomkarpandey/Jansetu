import { Shield, AlertCircle, CheckCircle } from 'lucide-react';

export default function GrievancePolicy() {
  return (
    <div style={{ minHeight: '100vh', background: '#f7f9fc', paddingTop: 100, paddingBottom: 60, paddingLeft: 16, paddingRight: 16 }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontSize: 'clamp(28px, 8vw, 36px)', fontWeight: 700, marginBottom: 12, color: 'var(--primary)' }}>Grievance & Complaint Policy</h1>
          <p style={{ color: '#666', fontSize: 'clamp(12px, 3vw, 14px)', lineHeight: 1.6 }}>Fair, Transparent, and Time-Bound Resolution | User Protection</p>
        </div>

        {/* Content */}
        <div style={{ background: 'white', borderRadius: 12, padding: 'clamp(20px, 5vw, 40px)', lineHeight: 1.8, color: '#333' }}>
          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 'clamp(18px, 5vw, 22px)', fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>1. Objective</h2>
            <p style={{ fontSize: 'clamp(14px, 2vw, 16px)' }}>
              JanSetu's Grievance Policy provides a fair, transparent, and time-bound mechanism for users to lodge and track grievances related to the platform, its services, and community conduct. We are committed to resolving all grievances fairly.
            </p>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>2. Types of Grievances</h2>
            
            <div style={{ background: '#f0f4f8', padding: 16, borderRadius: 8, marginBottom: 12 }}>
              <strong>Technical Issues</strong>
              <p>App crashes, slow loading, upload failures, account access issues</p>
            </div>

            <div style={{ background: '#f0f4f8', padding: 16, borderRadius: 8, marginBottom: 12 }}>
              <strong>Service Issues</strong>
              <p>Complaints not being processed, status not updated, unclear communication</p>
            </div>

            <div style={{ background: '#f0f4f8', padding: 16, borderRadius: 8, marginBottom: 12 }}>
              <strong>Content Moderation</strong>
              <p>Inappropriate content, abuse, harassment, defamatory posts</p>
            </div>

            <div style={{ background: '#f0f4f8', padding: 16, borderRadius: 8, marginBottom: 12 }}>
              <strong>Policy Violations</strong>
              <p>Account suspension, data concerns, privacy violations</p>
            </div>

            <div style={{ background: '#f0f4f8', padding: 16, borderRadius: 8 }}>
              <strong>Billing/Payment Issues</strong>
              <p>Duplicate charges, failed transactions, refund requests</p>
            </div>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>3. How to File a Grievance</h2>
            <ol style={{ marginLeft: 20 }}>
              <li>
                <strong>Through the App:</strong> Go to Settings → Help & Support → File Grievance
              </li>
              <li>
                <strong>Via Email:</strong> grievance@jansetu.app (include details, screenshots, reference numbers)
              </li>
              <li>
                <strong>Phone Support:</strong> +91-XXXX-XXXXXX (Mon-Fri, 10 AM - 6 PM IST)
              </li>
              <li>
                <strong>Official Channels:</strong> Twitter, Facebook, Instagram (for urgent public grievances)
              </li>
            </ol>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>4. Resolution Timeline</h2>
            
            <div style={{ background: '#e8f5e9', padding: 16, borderRadius: 8, marginBottom: 12, borderLeft: '4px solid #0A9B6A' }}>
              <strong>Tier 1 (24-48 hours)</strong>
              <p>Acknowledgment and initial assessment of the grievance</p>
            </div>

            <div style={{ background: '#e8f5e9', padding: 16, borderRadius: 8, marginBottom: 12, borderLeft: '4px solid #0A9B6A' }}>
              <strong>Tier 2 (3-7 days)</strong>
              <p>Investigation and proposed solution</p>
            </div>

            <div style={{ background: '#e8f5e9', padding: 16, borderRadius: 8, borderLeft: '4px solid #0A9B6A' }}>
              <strong>Tier 3 (7-15 days)</strong>
              <p>Final resolution or escalation to management</p>
            </div>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>5. Escalation Process</h2>
            <p style={{ marginBottom: 12 }}>If you're dissatisfied with the response:</p>
            <ul style={{ marginLeft: 20 }}>
              <li>Request escalation to the Manager within 7 days of resolution</li>
              <li>Senior Manager review if still unresolved (7-15 days)</li>
              <li>Executive re-review if needed (15-30 days)</li>
              <li>Appeals to Grievance Redressal Officer (final level)</li>
            </ul>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>6. Rights & Responsibilities</h2>
            
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12, marginTop: 16 }}>Your Rights:</h3>
            <ul style={{ marginLeft: 20 }}>
              <li>Fair and impartial hearing</li>
              <li>Confidentiality of grievance details</li>
              <li>Written explanation of decisions</li>
              <li>Appeal mechanism</li>
              <li>No retaliation for filing grievance</li>
            </ul>

            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12, marginTop: 16 }}>Your Responsibilities:</h3>
            <ul style={{ marginLeft: 20 }}>
              <li>Provide accurate and detailed information</li>
              <li>Respect investigation process timelines</li>
              <li>Cooperate with resolution efforts</li>
              <li>Refrain from abusive language or threats</li>
              <li>Not file frivolous/duplicate grievances</li>
            </ul>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>7. Remedies Available</h2>
            <ul style={{ marginLeft: 20 }}>
              <li>Technical fixes or account corrections</li>
              <li>Complaint reactivation or reprocessing</li>
              <li>Refunds (where applicable)</li>
              <li>Account restoration</li>
              <li>Removal of inappropriate content</li>
              <li>Compensation for service failures</li>
            </ul>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>8. Exclusions</h2>
            <p>We cannot address grievances related to:</p>
            <ul style={{ marginLeft: 20 }}>
              <li>Government decisions on complaints (outside our control)</li>
              <li>Third-party service failures (Cloudinary, Firebase, etc.)</li>
              <li>Network/Internet issues</li>
              <li>Issues arising from user's own negligence</li>
            </ul>
          </section>

          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>9. Grievance Officer</h2>
            <div style={{ background: '#f0f4f8', padding: 20, borderRadius: 8 }}>
              <p><strong>Name:</strong> Grievance Redressal Officer</p>
              <p><strong>Email:</strong> grievance.officer@jansetu.app</p>
              <p><strong>Phone:</strong> +91-XXXX-XXXXXX (Ext: 100)</p>
              <p><strong>Office Hours:</strong> Mon-Fri, 10 AM - 6 PM IST</p>
            </div>
          </section>

          <section>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, color: 'var(--primary)' }}>10. Acknowledgment</h2>
            <p>
              We acknowledge that this is our commitment to transparency and citizen service. This policy may be updated periodically. Users will be notified of significant changes via email or in-app notifications.
            </p>
            <p style={{ marginTop: 12 }}>
              <strong>Effective Date:</strong> January 1, 2026<br />
              <strong>Last Updated:</strong> January 2026
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
