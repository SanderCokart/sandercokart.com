import { Body, Button, Column, Container, Head, Heading, Html, Link, Row, Section, Tailwind, Text } from 'react-email';

import { Fragment } from 'react';

import type { ReactNode } from 'react';

/** One line of the message. The website sends formatting as data, never as HTML. */
export interface MessageBlock {
  type: 'paragraph' | 'bullet' | 'number';
  children: { text: string; bold?: boolean; italic?: boolean }[];
}

export interface ContactFormEmailProps {
  area: 'personal' | 'commercial' | 'freelance';
  name?: string;
  email?: string;
  phone?: string;
  website?: string;
  message: string;
  /** The same message with formatting. Without it, `message` is shown as typed. */
  messageBlocks?: MessageBlock[];
  specifications?: string[];
  /** Language the visitor used on the site, so sales knows how to answer. */
  locale?: 'en' | 'nl';
  /** Where sales handles the request, e.g. the CRM in Odoo. */
  crmUrl?: string;
}

const areaLabels = {
  personal: 'Persoonlijke website',
  commercial: 'Zakelijke website',
  freelance: 'Freelance opdracht',
} as const;

const localeLabels = { en: 'Engels', nl: 'Nederlands' } as const;

/**
 * Internal mail for sales about a new project request. It is read in a mail client and inside the lead in Odoo.
 * No hidden preview text: Odoo drops `display: none` and would show it above the mail.
 * The email address is plain text on purpose: an answer has to be sent from the lead, or Odoo does not know about it.
 */
