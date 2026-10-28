import { CONTACT } from '../data/siteData';

export default function WhatsappButton() {
  const message = encodeURIComponent('Hello Ecovation Team, I would like to discuss a project.');

  return (
    <a
      className="whatsapp-float"
      href={`${CONTACT.whatsappHref}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Ecovation on WhatsApp"
      data-tooltip="Chat on WhatsApp"
    >
      <span className="whatsapp-float__bubble" aria-hidden="true">
        <svg viewBox="0 0 24 24" role="img">
          <path d="M20.52 3.48A11.88 11.88 0 0 0 12.07 0C5.52 0 .18 5.34.18 11.89c0 2.09.55 4.14 1.59 5.94L.06 24l6.31-1.65a11.91 11.91 0 0 0 5.69 1.45h.01A11.88 11.88 0 0 0 23.94 11.9c0-3.18-1.24-6.17-3.42-8.42Zm-8.45 18.3h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.64-.24-.38a9.84 9.84 0 0 1-1.5-5.26A9.9 9.9 0 0 1 12.07 2c2.65 0 5.14 1.03 7.01 2.91a9.82 9.82 0 0 1 2.86 7c0 5.47-4.44 9.87-9.87 9.87Zm5.42-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.48a8.9 8.9 0 0 1-1.65-2.04c-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.03 1-1.03 2.45 0 1.44 1.06 2.84 1.21 3.03.15.2 2.09 3.19 5.07 4.47.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" fill="currentColor" />
        </svg>
      </span>
    </a>
  );
}
