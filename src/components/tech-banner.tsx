const tools = [
  ['chatgpt', 'ChatGPT'], ['codex', 'Codex'], ['supabase', 'Supabase'],
  ['wordpress', 'WordPress'], ['postgresql', 'PostgreSQL'], ['androidstudio', 'Android Studio'],
  ['microsoftsqlserver', 'Microsoft SQL Server'], ['vercel', 'Vercel'], ['github', 'GitHub'], ['git', 'Git'],
];

export default function TechBanner() {
  return (
    <aside className="tech-banner" aria-label="My technology stack">
      <div className="tech-window">
        <div className="tech-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="tech-list" aria-hidden={copy === 1 || undefined}>
              {tools.map(([id, name]) => (
                <li key={id}>
                  <img src={'/assets/tech/' + id + '.svg'} width="28" height="28" alt="" />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </aside>
  );
}
