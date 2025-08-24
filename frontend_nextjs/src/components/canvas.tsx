"use client";

import { useState } from "react";
import DbmlEditor from "@/components/dbml-editor";
import TableNode from "@/components/table-node";
import ZoomControls from "@/components/zoom-controls";
import { defaultTable } from "@/lib/schema";
import styles from "./canvas.module.scss";

const MIN_ZOOM = 25;
const MAX_ZOOM = 200;
const ZOOM_STEP = 10;

export default function Canvas() {
  const [zoom, setZoom] = useState(100);

  const changeZoom = (amount: number) => {
    setZoom((current) =>
      Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, current + amount)),
    );
  };

  return (
    <section className={styles.canvas} aria-label="Editor canvas">
      <div
        className={styles.surface}
        style={{ backgroundSize: `${24 * (zoom / 100)}px ${24 * (zoom / 100)}px` }}
      />
      <div className={styles.diagram} style={{ transform: `scale(${zoom / 100})` }}>
        <TableNode table={defaultTable} />
      </div>
      <DbmlEditor />
      <ZoomControls
        zoom={zoom}
        onZoomOut={() => changeZoom(-ZOOM_STEP)}
        onZoomIn={() => changeZoom(ZOOM_STEP)}
        canZoomOut={zoom > MIN_ZOOM}
        canZoomIn={zoom < MAX_ZOOM}
      />
    </section>
  );
}
