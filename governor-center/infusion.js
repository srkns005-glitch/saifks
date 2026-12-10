(() => {
  "use strict";

  const MAX_LEVEL = 100;
  const CAPS = [50, 60, 70, 80, 90, 100];
  const MATERIALS = ["satin", "threads", "visionMaterial"];
  const OWNED_IDS = ["infusionSatin", "infusionThreads", "infusionVision"];
  const STORAGE_KEY = "saifksGovernorInfusionV1";
  const LABELS = {
    en: ["Gear Infusion", "Choose the current and target Infusion level for each piece. Enter your materials once to calculate what is missing.", "Unlocked level cap (set it to match your game)", "Default cap: 50. Higher targets up to 100 are for planning until unlocked. Costs and unlock stages are based on community data.", "Piece stat bonus", "Above your selected cap — planning only"],
    ar: ["تقوية العتاد", "اختر مستوى التقوية الحالي والهدف لكل قطعة. أدخل مخزونك مرة واحدة لحساب المواد الناقصة.", "حد التقوية المفتوح (اختر الحد الظاهر في لعبتك)", "الحد الافتراضي: 50. يمكنك التخطيط حتى 100 قبل فتح المستويات. التكاليف ومراحل الفتح مبنية على بيانات المجتمع.", "زيادة إحصائيات القطعة", "أعلى من الحد المختار — للتخطيط فقط"],
    tr: ["Ekipman Güçlendirme", "Her parça için mevcut ve hedef güçlendirme seviyesini seçin. Eksikleri hesaplamak için elinizdeki malzemeleri girin.", "Açık seviye sınırı (oyununuzla eşleştirin)", "Varsayılan sınır: 50. Seviye 100’e kadar plan yapabilirsiniz. Maliyetler ve açılma aşamaları topluluk verilerine dayanır.", "Parça özellik bonusu", "Seçilen sınırın üzerinde — yalnızca planlama"],
    fr: ["Infusion d’équipement", "Choisissez le niveau actuel et le niveau cible pour chaque pièce. Indiquez votre stock pour calculer les matériaux manquants.", "Plafond débloqué (selon votre jeu)", "Plafond par défaut : 50. Les niveaux supérieurs jusqu’à 100 sont planifiables. Les coûts et paliers proviennent de données communautaires.", "Bonus de la pièce", "Au-delà du plafond choisi — planification uniquement"],
    es: ["Infusión de equipo", "Elige el nivel actual y el objetivo para cada pieza. Introduce tu inventario para calcular los materiales que faltan.", "Límite desbloqueado (según tu juego)", "Límite predeterminado: 50. Puedes planificar hasta el nivel 100. Los costes y desbloqueos se basan en datos de la comunidad.", "Bonificación de la pieza", "Por encima del límite elegido — solo planificación"],
    de: ["Ausrüstungsinfusion", "Wähle für jedes Teil die aktuelle Stufe und die Zielstufe. Gib deinen Vorrat ein, um fehlende Materialien zu berechnen.", "Freigeschaltete Stufengrenze (wie im Spiel)", "Standardgrenze: 50. Höhere Stufen bis 100 dienen der Planung. Kosten und Freischaltungen basieren auf Community-Daten.", "Wertebonus des Teils", "Über der gewählten Grenze — nur zur Planung"],
    ko: ["장비 주입", "장비별 현재 레벨과 목표 레벨을 선택하세요. 보유 재료를 입력하면 부족한 수량을 확인할 수 있습니다.", "해제된 레벨 상한 (게임에 맞게 설정)", "기본 상한은 50입니다. 최대 100까지 계획할 수 있습니다. 비용과 해제 단계는 커뮤니티 자료를 기반으로 합니다.", "장비 능력치 보너스", "선택한 상한 초과 — 계획용"],
    ja: ["装備注入", "装備ごとの現在レベルと目標レベルを選び、所持素材を入力すると不足分を計算できます。", "解放済みの上限（ゲームに合わせて設定）", "既定の上限は50です。100まで計画できます。費用と解放段階はコミュニティのデータに基づきます。", "装備ステータスボーナス", "設定上限を超えています — 計画用"],
    zh: ["装备灌注", "选择每件装备的当前灌注等级和目标等级。输入库存即可计算缺少的材料。", "已解锁等级上限（以游戏内为准）", "默认上限为50。可提前规划至100级。消耗和解锁阶段基于社区数据。", "单件属性加成", "超出所选上限 — 仅供规划"]
  };
  const KEYS = ["infusionTab", "infusionDesc", "infusionCap", "infusionNote", "infusionBonus", "infusionLocked"];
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

  let tr, nameOf, slots, model, cards, summary, capInput, entries;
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
  function mount(gearSlots, translate, translateName) {
    tr = translate;
    nameOf = translateName;
    slots = gearSlots;
    let saved;
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch { /* use defaults */ }
    const savedCap = Number(saved?.cap);
    model = {cap: CAPS.includes(savedCap) ? savedCap : 50, owned: [], pieces: {}};
    cards = byId("infusionCards");
    summary = byId("infusionSummary");
    capInput = byId("infusionCap");
    capInput.value = String(model.cap);
    capInput.addEventListener("change", () => {
      model.cap = CAPS.includes(Number(capInput.value)) ? Number(capInput.value) : 50;
      save();
      render();
    });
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
      const inputs = ["current", "target"].map(key => {
        const wrap = element("label", fields);
        const caption = element("span", wrap);
        const input = element("input", wrap);
        input.type = "number";
        input.inputMode = "numeric";
        input.step = "1";
        input.min = "0";
        input.max = String(MAX_LEVEL);
        input.value = piece[key];
        input.addEventListener("change", () => {
          piece[key] = level(input.value);
          piece.target = Math.max(piece.current, piece.target);
          inputs.forEach(([field], i) => { field.value = piece[i === 0 ? "current" : "target"]; });
          save();
          render();
        });
        return [input, caption];
      });
      const result = element("p", card);
      const warning = element("p", card);
      return {slot, piece, title, inputs, result, warning};
    });
  }
  function render() {
    if (!entries) return;
    const lang = document.documentElement.lang;
    const number = new Intl.NumberFormat(lang);
    const percent = new Intl.NumberFormat(lang, {maximumFractionDigits: 1, style: "percent", signDisplay: "always"});
    for (const {slot, piece, title, inputs, result, warning} of entries) {
      const name = nameOf(slot.id, slot.name);
      title.textContent = name;
      inputs.forEach(([input, caption], i) => {
        const labelText = tr(i === 0 ? "current" : "target");
        caption.textContent = labelText;
        input.setAttribute("aria-label", name + " — " + labelText);
      });
      inputs[1][0].min = String(piece.current);
      const gain = lvl => percent.format(lvl * 0.015);
      result.textContent = tr("infusionBonus") + ": " + gain(piece.current) + " → " + gain(piece.target);
      warning.hidden = piece.target <= model.cap;
      warning.textContent = tr("infusionLocked");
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

  const api = {label, cost, totalCost, shortfall, mount, render};
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else window.SaifKSInfusion = api;
})();
