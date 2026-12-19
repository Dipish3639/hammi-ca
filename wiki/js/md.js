/* Hammi Wiki text -> HTML. Everything people type is escaped first; only the few marks below turn into tags.
 * Links must be https (or a path on hammi.ca), pictures must come from hammi.ca. */
(() => {
  'use strict';
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const slugify = (t) => String(t || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');

  function safeUrl(u, img) {
    u = String(u || '').trim();
    if (/^\/(?!\/)[^\s]*$/.test(u)) return u;                 // a path on hammi.ca
    let x; try { x = new URL(u); } catch (e) { return null; }
    if (x.protocol !== 'https:') return null;
    if (img && !/^(?:[a-z0-9-]+\.)*hammi\.ca$/.test(x.hostname)) return null;
    return x.href;
  }

  // inline marks. `opts.has(slug)` says if a wiki page exists, `opts.href(slug, anchor)` builds its link
  function inline(src, opts) {
    const keep = [];
    const stash = (html) => '\u0000' + (keep.push(html) - 1) + '\u0000';
    let s = String(src);
    s = s.replace(/`([^`\n]+)`/g, (m, c) => stash('<code>' + esc(c) + '</code>'));
    s = s.replace(/!\[([^\]\n]{0,120})\]\(([^)\s]+)\)/g, (m, alt, u) => {
      const url = safeUrl(u, true);
      return url ? stash('<img src="' + esc(url) + '" alt="' + esc(alt) + '" loading="lazy">') : stash('<span class="bad" title="Pictures must come from hammi.ca">[picture: ' + esc(alt || u) + ']</span>');
    });
    s = s.replace(/\[\[([^\]|#\n]{1,80})(?:#([^\]|\n]{1,60}))?(?:\|([^\]\n]{1,120}))?\]\]/g, (m, page, anchor, label) => {
      const slug = slugify(page);
      if (!slug) return stash(esc(m));
      const have = opts.has ? opts.has(slug) : true;
      const text = label || page;
      return stash('<a class="wl' + (have ? '' : ' missing') + '" href="' + esc(opts.href ? opts.href(slug, anchor ? slugify(anchor) : '', page.trim()) : '?p=' + slug) + '" data-p="' + slug + '"' + (have ? '' : ' title="No page yet. Click to start it"') + '>' + esc(text) + '</a>');
    });
    s = s.replace(/\[([^\]\n]{1,200})\]\(([^)\s]+)\)/g, (m, text, u) => {
      const url = safeUrl(u, false);
      if (!url) return stash(esc(text));
      const ext = !url.startsWith('/') && !/^https:\/\/(www\.)?hammi\.ca\//.test(url);
      return stash('<a href="' + esc(url) + '"' + (ext ? ' class="ext" rel="nofollow noopener noreferrer" target="_blank"' : '') + '>' + inlineText(text) + '</a>');
    });
    s = s.replace(/(^|[\s(])(https:\/\/[^\s<>()"']{3,300}[^\s<>()"'.,;:!?])/g, (m, pre, u) => {
      const url = safeUrl(u, false);
      return url ? pre + stash('<a class="ext" href="' + esc(url) + '" rel="nofollow noopener noreferrer" target="_blank">' + esc(u.replace(/^https:\/\//, '')) + '</a>') : m;
    });
    s = inlineText(s);
    return s.replace(/\u0000(\d+)\u0000/g, (m, i) => keep[+i]);
  }
  function inlineText(s) {
    s = esc(s).replace(/&lt;(\u0000)/g, '<$1');
    return s
      .replace(/\*\*(?=\S)([^*\n]*?\S)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*\w])\*(?=\S)([^*\n]*?\S)\*(?!\w)/g, '$1<em>$2</em>')
      .replace(/(^|[^_\w])_(?=\S)([^_\n]*?\S)_(?!\w)/g, '$1<em>$2</em>')
      .replace(/~~(?=\S)([^~\n]*?\S)~~/g, '<del>$1</del>');
  }

  // whole text -> { html, headings: [{level, text, id}], spec: [[k, v]] | null }
  function render(text, opts) {
    opts = opts || {};
    const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
    const out = [], heads = [], used = new Map();
    let spec = null, i = 0, para = [];
    const flush = () => { if (para.length) { out.push('<p>' + para.map((l) => inline(l, opts)).join('<br>') + '</p>'); para = []; } };
    const headId = (t) => { let id = slugify(t) || 'part'; const n = used.get(id) || 0; used.set(id, n + 1); return n ? id + '-' + (n + 1) : id; };
    while (i < lines.length) {
      const line = lines[i];
      let m;
      if (/^```/.test(line)) {
        flush(); const lang = line.slice(3).trim(); const buf = []; i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) buf.push(lines[i++]);
        i++; out.push('<pre' + (lang ? ' data-lang="' + esc(lang.slice(0, 20)) + '"' : '') + '><code>' + esc(buf.join('\n')) + '</code></pre>'); continue;
      }
      if (/^:::\s*spec\s*$/i.test(line)) {
        flush(); const rows = []; i++;
        while (i < lines.length && !/^:::\s*$/.test(lines[i])) { const mm = lines[i].match(/^\s*([^:]{1,30}):\s*(.*)$/); if (mm) rows.push([mm[1].trim(), mm[2].trim()]); i++; }
        i++;
        if (!spec) spec = rows; else out.push(specHtml(rows, opts));
        continue;
      }
      if ((m = line.match(/^(#{1,3})\s+(.+?)\s*#*\s*$/))) {
        flush(); const lv = m[1].length + 1, id = headId(m[2]);
        heads.push({ level: lv, text: m[2].replace(/[*_`~[\]]/g, ''), id });
        out.push('<h' + lv + ' id="' + id + '"><a class="anc" href="#' + id + '" aria-hidden="true">§</a>' + inline(m[2], opts) + '</h' + lv + '>'); i++; continue;
      }
      if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) { flush(); out.push('<hr>'); i++; continue; }
      if (/^>\s?/.test(line)) {
        flush(); const buf = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
        out.push('<blockquote>' + render(buf.join('\n'), opts).html + '</blockquote>'); continue;
      }
      if (/^\s*([-*+]|\d{1,3}[.)])\s+/.test(line)) { flush(); i = list(lines, i, out, opts); continue; }
      if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(lines[i + 1])) {
        flush(); const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        const head = cells(line); const al = cells(lines[i + 1]).map((c) => (/^:-+:$/.test(c) ? 'center' : /-:$/.test(c) ? 'right' : ''));
        i += 2; const rows = [];
        while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) rows.push(cells(lines[i++]));
        const td = (tag, c, k) => '<' + tag + (al[k] ? ' style="text-align:' + al[k] + '"' : '') + '>' + inline(c, opts) + '</' + tag + '>';
        out.push('<div class="tw"><table><thead><tr>' + head.map((c, k) => td('th', c, k)).join('') + '</tr></thead><tbody>' + rows.map((r) => '<tr>' + head.map((x, k) => td('td', r[k] || '', k)).join('') + '</tr>').join('') + '</tbody></table></div>');
        continue;
      }
      if (!line.trim()) { flush(); i++; continue; }
      para.push(line.trim()); i++;
    }
    flush();
    return { html: out.join('\n'), headings: heads, spec, specHtml: spec ? specHtml(spec, opts) : '' };
  }
  function list(lines, i, out, opts) {
    const ind = (l) => l.match(/^\s*/)[0].length;
    const base = ind(lines[i]); const ordered = /^\s*\d/.test(lines[i]);
    const items = [];
    while (i < lines.length) {
      const l = lines[i];
      if (!l.trim()) { if (i + 1 < lines.length && /^\s*([-*+]|\d{1,3}[.)])\s+/.test(lines[i + 1]) && ind(lines[i + 1]) >= base) { i++; continue; } break; }
      const mm = l.match(/^(\s*)([-*+]|\d{1,3}[.)])\s+(.*)$/);
      if (mm && mm[1].length === base) { items.push({ text: mm[3], sub: [] }); i++; continue; }
      if (mm && mm[1].length > base && items.length) { const sub = []; i = list(lines, i, sub, opts); items[items.length - 1].sub.push(sub.join('')); continue; }
      if (!mm && ind(l) > base && items.length) { items[items.length - 1].text += ' ' + l.trim(); i++; continue; }
      break;
    }
    const tag = ordered ? 'ol' : 'ul';
    out.push('<' + tag + '>' + items.map((it) => {
      const task = it.text.match(/^\[( |x)\]\s+(.*)$/i);
      const body = task ? '<span class="box' + (task[1] !== ' ' ? ' on' : '') + '"></span>' + inline(task[2], opts) : inline(it.text, opts);
      return '<li' + (task ? ' class="task"' : '') + '>' + body + it.sub.join('') + '</li>';
    }).join('') + '</' + tag + '>');
    return i;
  }
  function specHtml(rows, opts) {
    return '<dl class="spec">' + rows.map(([k, v]) => {
      let val = inline(v, opts);
      // bare hammi.ca addresses in a spec box become links
      if (/^(?:[a-z0-9-]+\.)*hammi\.ca(\/\S*)?$/.test(v)) val = '<a href="https://' + esc(v) + '">' + esc(v) + '</a>';
      return '<div><dt>' + esc(k) + '</dt><dd>' + val + '</dd></div>';
    }).join('') + '</dl>';
  }

  window.WikiText = { render, slugify, esc, inline };
})();
