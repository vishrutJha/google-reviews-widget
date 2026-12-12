import { widgetStyles } from './styles.js';
import { loadJsonReviews, normalizeReview } from './adapters/json.js';
import { loadPlacesApiReviews } from './adapters/places-api.js';

const GOOGLE_G_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>`;

const STAR_SVG = `<svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;

export class GoogleReviewsCarousel extends HTMLElement {
  static get observedAttributes() {
    return [
      'business-name',
      'rating',
      'total-reviews',
      'min-stars',
      'require-text',
      'max-chars',
      'layout',
      'autoplay',
      'write-review-url',
      'reviews-url',
      'api-endpoint'
    ];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._reviews = [];
    this._index = 0;
    this._expanded = new Set();
    this._timer = null;
    this._touchStartX = 0;
    this._meta = { businessName: '', rating: '', totalReviews: '', writeReviewUrl: '' };
  }

  connectedCallback() {
    this._initData();
    this._resizeObserver = new ResizeObserver(() => this._syncTransform());
    this._resizeObserver.observe(this);
  }

  disconnectedCallback() {
    this._stopAutoplay();
    if (this._resizeObserver) this._resizeObserver.disconnect();
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (oldVal === newVal) return;
    if (name === 'reviews-url' || name === 'api-endpoint') {
      this._initData();
    } else {
      this._render();
    }
  }

  set reviews(data) {
    this._reviews = (Array.isArray(data) ? data : []).map(normalizeReview);
    this._index = 0;
    this._render();
  }

  get reviews() {
    return this._reviews;
  }

  async _initData() {
    const apiEndpoint = this.getAttribute('api-endpoint');
    const reviewsUrl = this.getAttribute('reviews-url');
    const inlineScript = this.querySelector('script[type="application/json"]');

    try {
      if (apiEndpoint) {
        this._renderStatus('Loading Google reviews...');
        const res = await loadPlacesApiReviews(apiEndpoint);
        this._meta = res;
        this._reviews = res.reviews;
      } else if (reviewsUrl) {
        this._renderStatus('Loading Google reviews...');
        const res = await loadJsonReviews(reviewsUrl);
        this._meta = res;
        this._reviews = res.reviews;
      } else if (inlineScript) {
        const parsed = JSON.parse(inlineScript.textContent);
        const list = Array.isArray(parsed) ? parsed : parsed.reviews || [];
        this._meta = parsed;
        this._reviews = list.map(normalizeReview);
      }
      this._index = 0;
      this._render();
    } catch (err) {
      this._renderStatus(`Unable to load reviews: ${err.message}`);
    }
  }

  _filteredReviews() {
    const minStars = Number(this.getAttribute('min-stars') || 1);
    const requireText = this.getAttribute('require-text') !== 'false';
    return this._reviews.filter((r) => {
      if (r.rating < minStars) return false;
      if (requireText && !r.text) return false;
      return true;
    });
  }

  _visibleCols() {
    const w = this.getBoundingClientRect().width || window.innerWidth;
    if (w <= 600) return 1;
    if (w <= 900) return 2;
    return 3;
  }

  _renderStatus(message) {
    this.shadowRoot.innerHTML = `
      <style>${widgetStyles}</style>
      <div class="grw-wrapper">
        <div class="grw-status">${this._escape(message)}</div>
      </div>
    `;
  }

