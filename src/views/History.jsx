import { useState } from 'react';
import { Search, Trash2, Copy, Download } from 'lucide-react';
import { useApp } from '../lib/store.jsx';
import { when, copy, download } from '../lib/format';

const esc = (s) => '"' + String(s).replace(/"/g, '""') + '"';

export default function History() {
  const { hist, delHistory, clearHistory, toast } = useApp();
  const [q, setQ] = useState('');
  const [sure, setSure] = useState(false);
  const list = hist.filter((h) => (h.title + ' ' + h.label + ' ' + h.value).toLowerCase().includes(q.toLowerCase()));
  const csv = () => {
    download('taxcalc-history.csv', ['Date,Title,Label,Value', ...hist.map((h) => [when(h.t), h.title, h.label, h.value].map(esc).join(','))].join('\n'));
    toast('Exported');
  };
  const wipe = () => {
    if (sure) { clearHistory(); setSure(false); toast('History cleared'); } else { setSure(true); setTimeout(() => setSure(false), 3000); }
  };
  return (
    <>
      <div className="card">
        <h2>Saved results ({hist.length})</h2>
        <div className="inp"><Search size={18} /><input type="text" inputMode="text" placeholder="Search saved results" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="acts">
          <button type="button" disabled={!hist.length} onClick={csv}><Download size={18} />Export CSV</button>
          <button type="button" className={sure ? 'danger' : ''} disabled={!hist.length} onClick={wipe}><Trash2 size={18} />{sure ? 'Tap again' : 'Clear all'}</button>
        </div>
      </div>
      {!list.length && <p className="note empty">{hist.length ? 'No matches.' : 'Nothing here yet. Tap Save on any result to keep it.'}</p>}
      <div className="hlist">
        {list.map((h, i) => (
          <div className="card hi" key={h.id} style={{ '--i': Math.min(i, 10) }}>
            <div className="hrow"><div><b>{h.title}</b><small>{when(h.t)}</small></div><strong>{h.value}</strong></div>
            <p>{h.label}</p>
            <div className="acts">
              <button type="button" onClick={async () => toast((await copy(h.text || h.value)) ? 'Copied' : 'Copy failed')}><Copy size={18} />Copy</button>
              <button type="button" onClick={() => delHistory(h.id)}><Trash2 size={18} />Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
