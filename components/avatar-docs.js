(() => {
  const { escape: x, icon } = window.SutraKit;
  const PEOPLE = [['Arjun Rao', 1], ['Meera Shah', 2], ['Dev Singh', 3], ['Tara Bose', 4], ['Baba Khan', 5]], IS = { around: 'Around', busy: 'Busy', away: 'Away' };
  const short = n => { const w = n.trim().split(/\s+/); return ((w[0]?.[0] || '') + (w.length > 1 ? w.at(-1)[0] : '')).toUpperCase(); };
  const one = (v, name = v.name, face = 2, pad = '') => { const s = v.mark && v.mark !== 'none' ? `, ${IS[v.mark].toLowerCase()}` : ''; return `${pad}<span class="su-avatar" data-size="${v.size}"${v.shape === 'square' ? ' data-shape="square"' : ''}${v.type === 'picture' ? '' : ` data-tone="${v.tone || 'brand'}"`} role="img" aria-label="${x(name)}${s}">${v.type === 'icon' ? icon('person', '') : `<span>${x(short(name))}</span>`}${v.type === 'picture' ? `<img src="../assets/samples/face-${face}.svg" alt="">` : ''}${s ? `<span class="su-avatar-mark" data-is="${v.mark}"></span>` : ''}</span>`; };
  const TONE = ['brand', 'info', 'success', 'error', 'warning'];
  const group = v => `<div class="su-avatars" role="group" aria-label="Eating together">
${PEOPLE.slice(0, 4).map(([n, f], i) => one({ ...v, mark: 'none', tone: TONE[i] }, n, f, '  ')).join('\n')}
  <span class="su-avatar" data-size="${v.size}"${v.shape === 'square' ? ' data-shape="square"' : ''} data-tone="neutral" role="img" aria-label="3 more"><span>+3</span></span>
</div>`;
  const html = v => v.group ? group(v) : one(v);
  const base = { size: '40', type: 'picture', name: 'Meera Shah', mark: 'none' }, row = list => `<div class="in-row" style="gap:12px;align-items:center">${list.map(([p, n, f]) => one({ ...base, ...p }, n || 'Meera Shah', f || 2)).join('')}</div>`, SIZES = ['24', '32', '40', '56', '80'];
  window.SutraPage({
    controls: [
      { kind: 'seg', id: 'type', label: 'Type', options: ['picture', 'initials', 'icon'] },
      { kind: 'seg', id: 'size', label: 'Size', options: SIZES, value: '56' },
      { kind: 'seg', id: 'shape', label: 'Shape', options: ['round', 'square'] },
      { kind: 'state', id: 'mark', label: 'Around or not', options: ['none', 'around', 'busy', 'away'], when: v => !v.group },
      { kind: 'tone', label: 'Colour', value: 'brand', when: v => v.type !== 'picture' && !v.group },
      { kind: 'toggle', id: 'group', label: 'Group' },
      { kind: 'text', id: 'name', label: 'Name', hint: 'Meera Shah', max: 32, when: v => !v.group },
    ],
    html, hero: `<div style="display:grid;justify-items:center;gap:16px">${one({ ...base, size: '80', mark: 'around' })}${group({ ...base, size: '32' })}</div>`,
    examples: {
      all: [['Pictures', row(SIZES.map((size, i) => [{ size }, ...PEOPLE[i]]))], ['Initials', row(SIZES.map((size, i) => [{ size, type: 'initials', tone: TONE[i] }, PEOPLE[i][0]]))], ['Icon', row(SIZES.map(size => [{ size, type: 'icon', tone: 'neutral' }]))], ['Square', row(SIZES.map((size, i) => [{ size, shape: 'square' }, ...PEOPLE[i]]))]],
      ways: [['Around, busy and away', row(['around', 'busy', 'away'].map((mark, i) => [{ mark, size: '56' }, ...PEOPLE[i]]))], ['Eating together', group({ ...base })], ['Small group', group({ ...base, size: '24', type: 'initials' })], ['Picture didn’t load', '<span class="su-avatar" data-size="56" data-tone="info" role="img" aria-label="Dev Singh"><span>DS</span></span>']],
    },
  });
})();
