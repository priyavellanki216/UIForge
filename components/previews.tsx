'use client';

import { useMemo, useState } from 'react';
import type { PlaygroundConfig } from '@/stores/ui-store';

interface PreviewProps {
  config: PlaygroundConfig;
  update: <K extends keyof PlaygroundConfig>(key: K, value: PlaygroundConfig[K]) => void;
}

const projects = [
  { name: 'Northstar redesign', status: 'In review', owner: 'ML', color: 'violet' },
  { name: 'Mobile onboarding', status: 'On track', owner: 'JD', color: 'cyan' },
  { name: 'Accessibility audit', status: 'Planned', owner: 'SK', color: 'amber' },
];

export function ButtonPreview({ config }: PreviewProps) {
  const sizeClass = `button-${config.buttonSize}`;
  const icon = config.buttonIcon ? <span aria-hidden="true">✦</span> : null;

  return (
    <div className="preview-stack">
      <button
        className={`forge-button ${config.buttonVariant} ${sizeClass}`}
        disabled={config.buttonDisabled || config.buttonLoading}
        type="button"
      >
        {config.buttonLoading ? <span className="spinner" aria-hidden="true" /> : icon}
        {config.buttonLoading ? 'Saving changes' : 'Publish update'}
      </button>
      <span className="state-caption">{config.buttonDisabled ? 'Disabled state' : config.buttonLoading ? 'Loading state' : 'Interactive state'}</span>
    </div>
  );
}

export function InputPreview({ config, update }: PreviewProps) {
  return (
    <label className="field-preview">
      <span className="field-label">Project name</span>
      <input
        aria-label="Project name"
        className="forge-input"
        value={config.inputValue}
        onChange={(event) => update('inputValue', event.target.value)}
      />
      <span className="field-hint">Use a clear name your team will recognize.</span>
    </label>
  );
}

export function SelectPreview({ config, update }: PreviewProps) {
  return (
    <label className="field-preview">
      <span className="field-label">Release stage</span>
      <select
        aria-label="Release stage"
        className="forge-select"
        value={config.selectValue}
        onChange={(event) => update('selectValue', event.target.value)}
      >
        <option>Production ready</option>
        <option>Needs review</option>
        <option>In discovery</option>
      </select>
    </label>
  );
}

export function ModalPreview({ config, update }: PreviewProps) {
  return (
    <div className="modal-preview">
      <button className="forge-button secondary" type="button" onClick={() => update('modalOpen', true)}>
        Open confirmation
      </button>
      {config.modalOpen ? (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => update('modalOpen', false)}>
          <section className="forge-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={(event) => event.stopPropagation()}>
            <span className="eyebrow">Modal / confirmation</span>
            <h3 id="modal-title">Publish this component?</h3>
            <p>Your preview is ready to share with the team.</p>
            <div className="modal-actions">
              <button className="text-button" type="button" onClick={() => update('modalOpen', false)}>Cancel</button>
              <button className="forge-button primary" type="button" onClick={() => update('modalOpen', false)}>Confirm publish</button>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}

export function TabsPreview({ config, update }: PreviewProps) {
  const tabs = ['Overview', 'Activity', 'Settings'];
  return (
    <div className="tabs-preview">
      <div className="tab-list" role="tablist" aria-label="Project sections">
        {tabs.map((tab) => (
          <button
            className={`tab-button ${config.activeTab === tab ? 'active' : ''}`}
            key={tab}
            type="button"
            role="tab"
            aria-selected={config.activeTab === tab}
            onClick={() => update('activeTab', tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="tab-panel" role="tabpanel"><strong>{config.activeTab}</strong><span>Everything your team needs, in one calm view.</span></div>
    </div>
  );
}

export function CardPreview(_props: PreviewProps) {
  return (
    <article className="forge-card">
      <div className="card-illustration" aria-hidden="true"><span>⌁</span><span>✧</span><span>⌁</span></div>
      <div className="card-body"><span className="eyebrow">Featured collection</span><h3>Quiet systems for busy teams</h3><p>A modular foundation that keeps the details in focus.</p><a href="#top">Explore the collection <span aria-hidden="true">↗</span></a></div>
    </article>
  );
}

export function ToastPreview({ config, update }: PreviewProps) {
  return config.toastVisible ? (
    <div className="toast-preview" role="status">
      <span className="toast-icon" aria-hidden="true">✓</span><span><strong>Changes saved</strong><small>Your component is ready to review.</small></span><button aria-label="Dismiss notification" className="icon-button" type="button" onClick={() => update('toastVisible', false)}>×</button>
    </div>
  ) : <button className="forge-button ghost" type="button" onClick={() => update('toastVisible', true)}>Show toast</button>;
}

export function DataTablePreview({ config, update }: PreviewProps) {
  const filteredProjects = useMemo(() => projects.filter((project) => project.name.toLowerCase().includes(config.tableFilter.toLowerCase())), [config.tableFilter]);
  return (
    <div className="table-preview">
      <input aria-label="Filter projects" className="table-filter" placeholder="Filter projects" value={config.tableFilter} onChange={(event) => update('tableFilter', event.target.value)} />
      <div className="table-wrap">
        <table><caption className="sr-only">Project status</caption><thead><tr><th scope="col">Project</th><th scope="col">Status</th><th scope="col">Owner</th></tr></thead><tbody>{filteredProjects.map((project) => <tr key={project.name}><th scope="row"><span className={`project-dot ${project.color}`} aria-hidden="true" />{project.name}</th><td><span className="status-pill">{project.status}</span></td><td><span className="avatar">{project.owner}</span></td></tr>)}</tbody></table>
      </div>
      {filteredProjects.length === 0 ? <p className="empty-state">No projects match that filter.</p> : null}
    </div>
  );
}

export function NavigationPreview({ config, update }: PreviewProps) {
  return (
    <div className="nav-preview">
      <div className="mini-nav"><span className="mini-brand"><span className="brand-mark small">u</span>uiforge</span><button aria-expanded={config.navigationOpen} aria-label="Toggle navigation" className="menu-button" type="button" onClick={() => update('navigationOpen', !config.navigationOpen)}><span /><span /><span /></button><nav aria-label="Preview navigation" className={config.navigationOpen ? 'open' : ''}><a href="#top">Work</a><a href="#top">Notes</a><button className="nav-cta" type="button">Get started</button></nav></div>
      <div className="nav-content"><span className="eyebrow">Responsive navigation</span><h3>Make room for the work.</h3></div>
    </div>
  );
}
