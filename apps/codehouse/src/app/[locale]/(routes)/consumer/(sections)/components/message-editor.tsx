'use client';

import { Button } from '@repo/ui/components/shadcn/button';
import { Textarea } from '@repo/ui/components/shadcn/textarea';
import { Toggle } from '@repo/ui/components/shadcn/toggle';
import { cn } from '@repo/ui/lib/utils';
import { LucideBold, LucideCheck, LucideItalic, LucideList, LucideListOrdered, LucideMaximize2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { useEffect, useRef, useState } from 'react';

import type { KeyboardEvent, RefObject } from 'react';
import type { MessageBlock } from '@/lib/message-blocks';
import type { LucideIcon } from 'lucide-react';
import type Squire from 'squire-rte';

import { blocksToText, readBlocks, toSafeFragment } from '@/lib/message-blocks';

const FORMATS = { bold: 'B', italic: 'I', bulleted_list: 'UL', numbered_list: 'OL' } as const;

type Format = keyof typeof FORMATS;

const BUTTONS: { format: Format; icon: LucideIcon }[] = [
  { format: 'bold', icon: LucideBold },
  { format: 'italic', icon: LucideItalic },
  { format: 'bulleted_list', icon: LucideList },
  { format: 'numbered_list', icon: LucideListOrdered },
];

/** Back to what the browser does: Tab has to leave the field for keyboard users. */
const RELEASED_KEYS = ['Tab', 'Shift-Tab', 'Ctrl-d', 'Ctrl-[', 'Ctrl-]'];

/** Underline, super- and subscript and strikethrough, which the mail does not show. */
const BLOCKED_KEYS = ['Ctrl-u', 'Ctrl-Shift-5', 'Ctrl-Shift-6', 'Ctrl-Shift-7'];

type MessageEditorProps = {
  id: string;
  inputRef: (instance: { focus: () => void } | null) => void;
  invalid: boolean;
  labelId: string;
  onBlur: () => void;
  onChange: (text: string, blocks: MessageBlock[] | null) => void;
  placeholder: string;
  value: string;
};

/**
 * Message field with bold, italic and lists. Starts as a normal textarea and becomes the editor once Squire is loaded,
 * so the form also works when that fails or when somebody is already typing.
 */
export function MessageEditor(props: MessageEditorProps) {
  const { id, inputRef, invalid, onBlur, onChange, placeholder, value } = props;
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [Editor, setEditor] = useState<typeof Squire | null>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    let isActive = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        import('squire-rte')
          .then(module => {
            const isInUse = document.activeElement === textarea || textarea.value !== '';
            if (isActive && !isInUse) setEditor(() => module.default);
          })
          .catch(() => {
            // The textarea keeps working.
          });
      },
      { rootMargin: '1000px' },
    );
    observer.observe(textarea);

    return () => {
      isActive = false;
      observer.disconnect();
    };
  }, []);

  if (Editor) return <RichEditor {...props} Editor={Editor} />;

  return (
    <Textarea
      ref={element => {
        textareaRef.current = element;
        inputRef(element);
      }}
      aria-invalid={invalid}
      className="min-h-36"
      id={id}
      placeholder={placeholder}
      value={value}
      onBlur={onBlur}
      onChange={event => onChange(event.target.value, null)}
    />
  );
}

/**
 * Full screen for the element, as a normal overlay because iPhones have no full screen for pages. It follows the visual
 * viewport to stay above the keyboard, and adds a history entry so the back button of a phone closes it instead of
 * leaving the page.
 */
function useFullScreen(ref: RefObject<HTMLElement | null>) {
  const [isFullScreen, setIsFullScreen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!isFullScreen || !element) return;

    const viewport = window.visualViewport;
    const fit = () => {
      element.style.top = `${viewport?.offsetTop ?? 0}px`;
      element.style.height = `${viewport?.height ?? window.innerHeight}px`;
    };
    const close = () => setIsFullScreen(false);
    const { overflow } = document.documentElement.style;

    fit();
    document.documentElement.style.overflow = 'hidden';
    viewport?.addEventListener('resize', fit);
    viewport?.addEventListener('scroll', fit);
    window.addEventListener('popstate', close);

    return () => {
      element.style.top = '';
      element.style.height = '';
      document.documentElement.style.overflow = overflow;
      viewport?.removeEventListener('resize', fit);
      viewport?.removeEventListener('scroll', fit);
      window.removeEventListener('popstate', close);
    };
  }, [isFullScreen, ref]);

  function open() {
    window.history.pushState(null, '', window.location.href);
    setIsFullScreen(true);
  }

  return { close: () => window.history.back(), isFullScreen, open };
}

