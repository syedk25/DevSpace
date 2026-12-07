import React, { useState } from 'react'

const examples = [
  { name: 'Primary', variant: 'primary', label: 'Get started', description: 'For the most important action.', code: '<button className="button button-primary">Get started</button>' },
  { name: 'Secondary', variant: 'secondary', label: 'Learn more', description: 'A subtle alternative action.', code: '<button className="button button-secondary">Learn more</button>' },
  { name: 'Outline', variant: 'outline', label: 'View details', description: 'A clear action with a light touch.', code: '<button className="button button-outline">View details</button>' },
  { name: 'Ghost', variant: 'ghost', label: 'Cancel', description: 'A minimal, low-emphasis action.', code: '<button className="button button-ghost">Cancel</button>' },
  { name: 'Destructive', variant: 'danger', label: 'Delete item', description: 'For potentially destructive actions.', code: '<button className="button button-danger">Delete item</button>' },
  { name: 'Pill', variant: 'pill', label: 'Follow', description: 'A rounded style for compact actions.', code: '<button className="button button-pill">Follow</button>' },
]

function ButtonExample({ example }) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  } 
  return (
    <article className="button-card">
      <div className="card-title">
        <div>
          <h2>{example.name}</h2>
          <p>{example.description}</p>
        </div>
        <span className="tag">BUTTON</span>
      </div>

      <div className="preview">
        <button type="button" className={`button button-${example.variant}`}>
          {example.label}
        </button>
      </div>
      <div className="code-title">
        <span>HTML</span>
        <button className="copy-button" type="button" onClick={copyCode}>
          {copied ? "Copied!" : "Copy code"}
        </button>
      </div>
      <pre className="code">
        <code>{example.code}</code>
      </pre>
    </article>
  );
}

function Buttons() {
  return (
    <main className="buttons-page">
      <style>{`
        .buttons-page { min-height: 100vh; padding: 60px 7vw 76px; color: #172033; background: #f7f8fc; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
        .buttons-page * { box-sizing: border-box; }
        .buttons-header { max-width: 720px; margin: 0 auto 38px; text-align: center; }
        .eyebrow { margin: 0 0 12px; color: #6256d9; font-size: 12px; font-weight: 750; letter-spacing: .14em; text-transform: uppercase; }
        .buttons-header h1 { margin: 0; font-size: clamp(32px, 5vw, 48px); letter-spacing: -.045em; }
        .buttons-header > p:last-child { margin: 14px 0 0; color: #697386; font-size: 16px; line-height: 1.65; }
        .button-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 310px), 1fr)); gap: 20px; max-width: 1120px; margin: auto; }
        .button-card { overflow: hidden; border: 1px solid #e8eaf1; border-radius: 16px; background: #fff; box-shadow: 0 8px 24px rgba(28,38,64,.04); }
        .card-title { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding: 21px 22px 18px; }
        .card-title h2 { margin: 0; font-size: 16px; }
        .card-title p { margin: 6px 0 0; color: #778094; font-size: 13px; line-height: 1.5; }
        .tag { flex: 0 0 auto; padding: 5px 8px; border-radius: 6px; color: #6256d9; background: #f1efff; font: 700 10px ui-monospace, monospace; }
        .preview { display: flex; min-height: 110px; align-items: center; justify-content: center; border-block: 1px solid #f0f1f5; background: #fbfbfd; }
        .button { display: inline-flex; min-height: 42px; align-items: center; justify-content: center; padding: 0 17px; border: 1px solid transparent; border-radius: 8px; cursor: pointer; font: 650 14px/1 ui-sans-serif, system-ui, sans-serif; transition: background .16s ease, border-color .16s ease, color .16s ease, transform .16s ease; }
        .button:hover { transform: translateY(-1px); }
        .button:focus-visible, .copy-button:focus-visible { outline: 3px solid #aaa2ff; outline-offset: 3px; }
        .button-primary { color: #fff; background: #6256d9; box-shadow: 0 3px 8px #6256d933; }
        .button-primary:hover { background: #5145c4; }
        .button-secondary { color: #273148; background: #e9ebf2; }
        .button-secondary:hover { background: #dfe2eb; }
        .button-outline { border-color: #d7dbe6; color: #273148; background: #fff; }
        .button-outline:hover { border-color: #6256d9; color: #5145c4; }
        .button-ghost { color: #6256d9; background: transparent; }
        .button-ghost:hover { background: #f1efff; }
        .button-danger { color: #fff; background: #dc4557; }
        .button-danger:hover { background: #c93648; }
        .button-pill { min-height: 40px; padding-inline: 19px; border-radius: 999px; color: #087c68; background: #dff7f0; }
        .button-pill:hover { background: #c9f0e5; }
        .code-title { display: flex; align-items: center; justify-content: space-between; padding: 12px 18px 0; color: #8a91a1; font: 700 10px ui-monospace, monospace; letter-spacing: .1em; }
        .copy-button { padding: 6px 9px; border: 0; border-radius: 6px; color: #6256d9; background: #f1efff; cursor: pointer; font: 650 11px ui-sans-serif, system-ui, sans-serif; letter-spacing: 0; }
        .copy-button:hover { background: #e8e5ff; }
        .code { overflow-x: auto; margin: 0; padding: 10px 18px 18px; color: #39445a; font: 12px/1.7 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
        @media (max-width: 600px) { .buttons-page { padding: 42px 18px 56px; } .buttons-header { margin-bottom: 28px; } }
      `}</style>
      <header className="buttons-header">
        <p className="eyebrow">UI component library</p>
        <h1>Buttons for every action</h1>
        <p>Browse useful button styles, preview each one, and copy a ready-to-use HTML snippet.</p>
      </header>
      <section className="button-grid" aria-label="Button examples">
        {examples.map((example) => <ButtonExample key={example.variant} example={example} />)}
      </section>
    </main>
  )
}

export default Buttons