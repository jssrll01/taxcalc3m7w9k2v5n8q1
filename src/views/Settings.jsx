import { useState } from 'react';
import { Seg, Toggle } from '../components/ui';
import { SYM } from '../lib/format';
import { useApp } from '../lib/store.jsx';

const ACC = [['blue', '#2563eb', '#7c3aed'], ['violet', '#7c3aed', '#db2777'], ['emerald', '#059669', '#0891b2'], ['rose', '#e11d48', '#f97316'], ['amber', '#d97706', '#dc2626']];

export default function Settings() {
  const { set, upd, hist, inst, install, online, reset } = useApp();
  const [sure, setSure] = useState(false);
  const wipe = () => { if (sure) reset(); else { setSure(true); setTimeout(() => setSure(false), 3000); } };
  return (
    <div className="cols">
      <div className="col">
        <div className="card">
          <h2>Appearance</h2>
          <Seg label="Theme" value={set.theme} onChange={(theme) => upd({ theme })} options={[['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']]} />
          <div className="field"><span>Accent color</span>
            <div className="sws">{ACC.map(([id, a, b]) => <button type="button" key={id} aria-label={id} className={set.accent === id ? 'sw2 on' : 'sw2'} style={{ background: 'linear-gradient(135deg,' + a + ',' + b + ')' }} onClick={() => upd({ accent: id })} />)}</div>
          </div>
          <Seg label="Text size" value={set.size} onChange={(size) => upd({ size })} options={[['sm', 'Small'], ['md', 'Normal'], ['lg', 'Large']]} />
        </div>
        <div className="card">
          <h2>Feel</h2>
          <Toggle label="Animations" sub="Page slides, count-up numbers, ripples" on={set.anim} onChange={(anim) => upd({ anim })} />
          <Toggle label="Vibration" sub="Tiny buzz when you tap" on={set.haptic} onChange={(haptic) => upd({ haptic })} />
        </div>
      </div>
      <div className="col">
        <div className="card">
          <h2>Money</h2>
          <label className="field"><span>Currency</span><div className="inp"><select value={set.cur} onChange={(e) => upd({ cur: e.target.value })}>{Object.keys(SYM).map((c) => <option key={c} value={c}>{c}</option>)}</select></div></label>
          <Seg label="Round the total" value={set.round} onChange={(round) => upd({ round })} options={[['none', 'None'], ['cent5', '0.05'], ['peso', 'Whole'], ['up', 'Round up']]} />
          <p className="note" style={{ marginTop: 0 }}>Income tax always uses pesos.</p>
        </div>
        <div className="card">
          <h2>App</h2>
          {inst && <button type="button" className="mini" onClick={install}>Install TaxCalc on this device</button>}
          <div className="rows" style={{ boxShadow: 'none', border: 0, padding: 0 }}>
            <div><span>Status</span><b>{online ? 'Online' : 'Offline'}</b></div>
            <div><span>Saved results</span><b>{hist.length}</b></div>
            <div><span>Version</span><b>2.0</b></div>
          </div>
          <div className="acts"><button type="button" className={sure ? 'danger' : ''} onClick={wipe}>{sure ? 'Tap again to erase' : 'Reset all data'}</button></div>
        </div>
      </div>
    </div>
  );
}
