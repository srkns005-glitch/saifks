(() => {
  "use strict";

  const MAX_LEVEL = 100;
  const MATERIALS = ["satin", "threads", "visionMaterial"];
  const OWNED_IDS = ["infusionSatin", "infusionThreads", "infusionVision"];
  const STORAGE_KEY = "saifksGovernorInfusionV1";
  const LABELS = {
    en: ["Gear Infusion", "Infusion raises the gear stats of each piece. Choose the current and target levels from 0 to 100 and enter your inventory to calculate missing materials.", "Gear stat increase"],
    ar: ["الإشباع", "الإشباع يرفع سمات العتاد لكل قطعة. اختر مستوى الإشباع الحالي والهدف من 0 إلى 100، وأدخل مخزونك لحساب المواد الناقصة.", "زيادة سمات العتاد"],
    tr: ["Ekipman Güçlendirme", "Her parça için 0–100 arasında mevcut ve hedef seviyeyi seçin. Eksikleri hesaplamak için malzeme miktarlarını girin.", "Parça özellik bonusu"],
    fr: ["Infusion d’équipement", "Choisissez les niveaux actuel et cible de chaque pièce, de 0 à 100. Indiquez votre stock pour calculer les matériaux manquants.", "Bonus de la pièce"],
    es: ["Infusión de equipo", "Elige los niveles actual y objetivo de cada pieza, de 0 a 100. Introduce tu inventario para calcular los materiales que faltan.", "Bonificación de la pieza"],
    de: ["Ausrüstungsinfusion", "Wähle für jedes Teil die aktuelle und die Zielstufe von 0 bis 100. Gib deinen Vorrat ein, um fehlende Materialien zu berechnen.", "Wertebonus des Teils"],
    ko: ["장비 주입", "장비별 현재 및 목표 레벨을 0에서 100까지 선택하세요. 보유 재료를 입력하면 부족한 수량을 확인할 수 있습니다.", "장비 능력치 보너스"],
    ja: ["装備注入", "装備ごとの現在レベルと目標レベルを0〜100で選び、所持素材を入力すると不足分を計算できます。", "装備ステータスボーナス"],
    zh: ["装备灌注", "选择每件装备当前和目标灌注等级（0–100）。输入库存即可计算缺少的材料。", "单件属性加成"]
  };
  const KEYS = ["infusionTab", "infusionDesc", "infusionBonus"];
  const label = (lang, key) => (LABELS[lang] || LABELS.en)[KEYS.indexOf(key)] ?? key;
  const integer = (value, max = Number.MAX_SAFE_INTEGER) => {
    const n = Number(value);
    return Number.isFinite(n) ? Math.max(0, Math.min(max, Math.floor(n))) : 0;
  };
  const level = value => integer(value, MAX_LEVEL);

  // Material steps from the Kingshot.net community table; checkpoints are cross-checked
  // against Kingshot Optimizer (0–50) and Kingshot Mastery (0–100).
  function stepSatin(lvl) {
    if (lvl <= 60) return lvl * 1000;
    if (lvl <= 70) return 60000 + (lvl - 60) * 7500;
    if (lvl < 80) return 135000 + (lvl - 70) * 20000;
    if (lvl <= 90) return 350000 + (lvl - 80) * 35000;
    return 700000 + (lvl - 90) * 50000;
  }
  const cumulative = [0];
  for (let lvl = 1; lvl <= MAX_LEVEL; lvl++) cumulative.push(cumulative[lvl - 1] + stepSatin(lvl));
  function cost(current, target) {
    const from = level(current);
    const satin = cumulative[Math.max(from, level(target))] - cumulative[from];
    return [satin, satin / 100, satin / 500];
  }
  function totalCost(pieces) {
    return pieces.reduce((total, piece) => cost(piece.current, piece.target).map((value, i) => total[i] + value), [0, 0, 0]);
  }
  function shortfall(required, owned) {
    return required.map((value, i) => Math.max(0, value - integer(owned[i])));
  }
  function formatSummary(pieces, owned, translate, language) {
    const number = new Intl.NumberFormat(language);
    const total = totalCost(pieces);
    const remaining = shortfall(total, owned);
    const lines = [translate("infusionTab")];
    const selected = pieces.filter(piece => piece.target > piece.current);
    if (selected.length) {
      lines.push("", ...selected.map(piece => piece.name + ": " + number.format(piece.current) + " → " + number.format(piece.target)));
    }
    lines.push("", ...MATERIALS.map((material, i) =>
      translate(material) + ": " + translate("required") + " " + number.format(total[i]) +
      " | " + translate("remaining") + " " + number.format(remaining[i])));
    return lines.join("\n");
  }

  let tr, nameOf, slots, model, cards, summary, entries;
  const byId = id => document.getElementById(id);
  function element(tag, parent, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    parent.append(node);
    return node;
  }
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(model)); } catch { /* calculator still works */ }
  }
  function fillLevels(select, first, selected) {
    select.replaceChildren();
    for (let lvl = first; lvl <= MAX_LEVEL; lvl++) {
      const option = element("option", select, String(lvl));
      option.value = String(lvl);
    }
    select.value = String(selected);
  }
  function mount(gearSlots, translate, translateName, copyText) {
    tr = translate;
    nameOf = translateName;
    slots = gearSlots;
    let saved;
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch { /* use defaults */ }
    model = {owned: [], pieces: {}};
    cards = byId("infusionCards");
    summary = byId("infusionSummary");
    OWNED_IDS.forEach((id, i) => {
      const input = byId(id);
      model.owned[i] = integer(saved?.owned?.[i]);
      if (model.owned[i]) input.value = model.owned[i];
      input.addEventListener("input", () => {
        model.owned[i] = integer(input.value);
        save();
        render();
      });
      input.addEventListener("change", () => { if (input.value) input.value = model.owned[i]; });
    });
    entries = slots.map(slot => {
      const current = level(saved?.pieces?.[slot.id]?.current);
      const piece = model.pieces[slot.id] = {current, target: Math.max(current, level(saved?.pieces?.[slot.id]?.target))};
      const card = element("article", cards, undefined, "infusion-piece");
      const title = element("h3", card);
      const fields = element("div", card, undefined, "resource-grid two");
      const fieldsByLevel = ["current", "target"].map(key => {
        const wrap = element("label", fields);
        const caption = element("span", wrap);
        const select = element("select", wrap, undefined, "stage-select");
        fillLevels(select, key === "current" ? 0 : piece.current, piece[key]);
        select.addEventListener("change", () => {
          piece[key] = level(select.value);
          piece.target = Math.max(piece.current, piece.target);
          if (key === "current") fillLevels(fieldsByLevel[1][0], piece.current, piece.target);
          else select.value = String(piece.target);
          save();
          render();
        });
        return [select, caption];
      });
      const result = element("p", card);
      return {slot, piece, title, fieldsByLevel, result};
    });
    byId("copyInfusion").addEventListener("click", () => {
      const pieces = entries.map(({slot, piece}) => ({...piece, name: nameOf(slot.id, slot.name)}));
      copyText(formatSummary(pieces, model.owned, tr, document.documentElement.lang));
    });
  }
  function render() {
    if (!entries) return;
    const lang = document.documentElement.lang;
    const number = new Intl.NumberFormat(lang);
    const percent = new Intl.NumberFormat(lang, {maximumFractionDigits: 1, style: "percent", signDisplay: "always"});
    for (const {slot, piece, title, fieldsByLevel, result} of entries) {
      const name = nameOf(slot.id, slot.name);
      title.textContent = name;
      fieldsByLevel.forEach(([select, caption], i) => {
        const labelText = tr(i === 0 ? "current" : "target");
        caption.textContent = labelText;
        select.setAttribute("aria-label", name + " — " + labelText);
      });
      const gain = lvl => percent.format(lvl * 0.015);
      result.textContent = tr("infusionBonus") + ": " + gain(piece.current) + " → " + gain(piece.target);
    }
    const total = totalCost(entries.map(entry => entry.piece));
    const remaining = shortfall(total, model.owned);
    summary.replaceChildren();
    MATERIALS.forEach((material, i) => {
      const item = element("div", summary, undefined, "infusion-summary-item");
      element("h4", item, tr(material));
      element("bdi", element("p", item, tr("required") + ": "), number.format(total[i]));
      element("bdi", element("p", item, tr("remaining") + ": "), number.format(remaining[i]));
    });
  }

  const api = {label, cost, totalCost, shortfall, formatSummary, mount, render};
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else window.SaifKSInfusion = api;
})();