export const ContactFormEmail = ({
  area,
  name,
  email,
  phone,
  website,
  message,
  messageBlocks,
  specifications,
  locale,
  crmUrl,
}: ContactFormEmailProps) => {
  const sender = name ?? email ?? phone;
  const phoneHref = phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : undefined;

  return (
    <Html lang="nl">
      <Head />
      <Tailwind
        config={{
          theme: {
            extend: {
              colors: {
                primary: '#4c1d95',
                accent: '#10b981',
              },
            },
          },
        }}>
        <Body className="m-0 bg-neutral-100 px-3 py-8 font-sans">
          <Container className="mx-auto max-w-[600px] overflow-hidden rounded-xl border border-solid border-neutral-200 bg-white">
            <Section className="bg-primary border-accent border-0 border-b-4 border-solid px-8 py-7">
              <Text className="m-0 text-sm font-semibold text-emerald-300">Nieuwe aanvraag via de website</Text>
              <Heading as="h1" className="m-0 mt-1 text-2xl leading-8 font-bold break-words text-white">
                {sender}
              </Heading>
              <Text className="m-0 mt-1 text-base text-violet-200">{areaLabels[area]}</Text>
            </Section>

            <Section className="px-8 pt-7">
              <SectionTitle>Wat zoekt deze klant?</SectionTitle>
              {messageBlocks?.length ? (
                <Message blocks={messageBlocks} />
              ) : (
                <Text className="m-0 text-base leading-7 break-words whitespace-pre-wrap text-neutral-900">
                  {message}
                </Text>
              )}
            </Section>

            {specifications?.length ? (
              <Section className="px-8 pt-7">
                <SectionTitle>Wensen</SectionTitle>
                {specifications.map((specification, index) => (
                  <Text key={index} className="m-0 text-base leading-7 break-words text-neutral-900">
                    <span className="text-accent font-bold">✓</span>&nbsp; {specification}
                  </Text>
                ))}
              </Section>
            ) : null}

            <Section className="px-8 pt-7">
              <SectionTitle>Gegevens</SectionTitle>
              <Detail label="Naam">{name ?? <span className="text-neutral-500">Niet ingevuld</span>}</Detail>
              {email ? <Detail label="E-mail">{email}</Detail> : null}
              {phone ? (
                <Detail label="Telefoon">
                  <Link href={phoneHref} className="text-primary underline">
                    {phone}
                  </Link>
                </Detail>
              ) : null}
              {website ? (
                <Detail label="Huidige website">
                  <Link href={website} className="text-primary underline">
                    {website}
                  </Link>
                </Detail>
              ) : null}
              {locale ? <Detail label="Taal">{localeLabels[locale]}</Detail> : null}
            </Section>

            <Section className="px-8 py-7">
              <Section className="rounded-lg bg-emerald-50 px-5 py-5">
                <Text className="m-0 text-base font-bold text-neutral-900">Volgende stap</Text>
                <Text className="m-0 mt-1 text-sm leading-6 text-neutral-700">
                  {email
                    ? 'Antwoord vanuit de lead in Odoo. Dan ziet iedereen het hele gesprek.'
                    : 'Er is geen e-mailadres ingevuld. Bel de klant en zet een notitie in de lead in Odoo.'}
                </Text>
                {!email && phone ? (
                  <Button
                    href={phoneHref}
                    className="bg-primary mt-4 mr-3 rounded-lg px-5 py-3 text-sm font-bold text-white no-underline">
                    Bel {phone}
                  </Button>
                ) : null}
                {crmUrl ? (
                  <Button
                    href={crmUrl}
                    className="border-primary text-primary mt-4 rounded-lg border border-solid bg-white px-5 py-3 text-sm font-bold no-underline">
                    Open leads in Odoo
                  </Button>
                ) : null}
              </Section>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

function Message({ blocks }: { blocks: MessageBlock[] }) {
  // Lines of the same kind belong together, so list items end up in one list.
  const groups: MessageBlock[][] = [];
  for (const block of blocks) {
    const group = groups.at(-1);
    if (group?.[0]?.type === block.type) group.push(block);
    else groups.push([block]);
  }

  return groups.map((group, index) => {
    if (group[0]?.type === 'paragraph') {
      return group.map((block, line) => (
        <Text key={`${index}-${line}`} className="m-0 min-h-3 text-base leading-7 break-words text-neutral-900">
          {block.children.length ? <Spans block={block} /> : <>&nbsp;</>}
        </Text>
      ));
    }

    const List = group[0]?.type === 'number' ? 'ol' : 'ul';

    return (
      <List key={index} className="my-1 pl-6 text-base leading-7 text-neutral-900">
        {group.map((block, line) => (
          <li key={line} className="break-words">
            <Spans block={block} />
          </li>
        ))}
      </List>
    );
  });
}

function Spans({ block }: { block: MessageBlock }) {
  return block.children.map(({ bold, italic, text }, index) => {
    const content = italic ? <em>{text}</em> : text;

    return bold ? <strong key={index}>{content}</strong> : <Fragment key={index}>{content}</Fragment>;
  });
}

function SectionTitle({ children }: { children: string }) {
  return (
    <Heading as="h2" className="text-primary m-0 mb-2 text-sm font-bold">
      {children}
    </Heading>
  );
}

function Detail({ children, label }: { children: ReactNode; label: string }) {
  return (
    <Row className="border-0 border-t border-solid border-neutral-200">
      <Column className="w-[140px] py-2.5 pr-3 align-top text-sm text-neutral-600">{label}</Column>
      <Column className="py-2.5 align-top text-sm font-semibold break-all text-neutral-900">{children}</Column>
    </Row>
  );
}

export default ContactFormEmail;

ContactFormEmail.PreviewProps = {
  area: 'commercial',
  name: 'Jan de Bakker',
  email: 'jan@example.com',
  phone: '06 12345678',
  website: 'https://example.com',
  message:
    'Hallo, wij zoeken een nieuwe website voor onze bakkerij.\n\nOp de site moeten onze openingstijden en het assortiment staan.',
  specifications: ['Taart bestellen via een formulier', 'Ook in het Engels'],
  locale: 'nl',
  crmUrl: 'https://odoo.example.com/odoo/crm',
} as ContactFormEmailProps;
