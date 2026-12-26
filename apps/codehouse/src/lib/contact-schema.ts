import { z } from 'zod';

import type { ContactFormEmailProps } from '@repo/mail';

import { locales } from '@/i18n/config';
import { messageBlocksSchema } from '@/lib/message-blocks';

/** Sales handles website requests here. */
const CRM_URL = 'https://odoo.sandercokart.com/odoo/crm';

const optionalContactString = z.string().max(255).nullable().optional();

export const contactPayloadSchema = z
  .object({
    area: z.enum(['personal', 'commercial', 'freelance']),
    email: z.email().max(255).nullable().optional(),
    phone: optionalContactString,
    message: z.string().min(1).max(10000),
    messageBlocks: messageBlocksSchema.nullable().optional(),
    name: optionalContactString,
    website: z.url().max(2048).nullable().optional(),
    specifications: z.array(z.string().min(1).max(255)).nullable().optional(),
    locale: z.enum(locales).nullable().optional(),
  })
  .superRefine((data, ctx) => {
    if (!data.email && !data.phone) {
      ctx.addIssue({
        code: 'custom',
        path: ['email'],
        message: 'Either email or phone is required.',
      });
      ctx.addIssue({
        code: 'custom',
        path: ['phone'],
        message: 'Either email or phone is required.',
      });
    }
  });

export type ContactPayload = z.infer<typeof contactPayloadSchema>;

export function fieldErrorsFromZod(error: z.ZodError): Record<string, string[]> {
  const errors: Record<string, string[]> = {};

  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? issue.path.join('.') : '_form';
    errors[key] ??= [];
    errors[key].push(issue.message);
  }

  return errors;
}

/** Subject of the email, and with it the title of the lead in Odoo: who it is from. */
export function contactSubject(payload: ContactPayload): string {
  const sender = [payload.name, payload.email, payload.phone]
    .map(value => value?.replace(/\s+/g, ' ').trim())
    .find(Boolean);

  return `Website: ${sender ?? payload.area}`;
}

export function toContactEmailProps(payload: ContactPayload): ContactFormEmailProps {
  return {
    area: payload.area,
    message: payload.message,
    ...(payload.messageBlocks?.length ? { messageBlocks: payload.messageBlocks } : {}),
    ...(payload.name ? { name: payload.name } : {}),
    ...(payload.email ? { email: payload.email } : {}),
    ...(payload.phone ? { phone: payload.phone } : {}),
    ...(payload.website ? { website: payload.website } : {}),
    ...(payload.specifications?.length ? { specifications: payload.specifications } : {}),
    ...(payload.locale ? { locale: payload.locale } : {}),
    crmUrl: CRM_URL,
  };
}
