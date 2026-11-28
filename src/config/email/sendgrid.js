// Configure the SendGrid client used for outgoing transactional and marketing emails.
import sgMail from "@sendgrid/mail";

const { SENDGRID_API_KEY } = process.env;

// The API key is required for all email requests.
sgMail.setApiKey(SENDGRID_API_KEY);

export default sgMail;
