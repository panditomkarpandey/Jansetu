import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const REQUIRED_ENV_VARS = [
  'EMAIL_USER',
  'CLIENT_ID',
  'CLIENT_SECRET',
  'REFRESH_TOKEN',
] as const;

for (const key of REQUIRED_ENV_VARS) {
  if (!process.env[key]) {
    throw new Error(`Missing required env var: ${key}`);
  }
}

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

if (process.env.NODE_ENV !== 'test') {
  transporter
    .verify()
    .then(() => console.log('Email server is ready to send messages'))
    .catch((error: Error) => console.error('Error connecting to email server:', error));
}

export type SendEmailInput = {
  to: string;
  subject: string;
  text?: string;
  html?: string;
};

export const sendEmail = async ({ to, subject, text, html }: SendEmailInput) => {
  if (!to || !subject) {
    throw new Error('Both "to" and "subject" are required.');
  }

  const info = await transporter.sendMail({
    from: `"JanSetu" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text: text ?? '',
    html: html ?? text ?? '',
  });

  return info;
};

export type AppEmailTemplateInput = {
  recipientName?: string;
  title: string;
  message: string;
  ctaText?: string;
  ctaUrl?: string;
};

export const buildAppEmailTemplate = ({
  recipientName = 'User',
  title,
  message,
  ctaText,
  ctaUrl,
}: AppEmailTemplateInput) => {
  const text = `Hi ${recipientName},

${title}

${message}
${ctaText && ctaUrl ? `\n${ctaText}: ${ctaUrl}` : ''}

- JanSetu Team`;

  const html = `
  <div style="font-family: Arial, sans-serif; line-height:1.6; color:#222;">
    <h2 style="margin-bottom:8px;">${title}</h2>
    <p>Hi ${recipientName},</p>
    <p>${message}</p>
    ${
      ctaText && ctaUrl
        ? `<p><a href="${ctaUrl}" style="display:inline-block;padding:10px 14px;background:#1d4ed8;color:#fff;text-decoration:none;border-radius:6px;">${ctaText}</a></p>`
        : ''
    }
    <p style="margin-top:24px;">- JanSetu Team</p>
  </div>`;

  return { text, html };
};

// ------------------------
// Complaint notification templates/helpers
// ------------------------

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

export type ComplaintReceivedTemplateInput = {
  recipientName?: string;
  complaintId: string;
  area: string;
  title: string;
};

export const buildComplaintReceivedTemplate = ({
  recipientName = 'User',
  complaintId,
  area,
  title,
}: ComplaintReceivedTemplateInput) => {
  const text = `Hi ${recipientName},

Your complaint has been received successfully.

Complaint ID: ${complaintId}
Area: ${area}
Title: ${title}

We will keep you updated on further status.

- JanSetu Team`;

  const html = `
  <div style="font-family: Arial, sans-serif; line-height:1.6; color:#222;">
    <h2 style="margin-bottom:8px;">Complaint Received</h2>
    <p>Hi ${escapeHtml(recipientName)},</p>
    <p>Your complaint has been received successfully.</p>
    <p>
      <strong>Complaint ID:</strong> ${escapeHtml(complaintId)}<br/>
      <strong>Area:</strong> ${escapeHtml(area)}<br/>
      <strong>Title:</strong> ${escapeHtml(title)}
    </p>
    <p>We will keep you updated on further status.</p>
    <p style="margin-top:24px;">- JanSetu Team</p>
  </div>`;

  return { text, html };
};

export type MlaThresholdTemplateInput = {
  mlaName?: string;
  area: string;
  complaintCount: number;
};

export const buildMlaThresholdTemplate = ({
  mlaName = 'MLA',
  area,
  complaintCount,
}: MlaThresholdTemplateInput) => {
  const text = `Hi ${mlaName},

Alert: More than 10 complaints have been reported in your area.

Area: ${area}
Current complaint count: ${complaintCount}

Please review and take necessary action.

- JanSetu Team`;

  const html = `
  <div style="font-family: Arial, sans-serif; line-height:1.6; color:#222;">
    <h2 style="margin-bottom:8px;">High Complaint Alert</h2>
    <p>Hi ${escapeHtml(mlaName)},</p>
    <p>Alert: More than <strong>10 complaints</strong> have been reported in your area.</p>
    <p>
      <strong>Area:</strong> ${escapeHtml(area)}<br/>
      <strong>Current complaint count:</strong> ${complaintCount}
    </p>
    <p>Please review and take necessary action.</p>
    <p style="margin-top:24px;">- JanSetu Team</p>
  </div>`;

  return { text, html };
};

export const sendComplaintReceivedEmail = async (input: {
  to: string;
  recipientName?: string;
  complaintId: string;
  area: string;
  title: string;
}) => {
  const { text, html } = buildComplaintReceivedTemplate(input);
  return sendEmail({
    to: input.to,
    subject: `JanSetu | Complaint Received (${input.complaintId})`,
    text,
    html,
  });
};

export const sendMlaThresholdEmail = async (input: {
  to: string;
  mlaName?: string;
  area: string;
  complaintCount: number;
}) => {
  const { text, html } = buildMlaThresholdTemplate(input);
  return sendEmail({
    to: input.to,
    subject: `JanSetu Alert | High Complaints in ${input.area}`,
    text,
    html,
  });
};

export const sendComplaintUpdate = async (
  to: string,
  recipientName: string,
  status: string,
  message: string
) => {
  const { text, html } = buildAppEmailTemplate({
    recipientName,
    title: `Complaint Status Update: ${status}`,
    message,
  });

  return sendEmail({
    to,
    subject: `JanSetu | Status Update`,
    text,
    html,
  });
};

export const sendRTIConfirmation = async (to: string, subject: string, department: string) => {
  const { text, html } = buildAppEmailTemplate({
    recipientName: 'User',
    title: 'RTI Request Submitted',
    message: `Your RTI request has been submitted successfully.\n\nSubject: ${subject}\nDepartment: ${department}\n\nYou will receive updates on your request status.`,
  });

  return sendEmail({
    to,
    subject: `JanSetu | RTI Request Received`,
    text,
    html,
  });
};

export default sendEmail;