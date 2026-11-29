/* Páginas internacionais: preços da região, seletor e formulário de orçamento.
   Depende de config.js (webhookUrl, email) e regions.js (preços e textos). */
document.addEventListener("DOMContentLoaded", function () {
  var cfg = window.ROMANNO_CONFIG || {};
  var key = document.documentElement.getAttribute("data-region");
  var R = (window.ROMANNO_REGIONS || {})[key];
  if (!R) return;

  // preços vindos de regions.js
  document.querySelectorAll("[data-price]").forEach(function (el) {
    var v = R.prices[el.getAttribute("data-price")];
    if (v) el.textContent = v;
  });

  // fecha o seletor de região ao clicar fora ou com Esc
  var region = document.querySelector(".region");
  if (region) {
    document.addEventListener("click", function (e) { if (!region.contains(e.target)) region.open = false; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && region.open) { region.open = false; region.querySelector("summary").focus(); } });
  }

  // formulário
  var form = document.getElementById("quoteForm");
  if (!form) return;
  var T = R.form;
  var status = document.getElementById("formStatus");
  var btn = form.querySelector('button[type="submit"]');
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var URLISH = /^(https?:\/\/)?[^\s\/]+\.[^\s]{2,}$/i;

  function fieldOf(el) { return el.closest(".field"); }
  function setError(el, msg) {
    var f = fieldOf(el), m = f.querySelector(".msg");
    f.classList.toggle("invalid", !!msg);
    if (m) m.textContent = msg || "";
    el.setAttribute("aria-invalid", msg ? "true" : "false");
  }
  function check(el) {
    var v = el.value.trim(), msg = "";
    if (el.required && !v) msg = T.required;
    else if (v && el.type === "email" && !EMAIL.test(v)) msg = T.email;
    else if (v && el.name === "website" && !URLISH.test(v)) msg = T.url;
    setError(el, msg);
    return !msg;
  }
  var inputs = form.querySelectorAll("input:not([name=_hp]):not([type=checkbox]), textarea");
  inputs.forEach(function (el) {
    el.addEventListener("blur", function () { if (el.value.trim()) check(el); });
    el.addEventListener("input", function () { if (fieldOf(el).classList.contains("invalid")) check(el); });
  });

  function reference() {
    var d = new Date(), p = function (n) { return String(n).padStart(2, "0"); };
    return "RMN-" + R.code + "-" + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  }
  function setStatus(msg, bad) { status.textContent = msg; status.className = "form-status" + (bad ? " bad" : ""); }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    setStatus("");
    var ok = true, first = null;
    inputs.forEach(function (el) { if (!check(el)) { ok = false; first = first || el; } });
    if (!ok) { setStatus(T.fixErrors, true); first.focus(); return; }
    if (form._hp.value) return; // robô

    var v = function (n) { return form[n].value.trim(); };
    var ref = reference();
    var site = v("website");
    // Página de limpeza: oferta fixa no data-offer do form. Site geral: serviços marcados pelo visitante.
    var marcados = [].map.call(form.querySelectorAll('input[name="services"]:checked'), function (c) { return c.value; });
    var servicos = form.dataset.offer ? [form.dataset.offer] : (marcados.length ? marcados : ["Not sure yet"]);
    // Mesmo formato do orçamento em português (assets/js/orcamento.js), mais os campos da região.
    var data = {
      protocolo: ref,
      enviado_em: new Date().toISOString(),
      regiao: R.code,
      idioma: R.locale,
      servicos: servicos,
      ja_tem: site ? ["Website: " + site] : [],
      descricao: v("project") + "\n\n" + (R.code === "US" ? "City and state: " : "Town or city: ") + v("city") + (site ? "\nCurrent website: " + site : ""),
      prazo: "",
      referencia: site,
      investimento: "",
      nome: v("name"),
      empresa: v("company"),
      email: v("email"),
      cidade: v("city"),
      site_atual: site,
      whatsapp: "",
      contato_pref: "E-mail",
      origem: location.href
    };

    if (!cfg.webhookUrl) { setStatus(T.failed + (cfg.email || ""), true); return; }
    btn.disabled = true; btn.textContent = T.sending;
    fetch(cfg.webhookUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        var done = document.getElementById("formDone");
        done.querySelector("h3").textContent = T.doneTitle;
        done.querySelector("p").textContent = T.doneText + ref + ".";
        form.hidden = true; done.hidden = false; done.focus();
      })
      .catch(function () {
        btn.disabled = false; btn.textContent = T.send;
        setStatus(T.failed + (cfg.email || "") + ".", true);
      });
  });
});
