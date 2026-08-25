'use client';

import { observer } from 'mobx-react-lite';
import { useState, type ReactElement } from 'react';
import { componentNames, type ComponentName, type PlaygroundConfig, type Viewport, uiStore } from '@/stores/ui-store';
import { ButtonPreview, CardPreview, DataTablePreview, InputPreview, ModalPreview, NavigationPreview, SelectPreview, TabsPreview, ToastPreview } from '@/components/previews';

const componentMeta: Record<ComponentName, { category: string; description: string }> = {
  Button: { category: 'Actions', description: 'Clear calls to action with purposeful states.' },
  Input: { category: 'Forms', description: 'A focused field for expressive interfaces.' },
  Select: { category: 'Forms', description: 'A concise choice pattern for structured input.' },
  Modal: { category: 'Overlays', description: 'A deliberate interruption for confirmation.' },
  Tabs: { category: 'Navigation', description: 'A quiet way to organize related content.' },
  Card: { category: 'Content', description: 'A composed surface for a featured idea.' },
  Toast: { category: 'Feedback', description: 'A lightweight confirmation that stays out of the way.' },
  'Data Table': { category: 'Data', description: 'A scannable status view built for dense content.' },
  Navigation: { category: 'Navigation', description: 'A responsive route switcher for every screen.' },
};

