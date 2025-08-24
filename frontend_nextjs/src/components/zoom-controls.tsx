import styles from "./zoom-controls.module.scss";

type ZoomControlsProps = {
  zoom: number;
  onZoomOut: () => void;
  onZoomIn: () => void;
  canZoomOut: boolean;
  canZoomIn: boolean;
};

export default function ZoomControls({
  zoom,
  onZoomOut,
  onZoomIn,
  canZoomOut,
  canZoomIn,
}: ZoomControlsProps) {
  return (
    <div className={styles.controls} aria-label="Canvas zoom controls">
      <button
        className={styles.button}
        type="button"
        onClick={onZoomOut}
        disabled={!canZoomOut}
        aria-label="Zoom out"
      >
        −
      </button>
      <span className={styles.zoom} aria-live="polite">
        {zoom}%
      </span>
      <button
        className={styles.button}
        type="button"
        onClick={onZoomIn}
        disabled={!canZoomIn}
        aria-label="Zoom in"
      >
        +
      </button>
    </div>
  );
}
