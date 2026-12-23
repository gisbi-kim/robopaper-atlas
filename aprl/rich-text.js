((root, factory) => {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.AtlasRichText = api;
})(typeof globalThis !== "undefined" ? globalThis : this, () => {
  "use strict";

  const KATEX_CSS =
    "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css";
  const KATEX_JS =
    "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js";

  const KATEX_MACROS = {
    "\\mmb": "\\boldsymbol{#1}",
    "\\mbi": "\\boldsymbol{#1}",
    "\\bm": "\\boldsymbol{#1}",
  };

  const ALLOWED_TAGS = new Set(["i", "b", "em", "strong", "sub", "sup", "u"]);

  const NAMED_ENTITIES = {
    amp: "&",
    nbsp: " ",
    ndash: "–",
    mdash: "—",
    ldquo: "“",
    rdquo: "”",
    lsquo: "‘",
    rsquo: "’",
    hellip: "…",
    minus: "−",
    times: "×",
    plusmn: "±",
    deg: "°",
    le: "≤",
    ge: "≥",
    infin: "∞",
    infty: "∞",
    alpha: "α",
    beta: "β",
    gamma: "γ",
    delta: "δ",
    epsilon: "ε",
    varepsilon: "ε",
    zeta: "ζ",
    eta: "η",
    theta: "θ",
    kappa: "κ",
    lambda: "λ",
    mu: "μ",
    nu: "ν",
    xi: "ξ",
    pi: "π",
    rho: "ρ",
    sigma: "σ",
    tau: "τ",
    phi: "φ",
    varphi: "φ",
    chi: "χ",
    psi: "ψ",
    omega: "ω",
    Gamma: "Γ",
    Delta: "Δ",
    Theta: "Θ",
    Lambda: "Λ",
    Xi: "Ξ",
    Pi: "Π",
    Sigma: "Σ",
    Phi: "Φ",
    Psi: "Ψ",
    Omega: "Ω",
  };

  const TEX_SYMBOLS = {
    infty: "∞",
    alpha: "α",
    beta: "β",
    gamma: "γ",
    delta: "δ",
    epsilon: "ϵ",
    varepsilon: "ε",
    zeta: "ζ",
    eta: "η",
    theta: "θ",
    vartheta: "ϑ",
    iota: "ι",
    kappa: "κ",
    lambda: "λ",
    mu: "μ",
    nu: "ν",
    xi: "ξ",
    pi: "π",
    rho: "ρ",
    sigma: "σ",
    tau: "τ",
    upsilon: "υ",
    phi: "ϕ",
    varphi: "φ",
    chi: "χ",
    psi: "ψ",
    omega: "ω",
    Gamma: "Γ",
    Delta: "Δ",
    Theta: "Θ",
    Lambda: "Λ",
    Xi: "Ξ",
    Pi: "Π",
    Sigma: "Σ",
    Phi: "Φ",
    Psi: "Ψ",
    Omega: "Ω",
    circ: "°",
    times: "×",
    cdot: "·",
    ast: "*",
    star: "⋆",
    pm: "±",
    mp: "∓",
    leq: "≤",
    le: "≤",
    geq: "≥",
    ge: "≥",
    neq: "≠",
    approx: "≈",
    sim: "∼",
    to: "→",
    rightarrow: "→",
    leftarrow: "←",
    top: "⊤",
    bot: "⊥",
    partial: "∂",
    nabla: "∇",
    ell: "ℓ",
    log: "log",
    sin: "sin",
    cos: "cos",
    tan: "tan",
    exp: "exp",
    min: "min",
    max: "max",
  };

  const CAL_MAP = {
    A: "𝒜", B: "ℬ", C: "𝒞", D: "𝒟", E: "ℰ", F: "ℱ", G: "𝒢", H: "ℋ",
    I: "ℐ", J: "𝒥", K: "𝒦", L: "ℒ", M: "ℳ", N: "𝒩", O: "𝒪", P: "𝒫",
    Q: "𝒬", R: "ℛ", S: "𝒮", T: "𝒯", U: "𝒰", V: "𝒱", W: "𝒲", X: "𝒳",
    Y: "𝒴", Z: "𝒵",
  };

  const BB_MAP = {
    A: "𝔸", B: "𝔹", C: "ℂ", D: "𝔻", E: "𝔼", F: "𝔽", G: "𝔾", H: "ℍ",
    I: "𝕀", J: "𝕁", K: "𝕂", L: "𝕃", M: "𝕄", N: "ℕ", O: "𝕆", P: "ℙ",
    Q: "ℚ", R: "ℝ", S: "𝕊", T: "𝕋", U: "𝕌", V: "𝕍", W: "𝕎", X: "𝕏",
    Y: "𝕐", Z: "ℤ",
  };

  const FRAK_MAP = {
    s: "𝔰", o: "𝔬", e: "𝔢", g: "𝔤", h: "𝔥", u: "𝔲", l: "𝔩",
    S: "𝔖", O: "𝔒", E: "𝔈", G: "𝔊", H: "ℌ", R: "ℜ", C: "ℭ",
  };

  function escapeHtml(s) {
    return String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  }

  function decodeSafeEntities(s) {
    if (!s.includes("&")) return s;
    return s.replace(
      /&(?:#x([0-9a-fA-F]+)|#(\d+)|([a-zA-Z][a-zA-Z0-9]+));/g,
      (full, hex, dec, name) => {
        if (hex || dec) {
          const code = hex ? parseInt(hex, 16) : parseInt(dec, 10);
          // Never decode < or > into raw tag delimiters.
          if (!Number.isFinite(code) || code <= 0 || code === 60 || code === 62 || code > 0x10ffff) {
            return full;
          }
          try {
            return String.fromCodePoint(code);
          } catch {
            return full;
          }
        }
        return Object.hasOwn(NAMED_ENTITIES, name) ? NAMED_ENTITIES[name] : full;
      },
    );
  }

  function normalizeSource(raw) {
    let s = String(raw ?? "");

    // Unwrap escaped <tex>...</tex> blocks (e.g. old IEEE T-Mech Crossref records).
    if (s.includes("&lt;tex&gt;")) {
      s = s.replace(
        /([A-Za-z0-9-])?&lt;tex&gt;([\s\S]*?)&lt;\/tex&gt;([A-Za-z0-9])?/gi,
        (_, pre, body, post) =>
          (pre ? pre + " " : "") +
          body.trim() +
          (post ? " " + post : ""),
      );
    }

    // Unwrap JATS / IEEE inline formula XML wrappers.
    if (s.includes("<")) {
      s = s
        .replace(/<newline\s*\/?>/gi, " ")
        .replace(/<\/?(?:inline-formula|formula|tex-math|tex)\b[^>]*\/?>/gi, "")
        .replace(/<(?:inline-formula|formula|tex-math|tex|italic|bold|i|b|u|sub|sup)\b[^>]*$/i, "…")
        .replace(/ {2,}/g, " ")
        .replace(/ +(-Splines|-Coated|-Adaptive|-Synthesis)/g, "$1")
        .replace(/<(?:i|b|u|em|strong|sub|sup|italic|bold)\s*\/>/gi, "")
        .replace(/<(\/?)italic\b[^>]*>/gi, "<$1i>")
        .replace(/<(\/?)bold\b[^>]*>/gi, "<$1b>");

      // Clean Crossref pretty-printed XML newlines around inline tags.
      if (/[\r\n]/.test(s)) {
        s = s
          .replace(/[ \t]*\r?\n[ \t]*(<(?:sup|sub)\b[^>]*>)/gi, "$1")
          .replace(/(<\/sup>)[ \t]*\r?\n[ \t]*/gi, "$1")
          .replace(/(<\/sub>)[ \t]*\r?\n[ \t]*([:,.)\-\/])/gi, "$1$2")
          .replace(/(<\/sub>)[ \t]*\r?\n[ \t]*/gi, "$1 ")
          .replace(/([\/(])[ \t]*\r?\n[ \t]*(<i\b[^>]*>)/gi, "$1$2")
          .replace(/[ \t]*\r?\n[ \t]*(<i\b[^>]*>)/gi, " $1")
          .replace(/(<\/i>)[ \t]*\r?\n[ \t]*([a-z:,.)\-\/])/gi, "$1$2")
          .replace(/(<\/i>)[ \t]*\r?\n[ \t]*/gi, "$1 ")
          .replace(/[ \t]*\r?\n[ \t]*/g, " ");
      }

      // Tighten stray spaces introduced by Crossref before sub/sup or before ':'.
      s = s
        .replace(/([A-Za-z0-9ℓκ]) +(<(?:sub|sup)\b[^>]*>)/gi, "$1$2")
        .replace(/(<\/i>) +(<(?:sub|sup)\b[^>]*>)/gi, "$1$2")
        .replace(/(<\/(?:b|i|u|sup|sub)>) +:/gi, "$1:");

      // Unwrap whole-title <b>...</b> wrappers so table rows keep uniform weight.
      const trimmed = s.trim();
      if (/^<b>[\s\S]*<\/b>$/i.test(trimmed)) {
        const inner = trimmed.slice(3, -4);
        if (!/<\/?b\b/i.test(inner)) s = inner;
      }
    }

    s = decodeSafeEntities(s);

    // Tighten stray space before standalone math sub/sup like "H $_\infty$" or "250 $^{\circ }$".
    s = s.replace(
      /([A-Za-z0-9)])[ \u00a0]+(\$(?:[_^]|\{\s*(?:\d+|\*|\+\+|\\circ|\\mathbf\{\d+\})\s*\})[^$\n]*\$)/g,
      "$1$2",
    );
    // Tighten "R $2$ LIVE" -> "R$2$LIVE" or "R $2$" -> "R$2$".
    s = s.replace(/([A-Za-z])[ \u00a0]+(\$\d+\$)[ \u00a0]+([A-Z]{2,}\b)/g, "$1$2$3");
    s = s.replace(/ {2,}/g, " ");

    return s.trim();
  }

  function looksLikeMath(body, nextChar) {
    const trimmed = body.trim();
    if (!trimmed) return false;
    // Currency range guard (e.g. "$10 to $20").
    if (/^\d/.test(trimmed) && /\d/.test(nextChar || "")) return false;
    // Plain English phrase accidentally delimited by '$' (e.g. "$the design and examination of ... $").
    const hasMathSyntax = /[\\^_{}=<>±×÷∞∑∫√()\[\]+*\/]/.test(trimmed);
    if (!hasMathSyntax) {
      const words = trimmed.split(/\s+/);
      if (words.length >= 3 && words.every((w) => /^[a-z]{2,}$/i.test(w))) {
        return false;
      }
      if (/^\d[\d,.\s]+(?:US|USD|million|billion|thousand|k|M|B)\b/i.test(trimmed)) {
        return false;
      }
    }
    return true;
  }

  function normalizeTex(tex, truncated = false) {
    let t = tex.trim();
    if (!t) return t;

    // Repair missing backslashes in old IEEE <tex> blocks like "cal H_infty".
    t = t
      .replace(/(^|[^\\a-zA-Z])cal\s+([A-Z])(?![a-zA-Z])/g, "$1\\mathcal{$2}")
      .replace(/(^|[^\\a-zA-Z])infty(?![a-zA-Z])/g, "$1\\infty");

    // Repair dropped braces after font commands like \textttSPIN or \textttSkill.
    t = t.replace(
      /\\(texttt|text|mathrm|mathbf|mathcal|mathbb|mathfrak|mathsf)([A-Z][a-zA-Z]+)/g,
      "\\$1{$2}",
    );

    // Convert IEEE bold-italic/bold switch forms: {\mbi \eta} -> {\boldsymbol{\eta}}, {\bm \infty} -> {\boldsymbol{\infty}}.
    t = t
      .replace(/\{\s*\\mbi\s+([^{}]+?)\s*\}/g, "{\\boldsymbol{$1}}")
      .replace(/\\mbi\s+(\\[a-zA-Z]+|[A-Za-z0-9])/g, "\\boldsymbol{$1}")
      .replace(/\{\s*\\bm\s+([^{}]+?)\s*\}/g, "{\\boldsymbol{$1}}")
      .replace(/\\bm\s+(\\[a-zA-Z]+|[A-Za-z0-9])/g, "\\boldsymbol{$1}")
      .replace(/\\mmb\s*\{/g, "\\boldsymbol{")
      .replace(/\\bm\s*\{/g, "\\boldsymbol{");

    // Repair dropped carets (^) from Crossref/IEEE ingestion:
    // 1. Standalone superscript expressions like ${2}$, $2$, ${*}$, ${\circ}$, ${\mathbf{2}}$, ${}{3}$, ${{2}}$.
    if (/^\{\s*\}\{\s*(\d+)\s*\}$/.test(t)) {
      t = t.replace(/^\{\s*\}\{\s*(\d+)\s*\}$/, "^{$1}");
    } else if (/^\{\s*\{\s*(\d+)\s*\}\s*\}$/.test(t)) {
      t = t.replace(/^\{\s*\{\s*(\d+)\s*\}\s*\}$/, "^{$1}");
    } else if (/^\d$/.test(t)) {
      t = "^{" + t + "}";
    } else if (/^\{\s*(\d+|\*|\+\+|\\circ|\\mathbf\{\d+\})\s*\}$/.test(t)) {
      t = "^" + t;
    } else {
      // 2. Inline dropped carets like \mathbb{R}{3}, {\mathbb{R}}3, \mathcal{C}{2}, \mathbf{F}{2}, $G{1}$, $D{2}$, $A{\mathbf{3}}$.
      t = t
        .replace(/(\\(?:mathbb|mathcal|mathbf)\s*\{[A-Za-z]+\})\s*\{(\d+|n|\*|\\mathbf\{\d+\})\}/g, "$1^{$2}")
        .replace(/(\{\s*\\mathbb\s*\{[A-Za-z]+\}\s*\})\s*(\d+)\b/g, "$1^{$2}")
        .replace(/(^|[\s(])([A-Z])\{(\d+|\\mathbf\{\d+\})\}(?=$|[\s\-:),])/g, "$1$2^{$3}");
    }

    // Balance braces (and clean dangling truncated operators only on truncated excerpts).
    let depth = 0;
    let balanced = "";
    for (let i = 0; i < t.length; i++) {
      const ch = t[i];
      if (ch === "\\" && i + 1 < t.length) {
        balanced += ch + t[i + 1];
        i++;
      } else if (ch === "{") {
        depth++;
        balanced += ch;
      } else if (ch === "}") {
        if (depth > 0) {
          depth--;
          balanced += ch;
        }
      } else {
        balanced += ch;
      }
    }
    if (truncated) {
      balanced = balanced.replace(/\\[a-zA-Z]*$/, "").replace(/[_^]\s*$/, "");
    }
    while (depth-- > 0) balanced += "}";
    t = balanced.trim();

    // Ensure leading ^ or _ has an empty base so KaTeX renders cleanly without strict errors.
    if (/^[_^]/.test(t)) t = "{}" + t;

    return t;
  }

  function renderFallbackInner(tex, upright) {
    let i = 0;
    const len = tex.length;

    function skipSpaces() {
      while (i < len && /\s/.test(tex[i])) i++;
    }

    function readGroup() {
      skipSpaces();
      if (i >= len) return "";
      if (tex[i] === "{") {
        i++;
        let depth = 1;
        const start = i;
        while (i < len && depth > 0) {
          if (tex[i] === "\\" && i + 1 < len) {
            i += 2;
            continue;
          }
          if (tex[i] === "{") depth++;
          else if (tex[i] === "}") depth--;
          if (depth > 0) i++;
        }
        const content = tex.slice(start, i);
        if (i < len && tex[i] === "}") i++;
        return content;
      }
      if (tex[i] === "\\") {
        const m = tex.slice(i).match(/^\\([a-zA-Z]+|[^a-zA-Z])/);
        if (m) {
          i += m[0].length;
          return m[0];
        }
      }
      return tex[i++];
    }

    let out = "";
    let fontMode = upright ? "rm" : "it";

    while (i < len) {
      const ch = tex[i];
      if (ch === "{") {
        const grp = readGroup();
        out += renderFallbackInner(grp, fontMode !== "it");
      } else if (ch === "^" || ch === "_") {
        i++;
        const grp = readGroup();
        const tag = ch === "^" ? "sup" : "sub";
        const rendered = renderFallbackInner(grp, true).trim();
        if (rendered) out += `<${tag}>${rendered}</${tag}>`;
      } else if (ch === "\\") {
        const m = tex.slice(i).match(/^\\([a-zA-Z]+|[^a-zA-Z])/);
        if (!m) {
          i++;
          continue;
        }
        const cmd = m[1];
        i += m[0].length;
        if (cmd === "rm" || cmd === "mathrm" || cmd === "text" || cmd === "hbox" || cmd === "mathsf" || cmd === "texttt") {
          if (cmd === "rm") {
            fontMode = "rm";
          } else {
            const grp = readGroup();
            const cls = cmd === "texttt" ? ' class="atlas-tt"' : "";
            out += cls ? `<span${cls}>${escapeHtml(grp)}</span>` : escapeHtml(grp);
          }
        } else if (cmd === "bf" || cmd === "mathbf" || cmd === "boldsymbol" || cmd === "bm" || cmd === "mmb" || cmd === "mbi") {
          if (cmd === "bf") {
            fontMode = "bf";
          } else {
            const grp = readGroup();
            out += `<b>${renderFallbackInner(grp, true)}</b>`;
          }
        } else if (cmd === "mathcal" || cmd === "cal") {
          if (cmd === "cal") {
            fontMode = "cal";
          } else {
            const grp = readGroup().trim();
            out += escapeHtml(
              grp.replace(/[A-Z]/g, (c) => CAL_MAP[c] || c),
            );
          }
        } else if (cmd === "mathbb") {
          const grp = readGroup().trim();
          out += escapeHtml(
            grp.replace(/[A-Z]/g, (c) => BB_MAP[c] || c),
          );
        } else if (cmd === "mathfrak") {
          const grp = readGroup().trim();
          out += escapeHtml(
            grp.replace(/[A-Za-z]/g, (c) => FRAK_MAP[c] || c),
          );
        } else if (cmd === "underline") {
          const grp = readGroup();
          out += `<u>${renderFallbackInner(grp, true)}</u>`;
        } else if (cmd === "sqrt") {
          const grp = readGroup();
          out += `√<span class="atlas-sqrt">${renderFallbackInner(grp, true)}</span>`;
        } else if (cmd === "frac") {
          const num = readGroup();
          const den = readGroup();
          out += `${renderFallbackInner(num, true)}/${renderFallbackInner(den, true)}`;
        } else if (Object.hasOwn(TEX_SYMBOLS, cmd)) {
          out += TEX_SYMBOLS[cmd];
        } else if (cmd === " " || cmd === "," || cmd === ";" || cmd === ":") {
          out += " ";
        } else if (cmd === "!") {
          // negative thin space
        } else {
          out += escapeHtml(cmd);
        }
      } else if (/\s/.test(ch)) {
        i++;
        if (out && !out.endsWith(" ")) out += " ";
      } else if (/[A-Za-z]/.test(ch)) {
        i++;
        if (fontMode === "cal" && CAL_MAP[ch]) out += CAL_MAP[ch];
        else if (fontMode === "bf") out += `<b>${ch}</b>`;
        else if (fontMode === "rm") out += ch;
        else out += `<i>${ch}</i>`;
      } else {
        i++;
        out += escapeHtml(ch);
      }
    }
    return out;
  }

  function renderTexFallback(tex) {
    const cleaned = tex.startsWith("{}") ? tex.slice(2) : tex;
    // Degree symbol superscript shouldn't double-superscript when rendered as Unicode °.
    if (/^\^\{\s*\\circ\s*\}$/.test(cleaned) || cleaned === "^\\circ") {
      return "°";
    }
    return renderFallbackInner(cleaned, false);
  }

  let katexLoading = false;
  let katexCssReady = false;
  let katexJsReady = false;

  function isKatexReady() {
    if (typeof window === "undefined") return false;
    return Boolean(window.katex && (katexCssReady || !katexLoading));
  }

  function renderKatexString(tex) {
    try {
      return window.katex.renderToString(tex, {
        throwOnError: false,
        strict: false,
        trust: false,
        output: "htmlAndMathml",
        macros: { ...KATEX_MACROS },
      });
    } catch {
      return renderTexFallback(tex);
    }
  }

  function upgrade(root) {
    if (typeof document === "undefined" || !isKatexReady()) return;
    const scope = root && root.querySelectorAll ? root : document;
    const nodes = scope.querySelectorAll("span.atlas-math[data-tex]");
    for (const el of nodes) {
      const tex = el.getAttribute("data-tex");
      el.removeAttribute("data-tex");
      if (tex) el.innerHTML = renderKatexString(tex);
    }
  }

  function ensureKatex() {
    if (typeof document === "undefined" || typeof window === "undefined") return;
    if (window.katex && katexCssReady) return;
    if (katexLoading) return;
    katexLoading = true;

    const finish = () => {
      if (katexCssReady && katexJsReady) upgrade(document);
    };

    const existingCss = document.querySelector('link[data-atlas-katex="css"]');
    if (existingCss) {
      katexCssReady = true;
    } else {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = KATEX_CSS;
      link.dataset.atlasKatex = "css";
      link.onload = () => {
        katexCssReady = true;
        finish();
      };
      link.onerror = () => {
        // Keep fallback active if CDN stylesheet fails.
        katexLoading = false;
      };
      document.head.appendChild(link);
    }

    if (window.katex) {
      katexJsReady = true;
      finish();
      return;
    }

    const script = document.createElement("script");
    script.async = true;
    script.src = KATEX_JS;
    script.dataset.atlasKatex = "js";
    script.onload = () => {
      katexJsReady = true;
      finish();
    };
    script.onerror = () => {
      katexLoading = false;
    };
    document.head.appendChild(script);
  }

  function renderMathSpan(entry) {
    const tex = normalizeTex(entry.tex, entry.truncated);
    if (!tex) return "";
    ensureKatex();
    if (isKatexReady()) {
      return `<span class="atlas-math" translate="no">${renderKatexString(tex)}</span>`;
    }
    return `<span class="atlas-math" data-tex="${escapeHtml(tex)}" translate="no">${renderTexFallback(tex)}</span>`;
  }

  function extractMathSegments(s) {
    const tokens = [];
    const pushMath = (tex, suffix = "", truncated = false) => {
      const idx = tokens.length;
      tokens.push({ tex, truncated });
      return `\uE000M${idx}\uE001${suffix}`;
    };

    // 1. \( ... \) and \[ ... \]
    s = s.replace(/\\\(([\s\S]+?)\\\)/g, (_, body) => pushMath(body));
    s = s.replace(/\\\[([\s\S]+?)\\\]/g, (_, body) => pushMath(body));

    // 2. $ ... $ inline math (with currency & prose protection)
    if (s.includes("$")) {
      let out = "";
      let i = 0;
      while (i < s.length) {
        const ch = s[i];
        if (ch === "\\" && s[i + 1] === "$") {
          out += "$";
          i += 2;
          continue;
        }
        if (ch !== "$") {
          out += ch;
          i++;
          continue;
        }
        // Find next unescaped '$' on the same line.
        let j = i + 1;
        let found = -1;
        while (j < s.length) {
          if (s[j] === "\\" && j + 1 < s.length) {
            j += 2;
            continue;
          }
          if (s[j] === "\n") break;
          if (s[j] === "$") {
            found = j;
            break;
          }
          j++;
        }
        if (found > i + 1) {
          const body = s.slice(i + 1, found);
          const nextChar = s[found + 1] || "";
          if (looksLikeMath(body, nextChar)) {
            out += pushMath(body);
            i = found + 1;
            continue;
          }
        } else if (found === -1) {
          // Handle truncated math at the end of 120-char excerpts (e.g. coauthor tooltips).
          const rest = s.slice(i + 1);
          if (rest.length > 0 && rest.length <= 40 && /[\\^_{}]/.test(rest)) {
            out += pushMath(rest, "…", true);
            i = s.length;
            continue;
          }
        }
        out += "$";
        i++;
      }
      s = out;
    }

    // 3. Bare LaTeX symbol commands outside delimiters (e.g. "Modified A \ast Method").
    if (s.includes("\\")) {
      s = s.replace(/\\(ast|infty|times|circ|pm|leq|geq|neq|alpha|beta|gamma|delta|epsilon|varepsilon|eta|theta|lambda|mu|pi|rho|sigma|phi|omega)\b/g, (full, cmd) =>
        pushMath("\\" + cmd),
      );
    }

    return { text: s, tokens };
  }

  function sanitizeAllowedHtml(s) {
    const stack = [];
    let out = "";
    let last = 0;
    const tagRe = /<(\/?)([a-zA-Z][a-zA-Z0-9:-]*)(?:\s[^<>]*)?\/?>/g;
    let m;
    while ((m = tagRe.exec(s))) {
      if (m.index > last) out += escapeHtml(s.slice(last, m.index));
      const closing = m[1] === "/";
      const tag = m[2].toLowerCase();
      if (ALLOWED_TAGS.has(tag)) {
        if (!closing) {
          stack.push(tag);
          out += `<${tag}>`;
        } else {
          const idx = stack.lastIndexOf(tag);
          if (idx !== -1) {
            while (stack.length > idx) {
              out += `</${stack.pop()}>`;
            }
          }
        }
      } else {
        out += escapeHtml(m[0]);
      }
      last = tagRe.lastIndex;
    }
    if (last < s.length) out += escapeHtml(s.slice(last));
    while (stack.length) out += `</${stack.pop()}>`;
    return out;
  }

  function format(raw) {
    if (raw == null || raw === "") return "";
    const str = String(raw);
    if (!/[$\\<&]/.test(str)) return escapeHtml(str);

    const normalized = normalizeSource(str);
    const { text, tokens } = extractMathSegments(normalized);
    let html = sanitizeAllowedHtml(text);

    if (tokens.length) {
      html = html.replace(/\uE000M(\d+)\uE001/g, (_, idx) =>
        renderMathSpan(tokens[Number(idx)]),
      );
    }
    return html;
  }

  function plain(raw) {
    if (raw == null || raw === "") return "";
    const str = String(raw);
    if (!/[$\\<&]/.test(str)) return str;
    const normalized = normalizeSource(str);
    const { text, tokens } = extractMathSegments(normalized);
    let out = text.replace(/<\/?[a-zA-Z][a-zA-Z0-9:-]*(?:\s[^<>]*)?\/?>/g, "");
    if (tokens.length) {
      out = out.replace(/\uE000M(\d+)\uE001/g, (_, idx) => {
        const entry = tokens[Number(idx)];
        const tex = normalizeTex(entry.tex, entry.truncated);
        return renderTexFallback(tex).replace(/<[^>]+>/g, "");
      });
    }
    return out.replace(/\s+/g, " ").trim();
  }

  function enhanceDatasetTables() {
    if (typeof document === "undefined") return;
    for (const id of ["sheet-top_cited_100", "sheet-papers"]) {
      const sec = document.getElementById(id);
      if (!sec) continue;
      const headers = Array.from(sec.querySelectorAll("thead th")).map((th) =>
        th.textContent.trim().toLowerCase(),
      );
      const idxs = headers
        .map((h, i) => (h === "title" || h === "abstract" ? i : -1))
        .filter((i) => i >= 0);
      if (!idxs.length) continue;
      for (const tr of sec.querySelectorAll("tbody tr")) {
        const tds = tr.children;
        for (const i of idxs) {
          const td = tds[i];
          if (!td || td.querySelector(".null")) continue;
          const raw = td.textContent;
          if (/[$\\<&]/.test(raw)) td.innerHTML = format(raw);
        }
      }
    }
  }

  return {
    format,
    plain,
    upgrade,
    ensureKatex,
    enhanceDatasetTables,
    _normalizeSource: normalizeSource,
    _normalizeTex: normalizeTex,
  };
});
