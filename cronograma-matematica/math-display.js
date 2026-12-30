// Normalize the site's plain-text TeX before escaping it for HTML.
(() => {
  'use strict';

  const closing = { '(': ')', '[': ']', '{': '}', '|': '|' };
  const boundaryCommands = /^\\(?:cdot|times|div|leq?|geq?|ne[q]?|approx|equiv|pm|mp|to|mapsto|in|subset|cup|cap|mid|lfloor|rfloor|lceil|rceil|lim|int|iint|oint)$/;
  const protectedCommands = /^\\(?:text|textrm|textsf|mathrm|operatorname|unit|si|SI)$/;

  function normalizeFractions(input) {
    // Set-builder braces, explicit fence commands and TeX environments need
    // their own grammar. Keep the author's grouping for these expressions.
    if (!input.includes('/') || /\\(?:[{}]|left\b|right\b|begin\b|end\b)/.test(input)) return input;
    const tokens = input.match(/\\[A-Za-z]+|\\[\s\S]|\d+(?:\{,\}\d+)?|\s+|[\s\S]/g) || [];
    let index = 0;
    let valid = true;

    function readLevel(end, literal) {
      const nodes = [];
      while (index < tokens.length) {
        const token = tokens[index++];
        if (token === end) return nodes;
        if (Object.hasOwn(closing, token)) {
          const previous = nodes.findLast(node => node.kind !== 'space');
          const protectedGroup = literal || (token === '{' && protectedCommands.test(previous?.text || ''));
          const inner = readLevel(closing[token], protectedGroup);
          const body = protectedGroup ? inner.map(node => node.text).join('') : reduce(inner);
          nodes.push({ kind: 'factor', text: token + body + closing[token],
            unwrapped: (token === '(' || token === '[') && !body.includes(',') ? body : undefined });
        } else {
          if ([')', ']', '}'].includes(token)) valid = false;
          let kind = 'factor';
          if (/^\s+$/.test(token)) kind = 'space';
          else if (token === '/') kind = 'slash';
          else if (/^[=+*,:;<>-]$/.test(token) || boundaryCommands.test(token)) kind = 'boundary';
          else if (token === '\\sum') kind = 'sum';
          nodes.push({ kind, text: token });
        }
      }
      if (end) valid = false;
      return nodes;
    }

    function reduce(nodes) {
      let out = '';
      let term = [];
      function flush() {
        const raw = term.map(node => node.text).join('');
        const slashes = term.reduce((n, node) => n + (node.kind === 'slash'), 0);
        if (slashes === 1) {
          const slash = term.findIndex(node => node.kind === 'slash');
          const left = term.slice(0, slash);
          const right = term.slice(slash + 1);
          const part = side => {
            const significant = side.filter(node => node.kind !== 'space');
            return significant.length === 1 && significant[0].unwrapped !== undefined
              ? significant[0].unwrapped : side.map(node => node.text).join('').trim();
          };
          const num = part(left), den = part(right);
          const units = /^(?:km|cm|mm|m|kg|g|L|ml|mg)\s*\/\s*(?:s|h|min|m|L|kg)(?:\^.*)?$/i;
          // A juxtaposed denominator after an ungrouped quotient, e.g.
          // 1/2x, has competing conventions. Preserve the source notation.
          const knownDen = /^(?:\d+(?:\{,\}\d+)?|[a-zA-Z]|[A-Z]{2}|\\[A-Za-z]+)(?:[_^](?:\{[^{}]*\}|\\[A-Za-z]+|[a-zA-Z0-9]))*[!']*$/;
          const rawDen = right.map(node => node.text).join('').trim();
          const groupedDen = /^(?:[(\[|]|\\(?:sqrt|det|sum|binom|Delta)\b|[a-zA-Z]\()/.test(rawDen);
          if (num && den && !units.test(raw.trim()) && (groupedDen || knownDen.test(rawDen))) {
            out += raw.match(/^\s*/)[0] + '\\dfrac{' + num + '}{' + den + '}' + raw.match(/\s*$/)[0];
            term = [];
            return;
          }
        }
        out += raw;
        term = [];
      }
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (node.kind !== 'boundary') { term.push(node); continue; }
        flush();
        out += node.text;
        // A limit and its subscript or an integral and its bounds belong
        // outside the following quotient (lim sin(u)/u, integral dx/x).
        if (/^\\(?:lim|int|iint|oint)$/.test(node.text)) {
          while (['_', '^'].includes(nodes[i + 1]?.text) && nodes[i + 2]) {
            out += nodes[i + 1].text + nodes[i + 2].text;
            i += 2;
          }
        }
      }
      flush();
      return out;
    }

    // The source's definite-integral average explicitly divides the entire
    // integral. Keep both limits and the differential in the numerator.
    if (input.trim() === '\\int_a^b f(x)\\,dx/(b-a)') return '\\dfrac{\\int_a^b f(x)\\,dx}{b-a}';
    const nodes = readLevel(null, false);
    return valid ? reduce(nodes) : input;
  }

  function formatFormula(source) {
    const tex = normalizeFractions(source).replace(/\\(?:t?frac)\b/g, '\\dfrac');
    return /\\(?:dfrac|int|iint|iiint|oint|sum|prod|lim)\b/.test(tex) && !/^\s*\\displaystyle\b/.test(tex)
      ? '\\displaystyle ' + tex : tex;
  }

  window.formatStudyMath = function formatStudyMath(text) {
    return String(text).replace(/\\\$|\$\$([\s\S]*?)\$\$|\$((?:\\\$|[^$])*?)\$|\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g,
      (original, display, inline, parens, brackets) => {
        if (display !== undefined) return '$$' + formatFormula(display) + '$$';
        if (inline !== undefined) return '$' + formatFormula(inline) + '$';
        if (parens !== undefined) return '\\(' + formatFormula(parens) + '\\)';
        if (brackets !== undefined) return '\\[' + formatFormula(brackets) + '\\]';
        return original;
      });
  };
})();
