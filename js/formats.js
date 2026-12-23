// Formats autres que le choix multiple. La réponse de l'utilisateur est un texte
// pour un calcul (num), une liste d'indices pour une remise en ordre (ordre) ou
// une association (assoc), et l'indice de la proposition pour un choix multiple.
const FORMAT_LANGS = ["fr", "en"];
function formatNumber(value, lang) {
  const abs = Math.abs(value);
  if (abs && (abs < 0.001 || abs >= 1e7)) {
    const [m, e] = value.toExponential(2).split("e");
    const power = String(Number(e)).replace("-", "⁻").replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
    return `${formatNumber(Number(m), lang)} × 10${power}`;
  }
  return value.toLocaleString(lang === "en" ? "en-GB" : "fr-FR", { maximumSignificantDigits: 4, useGrouping: abs >= 10000 });
}
// Remplace les {variables} de l'énoncé et du corrigé d'un calcul.
function instantiate(q, vals) {
  const lang = q.uid.slice(0, 2);
  const sol = q.calc(vals);
  const fill = (text) =>
    text.replace(/\{(\w+)\}/g, (_, key) => formatNumber(key === "r" ? sol : vals[key], lang));
  return { ...q, q: fill(q.tpl[0]), e: fill(q.tpl[1]), sol, vals };
}
// Espace insécable devant la ponctuation double et les pourcentages, en français.
function frenchSpaces(value) {
  if (typeof value === "string") return value.replace(/ (?=[%:;?!])/g, "\u00a0");
  return Array.isArray(value) ? value.map(frenchSpaces) : value;
}
// Ajoute les exercices de data/exercices.js à la banque d'une langue.
function addExercises(exercises, lang, bank) {
  const i = FORMAT_LANGS.indexOf(lang);
  for (const { id, tid, lvl, fr, en, unit, jeux, ...common } of exercises) {
    const [q, ...rest] = lang === "fr" ? frenchSpaces(fr) : en;
    let entry = { uid: `${lang}-${String(tid).padStart(2, "0")}-${id}`, ...common, q };
    if (common.type === "num")
      entry = instantiate({ ...entry, unit: Array.isArray(unit) ? unit[i] : unit, jeux, tpl: [q, rest[0]] }, jeux[0]);
    else if (common.type === "ordre") Object.assign(entry, { items: rest[0], e: rest[1] });
    else if (common.type === "assoc") Object.assign(entry, { pairs: rest[0], e: rest[1] });
    else Object.assign(entry, { opts: rest[0], c: rest[1], e: rest[2] });
    bank[tid][lvl].push(entry);
  }
}
if (typeof EXERCICES !== "undefined") addExercises(EXERCICES, "fr", QDB);

