export const widgetStyles = `
:host {
  --grw-accent: #0f766e;
  --grw-accent-hover: #0d655e;
  --grw-accent-soft: #f0fdfa;
  --grw-bg: #f8fafc;
  --grw-card-bg: #ffffff;
  --grw-text: #0f172a;
  --grw-text-muted: #475569;
  --grw-border: #e2e8f0;
  --grw-star: #f59e0b;
  --grw-radius: 16px;
  --grw-font: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  --grw-cols: 3;

  display: block;
  font-family: var(--grw-font);
  color: var(--grw-text);
  box-sizing: border-box;
}

*, *::before, *::after {
  box-sizing: border-box;
}

.grw-wrapper {
  background: var(--grw-bg);
  border: 1px solid var(--grw-border);
  border-radius: calc(var(--grw-radius) + 4px);
  padding: 28px 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.grw-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--grw-border);
}

.grw-brand {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.grw-title {
  margin: 0;
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1.25;
  color: var(--grw-text);
}

.grw-summary {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.95rem;
}

.grw-google-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  color: var(--grw-text);
}

.grw-score {
  font-weight: 700;
  font-size: 1.05rem;
}

.grw-stars {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  color: var(--grw-star);
}

.grw-count {
  color: var(--grw-text-muted);
  font-size: 0.9rem;
}

.grw-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--grw-accent);
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
  padding: 10px 18px;
  border-radius: 999px;
  transition: background 0.2s ease, transform 0.15s ease;
}

.grw-cta:hover {
  background: var(--grw-accent-hover);
  transform: translateY(-1px);
}

.grw-carousel-stage {
  position: relative;
}

.grw-viewport {
  overflow: hidden;
  width: 100%;
}

.grw-track {
  display: flex;
  gap: 18px;
  transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  will-change: transform;
}

.grw-track.is-grid {
  display: grid;
  grid-template-columns: repeat(var(--grw-cols), minmax(0, 1fr));
  transform: none !important;
}

.grw-card {
  flex: 0 0 calc((100% - (var(--grw-cols) - 1) * 18px) / var(--grw-cols));
  background: var(--grw-card-bg);
  border: 1px solid var(--grw-border);
  border-radius: var(--grw-radius);
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
}

.grw-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.grw-reviewer {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.grw-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--grw-accent-soft);
  color: var(--grw-accent);
  font-weight: 700;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
  border: 1px solid var(--grw-border);
}

.grw-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.grw-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.grw-name {
  font-weight: 600;
  font-size: 0.95rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.grw-date {
  font-size: 0.8rem;
  color: var(--grw-text-muted);
}

.grw-body {
  font-size: 0.92rem;
  line-height: 1.55;
  color: var(--grw-text);
  margin: 0;
  flex-grow: 1;
}

.grw-read-more {
  background: none;
  border: none;
  padding: 0;
  margin-left: 4px;
  color: var(--grw-accent);
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
}

.grw-read-more:hover {
  text-decoration: underline;
}

.grw-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 10px;
  border-top: 1px solid var(--grw-border);
  font-size: 0.8rem;
}

.grw-verified-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--grw-text-muted);
  text-decoration: none;
  font-weight: 500;
}

.grw-verified-link:hover {
  color: var(--grw-accent);
}

.grw-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 20px;
}

.grw-dots {
  display: flex;
  align-items: center;
  gap: 6px;
}

.grw-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  border: none;
  background: var(--grw-border);
  padding: 0;
  cursor: pointer;
  transition: width 0.25s ease, background 0.25s ease;
}

.grw-dot.is-active {
  width: 22px;
  background: var(--grw-accent);
}

.grw-arrows {
  display: flex;
  align-items: center;
  gap: 8px;
}

.grw-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--grw-border);
  background: var(--grw-card-bg);
  color: var(--grw-text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.grw-btn:hover:not(:disabled) {
  border-color: var(--grw-accent);
  color: var(--grw-accent);
}

.grw-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.grw-status {
  text-align: center;
  padding: 32px 16px;
  color: var(--grw-text-muted);
  font-size: 0.95rem;
}

.grw-attribution {
  margin-top: 14px;
  text-align: right;
  font-size: 0.75rem;
  color: var(--grw-text-muted);
}

@media (max-width: 900px) {
  :host {
    --grw-cols: 2;
  }
}

@media (max-width: 600px) {
  :host {
    --grw-cols: 1;
  }
  .grw-wrapper {
    padding: 20px 16px;
  }
}
`;
