"use client";

import { useEffect } from "react";

export type SceneId = "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08";

const scenes: SceneId[] = ["01", "02", "03", "04", "05", "06", "07", "08"];

function scenePath(scene: SceneId) {
  return `/scene-${scene}`;
}

export function SceneCanvas({ scene }: { scene: SceneId }) {
  useEffect(() => {
    const revealNodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.18 },
    );
    revealNodes.forEach((node) => observer.observe(node));

    const stage = document.querySelector<HTMLElement>("[data-scene-stage]");
    const parallaxScene = document.querySelector<HTMLElement>("[data-parallax-scene]");
    const move = (event: PointerEvent) => {
      if (!parallaxScene) return;
      const rect = parallaxScene.getBoundingClientRect();
      parallaxScene.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width - 0.5) * 2}`);
      parallaxScene.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height - 0.5) * 2}`);
    };
    const leave = () => {
      parallaxScene?.style.setProperty("--mx", "0");
      parallaxScene?.style.setProperty("--my", "0");
    };
    const sceneIndex = scenes.indexOf(scene);
    const previousScene = scenes[(sceneIndex + scenes.length - 1) % scenes.length];
    const nextScene = scenes[(sceneIndex + 1) % scenes.length];
    let touchStartX = 0;
    let touchStartY = 0;
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") window.location.href = scenePath(previousScene);
      if (event.key === "ArrowRight") window.location.href = scenePath(nextScene);
    };
    const touchstart = (event: TouchEvent) => {
      touchStartX = event.changedTouches[0].screenX;
      touchStartY = event.changedTouches[0].screenY;
    };
    const touchend = (event: TouchEvent) => {
      const deltaX = event.changedTouches[0].screenX - touchStartX;
      const deltaY = event.changedTouches[0].screenY - touchStartY;
      if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY)) return;
      window.location.href = scenePath(deltaX > 0 ? previousScene : nextScene);
    };
    parallaxScene?.addEventListener("pointermove", move);
    parallaxScene?.addEventListener("pointerleave", leave);
    stage?.addEventListener("touchstart", touchstart, { passive: true });
    stage?.addEventListener("touchend", touchend, { passive: true });
    window.addEventListener("keydown", keydown);
    return () => {
      observer.disconnect();
      parallaxScene?.removeEventListener("pointermove", move);
      parallaxScene?.removeEventListener("pointerleave", leave);
      stage?.removeEventListener("touchstart", touchstart);
      stage?.removeEventListener("touchend", touchend);
      window.removeEventListener("keydown", keydown);
    };
  }, [scene]);

  const sceneIndex = scenes.indexOf(scene);
  const previousScene = scenes[(sceneIndex + scenes.length - 1) % scenes.length];
  const nextScene = scenes[(sceneIndex + 1) % scenes.length];

  return (
    <main className="scene-page">
      <div className="scene-stage" data-scene-stage>
        {scene === "01" && (
          <section className="scene scene-hook">
            <div className="curve-brand light"><img src="/curvelab-mark.svg" alt="" /><span>curve lab</span></div>
            <p className="hook-index">A faster creative workflow / 01</p>
            <div className="hook-copy">
              <span className="hook-eyebrow">ChatGPT or Claude → CurveLab</span>
              <h1>One shot<br /><em>your design.</em></h1>
              <p>Use ChatGPT or Claude to one shot your design. Bring it into CurveLab and make it move.</p>
            </div>
            <div className="workflow-rail" aria-label="Workflow: prompt, design, motion">
              <div><b>01</b><span>Prompt</span><small>ChatGPT / Claude</small></div>
              <i aria-hidden="true">→</i>
              <div><b>02</b><span>Design</span><small>One complete system</small></div>
              <i aria-hidden="true">→</i>
              <div><b>03</b><span>Motion</span><small>CurveLab</small></div>
            </div>
            <div className="hook-orbit" aria-hidden="true"><i /><i /><i /></div>
          </section>
        )}

        {scene === "02" && (
          <section className="scene scene-prompt">
            <div className="prompt-takeover" data-reveal>
              <div className="prompt-glyph" aria-hidden="true">✦</div>
              <p className="takeover-copy">
                <span>Create a bold 1920 × 1080 social campaign for a fictional coffee brand.</span>
                <span>Use CurveLab cyan, ink and off-white.</span>
                <span>Give me 6 distinct, animation-ready scenes.</span>
              </p>
              <div className="prompt-send" aria-hidden="true">↑</div>
              <div className="prompt-glow" aria-hidden="true" />
              <div className="prompt-pulse" aria-hidden="true" />
            </div>
          </section>
        )}

        {scene === "03" && (
          <section className="scene scene-hero" data-parallax-scene>
            <img className="hero-photo" src="/images/morrow-hero-curvelab.png" alt="Morrow Good Noise coffee bag and orange cup in a cyan studio" />
            <div className="hero-shade" />
            <img className="scene-logo light" src="/morrow-logo.svg" alt="Morrow Coffee" />
            <p className="scene-kicker">Small batch · Big voltage</p>
            <h1 aria-label="Wake the wild"><span>Wake</span><span>The</span><span>Wild.</span></h1>
            <div className="hero-stamp" aria-hidden="true"><span>Roasted in the</span><b>US / 24</b><span>Very awake</span></div>
            <div className="story-callout bottom-right"><b>Created.</b><span>One shot. Full visual system.</span></div>
          </section>
        )}

        {scene === "04" && (
          <section className="scene scene-manifesto" data-parallax-scene>
            <img className="scene-logo dark" src="/morrow-logo.svg" alt="Morrow Coffee" />
            <div className="manifesto-type" data-reveal>
              <p className="scene-kicker">Our thing / 04</p>
              <h2>Never<br /><em>mild.</em></h2>
            </div>
            <div className="manifesto-copy" data-reveal>
              <p className="lead">Coffee for people who refuse to whisper through the morning.</p>
              <p>Bright, strange, unforgettable beans roasted in deliberately tiny batches. Nothing dusty. Nothing sleepy. Just electric flavor.</p>
              <span>Meet the roast <b aria-hidden="true">↗</b></span>
            </div>
            <figure className="manifesto-photo" data-reveal>
              <img src="/images/morrow-detail-curvelab.png" alt="Orange espresso cup on cyan and ink" />
              <figcaption>Drink it black. Add something. We&apos;re not your dad.</figcaption>
            </figure>
            <div className="manifesto-orbit" aria-hidden="true"><i /><i /></div>
            <div className="story-callout bottom-left dark"><b>Art direction included</b><span>Copy, hierarchy, and imagery—already working together.</span></div>
          </section>
        )}

        {scene === "05" && (
          <section className="scene scene-products">
            <img className="scene-logo light" src="/morrow-logo.svg" alt="Morrow Coffee" />
            <header className="products-heading" data-reveal>
              <div><p className="scene-kicker">The lineup / 05</p><h2>Pick your frequency.</h2></div>
              <p>Three roasts.<br />Zero wrong answers.</p>
            </header>
            <div className="product-row">
              <article className="product-card cyan" data-reveal>
                <div className="product-meta"><span>01</span><span>Light roast</span></div>
                <div className="coffee-bag cream"><span>Morrow</span><b>Day<br />Trip</b><small>Citrus · Honey · Static</small></div>
                <div className="product-name"><h3>Day Trip</h3><span>$22 / 12 oz</span></div>
              </article>
              <article className="product-card ink" data-reveal>
                <div className="product-meta"><span>02</span><span>Medium roast</span></div>
                <div className="coffee-bag black"><span>Morrow</span><b>Good<br />Noise</b><small>Cocoa · Cherry · Velvet</small></div>
                <div className="product-name"><h3>Good Noise</h3><span>$22 / 12 oz</span></div>
              </article>
              <article className="product-card white" data-reveal>
                <div className="product-meta"><span>03</span><span>Dark roast</span></div>
                <div className="coffee-bag cyan"><span>Morrow</span><b>Night<br />Shift</b><small>Smoke · Plum · Trouble</small></div>
                <div className="product-name"><h3>Night Shift</h3><span>$22 / 12 oz</span></div>
              </article>
            </div>
            <div className="story-callout top-right"><b>Not just one frame</b><span>A whole reusable brand system.</span></div>
          </section>
        )}

        {scene === "06" && (
          <section className="scene scene-club" data-parallax-scene>
            <img className="scene-logo light" src="/morrow-logo.svg" alt="Morrow Coffee" />
            <div className="club-orbit" aria-hidden="true"><span>Fresh coffee · No commitment · Very awake · </span><i /><i /></div>
            <div className="club-copy" data-reveal>
              <p className="scene-kicker">Morrow Morning Club / 06</p>
              <h2>Your alarm<br />just got <em>better.</em></h2>
              <p>Two bags, every month. Always fresh. Occasionally weird. Cancel whenever.</p>
              <div className="club-note"><span>02 bags</span><span>Every 30 days</span><span>Always fresh</span></div>
            </div>
            <p className="club-footer">Fictional beans · Real energy · Morrow Coffee Co.</p>
            <div className="story-callout top-right"><b>Every scene is ready</b><span>Designed at 1920 × 1080 for motion.</span></div>
          </section>
        )}

        {scene === "07" && (
          <section className="scene scene-handoff">
            <div className="curve-brand light"><img src="/curvelab-mark.svg" alt="" /><span>curve lab</span></div>
            <div className="handoff-copy" data-reveal>
              <p className="scene-kicker">The handoff / 07</p>
              <h2>Bring it into<br /><em>CurveLab.</em></h2>
              <p>Drop in the design. Grab any layer. Make it move.</p>
              <div className="handoff-steps"><span><b>01</b> Import</span><span><b>02</b> Select</span><span><b>03</b> Animate</span></div>
            </div>
            <div className="recording-frame" data-reveal>
              <div className="recording-top"><span><i /><i /><i /></span><b>Your CurveLab screen recording</b><small>1920 × 1080</small></div>
              <div className="recording-dropzone">
                <img src="/curvelab-mark.svg" alt="" />
                <b>Drop screen grab here</b>
                <span>This frame is intentionally ready for your product footage.</span>
              </div>
              <div className="recording-timeline"><i /><i /><i /><i /><i /><b /></div>
            </div>
            <div className="handoff-arrow" aria-hidden="true">↗</div>
          </section>
        )}

        {scene === "08" && (
          <section className="scene scene-finale">
            <div className="curve-brand light"><img src="/curvelab-mark.svg" alt="" /><span>curve lab</span></div>
            <p className="finale-kicker">Design to motion / lightning fast</p>
            <div className="finale-copy" data-reveal>
              <h2>Animate.<br /><em>Lightning fast.</em></h2>
            </div>
            <div className="finale-speed" aria-hidden="true"><span>Prompt</span><i /><span>Design</span><i /><span>Animate</span></div>
            <div className="finale-rings" aria-hidden="true"><i /><i /><i /><i /></div>
            <p className="finale-url">curvelab.app</p>
          </section>
        )}
      </div>
      <nav className="storyboard-controls" aria-label="Storyboard scenes">
        <a className="scene-arrow" href={scenePath(previousScene)} aria-label={`Previous scene, ${previousScene}`}>
          <span aria-hidden="true">&#8592;</span>
        </a>
        <div className="scene-position" aria-live="polite">
          <span>Scene</span>
          <b>{scene}</b>
          <i>/ 08</i>
        </div>
        <div className="scene-dots" aria-label="Choose a scene">
          {scenes.map((item) => (
            <a
              key={item}
              href={scenePath(item)}
              className={item === scene ? "is-active" : ""}
              aria-label={`Scene ${item}`}
              aria-current={item === scene ? "page" : undefined}
            >
              <span>{item}</span>
            </a>
          ))}
        </div>
        <a className="scene-arrow" href={scenePath(nextScene)} aria-label={`Next scene, ${nextScene}`}>
          <span aria-hidden="true">&#8594;</span>
        </a>
      </nav>
    </main>
  );
}
