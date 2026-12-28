(() => {
  const { escape: x, icon } = window.SutraKit;
  const SAY = { brand: ['local_offer', 'Free delivery all weekend. Your sofa agrees.', 'Order now'], info: ['bolt', 'The app has a new look. So do the samosas.', 'See what’s new'], success: ['check_circle', 'We’re back. Nobody panic.', 'Order now'], warning: ['warning', 'Heavy rain. Riders are swimming.', 'See delays'], error: ['cloud_off', 'You’re offline. The menu is from memory.', 'Try again'], neutral: ['schedule', 'We close at 11 tonight. Think fast.', 'Order now'] };
  const html = v => { const s = SAY[v.tone]; return `<div class="su-banner" data-tone="${v.tone}"${v.look === 'solid' ? ' data-look="solid"' : ''}${v.align === 'middle' ? ' data-middle' : ''}${v.edge ? ' data-edge' : ' data-corners'} data-closable role="region" aria-label="News">
  ${icon(s[0])}
  <div class="su-banner-text">${x(v.text || s[1])}</div>${v.action ? `\n  <button type="button" class="btn" data-type="${v.look === 'solid' ? 'primary' : 'secondary'}" data-size="sm"><span class="lab">${s[2]}</span></button>` : ''}${v.close ? `\n  <button type="button" class="su-x" data-close aria-label="Close">${icon('close', '')}</button>` : ''}
</div>`; };
  let back;
  const page = window.SutraPage({
    controls: [
      { kind: 'tone', label: 'Type', options: ['brand', 'info', 'success', 'warning', 'error', 'neutral'] },
      { kind: 'seg', id: 'look', label: 'Look', options: ['soft', 'solid'], value: 'solid' }, { kind: 'seg', id: 'align', label: 'Where the words go', options: ['left', 'middle'] },
      { kind: 'toggle', id: 'action', label: 'Button', value: true }, { kind: 'toggle', id: 'close', label: 'Close', value: true }, { kind: 'toggle', id: 'edge', label: 'Edge to edge' },
      { kind: 'text', id: 'text', label: 'Words', hint: v => SAY[v.tone][1], max: 90 },
    ],
    html, events: { 'su:close': () => { clearTimeout(back); back = setTimeout(() => page.render(), 1500); } },
    hero: `<div style="width:220px;display:grid;gap:8px">${html({ tone: 'brand', look: 'solid', text: 'Free delivery' })}${html({ tone: 'warning', look: 'soft', text: 'Heavy rain' })}</div>`,
    examples: { all: Object.keys(SAY).map(t => [t[0].toUpperCase() + t.slice(1), { tone: t, text: '', look: 'soft' }]), ways: [['Solid, with a button', { tone: 'brand', text: '' }], ['Only words, in the middle', { tone: 'info', text: '', look: 'solid', action: false, close: false, align: 'middle' }], ['Edge to edge', { tone: 'warning', text: '', look: 'soft', edge: true }]] },
  });
})();
