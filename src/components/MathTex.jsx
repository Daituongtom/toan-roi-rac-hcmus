import { useMemo } from 'react';
import katex from 'katex';

export function MathInline({ tex, className = '' }) {
  const html = useMemo(() => {
    if (!tex) return '';
    try {
      return katex.renderToString(String(tex), {
        throwOnError: false,
        displayMode: false,
        strict: false,
      });
    } catch {
      return String(tex);
    }
  }, [tex]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function MathBlock({ tex, className = '' }) {
  const html = useMemo(() => {
    if (!tex) return '';
    try {
      return katex.renderToString(String(tex), {
        throwOnError: false,
        displayMode: true,
        strict: false,
      });
    } catch {
      return String(tex);
    }
  }, [tex]);

  return (
    <div
      className={`math-scroll ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

// Render mixed plain text + inline $...$ KaTeX + **bold** + `code`
export function RichMathText({ text, className = '' }) {
  if (!text) return null;
  const segments = String(text).split(/(\$\$[^$]+\$\$|\$[^$]+\$|\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <span className={className}>
      {segments.map((seg, i) => {
        if (seg.startsWith('$$') && seg.endsWith('$$')) {
          return <MathBlock key={i} tex={seg.slice(2, -2)} />;
        }
        if (seg.startsWith('$') && seg.endsWith('$')) {
          return <MathInline key={i} tex={seg.slice(1, -1)} />;
        }
        if (seg.startsWith('**') && seg.endsWith('**')) {
          return (
            <strong key={i} className="font-semibold text-slate-900 dark:text-zinc-50">
              {seg.slice(2, -2)}
            </strong>
          );
        }
        if (seg.startsWith('`') && seg.endsWith('`')) {
          return (
            <code
              key={i}
              className="rounded bg-slate-200/80 dark:bg-zinc-800 px-1.5 py-0.5 font-mono text-[0.88em] text-indigo-700 dark:text-indigo-300"
            >
              {seg.slice(1, -1)}
            </code>
          );
        }
        return <span key={i}>{seg}</span>;
      })}
    </span>
  );
}