function Control({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="control"><span>{label}</span>{children}</label>;
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return <label className="toggle-control"><span>{label}</span><button aria-pressed={checked} className={`toggle ${checked ? 'on' : ''}`} type="button" onClick={() => onChange(!checked)}><span /></button></label>;
}

function ControlPanel({ selected, config, update }: { selected: ComponentName; config: PlaygroundConfig; update: <K extends keyof PlaygroundConfig>(key: K, value: PlaygroundConfig[K]) => void }) {
  if (selected === 'Button') {
    return <div className="control-grid">
      <Control label="Variant"><select aria-label="Button variant" value={config.buttonVariant} onChange={(event) => update('buttonVariant', event.target.value as PlaygroundConfig['buttonVariant'])}><option value="primary">Primary</option><option value="secondary">Secondary</option><option value="ghost">Ghost</option></select></Control>
      <Control label="Size"><select aria-label="Button size" value={config.buttonSize} onChange={(event) => update('buttonSize', event.target.value as PlaygroundConfig['buttonSize'])}><option value="small">Small</option><option value="medium">Medium</option><option value="large">Large</option></select></Control>
      <Toggle label="Disabled" checked={config.buttonDisabled} onChange={(value) => update('buttonDisabled', value)} />
      <Toggle label="Loading" checked={config.buttonLoading} onChange={(value) => update('buttonLoading', value)} />
      <Toggle label="Icon" checked={config.buttonIcon} onChange={(value) => update('buttonIcon', value)} />
    </div>;
  }
  if (selected === 'Input') return <p className="control-note">Type directly into the preview to explore focus and filled states.</p>;
  if (selected === 'Select') return <p className="control-note">Choose a release stage in the preview to explore the selected state.</p>;
  if (selected === 'Modal') return <p className="control-note">Open the confirmation to explore focus, scrim, and escape routes.</p>;
  if (selected === 'Tabs') return <p className="control-note">Select a tab in the preview to update the active panel.</p>;
  if (selected === 'Toast') return <p className="control-note">Dismiss the toast, then restore it to compare feedback states.</p>;
  if (selected === 'Data Table') return <p className="control-note">Filter the table to inspect the empty state and dense rows.</p>;
  if (selected === 'Navigation') return <p className="control-note">Use the menu button in the preview to inspect the mobile navigation state.</p>;
  return <p className="control-note">This content card has no configuration controls.</p>;
}

function Preview({ selected, config, update }: { selected: ComponentName; config: PlaygroundConfig; update: <K extends keyof PlaygroundConfig>(key: K, value: PlaygroundConfig[K]) => void }) {
  const previews: Record<ComponentName, ReactElement> = {
    Button: <ButtonPreview config={config} update={update} />,
    Input: <InputPreview config={config} update={update} />,
    Select: <SelectPreview config={config} update={update} />,
    Modal: <ModalPreview config={config} update={update} />,
    Tabs: <TabsPreview config={config} update={update} />,
    Card: <CardPreview config={config} update={update} />,
    Toast: <ToastPreview config={config} update={update} />,
    'Data Table': <DataTablePreview config={config} update={update} />,
    Navigation: <NavigationPreview config={config} update={update} />,
  };
  return previews[selected];
}

export const AppShell = observer(function AppShell() {
  const [, refresh] = useState(0);
  const selected = uiStore.selectedComponent;
  const meta = componentMeta[selected];
  const update = <K extends keyof PlaygroundConfig>(key: K, value: PlaygroundConfig[K]) => {
    uiStore.setConfig(key, value);
    refresh((value) => value + 1);
  };

  return <main className={`app-shell theme-${uiStore.theme}`}>
    <header className="topbar">
      <a className="brand" href="#top" aria-label="UIForge home"><span className="brand-mark">u</span><span>UIForge</span><span className="brand-version">playground / 01</span></a>
      <div className="topbar-actions"><span className="status-dot" /><span className="saved-label">Local preview</span><button className="theme-button" type="button" onClick={() => { uiStore.toggleTheme(); refresh((value) => value + 1); }} aria-label="Toggle theme">{uiStore.theme === 'light' ? '☼' : '☾'}</button></div>
    </header>
    <div className="workspace" id="top">
      <aside className="catalog" aria-label="Component catalog"><div className="catalog-heading"><span className="eyebrow">Library</span><span className="count">09</span></div><nav className="component-list">{componentNames.map((name) => <button className={`component-item ${selected === name ? 'selected' : ''}`} key={name} type="button" onClick={() => { uiStore.selectComponent(name); refresh((value) => value + 1); }}><span className="component-number">{String(componentNames.indexOf(name) + 1).padStart(2, '0')}</span><span>{name}</span><span className="arrow" aria-hidden="true">↗</span></button>)}</nav><div className="catalog-footer"><span className="footer-prompt">Built for better<br />interfaces.</span><span className="footer-asterisk">✳</span></div></aside>
      <section className="stage"><div className="stage-heading"><div><span className="eyebrow">{meta.category} / 0{componentNames.indexOf(selected) + 1}</span><h1>{selected}<span className="title-dot">.</span></h1><p>{meta.description}</p></div><button className="reset-button" type="button" onClick={() => { uiStore.resetConfig(); refresh((value) => value + 1); }}>Reset all <span aria-hidden="true">↺</span></button></div><div className="preview-frame"><div className="frame-bar"><span className="frame-label">Live preview</span><div className="viewport-switcher" role="group" aria-label="Preview viewport">{(['desktop', 'tablet', 'mobile'] as Viewport[]).map((viewport) => <button className={uiStore.viewport === viewport ? 'active' : ''} key={viewport} type="button" onClick={() => { uiStore.setViewport(viewport); refresh((value) => value + 1); }}>{viewport}</button>)}</div><span className="frame-status">{uiStore.viewport} / responsive</span></div><div className={`preview-surface viewport-${uiStore.viewport}`}><Preview selected={selected} config={uiStore.config} update={update} /></div></div></section>
      <aside className="inspector" aria-label="Component inspector"><div className="inspector-heading"><span className="eyebrow">Inspector</span><span className="inspector-code">CFG / {String(componentNames.indexOf(selected) + 1).padStart(2, '0')}</span></div><h2>Configure <em>{selected.toLowerCase()}</em></h2><p className="inspector-copy">Adjust a state to see the component respond in real time.</p><div className="controls"><ControlPanel selected={selected} config={uiStore.config} update={update} /></div><div className="state-legend"><span className="eyebrow">State coverage</span><div className="legend-row"><span><i className="legend-swatch active" />Active</span><span><i className="legend-swatch" />Hover</span><span><i className="legend-swatch" />Focus</span><span><i className="legend-swatch" />Disabled</span></div></div></aside>
    </div>
    <footer className="site-footer"><span>UIForge is a small study in useful defaults.</span><span>Next.js · TypeScript · MobX</span></footer>
  </main>;
});
