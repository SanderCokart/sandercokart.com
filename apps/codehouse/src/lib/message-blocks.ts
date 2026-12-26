import { z } from 'zod';

/**
 * A formatted message as plain data. The editor's HTML never leaves the browser: the server and the mail only know
 * these blocks, so a visitor cannot send markup, links or images.
 */
export const messageBlocksSchema = z
  .array(
    z.object({
      type: z.enum(['paragraph', 'bullet', 'number']),
      children: z
        .array(
          z.object({
            text: z.string().min(1).max(10000),
            bold: z.boolean().optional(),
            italic: z.boolean().optional(),
          }),
        )
        .max(500),
    }),
  )
  .max(1000)
  .refine(
    blocks =>
      blocks.reduce((sum, block) => sum + block.children.reduce((n, { text }) => n + text.length, 0), 0) <= 10000,
  );

export type MessageBlock = z.infer<typeof messageBlocksSchema>[number];
type MessageSpan = MessageBlock['children'][number];
type Marks = Pick<MessageSpan, 'bold' | 'italic'>;

const INLINE_TAGS = new Set(['A', 'ABBR', 'CODE', 'FONT', 'LABEL', 'MARK', 'S', 'SMALL', 'SPAN', 'SUB', 'SUP', 'U']);
const DROPPED_TAGS = new Set([
  ...[
    'AUDIO',
    'BUTTON',
    'CANVAS',
    'EMBED',
    'HEAD',
    'IFRAME',
    'IMG',
    'INPUT',
    'LINK',
    'MATH',
    'META',
    'NOSCRIPT',
    'OBJECT',
  ],
  ...['SCRIPT', 'SELECT', 'STYLE', 'SVG', 'TEMPLATE', 'TEXTAREA', 'TITLE', 'VIDEO'],
]);

/** Pasted HTML, rebuilt from scratch with only bold, italic, lists and lines. No attribute survives. */
export function toSafeFragment(html: string): DocumentFragment {
  const fragment = document.createDocumentFragment();
  // DOMParser makes an inert document: scripts do not run and images do not load.
  copySafely(new DOMParser().parseFromString(html, 'text/html').body, fragment);

  return fragment;
}

function copySafely(source: Node, target: Node): void {
  for (const node of source.childNodes) {
    if (node.nodeType === Node.TEXT_NODE) {
      target.appendChild(document.createTextNode(node.textContent ?? ''));
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const tag = node.nodeName.toUpperCase();
      if (DROPPED_TAGS.has(tag)) continue;

      let parent = target;
      for (const name of safeTags(node as HTMLElement, tag)) {
        parent = parent.appendChild(document.createElement(name));
      }
      copySafely(node, parent);
    }
  }
}

function safeTags(element: HTMLElement, tag: string): string[] {
  if (tag === 'UL' || tag === 'OL' || tag === 'LI' || tag === 'BR') return [tag];

  // Word processors put bold and italic in styles, and Google Docs wraps everything in a <b> that is not bold.
  const { fontStyle, fontWeight } = element.style ?? {};
  const bold = fontWeight ? fontWeight === 'bold' || Number(fontWeight) >= 600 : tag === 'B' || tag === 'STRONG';
  const italic = fontStyle ? fontStyle === 'italic' : tag === 'I' || tag === 'EM';
  const isInline = INLINE_TAGS.has(tag) || ['B', 'STRONG', 'I', 'EM'].includes(tag);

  return [...(isInline ? [] : ['DIV']), ...(bold ? ['B'] : []), ...(italic ? ['I'] : [])];
}

/** Reads the content of the editor. */
export function readBlocks(root: Node): MessageBlock[] {
  const blocks: MessageBlock[] = [];
  let line: MessageSpan[] = [];

  const endLine = (type: MessageBlock['type'], keepEmpty = false) => {
    const isEmpty = !line.some(span => span.text.trim());
    if (!isEmpty || (keepEmpty && type === 'paragraph')) blocks.push({ type, children: isEmpty ? [] : line });
    line = [];
  };

  const visit = (node: Node, type: MessageBlock['type'], marks: Marks) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = (node.textContent ?? '').replace(/[\u200B\uFEFF]/g, '').replace(/[\s\u00A0]/g, ' ');
      const last = line.at(-1);
      if (!text) return;
      if (last && !!last.bold === !!marks.bold && !!last.italic === !!marks.italic) last.text += text;
      else line.push({ text, ...marks });
      return;
    }

    const tag = node.nodeName.toUpperCase();
    const visitChildren = (childType: MessageBlock['type'], childMarks: Marks) =>
      node.childNodes.forEach(child => visit(child, childType, childMarks));

    if (tag === 'BR') return endLine(type, true);
    if (tag === 'B' || tag === 'STRONG') return visitChildren(type, { ...marks, bold: true });
    if (tag === 'I' || tag === 'EM') return visitChildren(type, { ...marks, italic: true });
    if (INLINE_TAGS.has(tag)) return visitChildren(type, marks);

    if (line.length) endLine(type);
    const childType = tag === 'UL' ? 'bullet' : tag === 'OL' ? 'number' : type;
    visitChildren(childType, marks);
    if (line.length) endLine(childType);
  };

  root.childNodes.forEach(node => visit(node, 'paragraph', {}));
  if (line.length) endLine('paragraph');

  while (blocks[0] && !blocks[0].children.length) blocks.shift();
  while (blocks.length && !blocks.at(-1)!.children.length) blocks.pop();

  return blocks.filter((block, index) => block.children.length || blocks[index - 1]?.children.length);
}

export function blocksToText(blocks: MessageBlock[]): string {
  let number = 0;

  return blocks
    .map(({ type, children }) => {
      number = type === 'number' ? number + 1 : 0;
      const prefix = type === 'bullet' ? '- ' : type === 'number' ? `${number}. ` : '';

      return (
        prefix +
        children
          .map(span => span.text)
          .join('')
          .trim()
      );
    })
    .join('\n');
}
