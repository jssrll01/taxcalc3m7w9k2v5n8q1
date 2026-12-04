import { useState } from 'react';
import { Seg, Select, Toggle } from '../components/ui';
import { useApp } from '../lib/store.jsx';

const ACC = [['blue', '#2563eb', '#7c3aed'], ['violet', '#7c3aed', '#db2777'], ['emerald', '#059669', '#0891b2'], ['rose', '#e11d48', '#f97316'], ['amber', '#d97706', '#dc2626']];

export default function Settings() {
  const { set, upd, hist, inst, install, online, ready, reset } = useApp();
  const [sure, setSure] = useState(false);
  const wipe = () => { if (sure) reset(); else { setSure(true); setTimeout(() => setSure(false), 3000); } };
  const off = !import.meta.env.PROD ? 'Off in dev mode' : ready ? 'Ready' : 'Preparing...';
  return (
    <div className="cols">
      <div className="col">
        <div className="card">
          <h2>Appearance</h2>
          <Seg label="Theme" value={set.theme} onChange={(theme) => upd({ theme })} options={[['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']]} />
          <div className="field"><span>Accent color</span>
            <div className="sws">{ACC.map(([id, a, b]) => <button type="button" key={id} aria-label={id} className={set.accent === id ? 'sw2 on' : 'sw2'} style={{ background: 'linear-gradient(135deg,' + a + ',' + b + ')' }} onClick={() => upd({ accent: id })} />)}</div>
          </div>
          <Select label="Text size" value={set.size} onChange={(size) => upd({ size })} options={[['sm', 'Small'], ['md', 'Normal'], ['lg', 'Large']]} />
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
          <Select label="Round the total" value={set.round} onChange={(round) => upd({ round })} options={[['none', 'No rounding'], ['cent5', 'Nearest 0.05'], ['peso', 'Nearest peso'], ['up', 'Round up to peso']]} />
          <p className="note" style={{ marginTop: 0 }}>TaxCalc uses Philippine pesos (₱ PHP) only.</p>
        </div>
        <div className="card">
          <h2>App</h2>
          {inst && <button type="button" className="mini" onClick={install}>Install TaxCalc on this device</button>}
          <div className="rows" style={{ boxShadow: 'none', border: 0, padding: 0 }}>
            <div><span>Connection</span><b>{online ? 'Online' : 'Offline'}</b></div>
            <div><span>Offline mode</span><b>{off}</b></div>
            <div><span>Saved results</span><b>{hist.length}</b></div>
            <div><span>Version</span><b>2.1</b></div>
          </div>
          <p className="note">Once Offline mode says Ready, every calculator works without internet. Your saved results stay on this device.</p>
          <div className="acts"><button type="button" className={sure ? 'danger' : ''} onClick={wipe}>{sure ? 'Tap again to erase' : 'Reset all data'}</button></div>
        </div>
      </div>
    </div>
  );
}
