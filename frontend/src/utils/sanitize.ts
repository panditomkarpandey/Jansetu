import DOMPurify from 'dompurify';

export const sanitize = (input: string): string => {
  return DOMPurify.sanitize(input.trim()).slice(0, 5000);
};

export const sanitizeHtml = (html: string): string => {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'p', 'br'],
    ALLOWED_ATTR: [],
  });
};