  _render() {
    this._stopAutoplay();
    const items = this._filteredReviews();
    const businessName = this.getAttribute('business-name') || this._meta.businessName || 'Customer Reviews';
    const rating = this.getAttribute('rating') || this._meta.rating || '5.0';
    const totalReviews = this.getAttribute('total-reviews') || this._meta.totalReviews || items.length;
    const writeUrl = this.getAttribute('write-review-url') || this._meta.writeReviewUrl || '';
    const layout = this.getAttribute('layout') || 'carousel';
    const maxChars = Number(this.getAttribute('max-chars') || 165);

    if (!items.length) {
      this._renderStatus('No matching reviews found.');
      return;
    }

    const cols = this._visibleCols();
    const maxIndex = Math.max(0, items.length - cols);
    if (this._index > maxIndex) this._index = maxIndex;

    const cardsHtml = items
      .map((item) => {
        const isExpanded = this._expanded.has(item.id);
        const needsTruncate = item.text.length > maxChars;
        const shownText =
          !needsTruncate || isExpanded ? item.text : `${item.text.slice(0, maxChars).trim()}...`;

        const initials = item.author
          .split(/\s+/)
          .slice(0, 2)
          .map((s) => s[0]?.toUpperCase() || '')
          .join('');

        const starsHtml = Array.from({ length: item.rating })
          .map(() => STAR_SVG)
          .join('');

        return `
          <article class="grw-card" role="listitem">
            <div>
              <div class="grw-card-top">
                <div class="grw-reviewer">
                  <div class="grw-avatar">
                    ${item.avatarUrl ? `<img src="${this._escape(item.avatarUrl)}" alt="${this._escape(item.author)}" loading="lazy" />` : this._escape(initials || 'G')}
                  </div>
                  <div class="grw-meta">
                    <span class="grw-name">${this._escape(item.author)}</span>
                    ${item.date ? `<span class="grw-date">${this._escape(item.date)}</span>` : ''}
                  </div>
                </div>
                ${GOOGLE_G_SVG}
              </div>
              <div class="grw-stars" style="margin-top: 10px;" aria-label="${item.rating} out of 5 stars">
                ${starsHtml}
              </div>
              <p class="grw-body" style="margin-top: 10px;">
                "${this._escape(shownText)}"
                ${
                  needsTruncate
                    ? `<button type="button" class="grw-read-more" data-toggle-id="${this._escape(item.id)}">${
                        isExpanded ? 'Show less' : 'Read more'
                      }</button>`
                    : ''
                }
              </p>
            </div>
            <div class="grw-card-footer">
              ${
                item.reviewUrl
                  ? `<a class="grw-verified-link" href="${this._escape(item.reviewUrl)}" target="_blank" rel="noopener noreferrer">
                      ${GOOGLE_G_SVG} Verified Google Review ↗
                    </a>`
                  : `<span class="grw-verified-link">${GOOGLE_G_SVG} Posted on Google</span>`
              }
            </div>
          </article>
        `;
      })
      .join('');

    const dotsCount = maxIndex + 1;
    const dotsHtml = Array.from({ length: dotsCount })
      .map(
        (_, i) =>
          `<button type="button" class="grw-dot ${i === this._index ? 'is-active' : ''}" data-dot="${i}" aria-label="Slide ${i + 1}"></button>`
      )
      .join('');

    this.shadowRoot.innerHTML = `
      <style>${widgetStyles}</style>
      <section class="grw-wrapper" aria-label="Google Reviews for ${this._escape(businessName)}">
        <header class="grw-header">
          <div class="grw-brand">
            <h2 class="grw-title">${this._escape(businessName)}</h2>
            <div class="grw-summary">
              <span class="grw-google-badge">${GOOGLE_G_SVG} Google Rating</span>
              <span class="grw-score">${this._escape(String(rating))}</span>
              <span class="grw-stars">${Array.from({ length: 5 }).map(() => STAR_SVG).join('')}</span>
              <span class="grw-count">Based on ${this._escape(String(totalReviews))} reviews</span>
            </div>
          </div>
          ${
            writeUrl
              ? `<a class="grw-cta" href="${this._escape(writeUrl)}" target="_blank" rel="noopener noreferrer">Write a Review ↗</a>`
              : ''
          }
        </header>

        <div class="grw-carousel-stage">
          <div class="grw-viewport">
            <div class="grw-track ${layout === 'grid' ? 'is-grid' : ''}" role="list">
              ${cardsHtml}
            </div>
          </div>
        </div>

        ${
          layout !== 'grid' && dotsCount > 1
            ? `<div class="grw-controls">
                <div class="grw-dots">${dotsHtml}</div>
                <div class="grw-arrows">
                  <button type="button" class="grw-btn" data-nav="prev" aria-label="Previous reviews">&#8592;</button>
                  <button type="button" class="grw-btn" data-nav="next" aria-label="Next reviews">&#8594;</button>
                </div>
              </div>`
            : ''
        }

        <div class="grw-attribution">Powered by Google Reviews</div>
      </section>
    `;

    this._bindEvents(maxIndex);
    this._syncTransform();
    this._startAutoplay(maxIndex);
  }

  _bindEvents(maxIndex) {
    const root = this.shadowRoot;

    root.querySelectorAll('[data-toggle-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-toggle-id');
        if (this._expanded.has(id)) this._expanded.delete(id);
        else this._expanded.add(id);
        this._render();
      });
    });

    root.querySelectorAll('[data-dot]').forEach((dot) => {
      dot.addEventListener('click', () => {
        this._index = Number(dot.getAttribute('data-dot'));
        this._syncTransform();
      });
    });

    const prevBtn = root.querySelector('[data-nav="prev"]');
    const nextBtn = root.querySelector('[data-nav="next"]');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        this._index = this._index > 0 ? this._index - 1 : maxIndex;
        this._syncTransform();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this._index = this._index < maxIndex ? this._index + 1 : 0;
        this._syncTransform();
      });
    }

    const wrapper = root.querySelector('.grw-wrapper');
    if (wrapper) {
      wrapper.addEventListener('mouseenter', () => this._stopAutoplay());
      wrapper.addEventListener('mouseleave', () => this._startAutoplay(maxIndex));
      wrapper.addEventListener(
        'touchstart',
        (e) => {
          this._touchStartX = e.changedTouches[0].screenX;
        },
        { passive: true }
      );
      wrapper.addEventListener(
        'touchend',
        (e) => {
          const delta = e.changedTouches[0].screenX - this._touchStartX;
          if (Math.abs(delta) < 40) return;
          if (delta < 0) {
            this._index = this._index < maxIndex ? this._index + 1 : 0;
          } else {
            this._index = this._index > 0 ? this._index - 1 : maxIndex;
          }
          this._syncTransform();
        },
        { passive: true }
      );
    }
  }

  _syncTransform() {
    const layout = this.getAttribute('layout') || 'carousel';
    if (layout === 'grid') return;

    const track = this.shadowRoot.querySelector('.grw-track');
    const firstCard = this.shadowRoot.querySelector('.grw-card');
    if (!track || !firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = 18;
    track.style.transform = `translateX(-${this._index * (cardWidth + gap)}px)`;

    this.shadowRoot.querySelectorAll('.grw-dot').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === this._index);
    });
  }

  _startAutoplay(maxIndex) {
    const delay = Number(this.getAttribute('autoplay') || 0);
    if (!delay || maxIndex <= 0 || this.getAttribute('layout') === 'grid') return;
    this._timer = setInterval(() => {
      this._index = this._index < maxIndex ? this._index + 1 : 0;
      this._syncTransform();
    }, delay);
  }

  _stopAutoplay() {
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
    }
  }

  _escape(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
}

if (!customElements.get('google-reviews-carousel')) {
  customElements.define('google-reviews-carousel', GoogleReviewsCarousel);
}