function RichEditor({
  Editor,
  id,
  inputRef,
  invalid,
  labelId,
  onBlur,
  onChange,
  placeholder,
  value,
}: MessageEditorProps & { Editor: typeof Squire }) {
  const t = useTranslations('MessageEditor');
  const frameRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<Squire | null>(null);
  const onChangeRef = useRef(onChange);
  const [active, setActive] = useState<Format[]>([]);
  const { close, isFullScreen, open } = useFullScreen(frameRef);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const editor = new Editor(root, { addLinks: false, blockTag: 'DIV', sanitizeToDOMFragment: toSafeFragment });
    const isApple = /Mac|iP(hone|ad|od)/.test(navigator.userAgent);
    const keyName = (key: string) => (isApple ? key.replace('Ctrl-', 'Meta-') : key);
    RELEASED_KEYS.forEach(key => editor.setKeyHandler(keyName(key), null));
    BLOCKED_KEYS.forEach(key => editor.setKeyHandler(keyName(key), (_editor, event) => event.preventDefault()));

    const showFormats = () =>
      setActive(BUTTONS.map(button => button.format).filter(format => editor.hasFormat(FORMATS[format])));
    editor.addEventListener('pathChange', showFormats);
    editor.addEventListener('input', () => {
      const blocks = readBlocks(root);
      onChangeRef.current(blocksToText(blocks), blocks);
      showFormats();
    });
    editorRef.current = editor;

    return () => {
      editorRef.current = null;
      editor.destroy();
    };
  }, [Editor]);

  // The form was cleared from outside, after sending.
  useEffect(() => {
    if (value === '' && rootRef.current?.textContent) {
      editorRef.current?.setHTML('');
    }
  }, [value]);

  function toggle(format: Format) {
    const editor = editorRef.current;
    if (!editor) return;

    const isActive = editor.hasFormat(FORMATS[format]);
    const actions = {
      bold: () => (isActive ? editor.removeBold() : editor.bold()),
      italic: () => (isActive ? editor.removeItalic() : editor.italic()),
      bulleted_list: () => (isActive ? editor.removeList() : editor.makeUnorderedList()),
      numbered_list: () => (isActive ? editor.removeList() : editor.makeOrderedList()),
    };
    actions[format]();
    editor.focus();
  }

  function handleFullScreenKeys(event: KeyboardEvent) {
    if (!isFullScreen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== 'Tab') return;

    // Keep the keyboard inside: the page behind it is not visible.
    const stops = [...frameRef.current!.querySelectorAll<HTMLElement>('button'), rootRef.current!];
    const next = stops.indexOf(document.activeElement as HTMLElement) + (event.shiftKey ? -1 : 1);
    if (next < 0 || next >= stops.length) {
      event.preventDefault();
      stops.at(next < 0 ? -1 : 0)?.focus();
    }
  }

  return (
    <div
      ref={frameRef}
      aria-labelledby={isFullScreen ? labelId : undefined}
      aria-modal={isFullScreen || undefined}
      className={cn(
        'border-input dark:bg-input/30 focus-within:border-ring focus-within:ring-ring/50 rounded-lg border transition-colors focus-within:ring-3',
        invalid && 'border-destructive ring-destructive/20 dark:border-destructive/50 dark:ring-destructive/40 ring-3',
        isFullScreen &&
          'bg-background dark:bg-background fixed inset-x-0 top-0 z-100 flex flex-col rounded-none border-0',
      )}
      role={isFullScreen ? 'dialog' : undefined}
      onKeyDown={handleFullScreenKeys}>
      <div aria-controls={id} aria-label={t('toolbar')} className="border-input flex gap-1 border-b p-1" role="toolbar">
        {BUTTONS.map(({ format, icon: Icon }) => (
          <Toggle
            key={format}
            aria-label={t(format)}
            className="size-10 sm:size-8"
            pressed={active.includes(format)}
            title={t(format)}
            // Keeps the selection in the text.
            onMouseDown={event => event.preventDefault()}
            onPressedChange={() => toggle(format)}>
            <Icon />
          </Toggle>
        ))}
        <Button
          aria-label={isFullScreen ? undefined : t('expand')}
          className={cn('ml-auto h-10 sm:h-8', !isFullScreen && 'w-10 sm:w-8')}
          size={isFullScreen ? 'default' : 'icon'}
          title={isFullScreen ? undefined : t('expand')}
          type="button"
          variant={isFullScreen ? 'default' : 'ghost'}
          onClick={() => {
            if (isFullScreen) close();
            else open();
            editorRef.current?.focus();
          }}
          onMouseDown={event => event.preventDefault()}>
          {isFullScreen ? (
            <>
              <LucideCheck /> {t('collapse')}
            </>
          ) : (
            <LucideMaximize2 />
          )}
        </Button>
      </div>
      <div
        ref={element => {
          rootRef.current = element;
          inputRef(element && { focus: () => editorRef.current?.focus() });
        }}
        aria-invalid={invalid}
        aria-labelledby={labelId}
        aria-multiline
        className={cn(
          'before:text-muted-foreground min-h-32 px-2.5 py-2 text-base break-words outline-none before:pointer-events-none before:float-left before:h-0 before:content-[attr(data-placeholder)] md:text-sm [&_b]:font-bold [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6',
          isFullScreen &&
            'min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 md:mx-auto md:w-full md:max-w-3xl md:text-base',
        )}
        data-placeholder={value === '' && !active.some(format => format.endsWith('list')) ? placeholder : ''}
        id={id}
        role="textbox"
        onBlur={onBlur}
      />
    </div>
  );
}
