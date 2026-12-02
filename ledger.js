/* Ledger model + report row models for the Neno reporting surface.
   Ported from the Exact Online division 4409897 prototype: same arithmetic,
   same presentation rules. Output is data (rows/cells), not HTML. */

export const F = {
  ink: '#030a22', mute: '#5e637b', dim: '#8f8e91', zero: '#b9b9c0',
  neg: '#ce2c31', pos: '#1b6e55', line: '#e8e8ec', line2: '#f0f0f3',
  border: '#d7d9e2', brand: '#4c5fcb'
};

const n0 = new Intl.NumberFormat('nl-NL', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
const n2 = new Intl.NumberFormat('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const n1 = new Intl.NumberFormat('nl-NL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const isZero = v => Math.abs(v) < 0.005;
const r2 = v => Math.round(v * 100) / 100;

const MN = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MNL = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const AUG = 22;   // Nov 2026 — last closed month
const TODAY = { mi: 23, day: 2 };   // 2 Dec 2026 — the open month ends today, not on the 31st
const N = 24;     // Jan 2025 .. Dec 2026

/* ---------- cell / row styling (inline objects, memoised by key) ---------- */
const STYLE_CACHE = {};
function tdStyle(kind, align, tone, extra) {
  const key = kind + '|' + align + '|' + (tone || '') + '|' + (extra || '');
  if (STYLE_CACHE[key]) return STYLE_CACHE[key];
  const s = {
    padding: '10px 16px',
    borderBottom: '1px solid ' + F.line2,
    textAlign: align === 'l' ? 'left' : 'right',
    whiteSpace: 'nowrap',
    verticalAlign: 'top'
  };
  if (kind === 'grp') { s.paddingTop = '26px'; s.paddingBottom = '9px'; s.fontWeight = 600; s.textAlign = 'left'; s.whiteSpace = 'normal'; }
  if (kind === 'sub' && align === 'l') { s.paddingLeft = '40px'; s.whiteSpace = 'normal'; }
  if (kind === 'subsub' && align === 'l') { s.paddingLeft = '62px'; s.whiteSpace = 'normal'; }
  if (kind === 'tot') { s.fontWeight = 600; s.borderTop = '1px solid ' + F.line; s.borderBottom = '1px solid ' + F.line; }
  if (kind === 'grand') { s.fontWeight = 700; s.borderTop = '1.5px solid ' + F.ink; s.borderBottom = '3px double ' + F.ink; }
  if (kind === 'open') { s.borderBottom = '1px solid ' + F.line; }
  if (kind === 'res') { s.padding = '12px 16px'; s.fontWeight = 600; s.borderTop = '1px solid ' + F.line; s.background = '#f9f9fc'; }
  if (kind === 'foot') { s.padding = '14px 16px'; s.fontWeight = 600; s.borderTop = '1.5px solid ' + F.ink; s.borderBottom = 'none'; }
  if (kind === 'cnt') { s.color = F.brand; s.fontWeight = 600; s.cursor = 'pointer'; }
  if (kind === 'cntTot') { s.color = F.brand; s.fontWeight = 700; s.cursor = 'pointer'; s.borderTop = '1.5px solid ' + F.ink; s.borderBottom = 'none'; }
  if (kind === 'cntHead') { s.fontWeight = 600; }
  if (kind === 'ehead') { s.paddingTop = '18px'; s.fontWeight = 600; s.borderBottom = '1px solid ' + F.line; }
  if (kind === 'eline') { s.paddingTop = '8px'; s.paddingBottom = '8px'; }
  if (kind === 'acct') { s.paddingTop = '24px'; s.paddingBottom = '8px'; s.fontWeight = 600; s.whiteSpace = 'normal'; s.borderBottom = '1px solid ' + F.line; }
  if (kind === 'acctFoot') { s.fontWeight = 600; s.borderBottom = '1px solid ' + F.line; }
  if (kind === 'emptySm') { s.padding = '14px 16px'; s.textAlign = 'left'; s.color = F.mute; s.whiteSpace = 'normal'; }
  if (kind === 'empty') { s.padding = '40px'; s.textAlign = 'center'; s.color = F.mute; s.whiteSpace = 'normal'; }
  if (kind === 'hgrp') { STYLE_CACHE[key] = align === 'l' ? HEAD_GRP_L : HEAD_GRP; return STYLE_CACHE[key]; }
  if (kind === 'hcol') {
    const base = align === 'l' ? HEAD_COL_L : HEAD_COL;
    STYLE_CACHE[key] = extra === 'sort' ? { ...base, cursor: 'pointer' } : base;
    return STYLE_CACHE[key];
  }
  if (tone && tone !== 'def') s.color = F[tone] || tone;
  if (tone === 'neg' || tone === 'pos') s.fontWeight = s.fontWeight || 500;
  if (extra === 'nr') { s.color = F.dim; s.width = '66px'; }
  if (extra === 'wrap') s.whiteSpace = 'normal';
  if (extra === 'wrapL') { s.whiteSpace = 'normal'; s.minWidth = '200px'; s.overflowWrap = 'anywhere'; }
  if (extra === 'wrapM') { s.whiteSpace = 'normal'; s.minWidth = '130px'; s.maxWidth = '220px'; s.overflowWrap = 'anywhere'; }
  if (extra === 'doc') s.color = F.pos;
  STYLE_CACHE[key] = s;
  return s;
}
const ROW_STYLE = { padding: 0 };
/* one chevron, rotated: open points down, folded points right */
const CARET_OPEN = { display: 'block', transform: 'rotate(0deg)', transition: 'transform .16s ease' };
const CARET_SHUT = { display: 'block', transform: 'rotate(-90deg)', transition: 'transform .16s ease' };
const ROW_CLICK = { cursor: 'pointer' };
const ROW_HOVER = { background: '#f9f9fc' };
const ROW_OPEN = { background: '#f9f9fc' };
const ROW_HL = { background: '#eef2fe', boxShadow: 'inset 3px 0 0 #4c5fcb' };

const thStyle = (align, kind) => tdStyle(kind || 'head', align);
const HEAD_GRP = { padding: '0 16px 6px', textAlign: 'right', fontWeight: 600, color: F.mute, fontSize: '11px', letterSpacing: '.09em', whiteSpace: 'nowrap' };
const HEAD_GRP_L = { ...HEAD_GRP, textAlign: 'left' };
const HEAD_COL = { padding: '4px 16px 12px', textAlign: 'right', fontWeight: 400, color: F.mute, borderBottom: '1px solid ' + F.line, whiteSpace: 'nowrap', fontSize: '13px' };
const HEAD_COL_L = { ...HEAD_COL, textAlign: 'left' };
const UNIT = { display: 'block', fontWeight: 400, color: F.dim, fontSize: '11px', letterSpacing: '.02em' };
const EN = { color: F.dim, fontWeight: 400 };
const CUR = { color: F.dim, fontWeight: 400 };

function cell(t, o) {
  o = o || {};
  return {
    t: t == null || t === '' ? '\u00a0' : String(t),
    s: tdStyle(o.kind || 'data', o.a || 'r', o.tone, o.link ? 'sort' : o.extra),
    span: o.span, u: o.u, uS: o.u ? UNIT : undefined, en: o.en, enS: o.en ? EN : undefined,
    cur: o.cur, curS: o.cur ? CUR : undefined,
    g: o.g, gT: o.g ? (o.gOpen ? '\u2304' : '\u203a') : undefined, onCaret: o.onCaret,
    gS: o.g ? (o.gOpen ? CARET_OPEN : CARET_SHUT) : undefined, gExp: o.g ? String(!!o.gOpen) : undefined, gLabel: o.g ? (o.gOpen ? 'Collapse ' : 'Expand ') + o.g : undefined,
    link: o.link, onLink: o.onLink
  };
}
function num(v, kind, fmt, mode, side) {
  /* mode 'bal' = brackets for credit; 'stmt' = brackets + red on the wrong side.
     side = the section's normal side ('D' or 'C'); a wrong-side balance is tagged with the side it sits on. */
  const f = fmt === 2 ? n2 : n0;
  if (isZero(v)) return cell('\u2013', { kind, tone: 'zero' });
  if (v < 0) return cell('(' + f.format(-v) + ')', { kind, tone: mode === 'stmt' ? 'neg' : 'def' });
  return cell(f.format(v), { kind });
}
function pct(cur, prev, kind, good) {
  /* cur and prev are signed to the line's normal side, so a rise means more of what the line holds.
     good = +1 when a rise is good news (revenue, profit, assets, equity), -1 when it is bad (costs,
     liabilities), 0 when neutral. The colour follows good or bad news, the sign follows the number. */
  if (isZero(prev)) return cell('\u2013', { kind, tone: 'zero' });
  const p = (cur - prev) / Math.abs(prev) * 100;
  if (Math.abs(p) < 0.05) return cell('0,0', { kind, tone: 'mute' });
  const g = good === undefined ? 1 : good;
  const tone = g === 0 ? 'mute' : (p * g > 0 ? 'pos' : 'neg');
  return cell((p > 0 ? '+' : '\u2212') + n1.format(Math.abs(p)), { kind, tone });
}

/* =========================================================================== */
export function buildModel(DATA) {
  const COA = DATA.accounts.map(a => ({ nr: a.nr, name: a.name, cls: a.cls, type: a.type, side: a.side }));
  COA.sort((a, b) => a.nr.localeCompare(b.nr));
  const ACC = Object.fromEntries(COA.map(a => [a.nr, a]));

  const fyStart = mi => Math.floor(mi / 12) * 12;
  const qOf = mi => Math.floor((mi % 12) / 3);
  const yOf = mi => 2025 + Math.floor(mi / 12);
  const lbl = mi => MN[mi % 12].toUpperCase() + ' ' + yOf(mi);
  const endDay = mi => mi === TODAY.mi ? TODAY.day : new Date(yOf(mi), mi % 12 + 1, 0).getDate();
  const endLbl = mi => endDay(mi) + ' ' + MNL[mi % 12] + ' ' + yOf(mi);
  const shortRange = (f, t) => {
    const a = '1 ' + MN[f % 12] + (yOf(f) !== yOf(t) ? ' ' + yOf(f) : ''), b = endDay(t) + ' ' + MN[t % 12] + ' ' + yOf(t);
    return f === t ? MNL[t % 12] + ' ' + yOf(t) : a + ' \u2013 ' + b;
  };
  const dmy = d => d.slice(8, 10) + '-' + d.slice(5, 7) + '-' + d.slice(0, 4);
  const niceDate = d => { const [y, m, dd] = d.split('-').map(Number); return dd + ' ' + MNL[m - 1] + ' ' + y; };

  const MOV = {}, OPEN = {};
  COA.forEach(a => { MOV[a.nr] = new Array(N).fill(0); OPEN[a.nr] = 0; });
  const miOf = l => (l.fy - 2025) * 12 + Math.max(0, l.fp - 1);
  DATA.lines.forEach(l => {
    const mi = miOf(l); if (mi < 0 || mi >= N || !MOV[l.gl]) return;
    MOV[l.gl][mi] = r2(MOV[l.gl][mi] + l.amt);
  });

  const closeAt = () => 0;
  const priorRes = to => { const e = fyStart(to) - 1; if (e < 0) return 0; let v = 0; COA.forEach(a => { if (a.type === 'P') for (let i = 0; i <= e; i++) v += MOV[a.nr][i]; }); return v; };
  /* 0710 Other reserves carries the results of earlier years (the 2025 comparatives are offset there) */
  const rawAsAt = (nr, to) => { let v = OPEN[nr] + (nr === '0710' ? priorRes(to) : 0); for (let i = 0; i <= to; i++) v += MOV[nr][i]; return r2(v); };
  const movement = (nr, from, to) => { let v = 0; for (let i = Math.max(0, from); i <= to; i++) v += MOV[nr][i]; return r2(v); };
  const asAt = (nr, to) => to < 0 ? OPEN[nr] : rawAsAt(nr, to);
  const beginbalans = (nr, from) => ACC[nr].type === 'B' ? r2(asAt(nr, from - 1) + closeAt()) : movement(nr, fyStart(from), from - 1);
  const mutaties = (nr, from, to) => r2(movement(nr, from, to) - closeAt());
  const saldibalans = (nr, from, to) => r2(beginbalans(nr, from) + mutaties(nr, from, to));

  /* ---------- journals, entries, documents ---------- */
  const JKEY = { '60': 'INK', '70': 'VRK', '20': 'BNK', '10': 'KAS', '90': 'MEM', '95': 'ACT' };
  const JEN = { INK: 'purchases', VRK: 'sales', BNK: 'bank', KAS: 'cash', MEM: 'memorial', ACT: 'fixed assets' };
  const JOURNALS = DATA.journals.map(j => ({ ...j, k: JKEY[j.code] || 'MEM' }));
  const JRN = Object.fromEntries(JOURNALS.map(j => [j.k, JEN[j.k]]));
  const JCODE = Object.fromEntries(JOURNALS.map(j => [j.k, j.code]));
  const JNAME = Object.fromEntries(JOURNALS.map(j => [j.k, j.name]));
  const JCTL = Object.fromEntries(JOURNALS.map(j => [j.k, j.ctl]));
  const KIND = { INK: 'Purchase invoice', VRK: 'Sales invoice', BNK: 'Bank transaction', KAS: 'Cash entry', MEM: 'Memorial entry', ACT: 'Fixed asset entry' };

  const BY_ENTRY = {}, BY_ID = {};
  DATA.lines.forEach(l => { (BY_ENTRY[l.e] ||= []).push(l); BY_ID[l.id] = l; });
  const billOfEntry = e => { const id = DATA.billByEntry[e]; return id ? DATA.bills[id] : null; };
  const bankLineOf = l => l.off ? BY_ID[l.off] : l;
  function bankOf(l) {
    const ks = DATA.bank[l.e] || []; if (!ks.length) return null;
    const bl = bankLineOf(l);
    return ks.find(k => k.line && bl && k.line === bl.id)
      || ks.find(k => !k.line && bl && Math.round(Math.abs(bl.amt) * 100) === k.amount && (k.side === 'debit') === (bl.amt < 0))
      || (ks.length === 1 ? ks[0] : null);
  }
  function bookingLines(l) {
    const all = BY_ENTRY[l.e] || [];
    if (!l.off && !all.some(x => x.off === l.id)) return all;
    const bl = bankLineOf(l);
    return all.filter(x => x === bl || x.off === (bl && bl.id));
  }
  function docOf(l) {
    const b = billOfEntry(l.e); if (b) return b;
    const k = bankOf(l); if (k && k.bills.length) return DATA.bills[k.bills[0]] || null;
    return null;
  }
  const daysBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);
  function payOf(l) {
    const b = billOfEntry(l.e);
    if (b) return b.pay ? { ...b.pay, lag: b.pay.date ? daysBetween(l.d, b.pay.date) : null } : null;
    const k = bankOf(l);
    if (k) return { date: k.date, ref: k.ref, cp: k.cp, label: k.label, type: k.type, method: k.method, amount: k.amount, lag: 0, self: true };
    return null;
  }
  function contraOf(l) {
    const sib = bookingLines(l).filter(x => x !== l && x.gl !== l.gl);
    if (!sib.length) return '\u2014';
    const opp = sib.filter(x => Math.sign(x.amt) !== Math.sign(l.amt));
    const pick = (opp.length ? opp : sib).sort((a, b) => Math.abs(b.amt) - Math.abs(a.amt))[0];
    return pick.gl + ' \u00b7 ' + (ACC[pick.gl] ? ACC[pick.gl].name : '');
  }
  const sepaName = d => { const m = /\/NAME\/([^/]+)/.exec(d || ''); return m ? m[1].trim() : ''; };
  const vatLabel = l => l.vp != null && l.vat !== '' ? Math.round(l.vp * 100) + '%' : '';

  const TXCACHE = {};
  function txFor(nr) {
    if (TXCACHE[nr]) return TXCACHE[nr];
    const out = DATA.lines.filter(l => l.gl === nr).map(l => {
      const k = bankOf(l);
      const rel = l.rc ? l.rc + ' ' + l.rn : (k && k.cp ? k.cp : '');
      return {
        l, mi: miOf(l), day: Number(l.d.slice(8, 10)), jrn: JKEY[l.j] || 'MEM', seq: l.en, entry: l.e,
        desc: (/^\/TRTP\//.test(l.desc) ? ((k && k.label) || sepaName(l.desc)) : l.desc) || (k ? k.label : '') || '\u2014',
        contra: contraOf(l), rel, vat: vatLabel(l),
        amt: l.amt, doc: !!docOf(l), pay: payOf(l),
        no: (JKEY[l.j] || 'MEM') + ' ' + l.fy + '-' + String(l.en).slice(-4),
        orig: (() => { const b = docOf(l); return b && b.cur && b.cur !== 'EUR' ? b.cur + ' ' + n2.format(b.total / 100) : ''; })(),
        due: l.due ? l.due.split('-').reverse().join('-') : '', by: l.cr || '',
        needDoc: (JKEY[l.j] === 'INK') || (JKEY[l.j] === 'BNK' && !!k && k.type === 'CardPayment')
      };
    });
    out.sort((x, y) => x.mi - y.mi || x.day - y.day || x.seq - y.seq);
    return TXCACHE[nr] = out;
  }

  /* ---------- periods ---------- */
  const toMi = d => { const [y, m] = d.split('-').map(Number); return (y - 2025) * 12 + (m - 1); };
  const clampMi = v => Math.max(0, Math.min(N - 1, v));
  function customWin(S, view) {
    const c = (S.custom && S.custom[view]) || { from: '2026-01-01', to: '2026-11-30' };
    let from = clampMi(toMi(c.from)), to = clampMi(toMi(c.to)), clipped = false;
    if (view === 'tb' && fyStart(from) !== fyStart(to)) { from = fyStart(to); clipped = true; }
    return { from, to, raw: c, clipped };
  }
  function periods(S, view) {
    const n = AUG, fy = fyStart(n), cw = customWin(S, view);
    const q0 = fy + qOf(n) * 3, pq0 = q0 - 3, lyEnd = fy - 1;
    return [
      { id: 'tm', l: 'This month', from: n, to: n },
      { id: 'lm', l: 'Last month', from: n - 1, to: n - 1 },
      { id: 'cq', l: 'Current quarter', from: q0, to: n },
      { id: 'pq', l: 'Previous quarter', from: pq0, to: pq0 + 2 },
      { id: 'ytd', l: 'Year to date', from: fy, to: TODAY.mi },
      { id: 'ly', l: 'Last year', from: fyStart(lyEnd), to: lyEnd },
      { id: 'cr', l: 'Custom range', from: cw.from, to: cw.to }
    ];
  }
  const CMP = [{ id: 'pm', l: 'Prior month', d: 1 }, { id: 'pq', l: 'Prior quarter', d: 3 },
    { id: 'py', l: 'Prior year', d: 12 }, { id: 'cc', l: 'Custom range', d: null }];
  const COLOPTS = [{ id: 'total', l: 'Total' }];

  const win = (S, v) => { const p = periods(S, v).find(x => x.id === S.period[v]); return { from: p.from, to: p.to, label: p.l }; };
  function cmpWins(S, v) {
    const w = win(S, v);
    return S.compare[v].map(id => {
      const c = CMP.find(x => x.id === id);
      if (c.d === null) { const cc = customWin(S, 'cmp'); return { from: cc.from, to: cc.to, id, l: c.l }; }
      /* the open month has only a few days: the prior year stops at the last full month (1 Jan – 30 Nov 2025 vs YTD to 2 Dec 2026) */
      /* Balance sheet · Year to date vs Prior year = position at the end of the prior financial year (31 Dec 2025) */
      if (id === 'py' && v === 'bs' && S.period.bs === 'ytd') return { from: fyStart(w.from) - 12, to: fyStart(w.to) - 1, id, l: c.l };
      return { from: w.from - c.d, to: w.to - c.d - (id === 'py' && w.to === TODAY.mi && w.from < w.to ? 1 : 0), id, l: c.l };
    });
  }
  function colSet(S, view, w) {
    const mode = S.cols[view] || 'total';
    if (mode === 'total') return [{ from: w.from, to: w.to, label: lbl(w.to), span: 'period' }];
    const out = [];
    if (mode === 'months') {
      for (let m = w.from; m <= w.to && out.length < 12; m++) out.push({ from: m, to: m, label: lbl(m), span: 'month' });
    } else {
      let q = w.from;
      while (q <= w.to && out.length < 8) {
        const qs = fyStart(q) + qOf(q) * 3, qe = Math.min(qs + 2, w.to);
        out.push({ from: Math.max(qs, w.from), to: qe, label: 'Q' + (qOf(q) + 1) + ' ' + yOf(q), span: 'quarter' });
        q = qe + 1;
      }
    }
    return out.length ? out : [{ from: w.from, to: w.to, label: lbl(w.to), span: 'period' }];
  }

  const ckey = (v, g) => v + ':' + g;
  const isCollapsed = (S, v, g) => !!S.collapsed[ckey(v, g)];

  /* ---------- report footer ---------- */
  function reportFoot(w) {
    return [
      { k: 'Generated', v: DATA.generatedAt },
      { k: 'Basis', v: 'accrual' },
      { k: 'Currency', v: 'EUR' },
      { k: 'Period', v: w.to <= AUG ? 'closed' : 'provisional' },
      { k: 'By', v: DATA.connectionUser + ' \u00b7 ' + DATA.company },
      { k: 'Source', v: 'Exact Online division ' + DATA.division }
    ];
  }

  /* ---------- controls ---------- */
  function controls(S, view, on) {
    const out = [];
    if (view === 'jr') {
      out.push({
        kind: 'one', label: 'Period',
        items: periods(S, 'jr').map(p => ({ id: p.id, l: p.l, on: S.period.jr === p.id, onClick: () => on.period('jr', p.id) }))
      });
      if (S.period.jr === 'cr') out.push(dateRow(S, 'jr', on));
      if (S.jrSel) out.push({ kind: 'search', label: 'Search' });
      return out;
    }
    if (view === 'gl') {
      out.push({ kind: 'account', label: 'Account' });
      out.push({
        kind: 'one', label: 'Period',
        items: periods(S, 'pl').map(p => ({ id: p.id, l: p.l, on: S.period.gl === p.id, onClick: () => on.period('gl', p.id) }))
      });
      if (S.period.gl === 'cr') out.push(dateRow(S, 'gl', on));
      return out;
    }
    if (view === 'bs' || view === 'pl') out.push({
      kind: 'one', label: 'Columns',
      items: [{ id: 'months', l: 'Month' }, { id: 'quarters', l: 'Quarter' }, { id: 'total', l: 'Total' }].map(x => ({ ...x, on: (S.cols[view] || 'total') === x.id, onClick: () => on.cols(view, x.id) }))
    });
    out.push({
      kind: 'one', label: view === 'bs' ? 'As at' : 'Period',
      items: periods(S, view).map(p => ({ id: p.id, l: p.l, on: S.period[view] === p.id, onClick: () => on.period(view, p.id) }))
    });
    if (S.period[view] === 'cr') out.push(dateRow(S, view, on));
    if ((view === 'bs' || view === 'pl') && S.cols[view] === 'months') return out;
    const sel = S.compare[view];
    out.push({
      kind: 'any', label: 'Compare',
      items: CMP.map(x => ({ id: x.id, l: x.l, on: sel.includes(x.id), onClick: () => on.compare(view, x.id) })),
      hint: sel.length + ' of 3 \u00b7 each adds a value and a change column'
    });
    if (sel.includes('cc')) out.push(dateRow(S, 'cmp', on));
    return out;
  }
  function dateRow(S, v, on) {
    const c = S.custom[v];
    const fields = v === 'bs' ? [{ key: 'to', label: 'As at' }] : [{ key: 'from', label: 'From' }, { key: 'to', label: 'To' }];
    let hint;
    if (v === 'bs') hint = 'A balance sheet is always at a date, never a range';
    else if (v === 'cmp') hint = 'The window the current period is measured against';
    else if (v === 'tb') hint = customWin(S, 'tb').clipped
      ? 'Clipped to the financial year \u2014 a trial balance cannot cross the year-end close'
      : 'Any range inside one financial year, including part of a month';
    else hint = 'Any range, including part of a month';
    return {
      kind: 'dates', label: '',
      fields: fields.map(f => ({ ...f, value: c[f.key], onChange: e => on.date(v, f.key, e.target.value) })),
      hint
    };
  }

  /* ---------- trial balance ---------- */
  function tb(S, on) {
    if (S.cols.tb !== 'flat') return tbTree(S, on);
    const w = win(S, 'tb'), cs = cmpWins(S, 'tb');
    const rng = S.period.tb === 'cr'
      ? niceDate(S.custom.tb.from) + ' to ' + niceDate(S.custom.tb.to)
      : (w.from === w.to ? MNL[w.to % 12] + ' ' + yOf(w.to)
        : '1 ' + MNL[w.from % 12] + ' ' + yOf(w.from) + ' to ' + endDay(w.to) + ' ' + MNL[w.to % 12] + ' ' + yOf(w.to));

    const rows = []; const T = [0, 0, 0], CT = cs.map(() => 0), P = [0, 0, 0], PC = cs.map(() => 0);
    let splitDone = false;
    COA.forEach(a => {
      const bb = beginbalans(a.nr, w.from), mu = mutaties(a.nr, w.from, w.to), sb = r2(bb + mu);
      const cmp = cs.map(c => saldibalans(a.nr, c.from, c.to));
      if (![bb, mu, sb, ...cmp].some(v => Math.abs(v) >= 0.005)) return;
      T[0] += bb; T[1] += mu; T[2] += sb;
      const isResult = a.type === 'P';
      if (isResult) { P[0] += bb; P[1] += mu; P[2] += sb; cmp.forEach((p, i) => PC[i] += p); }
      const split = !splitDone && isResult;
      if (isResult) splitDone = true;
      const cells = [
        cell(a.nr, { a: 'l', extra: 'nr' }),
        cell(a.name, { a: 'l' }),
        cell(a.cls, { a: 'l', tone: 'mute' }),
        num(bb), num(mu), num(sb)
      ];
      cmp.forEach((p, i) => { CT[i] += p; cells.push(num(p), pct(Math.abs(sb), Math.abs(p))); });
      rows.push({
        cells, click: true, style: split ? { cursor: 'pointer', borderTop: '2px solid ' + F.mute } : ROW_CLICK,
        hover: ROW_HOVER, onClick: () => on.account(a.nr)
      });
    });

    const head = [
      [cell('', { a: 'l', kind: 'hgrp', span: 3 }),
        cell('YEAR TO DATE', { kind: 'hgrp', u: 'as at ' + endLbl(w.from - 1) }),
        cell('MOVEMENT', { kind: 'hgrp', u: rng }),
        cell('CLOSING BALANCE', { kind: 'hgrp', u: endLbl(w.to) }),
        ...cs.map(c => cell('CLOSING BALANCE', { kind: 'hgrp', u: endLbl(c.to), span: 2 }))],
      [cell('Nr', { a: 'l', kind: 'hcol' }), cell('Account', { a: 'l', kind: 'hcol' }), cell('Classification', { a: 'l', kind: 'hcol' }),
        cell('Balance', { kind: 'hcol', cur: '\u20ac' }), cell('Balance', { kind: 'hcol', cur: '\u20ac' }), cell('Balance', { kind: 'hcol', cur: '\u20ac' }),
        ...cs.flatMap(() => [cell('Balance', { kind: 'hcol', cur: '\u20ac' }), cell('%', { kind: 'hcol' })])]
    ];
    const res = r2(P[2]);
    const foot = [[cell(res < 0 ? 'Result for the period \u00b7 profit' : res > 0 ? 'Result for the period \u00b7 loss' : 'Result for the period', { a: 'l', kind: 'res', span: 3, en: '\u00b7 sum of the P&L accounts' }),
      num(r2(P[0]), 'res'), num(r2(P[1]), 'res'), num(r2(P[2]), 'res'),
      ...cs.flatMap((c, i) => [num(r2(PC[i]), 'res'), cell('', { kind: 'res' })])],
      [cell('Total', { a: 'l', kind: 'foot', span: 3 }),
      num(r2(T[0]), 'foot'), num(r2(T[1]), 'foot'), num(r2(T[2]), 'foot'),
      ...cs.flatMap((c, i) => [num(r2(CT[i]), 'foot'), cell('', { kind: 'foot' })])]];

    if (!rows.length) rows.push({ cells: [cell('No account matches this filter.', { kind: 'empty', span: 6 + cs.length * 2 })] });

    return {
      title: 'Reporting', subtitle: 'Year to date, movement and closing balance per account',
      reportName: 'Trial balance', asAt: rng, head, rows, foot,
      note: 'Credits in brackets. The Year to date column is where each account stands before the period starts: the balance for a balance sheet account, and what has accrued since 1 January for a result account, which has no opening balance of its own. The rule across the table marks where the balance sheet accounts end and the result accounts begin. The result line adds up the result accounts, so it is the profit or loss for the period; the total stays nil, which is the check. Opening balances come from the 2025 annual accounts.',
      footer: reportFoot(w)
    };
  }

  /* ---------- balance sheet ---------- */
  /* Dutch small-company layout (Titel 9 BW2): section, line, then the accounts behind each line */

  const EN_LBL = {
    'Netto-omzet': 'Net revenue', 'Kostprijs van de omzet': 'Cost of sales', 'Personeelskosten': 'Personnel costs',
    'Afschrijvingen': 'Depreciation', 'Huisvestingskosten': 'Housing costs', 'Exploitatiekosten': 'Operating costs',
    'Kantoorkosten': 'Office costs', 'Autokosten': 'Car costs', 'Verkoopkosten': 'Selling costs', 'Algemene kosten': 'General costs',
    'Financi\u00eble baten en lasten': 'Financial income and expense', 'Buitengewone baten en lasten': 'Exceptional items', 'Belastingen': 'Income tax',
    'Vaste activa': 'Non-current assets', 'Immateri\u00eble vaste activa': 'Intangible assets', 'Materi\u00eble vaste activa': 'Property, plant and equipment',
    'Financi\u00eble vaste activa': 'Financial fixed assets', 'Vlottende activa': 'Current assets', 'Voorraden': 'Inventories', 'Vorderingen': 'Receivables',
    'Effecten': 'Securities', 'Liquide middelen': 'Cash and cash equivalents', 'Eigen vermogen': 'Equity', 'Geplaatst kapitaal': 'Share capital',
    'Overige reserves': 'Other reserves', 'Voorzieningen': 'Provisions', 'Langlopende schulden': 'Non-current liabilities',
    'Schulden aan kredietinstellingen': 'Bank loans', 'Kortlopende schulden': 'Current liabilities', 'Crediteuren': 'Trade payables',
    'Schulden aan participanten': 'Payables to shareholders', 'Belastingen en premies sociale verzekeringen': 'Taxes and social security',
    'Overige schulden en overlopende passiva': 'Other payables and accruals'
  };
  const enL = s => EN_LBL[s] || s;
  const BSGROUPS = [
    ['Vaste activa', 'non-current assets', 1, [
      ['Immateriële vaste activa', ['Intangible fixed assets']],
      ['Materiële vaste activa', ['Property, plant and equipment']],
      ['Financiële vaste activa', ['Financial fixed assets']]]],
    ['Vlottende activa', 'current assets', 1, [
      ['Voorraden', ['Inventories']],
      ['Vorderingen', ['Trade receivables', 'Other receivables']],
      ['Effecten', ['Securities']],
      ['Liquide middelen', ['Cash and cash equivalents']]]],
    ['Eigen vermogen', 'equity', -1, [
      ['Geplaatst kapitaal', ['Share capital']],
      ['Overige reserves', ['Equity']]]],
    ['Voorzieningen', 'provisions', -1, [['Voorzieningen', ['Provisions']]]],
    ['Langlopende schulden', 'non-current liabilities', -1, [['Schulden aan kredietinstellingen', ['Non-current liabilities']]]],
    ['Kortlopende schulden', 'current liabilities', -1, [
      ['Crediteuren', ['Trade payables']],
      ['Schulden aan participanten', ['Payables to shareholders']],
      ['Belastingen en premies sociale verzekeringen', ['Taxes and social security']],
      ['Overige schulden en overlopende passiva', ['Other payables']]]]
  ];
  function bs(S, on) {
    return bsMonths(S, on);
    const w = win(S, 'bs'), series = [{ from: w.from, to: w.to, label: lbl(w.to) }], cs = cmpWins(S, 'bs');
    const result = to => r2(COA.filter(a => a.type === 'P').reduce((s, a) => s + movement(a.nr, fyStart(to), to), 0));

    const plan = [];
    BSGROUPS.forEach(([nl, en, sg, lines]) => {
      const kept = [];
      lines.forEach(([label, clss]) => {
        const accs = COA.filter(a => a.type === 'B' && clss.includes(a.cls)).map(a => ({
          a, vals: series.map(c => r2(sg * asAt(a.nr, c.to))), cmp: cs.map(c => r2(sg * asAt(a.nr, c.to)))
        })).filter(x => [...x.vals, ...x.cmp].some(v => Math.abs(v) >= 0.005));
        const vals = series.map((c, i) => r2(accs.reduce((s, x) => s + x.vals[i], 0)));
        const cmp = cs.map((c, i) => r2(accs.reduce((s, x) => s + x.cmp[i], 0)));
        if (accs.length) kept.push({ label, vals, cmp, accs });
      });
      if (nl === 'Eigen vermogen') {
        const vals = series.map(c => -result(c.to)), cmp = cs.map(c => -result(c.to));
        if ([...vals, ...cmp].some(x => Math.abs(x) >= 0.005))
          kept.push({ label: 'Result for the year', en: '· result for the year so far', vals, cmp, accs: [] });
      }
      if (kept.length) plan.push({ nl, en, kept });
    });

    const cols = 2 + series.length + cs.length + (cs.length ? 1 : 0);
    const rows = [];
    let A = series.map(() => 0), Ac = cs.map(() => 0), L = series.map(() => 0), Lc = cs.map(() => 0);

    plan.forEach(({ nl, en, kept }) => {
      const col = isCollapsed(S, 'bs', nl);
      const good = en.includes('assets') || en === 'equity' ? 1 : -1;
      rows.push({
        cells: [cell(nl, { kind: 'grp', a: 'l', span: cols, en: '· ' + en, g: nl, gOpen: !col, onCaret: () => on.group('bs', nl) })],
        style: ROW_STYLE
      });
      let t = series.map(() => 0), tc = cs.map(() => 0);
      kept.forEach(({ label, en: suffix, vals, cmp, accs }) => {
        vals.forEach((v, i) => t[i] += v); cmp.forEach((p, i) => tc[i] += p);
        if (col) return;
        rows.push({
          cells: [cell(label, { kind: 'sub', a: 'l', span: 2, en: suffix }),
            ...vals.map(v => num(v, 'sub', 0, 'bal')), ...cmp.map(p => num(p, 'sub', 0, 'bal')),
            ...(cmp.length ? [pct(vals[0], cmp[0], 'sub', good)] : [])],
          style: ROW_STYLE
        });
        accs.forEach(({ a, vals: av, cmp: ac }) => rows.push({
          cells: [cell(a.nr + ' · ' + a.name, { kind: 'subsub', a: 'l', span: 2, tone: 'mute' }),
            ...av.map(v => num(v, 'subsub', 0, 'bal')), ...ac.map(p => num(p, 'subsub', 0, 'bal')),
            ...(ac.length ? [cell('', { kind: 'subsub' })] : [])],
          click: true, style: ROW_CLICK, hover: ROW_HOVER, onClick: () => on.account(a.nr)
        }));
      });
      rows.push({
        cells: [cell('Totaal ' + nl.toLowerCase() + ' · total ' + en, { kind: 'tot', a: 'l', span: 2 }),
          ...t.map(v => num(r2(v), 'tot', 0, 'bal')), ...tc.map(p => num(r2(p), 'tot', 0, 'bal')),
          ...(tc.length ? [pct(t[0], tc[0], 'tot', good)] : [])],
        style: ROW_STYLE
      });
      if (en.includes('assets')) { t.forEach((v, i) => A[i] += v); tc.forEach((p, i) => Ac[i] += p); }
      else { t.forEach((v, i) => L[i] += v); tc.forEach((p, i) => Lc[i] += p); }
    });

    rows.push({
      cells: [cell('Totaal activa · total assets', { kind: 'grand', a: 'l', span: 2 }),
        ...A.map(v => num(r2(v), 'grand', 0, 'bal')), ...Ac.map(p => num(r2(p), 'grand', 0, 'bal')),
        ...(Ac.length ? [pct(A[0], Ac[0], 'grand', 0)] : [])], style: ROW_STYLE
    });
    rows.push({
      cells: [cell('Totaal passiva · equity and liabilities', { kind: 'grand', a: 'l', span: 2 }),
        ...L.map(v => num(r2(v), 'grand', 0, 'bal')), ...Lc.map(p => num(r2(p), 'grand', 0, 'bal')),
        ...(Lc.length ? [pct(L[0], Lc[0], 'grand', 0)] : [])], style: ROW_STYLE
    });

    const worst = Math.max(...series.map((c, i) => Math.abs(r2(A[i] - L[i]))));
    const head = [
      [cell('', { a: 'l', kind: 'hgrp', span: 2 }),
        ...series.map(c => cell(endLbl(c.to), { kind: 'hgrp' })),
        ...cs.map(c => cell(endLbl(c.to), { kind: 'hgrp' })),
        ...(cs.length ? [cell('', { kind: 'hgrp' })] : [])],
      [cell('', { a: 'l', kind: 'hcol', span: 2 }),
        ...series.map(() => cell('Balance', { kind: 'hcol', cur: '€' })),
        ...cs.map(() => cell('Balance', { kind: 'hcol', cur: '€' })),
        ...(cs.length ? [cell('Movement %', { kind: 'hcol' })] : [])]
    ];
    return {
      title: 'Reporting', subtitle: 'What the company owns and owes, as at a date',
      reportName: 'Balance sheet', asAt: 'As at ' + (S.period.bs === 'cr' ? niceDate(S.custom.bs.to) : endLbl(w.to)),
      head, rows, foot: null,
      check: worst < 0.5 ? { ok: true, t: 'In balance' } : { ok: false, t: 'Out of balance by ' + n0.format(worst) },
      note: 'Each section states its side, so a normal balance is shown plain: assets in debit, equity and liabilities in credit. A balance on the opposite side is shown inside brackets, for example VAT to be refunded under current liabilities. Each line lists the accounts behind it; click one to open its GL detail. Movement % is green when the change is good news for that line (assets or equity up, liabilities down) and red when it is not. Totals carry no colour.',
      footer: reportFoot(w)
    };
  }

  /* ---------- P&L ---------- */
  /* Dutch layout: revenue, cost of sales, gross margin, cost groups, operating result, financial, result */
  const PLROWS = [
    { g: 'Netto-omzet', en: 'net revenue', clss: ['Net revenue'], sg: -1, k: 'rev' },
    { g: 'Kostprijs van de omzet', en: 'cost of sales', clss: ['Cost of sales'], sg: 1, k: 'cos' },
    { t: 'Bruto-omzetresultaat', en: 'gross margin', f: v => v.rev - v.cos, good: 1 },
    { g: 'Personeelskosten', en: 'personnel costs', clss: ['Personnel costs'], sg: 1, k: 'opex' },
    { g: 'Afschrijvingen', en: 'depreciation', clss: ['Depreciation'], sg: 1, k: 'opex' },
    { g: 'Huisvestingskosten', en: 'housing costs', clss: ['Housing costs'], sg: 1, k: 'opex' },
    { g: 'Exploitatiekosten', en: 'operating costs', clss: ['Operating costs'], sg: 1, k: 'opex' },
    { g: 'Kantoorkosten', en: 'office costs', clss: ['Office costs'], sg: 1, k: 'opex' },
    { g: 'Autokosten', en: 'car costs', clss: ['Car costs'], sg: 1, k: 'opex' },
    { g: 'Verkoopkosten', en: 'selling costs', clss: ['Selling costs'], sg: 1, k: 'opex' },
    { g: 'Algemene kosten', en: 'general costs', clss: ['General costs', 'Selling, general and administrative costs', 'Other operating costs'], sg: 1, k: 'opex' },
    { t: 'Som der bedrijfskosten', en: 'total operating costs', f: v => v.opex, good: -1 },
    { t: 'Bedrijfsresultaat', en: 'operating result', f: v => v.rev - v.cos - v.opex, good: 1 },
    { g: 'Financiële baten en lasten', en: 'financial income and expense', clss: ['Financial income and expense'], sg: 1, k: 'fin' },
    { g: 'Buitengewone baten en lasten', en: 'exceptional items', clss: ['Exceptional income and expense'], sg: 1, k: 'fin' },
    { t: 'Resultaat voor belastingen', en: 'result before tax', f: v => v.rev - v.cos - v.opex - v.fin, good: 1 },
    { g: 'Belastingen', en: 'income taxes', clss: ['Income taxes'], sg: 1, k: 'tax' },
    { grand: 'Resultaat na belastingen', en: 'result after tax', f: v => v.rev - v.cos - v.opex - v.fin - v.tax }
  ];
  function pl(S, on) {
    return plMonths(S, on);
    const w = win(S, 'pl'), series = colSet(S, 'pl', w);
    const multi = series.length > 1;
    const cs = multi ? [] : cmpWins(S, 'pl');
    const nCols = series.length + cs.length;
    const cols = 2 + nCols + (cs.length ? 1 : 0);
    const wins = [...series, ...cs];
    const acc = { rev: wins.map(() => 0), cos: wins.map(() => 0), opex: wins.map(() => 0), fin: wins.map(() => 0), tax: wins.map(() => 0) };
    const at = i => ({ rev: acc.rev[i], cos: acc.cos[i], opex: acc.opex[i], fin: acc.fin[i], tax: acc.tax[i] });
    const rows = [];
    const valCells = (vals, kind) => [...vals.slice(0, series.length).map(v => num(r2(v), kind, 0, 'stmt')),
      ...vals.slice(series.length).map(v => num(r2(v), kind, 0, 'stmt'))];

    PLROWS.forEach(r => {
      if (r.g) {
        const accs = COA.filter(a => a.type === 'P' && r.clss.includes(a.cls)).map(a => ({
          a, vals: wins.map(c => r2(r.sg * movement(a.nr, c.from, c.to)))
        })).filter(x => x.vals.some(v => Math.abs(v) >= 0.005));
        if (!accs.length) return;
        const gv = wins.map((c, i) => r2(accs.reduce((s, x) => s + x.vals[i], 0)));
        gv.forEach((v, i) => acc[r.k][i] += v);
        const good = r.sg === -1 ? 1 : -1;
        const col = isCollapsed(S, 'pl', r.g);
        rows.push({
          cells: [cell(r.g, { kind: 'grp', a: 'l', span: cols, en: '· ' + r.en, g: r.g, gOpen: !col, onCaret: () => on.group('pl', r.g) })],
          style: ROW_STYLE
        });
        if (!col) accs.forEach(({ a, vals }) => rows.push({
          cells: [cell(a.nr + ' · ' + a.name, { kind: 'subsub', a: 'l', span: 2, tone: 'mute' }),
            ...valCells(vals, 'subsub'), ...(cs.length ? [pct(vals[0], vals[series.length], 'subsub', good)] : [])],
          click: true, style: ROW_CLICK, hover: ROW_HOVER, onClick: () => on.account(a.nr)
        }));
        rows.push({
          cells: [cell('Totaal ' + r.g.toLowerCase(), { kind: 'sub', a: 'l', span: 2 }),
            ...valCells(gv, 'sub'), ...(cs.length ? [pct(gv[0], gv[series.length], 'sub', good)] : [])],
          style: ROW_STYLE
        });
        return;
      }
      const vals = wins.map((c, i) => r2(r.f(at(i))));
      if (r.t) rows.push({
        cells: [cell(r.t, { kind: 'tot', a: 'l', span: 2, en: '· ' + r.en }),
          ...valCells(vals, 'tot'), ...(cs.length ? [pct(vals[0], vals[series.length], 'tot', r.good)] : [])],
        style: ROW_STYLE
      });
      if (r.grand) rows.push({
        cells: [cell(r.grand + ' · ' + (vals[0] < 0 ? 'loss' : 'profit'), { kind: 'grand', a: 'l', span: 2 }),
          ...valCells(vals, 'grand'), ...(cs.length ? [pct(vals[0], vals[series.length], 'grand', 1)] : [])],
        style: ROW_STYLE
      });
    });

    const range = S.period.pl === 'cr'
      ? niceDate(S.custom.pl.from) + ' to ' + niceDate(S.custom.pl.to)
      : (w.from === w.to ? MNL[w.to % 12] + ' ' + yOf(w.to)
        : '1 ' + MNL[w.from % 12] + ' to ' + endDay(w.to) + ' ' + MNL[w.to % 12] + ' ' + yOf(w.to));

    const head = [
      [cell('', { a: 'l', kind: 'hgrp', span: 2 }),
        ...series.map(c => cell(multi ? c.label : w.label.toUpperCase(), { kind: 'hgrp', u: S.period.pl === 'ytd' ? 'as at ' + endLbl(c.to) : shortRange(c.from, c.to) })),
        ...cs.map(c => cell(c.l.toUpperCase(), { kind: 'hgrp', u: shortRange(c.from, c.to) })),
        ...(cs.length ? [cell('', { kind: 'hgrp' })] : [])],
      [cell('', { a: 'l', kind: 'hcol', span: 2 }),
        ...series.map(() => cell('Amount', { kind: 'hcol', cur: '€' })),
        ...cs.map(() => cell('Amount', { kind: 'hcol', cur: '€' })),
        ...(cs.length ? [cell('Movement %', { kind: 'hcol' })] : [])]
    ];
    return {
      title: 'Reporting', subtitle: 'Revenue, costs and result over a period',
      reportName: 'Profit and loss', asAt: S.period.pl === 'ytd' ? 'Year to date as at ' + endLbl(w.to) : range, head, rows, foot: null,
      note: 'Revenue comes first, then cost of sales and the gross margin, then each cost group with the accounts behind it, then the operating result, financial items and the result. Revenue and costs are shown plain under their own heading; a figure on the opposite side is shown in red inside brackets. Movement % is green when the change is good news (revenue or margin up, costs down) and red when it is not. Click an account to open its GL detail, or a group heading to fold it.',
      footer: reportFoot(w)
    };
  }

  /* ---------- workspace grid (Causal / Mercury Books style) ----------
     A collapsible tree in a spreadsheet-like grid: frozen header and label columns,
     one column per month or quarter, a sparkline per row, cells that drill into the GL. */
  const G_LINE = '1px solid transparent', G_HEAD = '#fff', G_OPEN = '#fbfbff', G_EDGE = '1px solid #eef0f4', H_HEAD = 54;
  const W_GUT = 32, W_SPK = 84;
  let W_LBL = 270;
  const TAGS = {
    Activa: ['#3a4aa8', '#eef2fe'], Passiva: ['#9a4a00', '#fff1e6'], 'Balance sheet accounts': ['#3a4aa8', '#eef2fe'], 'Profit and loss accounts': ['#9a4a00', '#fff1e6'],
    'Netto-omzet': ['#1b6e55', '#e3f7ef'], 'Kostprijs van de omzet': ['#9a4a00', '#fff1e6'], Bedrijfskosten: ['#9a4a00', '#fff1e6'],
    'Financiële baten en lasten': ['#5e637b', '#eff0f5'], Belastingen: ['#5e637b', '#eff0f5']
  };
  const gFmt = v => isZero(v) ? '–' : v < 0 ? '(' + n2.format(-v) + ')' : n2.format(v);
  const periodCols = (mode, from, to) => {
    const out = [];
    if (mode === 'total') return [{ from, to, label: 'Total', u: from === to ? MNL[to % 12] + ' ' + yOf(to) : MN[from % 12] + ' \u2013 ' + MN[to % 12] + ' ' + yOf(to), strong: true, open: false }];
    if (mode === 'quarters') {
      let q = from;
      while (q <= to) {
        const qs = fyStart(q) + qOf(q) * 3, qe = Math.min(qs + 2, to), open = qe === TODAY.mi || (qs <= TODAY.mi && TODAY.mi <= qe);
        out.push({ from: Math.max(qs, from), to: qe, label: 'Q' + (qOf(q) + 1) + (open ? ' QTD' : ' ' + yOf(q)), open, u: shortRange(Math.max(qs, from), qe) });
        q = qe + 1;
      }
    } else for (let m = from; m <= to; m++) out.push({ from: m, to: m, label: m === TODAY.mi ? MN[m % 12] + ' MTD' : MN[m % 12] + ' ' + yOf(m), open: m === TODAY.mi, u: m === TODAY.mi ? 'to ' + endDay(m) + ' ' + MN[m % 12] : null });
    return out;
  };
  const spark = vals => {
    const v = vals.filter(x => x != null); if (v.length < 2 || v.every(isZero)) return undefined;
    const lo = Math.min(...v), hi = Math.max(...v), span = hi - lo || 1;
    return v.map((x, i) => (2 + i * (68 / (v.length - 1))).toFixed(1) + ',' + (17 - ((x - lo) / span) * 14).toFixed(1)).join(' ');
  };
  const accLeaf = (a, vals) => ({ key: a.nr, label: a.name, nr: a.nr, nrs: [a.nr], vals });
  const sumVals = list => list.length ? list[0].map((_, i) => r2(list.reduce((s, v) => s + v[i], 0))) : [];
  const groupNode = (key, label, kids) => { kids = kids.filter(Boolean); return kids.length ? { key, label, kids, nrs: kids.flatMap(k => k.nrs || []), vals: sumVals(kids.map(x => x.vals)) } : null; };

  const setGood = (n, g) => { if (!n) return n; if (n.good == null) n.good = g; (n.kids || []).forEach(k => setGood(k, n.good)); return n; };
  const fixPct = (nodes, iA, iB, iP) => {
    const walk = n => { if (!n) return; n.vals[iP] = isZero(n.vals[iB]) ? null : r2((n.vals[iA] - n.vals[iB]) / Math.abs(n.vals[iB]) * 100); (n.kids || []).forEach(walk); };
    nodes.forEach(walk);
  };
  function treeRender(view, S, on, hcols, nodes, opt) {
    W_LBL = hcols.length <= 4 ? 440 : 270; // few columns: give the account names room
    opt = opt || {};
    const dense = false, H = '40px', fs = '14px';
    const nS = opt.spark ? opt.spark : 0;   /* how many leading columns feed the sparkline */
    const rows = [], keys = [], drillList = [];
    const stick = (left, extra) => ({ position: 'sticky', left: left + 'px', zIndex: 1, background: '#fff', ...extra });
    const gutS = band => stick(0, { width: W_GUT + 'px', minWidth: W_GUT + 'px', padding: '0 0 0 10px', height: H, borderBottom: G_LINE, verticalAlign: 'middle', whiteSpace: 'nowrap', lineHeight: 0, ...band });
    const lblS = (lv, strong, band) => stick(W_GUT, { width: W_LBL + 'px', minWidth: W_LBL + 'px', maxWidth: W_LBL + 'px', padding: '0 12px 0 ' + (4 + lv * 18) + 'px', height: H,
      borderBottom: G_LINE, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textAlign: 'left', fontWeight: strong ? 600 : 400, fontSize: fs, verticalAlign: 'middle',
      ...(nS ? {} : { borderRight: G_EDGE }), ...band });
    const spkS = band => stick(W_GUT + W_LBL, { width: W_SPK + 'px', minWidth: W_SPK + 'px', padding: '0 6px', height: H, borderBottom: G_LINE, borderRight: G_EDGE, verticalAlign: 'middle', ...band });
    const numS = (i, strong, zero, band) => ({ padding: '0 10px', height: H, minWidth: '80px', borderBottom: G_LINE, borderRight: 'none',
      textAlign: 'right', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums', fontSize: fs, fontWeight: strong ? 600 : 400, verticalAlign: 'middle',
      color: zero ? '#b9b9c0' : F.ink, cursor: opt.drill ? 'cell' : 'default', background: hcols[i].open ? G_OPEN : 'transparent', ...band });
    const tagStyle = key => { const t = TAGS[key]; return t ? { display: 'inline-block', color: t[0], background: t[1], borderRadius: '6px', padding: '2px 8px', fontSize: '11.5px', fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase' } : null; };

    const anyOpen = ns => ns.some(n => { const k = (n && n.kids || []).filter(Boolean); return k.length && (!S.collapsed[view + ':' + n.key] || anyOpen(k)); });
    const folded = (view === 'bs' || view === 'pl') && !anyOpen(nodes.filter(Boolean));
    const walk = (n, lv) => {
      const kids = (n.kids || []).filter(Boolean);
      const key = view + ':' + n.key, open = !S.collapsed[key];
      if (kids.length) keys.push(n.key);
      const strong = folded ? n.kind === 'grand' : (lv === 0 || n.kind === 'sub' || n.kind === 'grand' || (kids.length > 0 && lv < 2));
      const band = folded
        ? (n.kind === 'sub' ? { color: 'var(--indigo-11)', fontWeight: 500 } : n.kind === 'grand' ? { fontWeight: 700, borderTop: '1.5px solid ' + F.ink } : null)
        : n.kind === 'sub' ? { background: '#fafbfd', borderTop: G_EDGE } : n.kind === 'grand' ? { background: '#f5f7ff', borderTop: '1px solid #d9def0' } : null;
      const tag = null;
      const gut = { ...cell(''), t: '', s: gutS(band), ...(kids.length ? { g: n.key, gS: open ? CARET_OPEN : CARET_SHUT, gExp: String(open), gLabel: (open ? 'Collapse ' : 'Expand ') + n.label, onCaret: () => on.group(view, n.key) } : {}) };
      const lbl = tag ? { ...cell(''), s: lblS(lv, true, band), tag: n.label, tagS: tag } : { ...cell(n.label), s: lblS(lv, strong, band), en: n.nr, enS: n.nr ? { color: F.dim, fontWeight: 400, fontSize: '12px', marginLeft: '8px' } : undefined };
      const spk = nS ? [{ ...cell(''), s: spkS(band), spark: spark(n.vals.slice(0, nS)) }] : [];
      const canDrill = opt.drill && n.nrs && n.nrs.length;
      if (canDrill) drillList.push({ key: n.key, nrs: n.nrs, label: n.label, vals: n.vals });
      const vcells = (vals, st, b) => vals.map((v, i) => {
        const c = hcols[i];
        if (c.pct) {
          const g = n.good == null ? 1 : n.good, tone = v == null || Math.abs(v) < 0.05 ? '#b9b9c0' : (v * g > 0 ? F.pos : F.neg);
          return { ...cell(v == null ? '\u2013' : Math.abs(v) < 0.05 ? '0,0%' : (v > 0 ? '+' : '\u2212') + n1.format(Math.abs(v)) + '%'), s: { ...numS(i, st, false, b), color: g === 0 ? F.mute : tone, cursor: 'default' } };
        }
        const can = canDrill && c.from != null;
        const sel = can && S.sel && S.sel.view === view && S.sel.key === n.key && S.sel.col === i;
        return { ...cell(gFmt(v)), s: { ...numS(i, st, isZero(v), b), ...(folded && b && b.color && !isZero(v) ? { color: b.color } : {}), ...(sel ? { background: '#e3e8ff', boxShadow: 'inset 0 0 0 1.5px #8fa3ee' } : {}) },
          hover: can && !sel ? { background: '#eef1ff' } : undefined,
          onLink: can ? () => on.drill({ view, key: n.key, nrs: n.nrs, label: n.label, col: i, from: c.from, to: c.to, colLabel: c.label, val: v }) : undefined };
      });
      if (kids.length && open) {
        const dock = lv === 0 ? { position: 'sticky', top: H_HEAD + 'px', zIndex: 2, background: '#fff', height: '48px', verticalAlign: 'bottom', paddingBottom: '8px', boxShadow: 'inset 0 -1px 0 #eef0f4' } : null;
        const dk = c => dock ? { ...c, s: { ...c.s, ...dock, zIndex: c.s.left != null ? 3 : 2 } } : c;
        const hl = lv === 0 ? { ...lbl, s: { ...lbl.s, fontSize: '15px' } } : lbl;
        rows.push({ cells: [dk(gut), dk(hl), ...spk.map(c => dk({ ...c, spark: undefined })), ...n.vals.map((v, i) => dk({ ...cell(''), s: numS(i, false, false, band) }))], style: ROW_STYLE });
        kids.forEach(k => walk(k, lv + 1));
        const tb = { borderTop: '1px solid #e6e8ef', borderBottom: '1px solid transparent' };
        rows.push({ cells: [{ ...cell(''), s: gutS(tb) }, { ...cell('Total ' + n.label.toLowerCase()), s: lblS(lv, true, tb) }, ...(nS ? [{ ...cell(''), s: spkS(tb), spark: spark(n.vals.slice(0, nS)) }] : []), ...vcells(n.vals, true, tb)], style: ROW_STYLE });
      } else {
        rows.push({ cells: [gut, lbl, ...spk, ...vcells(n.vals, strong, band)], style: ROW_STYLE, hover: { background: '#f5f7ff' } });
      }
    };
    nodes.filter(Boolean).forEach(n => walk(n, 0));
    const hS = (left, extra) => ({ position: 'sticky', top: 0, zIndex: 3, background: G_HEAD, height: H_HEAD + 'px', boxSizing: 'border-box', verticalAlign: 'middle',
      borderBottom: '1px solid #e6e8ef', fontSize: '13.5px', fontWeight: 500, color: F.ink, whiteSpace: 'nowrap', ...(left != null ? { left: left + 'px', zIndex: 4 } : {}), ...extra });
    const head = [[
      { ...cell(''), s: hS(0, { width: W_GUT + 'px', minWidth: W_GUT + 'px' }) },
      { ...cell(''), s: hS(W_GUT, { textAlign: 'left', padding: '0 12px 0 4px', width: W_LBL + 'px', minWidth: W_LBL + 'px', ...(nS ? {} : { borderRight: G_EDGE }) }) },
      ...(nS ? [{ ...cell(''), s: hS(W_GUT + W_LBL, { textAlign: 'left', padding: '0 6px', width: W_SPK + 'px', minWidth: W_SPK + 'px', borderRight: G_EDGE }) }] : []),
      ...hcols.map((c, i) => ({ ...cell(c.label), s: hS(null, { textAlign: 'right', padding: '0 10px', background: c.open ? G_OPEN : G_HEAD, ...(c.strong ? { fontWeight: 600 } : {}) }),
        u: c.u || undefined, uS: c.u ? UNIT : undefined }))
    ]];
    return { rows, head, keys, drillList, hcols };
  }

  function bsMonths(S, on) {
    const w = win(S, 'bs'), mode = ['quarters', 'total'].includes(S.cols.bs) ? S.cols.bs : 'months';
    const cols = mode === 'total' ? [{ from: w.to, to: w.to, label: 'Balance', u: endLbl(w.to), strong: true }] : periodCols(mode, fyStart(w.to), w.to);
    const cw = cmpWins(S, 'bs').slice(0, 1)[0];
    const hcols = [...cols, ...(cw ? [{ label: cw.l, u: endLbl(cw.to), from: cw.to, to: cw.to }, { label: 'Change', u: 'vs ' + cw.l.toLowerCase(), pct: true }] : [])];
    const ends = [...cols.map(c => c.to), ...(cw ? [cw.to] : [])];
    const withP = vals => cw ? [...vals, 0] : vals;
    const result = mi => r2(COA.filter(a => a.type === 'P').reduce((s, a) => s + movement(a.nr, fyStart(mi), mi), 0));
    const leaf = (a, sg) => accLeaf(a, withP(ends.map(mi => r2(sg * asAt(a.nr, mi)))));
    const nodes = [], subs = [];
    const band = (key, label, parts, good, kind) => { parts = parts.filter(Boolean); if (!parts.length) return null; const n = { key, label, kind: kind || 'sub', vals: sumVals(parts.map(x => x.vals)), good }; nodes.push(n); return n; };
    const side = (sg, good) => {
      const totals = [];
      BSGROUPS.filter(g => g[2] === sg).forEach(([nl, en, _, lines]) => {
        let groups;
        if (nl === 'Eigen vermogen') {
          const kids = lines.flatMap(([, clss]) => COA.filter(a => a.type === 'B' && clss.includes(a.cls)).map(a => leaf(a, sg)));
          kids.push({ key: 'res', label: 'Result for the year', vals: withP(ends.map(mi => -result(mi))) });
          groups = [groupNode(nl, enL(nl), kids.filter(n => n.vals.some(v => !isZero(v))))];
        } else {
          groups = lines.map(([label, clss]) => groupNode(nl + '/' + label, enL(label),
            COA.filter(a => a.type === 'B' && clss.includes(a.cls)).map(a => leaf(a, sg)).filter(n => n.vals.some(v => !isZero(v)))));
        }
        groups = groups.filter(Boolean);
        if (!groups.length) return;
        const g = nl === 'Eigen vermogen' ? 1 : good;
        groups.forEach(x => { setGood(x, g); nodes.push(x); });
        totals.push(groups.length > 1 ? band('t:' + nl, 'Total ' + enL(nl).toLowerCase(), groups, g) : { vals: groups[0].vals });
      });
      return totals;
    };
    const tA = side(1, 1);
    const A = band('activa', 'Total assets', tA, 0, 'grand');
    const tP = side(-1, -1);
    const P = band('passiva', 'Total equity and liabilities', tP, 0, 'grand');
    if (cw) fixPct(nodes, cols.length - 1, cols.length, cols.length + 1);
    const t = treeRender('bs', S, on, hcols, nodes, { drill: true });
    const worst = Math.max(...cols.map((c, i) => Math.abs(r2((A ? A.vals[i] : 0) - (P ? P.vals[i] : 0)))));
    return {
      title: 'Reporting', subtitle: 'What the company owns and owes',
      reportName: 'Balance sheet', asAt: mode === 'total' ? 'As at ' + endLbl(w.to) : (mode === 'quarters' ? 'Quarter ends ' : 'Month ends ') + shortRange(cols[0].from, cols[cols.length - 1].to),
      head: t.head, rows: t.rows, foot: null, treeKeys: t.keys, tree: true, grid: true, drillList: t.drillList, hcols: t.hcols,
      check: worst < 0.5 ? { ok: true, t: mode === 'total' ? 'In balance' : 'In balance every ' + (mode === 'quarters' ? 'quarter' : 'month') } : { ok: false, t: 'Out of balance by ' + n0.format(worst) },
      footer: reportFoot(w)
    };
  }

  function plMonths(S, on) {
    const w = win(S, 'pl'), mode = ['quarters', 'total'].includes(S.cols.pl) ? S.cols.pl : 'months', isT = mode === 'total';
    const cols = periodCols(mode, w.from, w.to);
    const hcols = isT ? [...cols] : [...cols, { label: 'Total', u: (w.from === w.to ? '' : MN[w.from % 12] + ' \u2013 ') + MN[w.to % 12] + ' ' + yOf(w.to), strong: true, from: w.from, to: w.to }];
    const withT = vals => isT ? vals : [...vals, r2(vals.reduce((s, v) => s + v, 0))];
    const iT = isT ? 0 : cols.length;
    const cs = cmpWins(S, 'pl').slice(0, 1), cw = cs[0];
    if (cw) hcols.push({ label: cw.l, u: shortRange(cw.from, cw.to), from: cw.from, to: cw.to }, { label: 'Change', u: 'total vs ' + cw.l.toLowerCase(), pct: true });
    const withC = (vals, nr, sg) => cw ? [...vals, r2(sg * movement(nr, cw.from, cw.to)), 0] : vals;
    const grp = r => setGood(groupNode(r.g, enL(r.g), COA.filter(a => a.type === 'P' && r.clss.includes(a.cls))
      .map(a => accLeaf(a, withC(withT(cols.map(c => r2(r.sg * movement(a.nr, c.from, c.to)))), a.nr, r.sg))).filter(n => n.vals.some(v => !isZero(v)))), r.sg === -1 ? 1 : -1);
    const G = Object.fromEntries(PLROWS.filter(r => r.g).map(r => [r.g, grp(r)]));
    const zero = hcols.map(() => 0), v = n => n ? n.vals : zero;
    const opex = groupNode('Bedrijfskosten', 'Operating expenses', ['Personeelskosten', 'Afschrijvingen', 'Huisvestingskosten', 'Exploitatiekosten', 'Kantoorkosten', 'Autokosten', 'Verkoopkosten', 'Algemene kosten'].map(k => G[k]));
    const rev = v(G['Netto-omzet']), cos = v(G['Kostprijs van de omzet']);
    const fin = sumVals([v(G['Financiële baten en lasten']), v(G['Buitengewone baten en lasten'])]);
    const gross = rev.map((x, i) => r2(x - cos[i])), ebit = gross.map((x, i) => r2(x - v(opex)[i])), ebt = ebit.map((x, i) => r2(x - fin[i]));
    const net = ebt.map((x, i) => r2(x - v(G['Belastingen'])[i]));
    if (opex) setGood(opex, -1);
    const plNodes = [G['Netto-omzet'], G['Kostprijs van de omzet'],
      { key: 'gross', label: 'Gross margin', kind: 'sub', vals: gross, good: 1 }, opex,
      { key: 'ebit', label: 'Operating result', kind: 'sub', vals: ebit, good: 1 },
      G['Financiële baten en lasten'], G['Buitengewone baten en lasten'],
      { key: 'ebt', label: 'Result before tax', kind: 'sub', vals: ebt, good: 1 }, G['Belastingen'],
      { key: 'net', label: 'Net result', kind: 'grand', vals: net, good: 1 }];
    if (cw) fixPct(plNodes.filter(Boolean), iT, iT + 1, iT + 2);
    const t = treeRender('pl', S, on, hcols, plNodes, { drill: true });
    return {
      title: 'Reporting', subtitle: 'Revenue, costs and result',
      reportName: 'Profit and loss', asAt: S.period.pl === 'ytd' ? 'Year to date as at ' + endLbl(w.to) : shortRange(w.from, w.to),
      head: t.head, rows: t.rows, foot: null, treeKeys: t.keys, tree: true, grid: true, drillList: t.drillList, hcols: t.hcols,
      note: 'Click any figure to open the GL detail behind it for that period. Figures on the opposite side of their heading are shown inside brackets.',
      footer: reportFoot(w)
    };
  }

  function tbTree(S, on) {
    const w = win(S, 'tb'), cs = cmpWins(S, 'tb');
    const hcols = [{ label: 'Year to date', u: 'as at ' + endLbl(w.from - 1) }, { label: 'Movement', u: shortRange(w.from, w.to), from: w.from, to: w.to },
      { label: 'Closing balance', u: endLbl(w.to), strong: true }, ...cs.map(c => ({ label: c.l, u: endLbl(c.to) }))];
    const leaf = a => {
      const bb = beginbalans(a.nr, w.from), mu = mutaties(a.nr, w.from, w.to);
      const vals = [bb, mu, r2(bb + mu), ...cs.map(c => saldibalans(a.nr, c.from, c.to))];
      return vals.some(x => !isZero(x)) ? accLeaf(a, vals) : null;
    };
    const byCls = type => {
      const out = [], seen = {};
      COA.filter(a => a.type === type).forEach(a => { if (!seen[a.cls]) { seen[a.cls] = []; out.push(a.cls); } seen[a.cls].push(a); });
      return out.map(c => groupNode(type + '/' + c, c, seen[c].map(leaf))).filter(Boolean);
    };
    const zero = hcols.map(() => 0);
    const B = byCls('B'), P = byCls('P');
    const bv = B.length ? sumVals(B.map(x => x.vals)) : zero, pv = P.length ? sumVals(P.map(x => x.vals)) : zero;
    const t = treeRender('tb', S, on, hcols, [...B,
      { key: 'bsum', label: 'Total balance sheet accounts', kind: 'sub', vals: bv },
      ...P,
      { key: 'res', label: pv[2] < 0 ? 'Result for the period · profit' : 'Result for the period · loss', kind: 'sub', vals: pv },
      { key: 'tot', label: 'Total · nil when the books balance', kind: 'grand', vals: sumVals([bv, pv]) }], { drill: true });
    return {
      title: 'Reporting', subtitle: 'Where every account stands',
      reportName: 'Trial balance', asAt: shortRange(w.from, w.to),
      head: t.head, rows: t.rows, foot: null, treeKeys: t.keys, tree: true, grid: true, drillList: t.drillList, hcols: t.hcols,
      footer: reportFoot(w)
    };
  }

  /* ---------- GL detail ---------- */
  const glAccounts = S => {
    if (!S.glTo) return [ACC[S.glAcct]];
    const lo = S.glAcct < S.glTo ? S.glAcct : S.glTo, hi = S.glAcct < S.glTo ? S.glTo : S.glAcct;
    return COA.filter(x => x.nr >= lo && x.nr <= hi);
  };
  /* optional columns: the fixed ones always show, the rest come from the column picker */
  const GLCOLS = [
    { id: 'date', l: 'Date', fixed: true }, { id: 'jrn', l: 'Journal' }, { id: 'no', l: 'Booking number' },
    { id: 'desc', l: 'Description', fixed: true }, { id: 'contra', l: 'Contra account' }, { id: 'rel', l: 'Creditor / debtor' },
    { id: 'vat', l: 'VAT' }, { id: 'orig', l: 'Original currency and amount' }, { id: 'due', l: 'Due date' }, { id: 'by', l: 'Booked by' },
    { id: 'dr', l: 'Debit', fixed: true }, { id: 'cr', l: 'Credit', fixed: true }, { id: 'bal', l: 'Balance', fixed: true }, { id: 'doc', l: 'Document' }
  ];
  const GLCOLS_DEFAULT = ['jrn', 'contra', 'rel', 'vat', 'doc'];
  function glMatch(t, q) {
    const a = Math.abs(t.amt);
    const hay = [t.desc, t.rel, t.contra, t.no, String(t.seq), t.l.d, t.l.d.split('-').reverse().join('-'),
      n2.format(a), a.toFixed(2), a.toFixed(2).replace('.', ','), String(Math.round(a)), t.orig, t.by].join(' | ').toLowerCase();
    return q.split(/\s+/).filter(Boolean).every(w => hay.includes(w));
  }
  function gl(S, on) {
    const accs = glAccounts(S), range1 = !S.glTo;
    const p = S.period.gl === 'cr' ? customWin(S, 'gl') : periods(S, 'pl').find(x => x.id === S.period.gl);
    const w = { from: p.from, to: p.to };
    const vis = GLCOLS.filter(c => c.fixed || (S.glCols || GLCOLS_DEFAULT).includes(c.id));
    const nCol = vis.length, iBal = vis.findIndex(c => c.id === 'bal');

    const per = accs.map(a => ({ a, all: txFor(a.nr).filter(t => t.mi >= w.from && t.mi <= w.to) }));
    const everything = per.flatMap(x => x.all);
    const counts = { all: everything.length };
    Object.keys(JRN).forEach(j => counts[j] = everything.filter(t => t.jrn === j).length);
    const missing = everything.filter(t => t.needDoc && !t.doc).length, withDoc = everything.filter(t => t.doc).length;

    const pick = all => {
      let rows = all.filter(t => S.glJrn === 'all' || t.jrn === S.glJrn);
      if (S.glNoDoc) rows = rows.filter(t => t.needDoc && !t.doc);
      if (S.glDoc) rows = rows.filter(t => t.doc);
      if (S.glQ) { const q = S.glQ.toLowerCase().trim(); if (q) rows = rows.filter(t => glMatch(t, q)); }
      if (S.glSort === 'debit') rows = [...rows].sort((x, y) => y.amt - x.amt);
      if (S.glSort === 'credit') rows = [...rows].sort((x, y) => x.amt - y.amt);
      return rows;
    };

    const jchips = [{ id: 'all', l: 'All journals', n: counts.all, on: S.glJrn === 'all', onClick: () => on.glJrn('all') },
      ...Object.entries(JRN).map(([k, v]) => ({ id: k, l: k + ' ' + v, n: counts[k], off: counts[k] === 0, on: S.glJrn === k, onClick: () => on.glJrn(k) }))];
    const flags = [
      { id: 'glDoc', l: 'With a document · ' + withDoc, on: !!S.glDoc, onClick: () => { on.flag('glDoc'); if (S.glDoc) S.glNoDoc = false; } },
      { id: 'glNoDoc', l: 'Without a document · ' + missing, on: !!S.glNoDoc, onClick: () => { on.flag('glNoDoc'); if (S.glNoDoc) S.glDoc = false; } }
    ];

    const lineCell = (c, t, run) => {
      switch (c.id) {
        case 'date': return cell(String(t.day).padStart(2, '0') + '-' + String(t.mi % 12 + 1).padStart(2, '0') + '-' + yOf(t.mi), { a: 'l' });
        case 'jrn': return cell(t.jrn, { a: 'l', tone: 'mute' });
        case 'no': return cell(t.no, { a: 'l', tone: 'mute' });
        case 'desc': return cell(t.desc, { a: 'l', extra: 'wrapL' });
        case 'contra': return cell(t.contra, { a: 'l', tone: 'mute', extra: 'wrapM' });
        case 'rel': return cell(t.rel, { a: 'l', tone: 'mute', extra: 'wrapM' });
        case 'vat': return cell(t.vat, { tone: 'mute' });
        case 'orig': return cell(t.orig, { tone: 'mute' });
        case 'due': return cell(t.due, { a: 'l', tone: 'mute' });
        case 'by': return cell(t.by, { a: 'l', tone: 'mute' });
        case 'dr': return cell(t.amt > 0 ? n2.format(t.amt) : '');
        case 'cr': return cell(t.amt < 0 ? n2.format(-t.amt) : '');
        case 'bal': return num(run, 'data', 2);
        case 'doc': return t.doc ? cell('✓', { extra: 'doc' }) : cell(t.needDoc ? 'Missing' : '', { tone: 'neg' });
      }
    };
    const balRow = (label, v, kind, tone) => [cell(label, { kind, a: 'l', tone, span: iBal }), num(v, kind, 2),
      ...(nCol - iBal - 1 > 0 ? [cell('', { kind, span: nCol - iBal - 1 })] : [])];

    const body = [];
    let mvAll = 0, shown = 0, sum = null;
    per.forEach(({ a, all }) => {
      const rows = pick(all);
      const mvTotal = r2(all.reduce((s, t) => s + t.amt, 0));
      const opening = a.type === 'B' ? asAt(a.nr, w.from - 1) : 0;
      const closing = a.type === 'B' ? asAt(a.nr, w.to) : mvTotal;
      if (range1) sum = { open: opening, dr: r2(all.filter(t => t.amt > 0).reduce((s, t) => s + t.amt, 0)), cr: r2(-all.filter(t => t.amt < 0).reduce((s, t) => s + t.amt, 0)), close: closing, n: all.length };
      /* in a range, an account with nothing to show is left out */
      if (!range1 && !all.length && isZero(opening) && isZero(closing)) return;
      shown++; mvAll += mvTotal;
      if (!range1) body.push({ cells: [cell(a.nr + ' · ' + a.name, { kind: 'acct', a: 'l', span: nCol, en: '· ' + a.cls })], style: ROW_STYLE });
      let run = opening;
      if (a.type === 'B') body.push({ cells: balRow('Opening balance · ' + endLbl(w.from - 1), opening, 'open', 'mute'), style: ROW_OPEN });
      else body.push({ cells: balRow('Result account · starts at nil on 1 January', 0, 'open', 'mute'), style: ROW_OPEN });
      rows.forEach((t, i) => {
        run = r2(run + t.amt);
        body.push({
          cells: vis.map(c => lineCell(c, t, run)),
          click: true, style: S.selEntry === t.entry ? { ...ROW_CLICK, background: '#e8ecff' } : S.hl && S.hl.entry === t.entry ? { ...ROW_CLICK, ...ROW_HL } : ROW_CLICK, hover: ROW_HOVER, onClick: () => on.tx(rows, i, a)
        });
      });
      if (!rows.length) body.push({
        cells: [cell(all.length === 0
          ? 'No entries on this account in this period. The balance carries over from before it.'
          : 'No entries match these filters.', { kind: range1 ? 'empty' : 'emptySm', span: nCol })]
      });
      body.push({ cells: balRow('Closing balance ' + (range1 ? '' : a.nr + ' ') + '· ' + endLbl(w.to) + (range1 ? ' · matches the trial balance line' : ''), closing, 'acctFoot'), style: ROW_STYLE });
    });
    if (!range1 && !shown) body.push({ cells: [cell('No account in this range has a balance or an entry in this period.', { kind: 'empty', span: nCol })] });

    const head = [vis.map(c => {
      if (c.id === 'dr') return cell('Debit' + (S.glSort === 'debit' ? ' ▾' : ''), { kind: 'hcol', cur: '€', link: true, onLink: () => on.sort('debit') });
      if (c.id === 'cr') return cell('Credit' + (S.glSort === 'credit' ? ' ▾' : ''), { kind: 'hcol', cur: '€', link: true, onLink: () => on.sort('credit') });
      if (c.id === 'bal') return cell('Balance', { kind: 'hcol', cur: '€' });
      const left = ['date', 'jrn', 'no', 'desc', 'contra', 'rel', 'due', 'by'].includes(c.id);
      return cell({ jrn: 'Jrn', no: 'Booking', orig: 'Original', due: 'Due', by: 'Booked by', doc: 'Doc', rel: 'Creditor / debtor' }[c.id] || c.l, { a: left ? 'l' : 'r', kind: 'hcol' });
    })];
    const a = accs[0], z = accs[accs.length - 1];
    const foot = range1 ? null
      : [[cell('Movement in the period · ' + shown + ' of ' + accs.length + ' accounts in the range', { kind: 'foot', a: 'l', span: iBal }),
        num(r2(mvAll), 'foot', 2), ...(nCol - iBal - 1 > 0 ? [cell('', { kind: 'foot', span: nCol - iBal - 1 })] : [])]];

    const range = S.period.gl === 'cr'
      ? niceDate(S.custom.gl.from) + ' to ' + niceDate(S.custom.gl.to)
      : '1 ' + MNL[w.from % 12] + ' to ' + endDay(w.to) + ' ' + MNL[w.to % 12] + ' ' + yOf(w.to);
    const accLbl = range1 ? a.nr + ' · ' + a.name : a.nr + ' to ' + z.nr;
    const fmtBal = v => isZero(v) ? '–' : (v < 0 ? '(' + n2.format(-v) + ')' : n2.format(v));

    return {
      title: 'Reporting', subtitle: range1 ? 'Every transaction on one account' : 'Every transaction on a range of accounts',
      crumb: accLbl,
      reportName: 'General ledger detail', asAt: accLbl + ' · ' + range,
      glTools: true,
      colOpts: GLCOLS.filter(c => !c.fixed).map(c => ({ id: c.id, l: c.l, on: (S.glCols || GLCOLS_DEFAULT).includes(c.id) })),
      jchips: [], flags, head, rows: body, foot, account: a, accountTo: range1 ? null : ACC[S.glTo], gridLike: true,
      footer: reportFoot(w)
    };
  }

  /* ---------- journals (all bookings, line by line) ---------- */
  const JORDER = ['VRK', 'INK', 'BNK', 'KAS', 'MEM', 'ACT'];
  const itemOf = l => txFor(l.gl).find(t => t.l === l);
  function entriesIn(from, to) {
    const out = {};
    DATA.lines.forEach(l => {
      const mi = miOf(l); if (mi < from || mi > to) return;
      (out[l.e] ||= { e: l.e, jrn: JKEY[l.j] || 'MEM', mi, d: l.d, seq: l.en, fy: l.fy, lines: [] }).lines.push(l);
    });
    return Object.values(out).sort((x, y) => x.d.localeCompare(y.d) || x.seq - y.seq);
  }
  function jr(S, on) {
    const p = S.period.jr === 'cr' ? customWin(S, 'jr') : periods(S, 'jr').find(x => x.id === S.period.jr);
    const w = { from: p.from, to: p.to };
    const range = S.period.jr === 'cr'
      ? niceDate(S.custom.jr.from) + ' to ' + niceDate(S.custom.jr.to)
      : (w.from === w.to ? MNL[w.to % 12] + ' ' + yOf(w.to) : '1 ' + MNL[w.from % 12] + ' to ' + endDay(w.to) + ' ' + MNL[w.to % 12] + ' ' + yOf(w.to));
    const all = entriesIn(w.from, w.to);
    const jl = JORDER.filter(k => JRN[k]);
    const months = []; for (let m = w.from; m <= w.to; m++) months.push(m);
    const base = { title: 'Reporting', reportName: 'Bookings', footer: reportFoot(w) };

    /* level 1 · summary per period and journal */
    if (!S.jrSel) {
      const cnt = (k, m) => all.filter(x => (k === 'all' || x.jrn === k) && (m === null || x.mi === m)).length;
      const cCell = (n, k, m, tot) => n
        ? { ...cell(n, { kind: tot ? 'cntTot' : 'cnt' }), link: true, onLink: () => on.jrSel({ jrn: k, mi: m }) }
        : cell('–', { kind: tot ? 'foot' : 'data', tone: 'zero' });
      const rows = months.map(m => ({
        cells: [cell(MNL[m % 12] + ' ' + yOf(m), { a: 'l', kind: 'cntHead' }), cell('Period ' + (m % 12 + 1), { a: 'l', tone: 'mute' }),
          ...jl.map(k => cCell(cnt(k, m), k, m)), cCell(cnt('all', m), 'all', m)],
        style: ROW_STYLE
      }));
      const foot = [[cell('Total', { a: 'l', kind: 'foot', span: 2 }), ...jl.map(k => cCell(cnt(k, null), k, null, true)), cCell(cnt('all', null), 'all', null, true)]];
      const head = [[cell('Period', { a: 'l', kind: 'hcol', span: 2 }),
        ...jl.map(k => cell(JCODE[k] + ' · ' + JNAME[k], { kind: 'hcol', u: k + ' ' + JRN[k] })),
        cell('All journals', { kind: 'hcol' })]];
      return {
        ...base, subtitle: 'Every booking, per journal and period',
        asAt: range, head, rows, foot,
        note: 'Each figure is the number of bookings in that journal and period, as Exact counts them. Click a figure to see those bookings line by line, with the account on every line.'
      };
    }

    /* level 2 · the bookings behind one figure, line by line */
    const sel = S.jrSel;
    let list = all.filter(x => (sel.jrn === 'all' || x.jrn === sel.jrn) && (sel.mi === null || x.mi === sel.mi));
    const counts = { all: all.filter(x => sel.mi === null || x.mi === sel.mi).length };
    jl.forEach(k => counts[k] = all.filter(x => x.jrn === k && (sel.mi === null || x.mi === sel.mi)).length);
    const q = (S.jrQ || '').toLowerCase();
    const descOf = l => { const it = itemOf(l); return it ? it.desc : (l.desc || '—'); };
    if (q) list = list.filter(x => x.lines.some(l => (descOf(l) + ' ' + (l.rn || '') + ' ' + l.gl + ' ' + (ACC[l.gl] ? ACC[l.gl].name : '')).toLowerCase().includes(q)));

    const shown = list.slice(0, 150);
    const clickable = [];
    const body = [];
    let D = 0, C = 0, nl = 0;
    shown.forEach(x => {
      const dr = r2(x.lines.filter(l => l.amt > 0).reduce((s, l) => s + l.amt, 0));
      const lead = x.lines.find(l => l.rn) || x.lines[0];
      body.push({
        cells: [
          cell(dmy(x.d), { kind: 'ehead', a: 'l' }),
          cell(x.jrn + ' ' + x.fy + '-' + String(x.seq).slice(-4), { kind: 'ehead', a: 'l' }),
          cell(descOf(lead), { kind: 'ehead', a: 'l', span: 2, extra: 'wrap', en: x.lines[0].src === 'neno' ? '· posted in Neno' : undefined }),
          cell(lead.rn || '', { kind: 'ehead', a: 'l', tone: 'mute', extra: 'wrap' }),
          cell('', { kind: 'ehead' }),
          cell(n2.format(dr), { kind: 'ehead' }), cell(n2.format(dr), { kind: 'ehead' })
        ],
        style: ROW_STYLE
      });
      x.lines.forEach(l => {
        const it = itemOf(l); if (!it) return;
        const idx = clickable.push(it) - 1;
        nl++; if (l.amt > 0) D += l.amt; else C -= l.amt;
        body.push({
          cells: [
            cell('', { kind: 'eline' }), cell('', { kind: 'eline' }),
            cell(l.gl + ' · ' + (ACC[l.gl] ? ACC[l.gl].name : ''), { kind: 'eline', a: 'l' }),
            cell(descOf(l), { kind: 'eline', a: 'l', tone: 'mute', extra: 'wrap' }),
            cell(l.rn || '', { kind: 'eline', a: 'l', tone: 'mute', extra: 'wrap' }),
            cell(vatLabel(l), { kind: 'eline', tone: 'mute' }),
            cell(l.amt > 0 ? n2.format(l.amt) : '', { kind: 'eline' }),
            cell(l.amt < 0 ? n2.format(-l.amt) : '', { kind: 'eline' })
          ],
          click: true, style: S.hl && S.hl.entry === x.e ? { ...ROW_CLICK, ...ROW_HL } : ROW_CLICK, hover: ROW_HOVER,
          onClick: () => on.tx(clickable, idx, null)
        });
      });
    });
    if (!shown.length) body.push({ cells: [cell(q ? 'No booking matches that search.' : 'No bookings in this journal and period.', { kind: 'empty', span: 8 })] });

    const head = [[
      cell('Date', { a: 'l', kind: 'hcol' }), cell('Booking', { a: 'l', kind: 'hcol' }), cell('Account', { a: 'l', kind: 'hcol' }),
      cell('Description', { a: 'l', kind: 'hcol' }), cell('Creditor / debtor', { a: 'l', kind: 'hcol' }), cell('VAT', { kind: 'hcol' }),
      cell('Debit', { kind: 'hcol', cur: '€' }), cell('Credit', { kind: 'hcol', cur: '€' })
    ]];
    const foot = [[cell('Total · ' + shown.length + (list.length > shown.length ? ' of ' + list.length : '') + ' bookings · ' + nl + ' lines', { kind: 'foot', a: 'l', span: 6 }),
      cell(n2.format(r2(D)), { kind: 'foot' }), cell(n2.format(r2(C)), { kind: 'foot' })]];
    const selLbl = (sel.jrn === 'all' ? 'All journals' : sel.jrn + ' ' + JRN[sel.jrn]) + ' · ' + (sel.mi === null ? range : MNL[sel.mi % 12] + ' ' + yOf(sel.mi));
    const jchips = [{ id: 'all', l: 'All journals', n: counts.all, on: sel.jrn === 'all', onClick: () => on.jrSel({ jrn: 'all', mi: sel.mi }) },
      ...jl.map(k => ({ id: k, l: k + ' ' + JRN[k], n: counts[k], off: counts[k] === 0, on: sel.jrn === k, onClick: () => on.jrSel({ jrn: k, mi: sel.mi }) }))];
    return {
      ...base, subtitle: 'Every booking, line by line, with its account',
      asAt: selLbl, back: { l: 'All journals', t: selLbl, onClick: () => on.jrSel(null) },
      jchips, flags: [], head, rows: body, foot,
      note: list.length > shown.length ? 'Showing the first 150 bookings. Narrow the period or pick a journal to see the rest.' : 'Click a line to open the booking behind it. Totals on each booking heading are the booking’s debit and credit, which always match.'
    };
  }

  /* ---------- manual journals ---------- */
  function manual() {
    const ents = {};
    DATA.lines.filter(l => l.j === '90' || l.j === '95').forEach(l => {
      (ents[l.e] ||= { e: l.e, d: l.d, en: l.en, j: l.j, fy: l.fy, lines: [] }).lines.push(l);
    });
    const reversed = new Set(DATA.lines.filter(l => l.revOf).map(l => l.revOf));
    return Object.values(ents).map(x => {
      const l = x.lines[0];
      return {
        e: x.e, d: x.d, no: (JKEY[x.j] || 'MEM') + ' ' + x.fy + '-' + String(x.en).slice(-4),
        memo: l.memo || l.desc || '\u2014', purpose: l.purpose || '', author: l.cr,
        status: reversed.has(x.e) ? 'Reversed' : 'Posted', revOf: l.revOf || null,
        dr: r2(x.lines.filter(z => z.amt > 0).reduce((s, z) => s + z.amt, 0)),
        cr: r2(-x.lines.filter(z => z.amt < 0).reduce((s, z) => s + z.amt, 0))
      };
    });
  }
  const entryItems = e => (BY_ENTRY[e] || []).map(itemOf).filter(Boolean);

  /* ---------- drilldown: the line entries behind a figure ---------- */
  function drill(nrs, from, to) {
    return nrs.flatMap(nr => txFor(nr).filter(t => t.mi >= from && t.mi <= to).map(t => ({ ...t, acct: ACC[nr] })))
      .sort((x, y) => x.l.d.localeCompare(y.l.d) || x.seq - y.seq);
  }

  /* ---------- account picker ---------- */
  function accountHits(S) {
    const needle = (S.glQuery || '').toLowerCase();
    const hits = COA.filter(x => !needle || x.nr.includes(needle)
      || x.name.toLowerCase().includes(needle) || x.cls.toLowerCase().includes(needle));
    const out = []; let lastCls = null;
    hits.slice(0, 400).forEach(x => {
      if (x.cls !== lastCls) { lastCls = x.cls; out.push({ head: true, t: x.cls.toUpperCase(), id: 'h-' + x.cls }); }
      out.push({ head: false, nr: x.nr, name: x.name, id: x.nr, on: x.nr === (S.glOpen === 'to' ? S.glTo : S.glAcct) });
    });
    return out;
  }

  /* ---------- transaction view ---------- */
  const longDate = iso => { if (!iso) return '\u2014'; const [y, m, d] = iso.split('-').map(Number); return MNL[m - 1] + ' ' + d + ', ' + y; };
  const dmyIso = iso => iso ? iso.split('-').reverse().join('-') : '';
  const eur = v => '\u20ac' + n2.format(Math.abs(v));
  const minor = v => n2.format(Math.abs(v || 0) / 100);
  const payMethod = t => !t ? '' : /Card/.test(t) ? 'PIN' : /DirectDebit/.test(t) ? 'INCASSO' : /Fees/.test(t) ? 'BANKKOSTEN' : 'OVERBOEKING';
  const exactUrl = e => 'https://start.exactonline.nl/docs/MenuPortal.aspx?_Division_=' + DATA.division
    + '&gopage=' + encodeURIComponent('FinTransaction.aspx?EntryID=' + encodeURIComponent('{' + e + '}'));

  function tx(V) {
    const t = V.rows[V.i]; if (!t) return null;
    const a = V.acct || ACC[t.l.gl], l = t.l, bill = docOf(l), k = bankOf(l), pay = t.pay;
    const bundle = (BY_ENTRY[t.entry] || []).length, pairs = bundle / 2;
    const ls = bookingLines(l);
    const ctl = JCTL[t.jrn], c = ctl && ls.find(x => x.gl === ctl);
    const gross = c ? Math.abs(c.amt) : r2(ls.filter(x => x.amt > 0).reduce((s, x) => s + x.amt, 0));
    const vat = r2(ls.filter(x => /^15/.test(x.gl)).reduce((s, x) => s + Math.abs(x.amt), 0));
    const net = r2(Math.abs(l.amt));
    const party = l.rn || (k && k.cp) || sepaName(l.desc) || t.desc;
    const entryNo = t.jrn + ' ' + l.fy + '-' + String(t.seq).slice(-4);
    const lines = ls.map(x => ({ k: x.gl + ' \u00b7 ' + (ACC[x.gl] ? ACC[x.gl].name : ''), d: x.amt > 0 ? n2.format(x.amt) : '', c: x.amt < 0 ? n2.format(-x.amt) : '', self: x === l }));
    const dr = r2(ls.filter(x => x.amt > 0).reduce((s, x) => s + x.amt, 0));
    const cr = r2(-ls.filter(x => x.amt < 0).reduce((s, x) => s + x.amt, 0));
    const payDate = pay && pay.date ? longDate(pay.date) : null;
    const processed = l.st === 50;

    let story;
    if (bill && t.jrn === 'INK') story = (bill.approvedBy ? 'Approved in Neno by ' + bill.approvedBy + ' on ' + longDate(bill.approvedAt) + '. ' : '')
      + (payDate ? 'Matched to the payment of ' + payDate + (pay.group ? ' as part of a group of ' + pay.n + ' transactions' : '') + ' and booked.' : 'Not yet matched to a payment.');
    else if (t.jrn === 'BNK') story = bill ? 'Bank transaction matched to the ' + (bill.kind === 'RECEIPT' ? 'receipt' : 'invoice') + ' from ' + bill.supplier.name + ' and booked.'
      : 'Booked from the bank feed' + (k && k.type ? ' as ' + k.type.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase() : '') + '.';
    else if (l.src === 'neno') story = 'Posted in Neno as a manual entry' + (l.purpose ? ' \u00b7 ' + l.purpose : '') + '. ' + (l.memo || '');
    else story = 'Booked by hand against the schedule behind it.';

    /* paper */
    let paper;
    if (!bill) {
      paper = {
        kind: 'none',
        why: t.jrn === 'BNK'
          ? 'This bank transaction' + (k && k.cp ? ' from ' + k.cp : '') + ' is not matched to a bill in Neno. The bank statement supports it.'
          : t.jrn === 'INK' ? 'This purchase entry was booked in Exact without a bill in Neno.'
            : l.doc ? 'Supporting document attached in Neno \u00b7 ' + l.doc
              : 'A ' + KIND[t.jrn].toLowerCase() + ' is supported by the schedule behind it, not by a bill.'
      };
    } else {
      const s = bill.supplier;
      const addr = [s.addr, [s.postal, s.city].filter(Boolean).join(' '), s.country].filter(Boolean);
      const items = (bill.lines.length ? bill.lines : [{ d: bill.desc || '\u2014', q: 1, t: bill.total }])
        .map(i => ({ d: i.d, q: i.q != null ? String(Number(i.q)) : '1', amt: minor(i.n ?? i.t), amtT: minor(i.t ?? i.n) }));
      const nett = bill.net ?? (bill.total != null && bill.tax != null ? bill.total - bill.tax : null);
      paper = {
        kind: bill.kind === 'RECEIPT' ? 'receipt' : 'invoice',
        supplier: s.name, supplierUp: (s.name || '').toUpperCase(),
        addr, vatNo: s.vat, iban: s.iban, docNo: bill.docNo, date: dmyIso(bill.date), due: bill.due ? dmyIso(bill.due) : '',
        items, net: nett != null ? minor(nett) : null,
        taxes: bill.taxes.filter(x => x.a != null).map(x => ({ l: x.l, lU: x.l.toUpperCase(), a: minor(x.a) })),
        total: minor(bill.total), cur: bill.cur && bill.cur !== 'EUR' ? bill.cur : '',
        desc: bill.desc, company: DATA.company,
        paid: bill.pay ? { m: payMethod((bill.pay.type) || (k && k.type)) || 'PIN', a: minor(bill.pay.amount ?? bill.total) } : null
      };
    }

    const payRows = [{ k: 'Date on the ' + (t.jrn === 'BNK' ? 'statement' : 'bill'), v: longDate(l.d) }];
    if (payDate && !pay.self) payRows.push({ k: 'Date of the payment', v: payDate + (pay.lag != null && Math.abs(pay.lag) <= 5 ? ' \u00b7 nearby' : '') });
    if (l.due) payRows.push({ k: 'Due date', v: longDate(l.due) });
    payRows.push({ k: 'Creditor / debtor', v: t.rel ? t.rel : '\u2014' });
    if (pay && pay.ref) payRows.push({ k: 'Reference', v: pay.ref });
    if (l.desc && l.desc !== t.desc) payRows.push({ k: 'Described in Exact as', v: l.desc });
    if (l.yr) payRows.push({ k: 'Your reference', v: l.yr });
    if (pay && pay.by) payRows.push({ k: 'Matched by', v: pay.by + (pay.at ? ' \u00b7 ' + longDate(pay.at) : '') });
    if (bill && bill.file) payRows.push({ k: 'Document', v: bill.file + (bill.source ? ' \u00b7 via ' + bill.source : '') });
    if (l.src === 'neno') payRows.push({ k: 'In Exact', v: 'Syncing \u00b7 Journal ' + JCODE[t.jrn] });
    else payRows.push({ k: 'In Exact', v: '#' + t.seq + ' \u00b7 Journal ' + JCODE[t.jrn] + ' \u00b7 ' + (processed ? 'processed' : 'open'), href: exactUrl(t.entry) });

    return {
      party, amount: eur(gross), count: (V.i + 1) + ' of ' + V.rows.length,
      hasPrev: V.i > 0, hasNext: V.i < V.rows.length - 1,
      status: l.src === 'neno' ? 'Posted \u00b7 syncing to Exact' : 'Booked \u00b7 ' + (processed ? 'processed' : 'open in Exact'),
      bookedBy: 'Booked by ' + l.cr + ' \u00b7 ' + longDate(l.cd),
      story,
      book: [
        { k: 'Ledger account', v: a.nr + ' \u00b7 ' + a.name },
        { k: 'This line', v: eur(net) + ' ' + (l.amt > 0 ? 'D' : 'C') },
        { k: 'VAT \u00b7 ' + (t.vat || 'none') + (l.vat ? ' \u00b7 code ' + l.vat : ''), v: vat ? eur(vat) : '\u2014' },
        { k: 'Entry total', v: eur(gross) }
      ],
      entryLead: entryNo + ' \u00b7 ' + JCODE[t.jrn] + ' ' + JNAME[t.jrn] + (t.jrn === 'BNK' && bundle > 2 ? ' \u00b7 one of ' + pairs + ' transactions in this bank entry' : ''),
      entryLines: lines, entryTotalD: n2.format(dr), entryTotalC: n2.format(cr),
      payLead: payDate ? 'Paid ' + payDate + (pay.cp ? ' \u00b7 ' + pay.cp : '')
        : 'No payment matched' + (t.jrn === 'MEM' ? ' \u00b7 booked against a schedule' : ''),
      payRows, paper, zoom: V.zoom,
      raw: { entry: t.entry, entryNo, date: l.d, desc: t.desc, lines: ls.map(x => ({ gl: x.gl, amt: x.amt, desc: x.desc, rn: x.rn, rc: x.rc })) }
    };
  }

  const groupNames = v => v === 'bs' ? BSGROUPS.map(g => g[0]) : PLROWS.filter(r => r.g).map(r => r.g);
  return { COA, ACC, groupNames, periods, CMP, COLOPTS, controls, tb, bs, pl, gl, jr, manual, entryItems, accountHits, tx, drill, shortRange, meta: { company: DATA.company, division: DATA.division } };
}
