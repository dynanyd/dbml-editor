"use client";

import { useState, type PointerEvent } from "react";
import { defaultTable, formatDbml } from "@/lib/schema";
import styles from "./dbml-editor.module.scss";

const TAB_WIDTH = 42;
const MIN_WIDTH = 240;
const MAX_WIDTH = 640;

const tokenPattern = /(\/\/.*|--.*|"[^"\n]*"|'[^'\n]*'|\b(?:Table|Ref|Enum|Project|TablePartial|indexes|index|unique|primary|key|not|null|default|increment|varchar|integer|timestamp|boolean|text)\b|\b\d+\b|[{}()[\],.:>]|[A-Za-z_]\w*)/g;
const completeTokenPattern = /^(?:\/\/.*|--.*|"[^"\n]*"|'[^'\n]*'|Table|Ref|Enum|Project|TablePartial|indexes|index|unique|primary|key|not|null|default|increment|varchar|integer|timestamp|boolean|text|\d+|[{}()[\],.:>]|[A-Za-z_]\w*)$/;

function tokenClass(token: string) {
  if (token.startsWith("--") || token.startsWith("//")) return styles.comment;
  if (token.startsWith('"') || token.startsWith("'")) return styles.string;
  if (/^\d+$/.test(token)) return styles.number;
  if (/^(Table|Ref|Enum|Project|TablePartial)$/.test(token)) return styles.keyword;
  if (/^(indexes|index|unique|primary|key|not|null|default|increment)$/.test(token)) {
    return styles.attribute;
  }
  if (/^(varchar|integer|timestamp|boolean|text)$/.test(token)) return styles.type;
  if (/^[{}()[\],.:>]$/.test(token)) return styles.punctuation;
  return styles.identifier;
}

function highlightLine(line: string) {
  return line.split(tokenPattern).map((part, index) =>
    completeTokenPattern.test(part) ? (
      <span className={tokenClass(part)} key={`${index}-${part}`}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export default function DbmlEditor() {
  const [open, setOpen] = useState(true);
  const [width, setWidth] = useState(360);
  const [drag, setDrag] = useState<{ pointerX: number; width: number } | null>(null);
  const dbml = formatDbml(defaultTable);

  const onResizeStart = (event: PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrag({ pointerX: event.clientX, width });
  };

  const onResizeMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!drag) return;
    setWidth(
      Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, drag.width + event.clientX - drag.pointerX)),
    );
  };

  return (
    <aside
      className={styles.dock}
      style={{
        width: open ? `min(calc(${width}px + ${TAB_WIDTH}px), 85vw)` : TAB_WIDTH,
      }}
      aria-label="DBML editor panel"
    >
      <button
        className={styles.tab}
        type="button"
        aria-expanded={open}
        aria-controls="dbml-editor-panel"
        onClick={() => setOpen((current) => !current)}
      >
        <span>DBML Editor</span>
      </button>
      <div
        className={styles.panel}
        id="dbml-editor-panel"
        aria-hidden={!open}
        style={{ width: open ? `min(${width}px, calc(85vw - ${TAB_WIDTH}px))` : 0 }}
      >
        <div className={styles.panelHeader}>
          <span>schema.dbml</span>
          <span className={styles.language}>DBML</span>
        </div>
        <pre className={styles.code}>
          {dbml.split("\n").map((line, index) => (
            <div className={styles.line} key={index}>
              <span className={styles.lineNumber}>{index + 1}</span>
              <code>{highlightLine(line)}</code>
            </div>
          ))}
        </pre>
        <button
          className={styles.resizeHandle}
          type="button"
          aria-label="Resize DBML editor"
          onPointerDown={onResizeStart}
          onPointerMove={onResizeMove}
          onPointerUp={() => setDrag(null)}
          onPointerCancel={() => setDrag(null)}
        />
      </div>
    </aside>
  );
}
