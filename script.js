(() => {
  "use strict";

  document.documentElement.classList.add("js");

  /* Menu mobile */
  const burger = document.querySelector(".burger");
  const menu = document.getElementById("menu");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      setMenu(false);
      burger.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (menu.classList.contains("open") && !e.target.closest(".bar")) setMenu(false);
  });

  /* Entrada suave na rolagem */
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  /* Formulário */
  const form = document.getElementById("contato");
  const ok = document.getElementById("ok");
  const rules = {
    nome: (v) => (v.trim().length >= 2 ? "" : "Informe seu nome."),
    tel: (v) => {
      const d = v.replace(/\D/g, "");
      return d.length === 10 || d.length === 11 ? "" : "Informe um telefone com DDD.";
    },
    trat: (v) => (v ? "" : "Escolha um tratamento."),
  };

  const mask = (v) => {
    const d = v.replace(/\D/g, "").slice(0, 11);
    if (d.length <= 2) return d;
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  };
  form.tel.addEventListener("input", () => { form.tel.value = mask(form.tel.value); });

  const check = (name) => {
    const field = form[name];
    const msg = rules[name](field.value);
    field.closest(".field").classList.toggle("bad", !!msg);
    field.setAttribute("aria-invalid", msg ? "true" : "false");
    document.getElementById(`e-${name}`).textContent = msg;
    return !msg;
  };
  Object.keys(rules).forEach((n) => {
    form[n].addEventListener("blur", () => check(n));
    form[n].addEventListener("input", () => { if (form[n].closest(".field").classList.contains("bad")) check(n); });
  });
  form.querySelector('[type="submit"]').disabled = false;
  form.addEventListener("input", () => { ok.hidden = true; });
  form.addEventListener("change", () => { ok.hidden = true; });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const valid = Object.keys(rules).map(check).every(Boolean);
    if (!valid) {
      form.querySelector("[aria-invalid=true]")?.focus();
      return;
    }
    ok.hidden = false;
    ok.textContent = "Validação concluída. Esta demonstração não envia nem salva informações pelo site.";
    ok.focus();
  });
})();