function exerciseKind(q) {
  return q.type || (q.fig ? "image" : "qcm");
}
// Tire les valeurs d'un calcul ou mélange les éléments au moment de jouer.
function prepareExercise(q) {
  if (q.type === "num") return instantiate(q, q.jeux[Math.floor(Math.random() * q.jeux.length)]);
  const indexes = (q.items || q.pairs).map((_, i) => i);
  let start;
  do start = shuf(indexes);
  while (q.type === "ordre" && start.every((v, i) => v === i));
  return { ...q, start };
}
// Accepte « 1 234,5 », « 1234.5 », « 1,2e-5 » et « 1,2 × 10^-5 ».
function parseNumber(text) {
  let s = String(text ?? "").trim().replace(/[\s\u00a0\u202f]/g, "").replace(/−/g, "-");
  s = s.replace(/[×x*]10\^?(?=[-+\d])/i, "e");
  // Virgule suivie de trois chiffres et d'un point : séparateur de milliers anglais.
  s = /,\d{3}\./.test(s) ? s.replace(/,/g, "") : s.replace(",", ".");
  return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s) ? Number(s) : NaN;
}
function isAnswered(q, r) {
  if (r == null) return false;
  if (q.type === "num") return String(r).trim() !== "";
  if (q.type === "assoc") return r.some((v) => v != null);
  return true;
}
function isCorrect(q, r) {
  if (!isAnswered(q, r)) return false;
  if (q.type === "num") {
    const value = parseNumber(r);
    return Math.abs(value - q.sol) <= Math.abs(q.sol) * (q.tol || 0.02) + 1e-12;
  }
  if (q.type) return r.every((v, i) => v === i);
  return r === (q.c ?? q.correct ?? 0);
}
function answerText(q, r) {
  if (!isAnswered(q, r)) return "";
  if (q.type === "num") return `${r} ${q.unit}`.trim();
  if (q.type === "ordre") return r.map((i) => q.items[i]).join(" → ");
  if (q.type === "assoc") return q.pairs.map(([left], i) => `${left} : ${q.pairs[r[i]]?.[1] ?? "?"}`).join(" ; ");
  return q.opts[r] || "";
}
function correctText(q) {
  if (q.type === "num") return `${formatNumber(q.sol, q.uid.slice(0, 2))} ${q.unit}`.trim();
  if (q.type === "ordre") return q.items.join(" → ");
  if (q.type === "assoc") return q.pairs.map((p) => p.join(" : ")).join(" ; ");
  return q.opts?.[q.c ?? q.correct] || "?";
}
// Énoncé complet hors du quiz : figure, et éléments à classer ou à associer.
function questionHTML(q) {
  const list = q.type === "ordre" ? [...q.items].sort((a, b) => a.localeCompare(b)) : q.type === "assoc" ? q.pairs.map((p) => p[0]) : [];
  return q.q + figureHTML(q) + (list.length ? `<br><small>${list.join(" · ")}</small>` : "");
}

function renderFormat(q, exam) {
  const en = state.lang === "en";
  const { cur } = state;
  const box = document.getElementById("opts");
  const previous = exam ? cur.answers[cur.idx] : null;
  let value = previous ?? (q.type === "num" ? "" : q.type === "ordre" ? q.start : q.pairs.map(() => null));
  const submit = document.createElement("button");
  submit.id = "format-submit";
  submit.className = "btn-p";
  submit.textContent = en ? "Check my answer" : "Valider ma réponse";
  submit.onclick = () => answer(value);
  // En examen, chaque modification est enregistrée : il n'y a rien à valider.
  const change = (next) => {
    value = next;
    if (exam) {
      if (isAnswered(q, next)) return answer(next);
      cur.answers[cur.idx] = null;
      return renderExamControls();
    }
    submit.disabled = q.type === "num" ? Number.isNaN(parseNumber(next)) : q.type === "assoc" && next.includes(null);
  };
  box.replaceChildren();
  if (q.type === "num") {
    const label = document.createElement("label");
    label.className = "fmt-num";
    const input = document.createElement("input");
    input.id = "format-number";
    input.inputMode = "text";
    input.autocomplete = "off";
    input.value = value;
    input.oninput = () => change(input.value);
    input.onkeydown = (event) => {
      if (event.key !== "Enter" || exam || submit.disabled) return;
      // Le même appui ne doit pas aussi passer à la question suivante.
      event.preventDefault();
      // Désactivé avec le focus, le champ avalerait un second appui immédiat.
      input.blur();
      submit.click();
    };
    const name = document.createElement("span");
    name.textContent = en ? "Your result" : "Votre résultat";
    const unit = document.createElement("span");
    unit.textContent = q.unit;
    label.append(name, input, unit);
    const hint = document.createElement("p");
    hint.className = "fmt-hint";
    const tol = formatNumber((q.tol || 0.02) * 100, state.lang);
    hint.textContent = en ? `Accepted tolerance: ±${tol}%` : `Tolérance acceptée : ± ${tol} %`;
    box.append(label, hint);
  } else if (q.type === "ordre") {
    const list = document.createElement("ol");
    list.className = "fmt-order";
    const draw = (focus) => {
      list.replaceChildren(
        ...value.map((item, i) => {
          const row = document.createElement("li");
          const text = document.createElement("span");
          text.textContent = q.items[item];
          row.append(text);
          for (const [step, icon, fr, english] of [[-1, "↑", "Monter", "Move up"], [1, "↓", "Descendre", "Move down"]]) {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = icon;
            button.setAttribute("aria-label", `${en ? english : fr} : ${q.items[item]}`);
            button.disabled = i + step < 0 || i + step >= value.length;
            button.onclick = () => {
              const next = [...value];
              [next[i], next[i + step]] = [next[i + step], next[i]];
              change(next);
              draw([i + step, step]);
            };
            row.append(button);
          }
          return row;
        }),
      );
      if (!focus) return;
      // Garder le clavier sur l'élément déplacé.
      const buttons = [...list.children[focus[0]].querySelectorAll("button")];
      const wanted = buttons[focus[1] < 0 ? 0 : 1];
      (wanted.disabled ? buttons.find((b) => !b.disabled) : wanted).focus();
    };
    draw();
    box.append(list);
  } else {
    q.pairs.forEach(([left], i) => {
      const label = document.createElement("label");
      label.className = "fmt-pair";
      const text = document.createElement("span");
      text.textContent = left;
      const select = document.createElement("select");
      select.add(new Option(en ? "Choose…" : "Choisir…", ""));
      for (const index of q.start) select.add(new Option(q.pairs[index][1], index));
      select.value = value[i] ?? "";
      select.onchange = () => change(value.map((v, k) => (k === i ? (select.value === "" ? null : Number(select.value)) : v)));
      label.append(text, select);
      box.append(label);
    });
  }
  if (!exam) {
    submit.disabled = q.type !== "ordre";
    box.append(submit);
  }
}
// Fige la réponse et signale ligne par ligne ce qui est juste.
function markFormat(q, r) {
  const box = document.getElementById("opts");
  document.getElementById("format-submit")?.remove();
  box.querySelectorAll("button, input, select").forEach((el) => (el.disabled = true));
  const rows = q.type === "num" ? [box.querySelector(".fmt-num")] : [...box.querySelectorAll(".fmt-order li, .fmt-pair")];
  rows.forEach((row, i) => {
    const ok = q.type === "num" ? isCorrect(q, r) : r[i] === i;
    row.classList.add(ok ? "correct" : "wrong");
    const mark = document.createElement("b");
    mark.textContent = ok ? "✓" : "✗";
    row.append(mark);
  });
}

