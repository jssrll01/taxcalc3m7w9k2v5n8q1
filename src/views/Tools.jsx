import { Field, Seg, Hero, Rows, Actions, fmtKind } from '../components/ui';
import { useApp, usePersist } from '../lib/store.jsx';
import { TOOLS } from '../lib/tools';
import { num, pct, SYM } from '../lib/format';

function Body({ tool }) {
  const { fmt, set } = useApp();
  const init = Object.fromEntries(tool.f.map((x) => [x[0], x[3]]));
  const [v, setV] = usePersist('tc-t-' + tool.id, init);
  const vals = Object.fromEntries(tool.f.map((x) => [x[0], x[2] === 'seg' ? String(v[x[0]]) : num(v[x[0]])]));
  const out = tool.run(vals, fmt, pct);
  const sym = SYM[set.cur] || '';
  return (
    <div className="cols">
      <div className="col">
        <div className="card">
          <h2>{tool.name}</h2>
          {tool.f.map(([k, l, t, , o]) => (t === 'seg'
            ? <Seg key={k} label={l} value={String(v[k])} onChange={(x) => setV({ ...v, [k]: x })} options={o} />
            : <Field key={k} label={l} prefix={t === 'cur' ? sym : undefined} suffix={t === 'pct' ? '%' : undefined} placeholder="0" value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} />))}
          {tool.hint && <p className="note" style={{ marginTop: 0 }}>{tool.hint}</p>}
        </div>
      </div>
      <div className="col">
        <Hero label={out.hero[0]} value={out.hero[1]} kind={out.hero[2]} />
        <Rows items={out.rows} />
        <Actions title={tool.name} hero={[out.hero[0], fmtKind(out.hero[2], out.hero[1], fmt)]} rows={out.rows} onClear={() => setV(init)} />
      </div>
    </div>
  );
}

export default function Tools() {
  const [sel, setSel] = usePersist('tc-tool-sel', { id: TOOLS[0].id });
  const tool = TOOLS.find((t) => t.id === sel.id) || TOOLS[0];
  return (
    <>
      <div className="tabs">{TOOLS.map((t) => <button type="button" key={t.id} className={t.id === tool.id ? 'on' : ''} onClick={() => setSel({ id: t.id })}>{t.name}</button>)}</div>
      <Body key={tool.id} tool={tool} />
    </>
  );
}
