/* PetPro · Leitor de pedidos
   Transforma o que o cliente mandou (PDF, planilha, foto, áudio, texto do WhatsApp ou ditado)
   em itens do catálogo do app. Usado pelo app de gestão e pelo app dos clientes.
   Tudo roda no próprio aparelho: nada é enviado para fora, sem custo por uso.
   - PDF e planilha: bibliotecas em /lib (pdf.js e SheetJS)
   - Foto: Tesseract (OCR em português, baixado na primeira vez)
   - Áudio: Whisper (transcrição em português, baixado na primeira vez, ~80 MB)
   - Ditado: reconhecimento de voz do navegador (Chrome / Android) */
(function () {
  "use strict";
  const N = s => String(s ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const STOP = new Set("de da do das dos com c p para e em a o as os um uma sem por no na ao cada tipo linha cor".split(" "));
  const UNW = /^(un|und|unid|unids|unidade|unidades|pc|pcs|peca|pecas)$/;
  const PKW = /^(cx|cxs|caixa|caixas|pct|pcts|pacote|pacotes|fardo|fardos|fd|display|displays|kit|kits|jogo|jogos|master)$/;
  const MED = /(\d+(?:[.,]\d+)?)\s*(kg|kgs|quilos?|g|gr|gramas?|ml|l|lt|lts|litros?|cm|mm|m)\b/g;
  const MEDU = { kgs: "kg", quilo: "kg", quilos: "kg", gr: "g", grama: "g", gramas: "g", lt: "l", lts: "l", litro: "l", litros: "l" };

  /* ---------- números por extenso (ditado / áudio) ---------- */
  const NUMW = { zero: 0, um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, treze: 13, quatorze: 14, catorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19, vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, sessenta: 60, setenta: 70, oitenta: 80, noventa: 90, cem: 100, cento: 100, duzentos: 200, duzentas: 200, trezentos: 300, trezentas: 300, quatrocentos: 400, quatrocentas: 400, quinhentos: 500, quinhentas: 500, seiscentos: 600, seiscentas: 600, setecentos: 700, setecentas: 700, oitocentos: 800, oitocentas: 800, novecentos: 900, novecentas: 900 };
  function extenso(t) {
    t = t.replace(/\bmeia\s+duzia\b/g, "6").replace(/\b(uma|1)\s+duzia\b/g, "12").replace(/\b(\d+)\s+duzias?\b/g, (m, n) => String(n * 12));
    const w = t.split(/(\s+)/), out = [];
    let tot = 0, cur = 0, on = false, pend = [];
    const flush = () => { if (on) out.push(String(tot + cur)); else out.push(...pend); tot = cur = 0; on = false; pend = [] };
    for (let i = 0; i < w.length; i++) {
      const x = w[i];
      if (/^\s+$/.test(x)) { (on ? pend : out).push(x); continue }
      if (x in NUMW) { if (on && pend.length && !pend.some(p => p.trim() === "e")) { flush(); out.push(" ") } cur += NUMW[x]; on = true; pend = []; continue }
      if (x === "mil") { tot += (cur || 1) * 1000; cur = 0; on = true; pend = []; continue }
      if (x === "e" && on) { pend.push(x); continue }
      if (on) { const sp = pend.filter(p => p.trim() !== "e"); const hadE = pend.some(p => p.trim() === "e"); out.push(String(tot + cur)); if (hadE) out.push(" e "); else out.push(...sp.length ? sp : [" "]); tot = cur = 0; on = false; pend = [] }
      out.push(x);
    }
    if (on) out.push(String(tot + cur)); else out.push(...pend);
    return out.join("");
  }

  /* ---------- normalização ---------- */
  function normTxt(t) {
    return N(t).replace(/(\d)(kg|ml|cm|un)(\d)/g, "$1$2 $3").replace(MED, (m, n, u) => n.replace(",", ".") + (MEDU[u] || u))
      .replace(/(\d+)\s*x\s*(\d+)(?:\s*(?:cm|mm)\b)?/g, "$1x$2")
      .replace(/\b(de|com|c\/)\s+(\d+)\s*(un|und|unid|unidades?)\b/g, "$1 $2un")
      .replace(/\((\d+)\s*(un|und|unid|unidades?)\)/g, "($1un)")
      .replace(/\b(?:numero|num|nro|n[ºo°]?)\s*\.?\s*(\d{1,2})\b/g, "n$1").replace(/n[º°]\s*(\d)/g, "n$1").replace(/[º°]/g, "");
  }
  function toks(t) {
    return normTxt(t).split(/[^a-z0-9.x]+/).map(x => x.replace(/^\.+|\.+$/g, "")).filter(x => x && (x.length > 1 || /\d/.test(x)) && !STOP.has(x));
  }
  const sing = w => w.length > 4 && /s$/.test(w) && !/ss$/.test(w) ? w.slice(0, -1) : w;

  /* ---------- índice do catálogo ---------- */
  let IDX = null, IDXsrc = null;
  function indexar(PROD) {
    if (IDXsrc === PROD) return IDX;
    const byId = new Map();
    PROD.forEach(p => {
      const id = p.i + "|" + p.c + "|" + N(p.n);
      if (!byId.has(id)) byId.set(id, { i: p.i, c: String(p.c || ""), n: p.n, e: p.e, vars: [], tk: null });
      byId.get(id).vars.push(p);
    });
    const L = [...byId.values()];
    L.forEach(x => { x.tk = [...new Set(toks(x.n).map(sing))]; x.te = /^(unidade|pacote|caixa)/i.test(x.e || "") ? [] : [...new Set(toks(x.e).map(sing))].filter(t => !x.tk.includes(t)); x.cn = N(x.c).replace(/[^a-z0-9]/g, "") });
    const df = new Map(); L.forEach(x => x.tk.forEach(t => df.set(t, (df.get(t) || 0) + 1)));
    const NL = L.length; L.forEach(x => { x.w = x.tk.map(t => Math.log(1 + NL / df.get(t))); x.wt = x.w.reduce((a, b) => a + b, 0) });
    const byCode = new Map();
    L.forEach(x => { if (x.cn.length >= 3) { if (!byCode.has(x.cn)) byCode.set(x.cn, []); byCode.get(x.cn).push(x) } });
    IDX = { L, byCode }; IDXsrc = PROD; return IDX;
  }

  function scoreNome(x, set) {
    if (!x.tk.length) return { s: 0, m: 0 };
    let m = 0, wm = 0;
    x.tk.forEach((t, k) => { if (set.has(t) || (SIN[t] && SIN[t].some(z => set.has(z)))) { m++; wm += x.w[k] } });
    let s = wm / x.wt;
    // embalagem (700 ml, 5 l…) só ajuda a desempatar
    x.te.forEach(t => { if (set.has(t)) s += 0.04; else if (/\d/.test(t) && [...set].some(z => /^\d+(\.\d+)?(ml|l|kg|g)$/.test(z))) s -= 0.06 });
    return { s, m };
  }
  const FILL = new Set("quero queria preciso precisamos manda mande mandar pode me oi ola bom boa dia tarde noite tudo bem favor pfv vou gostaria ai tambem tb mais pra pro pelo pela seu sua nosso nossa esse essa isso aqui ok obrigado obrigada att segue pedido orcamento item itens".split(" "));
  const SIN = { granulado: ["areia"], areia: ["granulado"], higienico: ["higienica"], cristai: ["silica"], sanitario: ["banheiro", "caixinha"], comedouro: ["pote", "tigela"], bebedouro: ["pote"], transporte: ["transportadora"] };

  /* ---------- quantidade numa linha ---------- */
  function nums(line) {
    const out = [], re = /(^|[\s;:|(])(\d{1,6})(?=$|[\s;:|)])/g; let m;
    while ((m = re.exec(line))) {
      const st = m.index + m[1].length, en = st + m[2].length, after = line.slice(en).trimStart(), before = line.slice(0, st).trimEnd();
      if (/^[%,.]\d/.test(line.slice(en)) || /^%/.test(after) || /[.,]$/.test(before) || /r\$$/.test(before)) continue;
      const nx = (after.split(/\s+/)[0] || "").replace(/[^a-z]/g, "");
      out.push({ v: +m[2], st, en, unit: UNW.test(nx) ? "un" : PKW.test(nx) ? "pk" : "" });
    }
    return out;
  }
  const decs = line => (line.match(/\d{1,3}(?:\.\d{3})*,\d{2,4}|\d+\.\d{2,4}(?!\d)/g) || []).map(x => /,/.test(x) ? +x.replace(/\./g, "").replace(",", ".") : +x);

  function qtdLinha(line, x, codePos) {
    let ns = nums(line).filter(n => !(codePos && n.st >= codePos[0] && n.en <= codePos[1]));
    const nomeNums = new Set((x.tk || []).filter(t => /^\d+$/.test(t)).map(Number));
    // números que fazem parte do nome do produto (700 ml, nº 1…) saem, se houver outro número
    const fora = ns.filter(n => !nomeNums.has(n.v));
    if (fora.length) ns = fora;
    if (!ns.length) return null;
    let pick;
    if (codePos) {
      const dep = ns.filter(n => n.st >= codePos[1]), ant = ns.filter(n => n.en <= codePos[0]);
      pick = dep[0] || ant[ant.length - 1];
      // ERP: "volumes  quantidade" -> 2 números seguidos onde o 2º = 1º × unidades do pacote
      const u = x.vars[0].u || 1;
      // pedido de ERP: "volumes  quantidade(em unidades)" -> quantidade ÷ unidades do pacote
      if (dep.length >= 2 && dep[1].v >= dep[0].v && !dep[0].unit && (u === 1 ? dep[1].v === dep[0].v : dep[1].v % u === 0)) pick = { ...dep[1], v: u > 1 ? dep[1].v / u : dep[1].v, unit: "pk" };
    } else {
      const comUn = ns.find(n => n.unit);
      pick = comUn || ns[0];
    }
    return pick;
  }

  /* ---------- interpretação ---------- */
  /* entrada: {texto, rows} · saída: {itens:[{x, q, unid, conf, linha, nota, precoDoc}], soltos:[linha], cnpjs:[] } */
  function interpretar(src, PROD, opt = {}) {
    const ix = indexar(PROD), itens = [], soltos = [];
    const texto = String(src.texto || "");
    const cnpjs = [...new Set((texto.match(/\b\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}\b/g) || []).map(c => c.replace(/\D/g, "")))];
    const restrIn = opt.inds && opt.inds.length ? new Set(opt.inds) : null;
    const cand = x => !restrIn || restrIn.has(x.i);

    const add = (x, q, unid, linha, conf, nota, precos, alt) => {
      const u = x.vars[0].u || 1; let qq = q, nt = nota || "";
      if (unid === "un" && u > 1) { qq = Math.ceil(q / u); if (q % u) { conf = "conferir"; nt = (nt ? nt + " · " : "") + `${q} un. arredondado para ${qq} ${/^pacote/.test(x.e) ? "pct" : "cx"} de ${u}` } }
      itens.push({ x, q: Math.max(1, qq), conf, linha, nota: nt, precos, alt: alt || [] });
    };

    // planilha com colunas reconhecidas
    (src.rows || []).forEach(r => {
      const cn = N(r.cod || "").replace(/[^a-z0-9]/g, "");
      let x = null;
      if (cn && ix.byCode.has(cn)) { const L = ix.byCode.get(cn).filter(cand); x = L.length === 1 ? L[0] : L.length ? melhorNome(L, r.nome) : null }
      if (!x && r.nome) { const b = porNome(ix, toks(r.nome), cand); if (b) x = b.x }
      const q = Math.round(+r.q || 0);
      if (x && q > 0) add(x, q, r.unid || "", [r.cod, r.nome, r.q].filter(Boolean).join(" · "), x.cn === cn ? "ok" : "conferir", "", r.preco ? [r.preco] : []);
      else if (q > 0) soltos.push([r.cod, r.nome, "qtd " + r.q].filter(Boolean).join(" · "));
    });

    // texto livre (PDF, foto, áudio, WhatsApp, ditado)
    if (texto.trim()) {
      let t = extenso(N(texto));
      const SKIP = /cnpj|cnae|\bcep\b|fone|telefone|celular|e-?mail|endereco|bairro|municipio|cidade|estado:|vencimento|parcela|subtotal|valor total|total pedido|frete|pagamento|inscri|emissao|vendedor|cubagem|peso|volumes|razao social|nome fantasia|atividade|natureza juridica|situacao cadastral|\d{2}\.\d{2}-\d-\d{2}/;
      const linhas = t.split(/\n|;|,\s+(?=\d+\s)|\s+e\s+(?=\d+\s)|\s+mais\s+(?=\d+\s)/).map(s => normTxt(s).replace(/\s+/g, " ").trim()).filter(Boolean);
      const porCod = [], resto = [];
      for (const ln of linhas) {
        if (ln.length < 3 || SKIP.test(ln)) continue;
        const set = new Set(toks(ln).map(sing));
        // 1) código do produto na linha
        let hit = null, pos = 0;
        for (const w of ln.split(/[\s|;:()]+/)) {
          const at = ln.indexOf(w, pos); pos = at + w.length;
          const ww = w.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "");
          if (/[^a-z0-9]/.test(ww)) continue; // 206-2, 12.628 etc. não são códigos
          const cn = ww;
          if (cn.length < 3 || !ix.byCode.has(cn)) continue;
          const L = ix.byCode.get(cn).filter(cand); if (!L.length) continue;
          const sc = L.map(x => ({ x, ...scoreNome(x, set) })).sort((a, b) => b.s - a.s);
          // código curto (3 dígitos, ex.: 111) só vale com o nome parecido
          if (cn.length < 4 && sc[0].s < 0.34) continue;
          hit = { x: sc[0].x, pos: [at, at + w.length] }; break;
        }
        if (hit) porCod.push({ ln, hit }); else resto.push({ ln, set });
      }
      porCod.forEach(({ ln, hit }) => {
        const qn = qtdLinha(ln, hit.x, hit.pos);
        add(hit.x, qn ? qn.v : 1, qn ? qn.unit : "", ln, qn ? "ok" : "conferir", qn ? "" : "quantidade não encontrada, coloquei 1", decs(ln));
      });
      // documento com códigos (pedido/orçamento de sistema): as outras linhas são continuação do nome, não itens novos
      const docComCodigo = porCod.length >= 2;
      const indsDoc = new Set(porCod.map(h => h.hit.x.i));
      resto.forEach(({ ln, set }) => {
        const b = docComCodigo ? null : porNome(ix, [...set], cand);
        const qn = b && qtdLinha(ln, b.x, null);
        if (b && qn) {
          add(b.x, qn.v, qn.unit, ln, b.amb || b.s < 0.75 ? "conferir" : "ok", b.amb ? "tem outro produto com nome parecido: confira" : "", decs(ln), b.alt);
        } else if (!docComCodigo && /\d/.test(ln) && /[a-z]{3}/.test(ln) && ln.length < 160 && !/pedido|orcamento|pagina|folha|^r\$|cliente|condicao|data/.test(ln)) soltos.push(ln);
      });
    }
    // junta repetidos
    const m = new Map();
    itens.forEach(it => { const k = it.x.i + "|" + it.x.c + "|" + it.x.n; if (m.has(k)) { const o = m.get(k); o.q += it.q; o.linha += " / " + it.linha } else m.set(k, it) });
    return { itens: [...m.values()], soltos: soltos.slice(0, 40), cnpjs };
  }
  function melhorNome(L, nome) { if (!nome) return L[0]; const set = new Set(toks(nome).map(sing)); return L.map(x => ({ x, s: scoreNome(x, set).s })).sort((a, b) => b.s - a.s)[0].x }
  function porNome(ix, tk, cand) {
    const set = new Set(tk.map(sing)); if (set.size < 1) return null;
    const R = [];
    for (const x of ix.L) {
      if (!cand(x)) continue;
      let { s, m } = scoreNome(x, set);
      if (!m) continue;
      // a linha inteira é explicada pelo nome do produto (ex.: "50 purple moon")
      const lw = [...set].filter(t => !/^\d+$/.test(t) && !FILL.has(t) && !PKW.test(t) && !UNW.test(t));
      const cov = lw.length ? lw.filter(t => x.tk.includes(t) || x.te.includes(t)).length / lw.length : 0;
      if (cov >= 0.99 && m >= 2 && s >= 0.25) s = Math.max(s, 0.55);
      if (s < 0.4) continue;
      // precisa de palavras "fortes" (raras no catálogo): 1 forte com nota ≥ 0,5 ou 2 fortes com nota ≥ 0,4
      const fortes = x.tk.filter((t, k) => set.has(t) && x.w[k] > 3 && !/^\d/.test(t)).length;
      if (!fortes && m < 2) continue;
      if (s < 0.5 && fortes < 2) continue;
      const soTerc = x.vars.every(v => /^(terc|mp|tap|full|sem)$/.test(v.t));
      R.push({ x, s, sc: s + cov * 0.25 + Math.min(m, 6) * 0.01 - (soTerc ? 0.15 : 0) });
    }
    if (!R.length) return null;
    R.sort((a, b) => b.sc - a.sc);
    const best = R[0], second = R[1];
    if (second && best.sc - second.sc < 0.03) best.amb = true;
    best.alt = R.slice(1, 6).filter(r => best.sc - r.sc < 0.25).map(r => r.x);
    return best;
  }

  /* ---------- tabela de preço: escolhe a variante cujo preço bate com o documento ---------- */
  function tabelaPeloPreco(it) {
    if (!it.precos || !it.precos.length || it.x.vars.length < 2) return null;
    let best = null;
    for (const v of it.x.vars) {
      const ps = [v.p, v.p * (v.u || 1), ...(v.pt || [])];
      for (const a of it.precos) for (const b of ps) { const d = Math.abs(a - b) / b; if (d < 0.06 && (!best || d < best.d)) best = { t: v.t, d } }
    }
    return best && best.t;
  }

  /* ---------- leitura de arquivos ---------- */
  const BASE = (document.currentScript && document.currentScript.src || location.href).replace(/[^/]*$/, "");
  const carregar = src => new Promise((ok, err) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => err(new Error("Não consegui carregar " + src)); document.head.appendChild(s) });
  let pdfOk = null, xlsOk = null, ocrOk = null, asr = null;

  async function lerPDF(file, prog) {
    if (!pdfOk) pdfOk = carregar(BASE + "lib/pdf.min.js").then(() => { pdfjsLib.GlobalWorkerOptions.workerSrc = BASE + "lib/pdf.worker.min.js" });
    await pdfOk; prog && prog("Lendo o PDF…");
    const doc = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
    const out = [];
    for (let pg = 1; pg <= Math.min(doc.numPages, 30); pg++) {
      const c = await (await doc.getPage(pg)).getTextContent(), rows = [];
      for (const it of c.items) {
        if (!it.str.trim()) continue;
        const y = it.transform[5], x = it.transform[4];
        let r = rows.find(r => Math.abs(r.y - y) < 3); if (!r) rows.push(r = { y, it: [] });
        r.it.push({ x, s: it.str });
      }
      rows.sort((a, b) => b.y - a.y).forEach(r => out.push(r.it.sort((a, b) => a.x - b.x).map(i => i.s).join("  ")));
    }
    const texto = out.join("\n");
    if (texto.replace(/\s/g, "").length < 30) { prog && prog("PDF escaneado: lendo como imagem…"); return lerPDFimg(doc, prog) }
    return { texto };
  }
  async function lerPDFimg(doc, prog) {
    let txt = "";
    for (let pg = 1; pg <= Math.min(doc.numPages, 5); pg++) {
      const page = await doc.getPage(pg), vp = page.getViewport({ scale: 2 }), cv = document.createElement("canvas");
      cv.width = vp.width; cv.height = vp.height; await page.render({ canvasContext: cv.getContext("2d"), viewport: vp }).promise;
      txt += (await ocr(cv, prog)) + "\n";
    }
    return { texto: txt };
  }
  async function lerPlanilha(file, prog) {
    if (!xlsOk) xlsOk = carregar(BASE + "lib/xlsx.full.min.js");
    await xlsOk; prog && prog("Lendo a planilha…");
    const wb = XLSX.read(await file.arrayBuffer(), { type: "array" }), rows = [], linhas = [];
    for (const nm of wb.SheetNames) {
      const A = XLSX.utils.sheet_to_json(wb.Sheets[nm], { header: 1, raw: true, defval: "" });
      let H = null;
      for (let r = 0; r < A.length; r++) {
        const row = A[r].map(v => String(v ?? "").trim());
        if (!row.some(Boolean)) continue;
        const hn = row.map(N);
        const ic = hn.findIndex(h => /^(cod|codigo|cód|sku|ref|referencia|ean)\b|^c[oó]d\.?$/.test(h) || h === "sku");
        const iq = hn.findIndex(h => /^(qtd|qtde|quant|quantidade)/.test(h) && !/caixa|cx|embal|por |master|pacote/.test(h));
        const iq2 = hn.findIndex(h => /qtd\.? *pedida|quantidade pedida|pedido/.test(h) && !/caixa/.test(h));
        if ((ic >= 0 || hn.some(h => /produto|descri/.test(h))) && (iq >= 0 || iq2 >= 0)) {
          H = { ic, iq: iq2 >= 0 ? iq2 : iq, in: hn.findIndex(h => /produto|descri|nome/.test(h)), iu: hn.findIndex(h => /^(un|unid|unidade)/.test(h) && !/qtd|por/.test(h)), ip: hn.findIndex(h => /preco|valor unit|unitario/.test(h)), icx: hn.findIndex(h => /(qtd|quant).*(caixa|cx|pacote|embal|master)|por caixa|^embalagem$/.test(h)) };
          continue;
        }
        if (H) {
          const q = parseFloat(String(row[H.iq]).replace(",", "."));
          const cx = H.icx >= 0 ? parseFloat(String(row[H.icx]).replace(",", ".")) || 0 : 0;
          const cod = H.ic >= 0 ? row[H.ic] : "", nome = H.in >= 0 ? row[H.in] : "";
          // quantidade pedida em caixas × unidades por caixa = unidades
          if (q > 0 && (cod || nome)) rows.push({ cod, nome, q: cx > 1 ? q * cx : q, unid: cx > 1 || (H.iu >= 0 && UNW.test(N(row[H.iu]))) ? "un" : "", preco: H.ip >= 0 ? parseFloat(row[H.ip]) : 0 });
        } else linhas.push(row.filter(Boolean).join("  "));
      }
    }
    return { texto: rows.length ? "" : linhas.join("\n"), rows };
  }
  async function ocr(img, prog) {
    if (!ocrOk) ocrOk = carregar("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");
    await ocrOk; prog && prog("Lendo a foto (na 1ª vez baixa o leitor, pode levar 1 minuto)…");
    const r = await Tesseract.recognize(img, "por", { logger: m => m.status === "recognizing text" && prog && prog("Lendo a foto… " + Math.round(m.progress * 100) + "%") });
    return r.data.text;
  }
  async function lerAudio(file, prog) {
    prog && prog("Preparando a transcrição (na 1ª vez baixa ~80 MB)…");
    if (!asr) {
      const T = await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1");
      asr = await T.pipeline("automatic-speech-recognition", "Xenova/whisper-base", { dtype: "q8", progress_callback: p => p.status === "progress" && prog && prog("Baixando transcritor… " + Math.round(p.progress || 0) + "%") });
    }
    prog && prog("Ouvindo o áudio…");
    const ctx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 16000 });
    const buf = await ctx.decodeAudioData(await file.arrayBuffer());
    const r = await asr(buf.getChannelData(0), { language: "portuguese", task: "transcribe", chunk_length_s: 30, stride_length_s: 5 });
    return { texto: r.text };
  }

  async function textoDeArquivo(file, prog) {
    const n = N(file.name), ty = file.type || "";
    if (/\.pdf$/.test(n) || ty === "application/pdf") return lerPDF(file, prog);
    if (/\.(xlsx|xlsm|xls|xlsb|ods|csv)$/.test(n)) return lerPlanilha(file, prog);
    if (/^image\//.test(ty) || /\.(jpe?g|png|webp|bmp)$/.test(n)) return { texto: await ocr(file, prog) };
    if (/^audio\//.test(ty) || /\.(opus|ogg|oga|mp3|m4a|wav|aac|webm|amr)$/.test(n)) return lerAudio(file, prog);
    if (/^text\//.test(ty) || /\.(txt|md)$/.test(n)) return { texto: await file.text() };
    throw new Error("Formato não reconhecido: " + file.name);
  }

  /* ---------- ditado por voz ---------- */
  function ditar(onTexto, onFim) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Este navegador não tem ditado por voz. Use o Chrome (computador ou Android), ou grave um áudio e envie como arquivo."); return null }
    const r = new SR(); r.lang = "pt-BR"; r.continuous = true; r.interimResults = true;
    let fin = "";
    r.onresult = e => { let tmp = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) fin += t + "\n"; else tmp += t } onTexto(fin, tmp) };
    r.onend = () => onFim && onFim(fin);
    r.onerror = e => { if (e.error === "not-allowed") alert("Libere o microfone para o app nas configurações do navegador.") };
    r.start(); return r;
  }

  window.LeitorPedido = { interpretar, textoDeArquivo, ditar, tabelaPeloPreco, norm: N, toks, _extenso: extenso };
})();
