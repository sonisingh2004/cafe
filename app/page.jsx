import Image from "next/image";
import CafeScripts from "./cafe-scripts";

export default function Home() {
  return (
    <>
      <canvas id="rain-canvas" className="pointer-events-none fixed inset-0 z-0 size-full opacity-[0.55]" aria-hidden="true"></canvas>
      <div id="scroll-stage" className="pointer-events-none fixed inset-0 z-[1] size-full [&_canvas]:block [&_canvas]:size-full" aria-hidden="true"></div>

      {/* Sticky Glass Navbar */}
      <header className="navbar sticky top-0 z-50 bg-cafe-glass backdrop-blur-[14px] [border-bottom:1px_solid_var(--line)] [transition:background-color_.35s_ease,border-color_.35s_ease]">
        <div className="scroll-progress pointer-events-none absolute top-0 left-0 z-[60] h-[2.5px] w-0 [background:linear-gradient(90deg,var(--brass),var(--terracotta))] [transition:width_.06s_linear]" id="scroll-progress" aria-hidden="true"></div>
        <div className="container flex items-center justify-between h-[70px] gap-[16px]">
          <a href="#top" className="brand inline-flex items-center gap-[10px] font-editorial text-[1.28rem] whitespace-nowrap text-inherit no-underline">
            <span className="brand-mark size-[11px] rounded-[50%] bg-cafe-terracotta [box-shadow:0_0_0_4px_var(--brass-soft)]" aria-hidden="true"></span>
            <span>Monsoon Cup</span>
          </a>

          <nav className="nav-links phone:hidden [&_a]:text-[0.94rem] [&_a]:font-medium [&_a]:text-cafe-muted [&_a]:no-underline [&_a]:[transition:color_.2s_ease] [&_a:hover]:text-cafe-ink flex items-center gap-[24px]" aria-label="Main navigation">
            <a href="#story">Story</a>
            <a href="#menu">Menu</a>
            <a href="#snacks">Snacks</a>
            <a href="#atmosphere">Atmosphere</a>
            <a href="#visit">Visit</a>
          </nav>

          <div className="flex items-center gap-[10px]">
            <button type="button" className="theme-toggle inline-flex size-[38px] cursor-pointer items-center justify-center rounded-[50%] bg-cafe-surface text-cafe-ink [border:1px_solid_var(--line)] [transition:border-color_.2s_ease,transform_.15s_ease] hover:border-cafe-brass hover:[transform:translateY(-1px)] [&_svg]:block [&_svg]:size-[17px]" id="theme-btn" aria-label="Toggle light or dark theme" title="Toggle theme">
              <svg id="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            </button>
            <a href="#reserve" className="btn btn-primary btn-sm">Reserve a Table</a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="hero-section relative pt-[36px] pb-[48px] phone:pt-[24px]">
          <div aria-hidden="true" className="hero-cafe-ambience pointer-events-none absolute inset-0 tablet:hidden" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 left-1/2 [background:radial-gradient(ellipse_at_50%_53%,rgba(211,145,73,0.18),transparent_68%)] tablet:hidden" />
          <div className="container hero-grid tablet:grid-cols-[1fr] grid grid-cols-[1fr_1.08fr] items-center gap-[32px] phone:gap-[16px] min-h-[min(76vh,620px)]">
            <div className="hero-copy">
              <span className="eyebrow mb-[12px] inline-flex items-center gap-[8px] text-[0.78rem] font-bold tracking-[0.1em] uppercase text-cafe-brass before:inline-block before:h-[1.5px] before:w-[18px] before:bg-cafe-brass">Specialty Coffee &amp; Rainy-Day Bakehouse</span>
              <h1>Stay till the rain stops.</h1>
              <p className="lead mt-[20px] mb-[28px] max-w-[46ch] text-[1.08rem] text-cafe-muted phone:mt-[14px] phone:mb-[20px]">
                South Indian filter coffee, cardamom bakes, and a window seat on Lake Road.
              </p>
              <div className="flex flex-wrap gap-[12px] mb-[34px] phone:mb-[20px]">
                <a href="#menu" className="btn btn-primary">Explore Menu &darr;</a>
                <a href="#visit" className="inline-flex items-center rounded-sm px-[8px] text-[0.92rem] font-semibold text-cafe-muted underline decoration-cafe-brass/50 underline-offset-4 hover:text-cafe-ink">Visit Us</a>
              </div>
              <div className="info-strip flex flex-wrap gap-x-[22px] gap-y-[14px] pt-[22px] phone:gap-y-[10px] phone:pt-[14px] [border-top:1px_solid_var(--line)] text-[0.88rem] text-cafe-muted">
                <span className="info-item inline-flex items-center gap-[7px] font-medium [&_svg]:size-[15px] [&_svg]:text-cafe-brass">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                  Open 8am–10pm
                </span>
                <span className="info-item inline-flex items-center gap-[7px] font-medium [&_svg]:size-[15px] [&_svg]:text-cafe-brass">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2C7 7 4 11 4 15a8 8 0 0 0 16 0c0-4-3-8-8-13z" /></svg>
                  Single-Origin Beans
                </span>
                <span className="info-item inline-flex items-center gap-[7px] font-medium [&_svg]:size-[15px] [&_svg]:text-cafe-brass">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12.55a11 11 0 0 1 14.08 0" /><path d="M1.42 9a16 16 0 0 1 21.16 0" /><path d="M8.53 16.11a6 6 0 0 1 6.95 0" /><line x1="12" y1="20" x2="12.01" y2="20" /></svg>
                  Free Wi-Fi
                </span>
              </div>
            </div>

            <div className="stage-wrap pointer-events-auto relative flex h-[min(72vh,560px)] w-full items-center justify-center rounded-[28px] tablet:[background:radial-gradient(ellipse_at_50%_55%,rgba(211,145,73,0.18),transparent_70%)] tablet-only:h-[420px] phone:h-[370px]">
              <div aria-hidden="true" className="hero-cafe-ambience hero-cafe-ambience-stacked pointer-events-none absolute inset-0 hidden tablet:block" />
              <div id="stage" className="size-full tablet:relative cursor-grab touch-pan-y rounded-[28px] tablet:overflow-hidden active:cursor-grabbing [&_canvas]:block [&_canvas]:size-full" role="img" aria-label="Interactive 3D terracotta coffee cup on a cream saucer with wooden coaster, latte art, rising steam, and floating roasted coffee beans"></div>
              <div className="drag-hint pointer-events-none absolute bottom-[14px] left-1/2 rounded-[999px] bg-cafe-glass px-[14px] py-[6px] text-[0.74rem] font-semibold tracking-[0.06em] whitespace-nowrap uppercase text-cafe-muted backdrop-blur-[8px] select-none [border:1px_solid_var(--line)] [transform:translateX(-50%)] phone:top-full phone:bottom-auto phone:mt-[4px]">
                <span className="phone:hidden">Drag to spin &amp; tilt</span>
                <span className="hidden phone:inline">Drag to spin</span>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story & Craft Section */}
        <section id="story" className="band relative z-[2] py-[76px] [border-top:1px_solid_var(--line)] phone:py-[56px] band-alt linen-background">
          <div className="container story-grid tablet:grid-cols-[1fr] grid grid-cols-[1.05fr_0.95fr] items-center gap-[44px]">
            <div className="story-copy [&_p]:mt-[16px] [&_p]:max-w-[56ch] [&_p]:text-cafe-muted">
              <span className="eyebrow mb-[12px] inline-flex items-center gap-[8px] text-[0.78rem] font-bold tracking-[0.1em] uppercase text-cafe-brass before:inline-block before:h-[1.5px] before:w-[18px] before:bg-cafe-brass">Our Story &amp; Craft</span>
              <h2>Roasting slowly for the unhurried hour.</h2>
              <p>Monsoon Cup began as a small counter for people who liked hearing the rain hit glass while waiting for a fresh brass-filter decoction. We source shaded Arabica and Peaberry lots directly from family estates in Chikmagalur and Coorg, roasting in small weekly batches to preserve cocoa, jaggery, and toasted-nut sweetness.</p>
              <p>Every cup is poured into hand-thrown terracotta stoneware that holds warmth longer—meant to be cradled slowly over a book, a sketchpad, or a long conversation with an old friend.</p>
            </div>

            <div className="grid grid-cols-[1fr] gap-[16px]">
              <div className="highlight-card flex items-start gap-[18px] rounded-[20px] bg-cafe-surface [border:1px_solid_var(--line)] px-[24px] py-[22px] [box-shadow:0_4px_16px_var(--shadow)]">
                <div className="metric-badge min-w-[64px] pt-[2px] font-editorial text-[1.65rem] leading-none text-cafe-terracotta">14h</div>
                <div>
                  <h3>Slow Cold Steep</h3>
                  <p>Coarse-ground estate beans steeped overnight in chilled filtered water for low-acid sweetness.</p>
                </div>
              </div>
              <div className="highlight-card flex items-start gap-[18px] rounded-[20px] bg-cafe-surface [border:1px_solid_var(--line)] px-[24px] py-[22px] [box-shadow:0_4px_16px_var(--shadow)]">
                <div className="metric-badge min-w-[64px] pt-[2px] font-editorial text-[1.65rem] leading-none text-cafe-terracotta">100%</div>
                <div>
                  <h3>Single-Origin Estate Beans</h3>
                  <p>Shade-grown South Indian lots roasted every Tuesday for peak aroma and velvety crema.</p>
                </div>
              </div>
              <div className="highlight-card flex items-start gap-[18px] rounded-[20px] bg-cafe-surface [border:1px_solid_var(--line)] px-[24px] py-[22px] [box-shadow:0_4px_16px_var(--shadow)]">
                <div className="metric-badge min-w-[64px] pt-[2px] font-editorial text-[1.65rem] leading-none text-cafe-terracotta">6am</div>
                <div>
                  <h3>Fresh Baked Daily</h3>
                  <p>Cardamom croissants, bun maska, and banana walnut loaves come straight out of our oven every morning.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scroll-Driven Fine Grounds Dust Curtain */}
        <div className="grounds-curtain pointer-events-none relative z-[3] my-[-38px] flex h-[76px] items-center justify-center overflow-hidden" id="grounds-curtain" aria-hidden="true"></div>

        {/* Interactive Brewing Menu Section */}
        <section id="menu" className="band relative z-[2] py-[76px] [border-top:1px_solid_var(--line)] phone:py-[56px]">
          <div className="container">
            <div className="section-head mb-[36px] flex flex-wrap items-end justify-between gap-[18px]">
              <div>
                <span className="eyebrow mb-[12px] inline-flex items-center gap-[8px] text-[0.78rem] font-bold tracking-[0.1em] uppercase text-cafe-brass before:inline-block before:h-[1.5px] before:w-[18px] before:bg-cafe-brass">Interactive Pour Bar</span>
                <h2>What’s brewing</h2>
                <p className="sub mt-[10px] max-w-[52ch] text-cafe-muted">Click any drink below to change what is poured into the 3D cup above—complete with crema texture, latte art, and steam.</p>
              </div>
            </div>

            <div className="menu-controls mb-[24px] flex flex-wrap items-center justify-between gap-[14px]">
              <div className="filter-tabs inline-flex flex-wrap gap-[6px] rounded-[999px] bg-cafe-alt p-[5px] [border:1px_solid_var(--line)] phone:grid phone:w-full phone:grid-cols-3 phone:gap-[4px] phone:rounded-[18px]" role="tablist" aria-label="Filter drinks by category">
                <button type="button" className="tab-btn" role="tab" aria-selected="true" data-filter="all">All Drinks</button>
                <button type="button" className="tab-btn" role="tab" aria-selected="false" data-filter="coffee">Espresso &amp; Filter</button>
                <button type="button" className="tab-btn" role="tab" aria-selected="false" data-filter="tea">Tea &amp; Botanicals</button>
              </div>
              <p id="now" className="rounded-[999px] bg-cafe-brass-soft px-[15px] py-[8px] text-[0.9rem] font-semibold text-cafe-brass" aria-live="polite">In the cup now: filter coffee.</p>
            </div>

            <div className="drinks-grid grid grid-cols-[repeat(auto-fill,minmax(310px,1fr))] gap-[16px]" id="list"></div>
          </div>
        </section>

        {/* Hot Snacks & Monsoon Bites Section */}
        <section id="snacks" className="band relative z-[2] py-[76px] [border-top:1px_solid_var(--line)] phone:py-[56px] band-alt">
          <div className="container">
            <div className="section-head mb-[36px] flex flex-wrap items-end justify-between gap-[18px]">
              <div>
                <span className="eyebrow mb-[12px] inline-flex items-center gap-[8px] text-[0.78rem] font-bold tracking-[0.1em] uppercase text-cafe-brass before:inline-block before:h-[1.5px] before:w-[18px] before:bg-cafe-brass">From the Kitchen</span>
                <h2>Hot snacks &amp; monsoon bites</h2>
                <p className="sub mt-[10px] max-w-[52ch] text-cafe-muted">Crisp, buttery, and spiced pairings crafted to sit beside a hot cup when the sky opens up.</p>
              </div>
            </div>

            <div className="snacks-grid grid grid-cols-[repeat(auto-fill,minmax(290px,1fr))] gap-[18px]">
              <article className="snack-card flex flex-col justify-between gap-[12px] rounded-[18px] bg-cafe-surface [border:1px_solid_var(--line)] p-[22px] [box-shadow:0_3px_12px_var(--shadow)]">
                <div>
                  <div className="snack-head flex items-baseline justify-between gap-[12px]">
                    <h3>Bun Maska &amp; Jam</h3>
                    <span className="snack-price font-bold whitespace-nowrap text-cafe-terracotta">₹110</span>
                  </div>
                  <p>Warm toasted sweet-milk bun generously layered with whipped cultured butter and house berry preserve.</p>
                </div>
                <span className="snack-tag self-start rounded-[999px] bg-cafe-brass-soft px-[10px] py-[4px] text-[0.72rem] font-semibold tracking-[0.05em] uppercase text-cafe-brass">House Classic</span>
              </article>

              <article className="snack-card flex flex-col justify-between gap-[12px] rounded-[18px] bg-cafe-surface [border:1px_solid_var(--line)] p-[22px] [box-shadow:0_3px_12px_var(--shadow)]">
                <div>
                  <div className="snack-head flex items-baseline justify-between gap-[12px]">
                    <h3>Masala Cheese Toast</h3>
                    <span className="snack-price font-bold whitespace-nowrap text-cafe-terracotta">₹150</span>
                  </div>
                  <p>Sourdough pressed with spiced potato, finely chopped green chilli, red onion, and aged cheddar.</p>
                </div>
                <span className="snack-tag self-start rounded-[999px] bg-cafe-brass-soft px-[10px] py-[4px] text-[0.72rem] font-semibold tracking-[0.05em] uppercase text-cafe-brass">Best Seller</span>
              </article>

              <article className="snack-card flex flex-col justify-between gap-[12px] rounded-[18px] bg-cafe-surface [border:1px_solid_var(--line)] p-[22px] [box-shadow:0_3px_12px_var(--shadow)]">
                <div>
                  <div className="snack-head flex items-baseline justify-between gap-[12px]">
                    <h3>Cardamom Croissant</h3>
                    <span className="snack-price font-bold whitespace-nowrap text-cafe-terracotta">₹165</span>
                  </div>
                  <p>Flaky laminated pastry dusted with freshly cracked green cardamom sugar and toasted almond slivers.</p>
                </div>
                <span className="snack-tag self-start rounded-[999px] bg-cafe-brass-soft px-[10px] py-[4px] text-[0.72rem] font-semibold tracking-[0.05em] uppercase text-cafe-brass">Fresh Morning Bake</span>
              </article>

              <article className="snack-card flex flex-col justify-between gap-[12px] rounded-[18px] bg-cafe-surface [border:1px_solid_var(--line)] p-[22px] [box-shadow:0_3px_12px_var(--shadow)]">
                <div>
                  <div className="snack-head flex items-baseline justify-between gap-[12px]">
                    <h3>Onion Pakoda Platter</h3>
                    <span className="snack-price font-bold whitespace-nowrap text-cafe-terracotta">₹135</span>
                  </div>
                  <p>Crisp chickpea-flour onion fritters seasoned with ajwain and curry leaves, served with mint chutney.</p>
                </div>
                <span className="snack-tag self-start rounded-[999px] bg-cafe-brass-soft px-[10px] py-[4px] text-[0.72rem] font-semibold tracking-[0.05em] uppercase text-cafe-brass">Rainy Day Favorite</span>
              </article>

              <article className="snack-card flex flex-col justify-between gap-[12px] rounded-[18px] bg-cafe-surface [border:1px_solid_var(--line)] p-[22px] [box-shadow:0_3px_12px_var(--shadow)]">
                <div>
                  <div className="snack-head flex items-baseline justify-between gap-[12px]">
                    <h3>Banana Walnut Loaf</h3>
                    <span className="snack-price font-bold whitespace-nowrap text-cafe-terracotta">₹145</span>
                  </div>
                  <p>Dense, caramelized banana slice studded with roasted walnuts and a hint of nutmeg, served warm.</p>
                </div>
                <span className="snack-tag self-start rounded-[999px] bg-cafe-brass-soft px-[10px] py-[4px] text-[0.72rem] font-semibold tracking-[0.05em] uppercase text-cafe-brass">Pairs with Espresso</span>
              </article>
            </div>
          </div>
        </section>

        {/* Atmosphere & Experience Section */}
        <section id="atmosphere" className="band relative z-[2] bg-cafe-bg py-[76px] [border-top:1px_solid_var(--line)] phone:py-[56px]">
          <div className="container">
            <div className="section-head mb-[36px] flex flex-wrap items-end justify-between gap-[18px]">
              <div>
                <span className="eyebrow mb-[12px] inline-flex items-center gap-[8px] text-[0.78rem] font-bold tracking-[0.1em] uppercase text-cafe-olive before:inline-block before:h-[1.5px] before:w-[18px] before:bg-cafe-olive">The Space</span>
                <h2>Inside Monsoon Cup</h2>
                <p className="sub mt-[10px] max-w-[52ch] text-cafe-muted">A window seat on Lake Road, brass-filter coffee at the bar, and vinyl in the corner.</p>
              </div>
            </div>

            <div className="relative mb-[20px] h-[clamp(240px,29vw,340px)] overflow-hidden rounded-[22px] bg-cafe-olive-soft [border:1px_solid_var(--line)] phone:h-[clamp(180px,52vw,245px)]">
              <Image
                src="/rainy-window-seat.webp"
                alt="An olive cushion and a half-finished coffee beside the rain-streaked café window"
                fill
                sizes="(max-width: 1180px) calc(100vw - 48px), 1132px"
                className="object-cover object-[50%_57%]"
              />
            </div>

            <div className="bento-grid tablet-only:grid-cols-[1fr_1fr] phone:grid-cols-[1fr] grid grid-cols-[repeat(3,1fr)] gap-[20px]">
              <div className="vibe-card relative flex flex-col gap-[14px] overflow-hidden rounded-[22px] bg-cafe-surface [border:1px_solid_var(--line)] px-[26px] py-[28px] [box-shadow:0_4px_18px_var(--shadow)]">
                <div className="vibe-icon flex size-[44px] items-center justify-center rounded-[14px] bg-cafe-olive-soft text-cafe-olive" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="12" y1="3" x2="12" y2="21" /></svg>
                </div>
                <h3>The Window Seats</h3>
                <p>Teak window ledges, linen cushions, and outlets under the tables.</p>
              </div>

              <div className="vibe-card relative flex flex-col gap-[14px] overflow-hidden rounded-[22px] bg-cafe-surface [border:1px_solid_var(--line)] px-[26px] py-[28px] [box-shadow:0_4px_18px_var(--shadow)]">
                <div className="vibe-icon flex size-[44px] items-center justify-center rounded-[14px] bg-cafe-olive-soft text-cafe-olive" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /><line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" /></svg>
                </div>
                <h3>Slow Pour Bar</h3>
                <p>Watch the brass filter drip or order a ginger-cardamom chai.</p>
              </div>

              <div className="vibe-card relative flex flex-col gap-[14px] overflow-hidden rounded-[22px] bg-cafe-surface [border:1px_solid_var(--line)] px-[26px] py-[28px] [box-shadow:0_4px_18px_var(--shadow)]">
                <div className="vibe-icon flex size-[44px] items-center justify-center rounded-[14px] bg-cafe-olive-soft text-cafe-olive" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" /></svg>
                </div>
                <h3>Rainy Day Reads &amp; Vinyl</h3>
                <p>Grab a short story from the shelf and put on a side of rain and vinyl.</p>

                {/* Interactive 33⅓ RPM Vinyl Record Player */}
                <div className="vinyl-player mt-auto flex items-center gap-[14px] pt-[14px] [border-top:1px_dashed_var(--line)]" id="vinyl-player">
                  <button type="button" className="turntable-btn relative size-[96px] shrink-0 cursor-pointer rounded-[50%] border-0 bg-transparent p-0" id="vinyl-btn" aria-pressed="false" aria-label="Play or pause ambient rain and vinyl crackle" title={"Click to spin the record & toggle rain audio"}>
                    <div className="vinyl-disc" aria-hidden="true">
                      <div className="vinyl-label">
                        <span>MONSOON</span>
                        <div className="vinyl-spindle"></div>
                        <span>VOL. 04</span>
                      </div>
                    </div>
                    <svg className="tonearm" viewBox="0 0 40 64" aria-hidden="true">
                      <circle cx="28" cy="10" r="6" fill="#9A6B2F" stroke="#F6F1EA" strokeWidth="1.2" />
                      <circle cx="28" cy="10" r="2.2" fill="#241914" />
                      <path d="M28 10 L18 46 L12 52" fill="none" stroke="#D9A75A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      <rect x="7" y="49" width="8" height="10" rx="1.5" transform="rotate(38 11 54)" fill="#241914" stroke="#D9A75A" strokeWidth="1" />
                    </svg>
                  </button>

                  <div className="vinyl-meta flex min-w-0 flex-col gap-[4px]">
                    <div className="vinyl-status inline-flex items-center gap-[6px] text-[0.78rem] font-bold tracking-[0.04em] uppercase text-cafe-muted" id="vinyl-status" aria-live="polite">
                      <span className="vinyl-dot" aria-hidden="true"></span>
                      <span id="vinyl-status-text">Paused · Click disc</span>
                    </div>
                    <div className="vinyl-title font-editorial text-[0.98rem] text-cafe-ink">33⅓ RPM Side A</div>
                    <div className="vinyl-hint text-[0.8rem] text-cafe-muted" id="vinyl-hint">Tap to play café music</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials / Guest Notes */}
        <section id="notes" className="band relative z-[2] py-[76px] [border-top:1px_solid_var(--line)] phone:py-[56px] band-alt linen-background">
          <div className="container">
            <div className="section-head mb-[36px] flex flex-wrap items-end justify-between gap-[18px]">
              <div>
                <span className="eyebrow mb-[12px] inline-flex items-center gap-[8px] text-[0.78rem] font-bold tracking-[0.1em] uppercase text-cafe-brass before:inline-block before:h-[1.5px] before:w-[18px] before:bg-cafe-brass">Guest Notes</span>
                <h2>Words from our regulars</h2>
              </div>
            </div>

            <div className="quotes-grid tablet-only:grid-cols-[1fr_1fr] phone:grid-cols-[1fr] grid grid-cols-[repeat(3,1fr)] gap-x-[32px] gap-y-[24px]">
              <figure className="m-0 flex flex-col gap-[16px] pt-[18px] pr-[12px] [border-top:1px_solid_var(--line-strong)]">
                <blockquote className="m-0 font-editorial text-[1.12rem] leading-[1.48]">“The filter coffee arrives piping hot in stoneware with real frothy crema. Sitting by the rain-streaked glass with a plate of pakodas is my favorite Friday ritual.”</blockquote>
                <figcaption className="quote-author flex flex-col text-[0.88rem] text-cafe-muted">
                  <strong>Ananya R.</strong>
                  <span>Architect &amp; Lake Road regular</span>
                </figcaption>
              </figure>

              <figure className="m-0 flex flex-col gap-[16px] pt-[18px] pr-[12px] [border-top:1px_solid_var(--line-strong)]">
                <blockquote className="m-0 font-editorial text-[1.12rem] leading-[1.48]">“Quiet enough to read a chapter, warm enough to feel like home. Their cardamom croissant and double espresso never miss.”</blockquote>
                <figcaption className="quote-author flex flex-col text-[0.88rem] text-cafe-muted">
                  <strong>Rohan M.</strong>
                  <span>Product designer</span>
                </figcaption>
              </figure>

              <figure className="m-0 flex flex-col gap-[16px] pt-[18px] pr-[12px] [border-top:1px_solid_var(--line-strong)]">
                <blockquote className="m-0 font-editorial text-[1.12rem] leading-[1.48]">“I came in to wait out a twenty-minute downpour and stayed three hours. Hands down the best masala chai and vinyl playlist in the neighborhood.”</blockquote>
                <figcaption className="quote-author flex flex-col text-[0.88rem] text-cafe-muted">
                  <strong>Meera S.</strong>
                  <span>Book illustrator</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Visit & Reserve Section */}
        <section id="visit" className="band relative z-[2] py-[76px] [border-top:1px_solid_var(--line)] phone:py-[56px]">
          <div className="container visit-grid tablet:grid-cols-[1fr] grid grid-cols-[1fr_1.05fr] items-start gap-[32px]">
            <div className="visit-details grid gap-[18px]">
              <div>
                <span className="eyebrow mb-[12px] inline-flex items-center gap-[8px] text-[0.78rem] font-bold tracking-[0.1em] uppercase text-cafe-brass before:inline-block before:h-[1.5px] before:w-[18px] before:bg-cafe-brass">Visit Us</span>
                <h2>Come by for a slow cup</h2>
                <p style={{"color": "var(--ink-muted)", "marginTop": "10px"}}>Walk-ins are always welcome. Reserve a cozy window seat ahead of time during weekend evenings.</p>
              </div>

              <div className="detail-card rounded-[20px] bg-cafe-surface [border:1px_solid_var(--line)] p-[24px] [box-shadow:0_3px_14px_var(--shadow)]">
                <div className="detail-rows phone:grid-cols-[1fr] mt-[14px] grid grid-cols-[1fr_1fr] gap-[16px]">
                  <div>
                    <div className="detail-label mb-[4px] text-[0.74rem] font-bold tracking-[0.08em] uppercase text-cafe-brass">Opening Hours</div>
                    <div className="detail-value text-[0.95rem] text-cafe-ink">Every day, 8 am – 10 pm<br /><span style={{"color": "var(--ink-muted)", "fontSize": "0.86rem"}}>Kitchen closes at 9:30 pm</span></div>
                  </div>
                  <div>
                    <div className="detail-label mb-[4px] text-[0.74rem] font-bold tracking-[0.08em] uppercase text-cafe-brass">Address</div>
                    <div className="detail-value text-[0.95rem] text-cafe-ink">12 Lake Road<br /><span style={{"color": "var(--ink-muted)", "fontSize": "0.86rem"}}>(sample address)</span></div>
                  </div>
                  <div>
                    <div className="detail-label mb-[4px] text-[0.74rem] font-bold tracking-[0.08em] uppercase text-cafe-brass">Phone</div>
                    <div className="detail-value text-[0.95rem] text-cafe-ink">+91 98765 43210</div>
                  </div>
                  <div>
                    <div className="detail-label mb-[4px] text-[0.74rem] font-bold tracking-[0.08em] uppercase text-cafe-brass">Email</div>
                    <div className="detail-value text-[0.95rem] text-cafe-ink">hello@monsooncup.cafe</div>
                  </div>
                </div>
              </div>

              {/* Stylized Minimal SVG Café Map */}
              <div className="map-card [&_svg]:block [&_svg]:size-full relative h-[220px] overflow-hidden rounded-[20px] bg-[var(--map-bg)] [border:1px_solid_var(--line)] [box-shadow:0_3px_14px_var(--shadow)]" aria-label="Stylized map showing Monsoon Cup Café at 12 Lake Road">
                <svg viewBox="0 0 560 240" preserveAspectRatio="xMidYMid slice">
                  <rect width="560" height="240" fill="var(--map-bg)" />
                  <path d="M0 150 Q120 130 220 180 T420 240 L0 240 Z" fill="var(--map-water)" />
                  <rect x="360" y="18" width="160" height="72" rx="18" fill="var(--map-park)" />
                  <path d="M-20 82 L580 120" stroke="var(--map-road)" strokeWidth="18" fill="none" />
                  <path d="M240 -20 L290 260" stroke="var(--map-road)" strokeWidth="14" fill="none" />
                  <path d="M110 -10 L145 190" stroke="var(--map-road)" strokeWidth="8" fill="none" />
                  <text x="58" y="75" fill="var(--ink-muted)" fontFamily="Figtree, sans-serif" fontSize="11" fontWeight="600" letterSpacing="1.2">LAKE ROAD</text>
                  <text x="40" y="206" fill="var(--ink-muted)" fontFamily="Figtree, sans-serif" fontSize="11" fontWeight="600" letterSpacing="1">TOWN LAKE</text>
                  <g transform="translate(268, 98)">
                    <circle r="18" fill="var(--terracotta)" opacity="0.22" />
                    <circle r="8" fill="var(--terracotta)" stroke="var(--surface)" strokeWidth="2.5" />
                  </g>
                </svg>
                <div className="map-badge absolute bottom-[12px] left-[12px] rounded-[12px] bg-cafe-glass px-[12px] py-[8px] text-[0.82rem] font-semibold backdrop-blur-[8px] [border:1px_solid_var(--line)]">Monsoon Cup Café · 12 Lake Road</div>
              </div>
            </div>

            {/* Interactive Table Reservation Form */}
            <div className="form-card phone:px-[20px] phone:py-[24px] rounded-[24px] bg-cafe-surface [border:1px_solid_var(--line)] p-[32px] [box-shadow:0_6px_24px_var(--shadow)]" id="reserve">
              <h3>Reserve a Table</h3>
              <p className="form-sub">Save your favorite corner seat for coffee, work, or a rainy-day catch-up.</p>

              <form id="reserve-form" data-whatsapp={process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210"}>
                <div className="form-grid phone:grid-cols-[1fr] grid grid-cols-[1fr_1fr] gap-[14px]">
                  <div className="field flex flex-col gap-[6px]">
                    <label htmlFor="res-name">Full Name</label>
                    <input id="res-name" type="text" placeholder="e.g., Priya Nair" required />
                  </div>
                  <div className="field flex flex-col gap-[6px]">
                    <label htmlFor="res-email">Email Address</label>
                    <input id="res-email" type="email" placeholder="you@example.com" required />
                  </div>
                  <div className="field flex flex-col gap-[6px]">
                    <label htmlFor="res-date">Date</label>
                    <input id="res-date" type="date" required />
                  </div>
                  <div className="field flex flex-col gap-[6px]">
                    <label htmlFor="res-time">Time Slot</label>
                    <select id="res-time" required defaultValue="04:30 PM">
                      <option value="09:00 AM">09:00 AM (Morning Brew)</option>
                      <option value="11:30 AM">11:30 AM (Midday)</option>
                      <option value="04:30 PM">04:30 PM (Evening Chai)</option>
                      <option value="06:30 PM">06:30 PM (Rainy Dusk)</option>
                      <option value="08:00 PM">08:00 PM (Night Cap)</option>
                    </select>
                  </div>
                  <div className="field flex flex-col gap-[6px]">
                    <label htmlFor="res-guests">Guests</label>
                    <select id="res-guests" defaultValue="2">
                      <option value="1">1 Guest (Window Stool)</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5+">5+ Guests (Large Table)</option>
                    </select>
                  </div>
                  <div className="field flex flex-col gap-[6px]">
                    <label htmlFor="res-seat">Seating Preference</label>
                    <select id="res-seat">
                      <option value="Window Seat">Window Seat</option>
                      <option value="Slow Pour Bar">Slow Pour Bar</option>
                      <option value="Quiet Corner">Quiet Corner</option>
                    </select>
                  </div>
                  <div className="field flex flex-col gap-[6px] full col-span-full">
                    <label htmlFor="res-notes">Note (optional)</label>
                    <textarea id="res-notes" rows="2" placeholder="Celebrating something or need a plug point?"></textarea>
                  </div>
                  <div className="field flex flex-col gap-[6px] full col-span-full">
                    <button type="submit" className="btn btn-primary" style={{"width": "100%", "padding": "13px"}}>Confirm Reservation</button>
                  </div>
                </div>
                <div id="reserve-msg" className="form-msg" role="status" aria-live="polite"></div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-[1] bg-cafe-alt pt-[56px] pb-[32px] [border-top:1px_solid_var(--line)]">
        <div className="container">
          <div className="footer-grid tablet-only:grid-cols-[1fr_1fr] phone:grid-cols-[1fr] mb-[36px] grid grid-cols-[1.4fr_0.8fr_0.8fr_1.2fr] gap-[32px]">
            <div className="footer-col">
              <a href="#top" className="brand inline-flex items-center gap-[10px] font-editorial text-[1.28rem] whitespace-nowrap text-inherit no-underline" style={{"marginBottom": "12px"}}>
                <span className="brand-mark size-[11px] rounded-[50%] bg-cafe-terracotta [box-shadow:0_0_0_4px_var(--brass-soft)]" aria-hidden="true"></span>
                <span>Monsoon Cup</span>
              </a>
              <p>Slow-brewed South Indian coffee, warm stoneware, and unhurried rainy afternoons on Lake Road.</p>
            </div>

            <div className="footer-col">
              <h4>Explore</h4>
              <ul className="footer-links [&_a]:text-[0.92rem] [&_a]:text-cafe-muted [&_a]:no-underline [&_a]:[transition:color_.2s_ease] [&_a:hover]:text-cafe-terracotta m-0 grid list-none gap-[8px] p-0">
                <li><a href="#story">Our Story</a></li>
                <li><a href="#menu">Brewing Menu</a></li>
                <li><a href="#snacks">Monsoon Bites</a></li>
                <li><a href="#atmosphere">Atmosphere</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Connect</h4>
              <ul className="footer-links [&_a]:text-[0.92rem] [&_a]:text-cafe-muted [&_a]:no-underline [&_a]:[transition:color_.2s_ease] [&_a:hover]:text-cafe-terracotta m-0 grid list-none gap-[8px] p-0">
                <li><a href="#visit">Visit &amp; Map</a></li>
                <li><a href="#reserve">Reserve a Table</a></li>
                <li><a href="#top" aria-label="Instagram">Instagram</a></li>
                <li><a href="#top" aria-label="Spotify Playlist">Rainy Vinyl Playlist</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Roast Dispatch</h4>
              <p>Monthly notes on seasonal estate harvests and evening vinyl sessions.</p>
              <form className="newsletter-form mt-[10px] flex gap-[8px]" id="newsletter-form">
                <input type="email" id="nl-email" placeholder="Email address" aria-label="Email address" required />
                <button type="submit" className="btn btn-secondary btn-sm">Join</button>
              </form>
              <div id="nl-msg" className="newsletter-msg" role="status" aria-live="polite"></div>
            </div>
          </div>

          <div className="footer-bottom flex flex-wrap justify-between gap-[12px] [border-top:1px_solid_var(--line)] pt-[20px] text-[0.85rem] text-cafe-muted">
            <span>© 2026 Monsoon Cup Café. Sample demonstration site.</span>
            <span>12 Lake Road · Open daily 8 am – 10 pm</span>
          </div>
        </div>
      </footer>
      <CafeScripts />
    </>
  );
}