const EXERCISE_KINDS = [
  ["image", "layers", "Lecture de figures", "Reading figures", "Coupes, lames minces, diagraphies et cartes schématiques", "Schematic sections, thin sections, well logs and maps"],
  ["num", "calculator", "Calculs", "Calculations", "Darcy, porosité, teneur, datation. Les valeurs changent à chaque fois", "Darcy, porosity, grade, dating. Values change every time"],
  ["ordre", "hourglass", "Remise en ordre", "Put in order", "Périodes, séquences, étapes d’une histoire géologique", "Periods, sequences, steps in a geological history"],
  ["assoc", "link", "Associations", "Matching", "Relier minerais, méthodes, fossiles et propriétés", "Match ores, methods, fossils and properties"],
];
function exercisePool(kind) {
  return questionList(QDB).filter((q) => (kind ? exerciseKind(q) === kind : exerciseKind(q) !== "qcm"));
}
function buildExercises() {
  const en = state.lang === "en";
  const list = document.getElementById("exercise-kinds");
  list.replaceChildren(
    ...[...EXERCISE_KINDS, ["", "surprise", "Tout mélanger", "Mix everything", "Dix exercices de formats différents", "Ten exercises in different formats"]].map(([kind, icon, fr, english, dfr, den]) => {
      const button = document.createElement("button");
      button.className = "ia-btn exercise-kind";
      button.dataset.kind = kind || "tout";
      const title = document.createElement("strong");
      setLabel(title, icon, `${en ? english : fr} (${exercisePool(kind).length})`);
      const text = document.createElement("span");
      text.textContent = en ? den : dfr;
      button.append(title, text);
      button.onclick = () => startExercises(kind, `${svgIcon(icon)} ${en ? english : fr}`);
      return button;
    }),
  );
}
function startExercises(kind, title) {
  startQuizWith(shuf(exercisePool(kind)).slice(0, 10), "exercices", title, state.lang === "en" ? "Exercises" : "Exercices");
}
