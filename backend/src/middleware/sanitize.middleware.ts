import { Request, Response, NextFunction } from 'express';
import createDOMPurify from 'dompurify';
import { JSDOM } from 'jsdom';

const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window as any);

const clean = (v: any): any => {
  if (typeof v === 'string') {
    return DOMPurify.sanitize(v.trim()).slice(0, 5000);
  }
  if (Array.isArray(v)) return v.map(clean);
  if (v && typeof v === 'object') {
    return Object.fromEntries(
      Object.entries(v).map(([k, x]) => [k, clean(x)])
    );
  }
  return v;
};

export const sanitize = (req: Request, _: Response, next: NextFunction) => {
  req.body = clean(req.body);
  req.query = clean(req.query) as any;
  next();
};
