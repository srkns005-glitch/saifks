
const legacyStateKey = "saifksGovernorCenterStateV1";
const stateKey = "saifksGovernorCenterStateV2";
const langKey = "saifRallyLang";

const i18n = {"en":{"eyebrow":"KINGSHOT · SAIFKS","title":"Governor Center","subtitle":"Plan Governor Gear and Charms, calculate remaining materials, and save your progress.","gearStages":"Gear stages","charmLevels":"Charm levels","gearTab":"Governor Gear","charmsTab":"Governor Charms","gearPlanner":"Governor Gear Planner","gearDesc":"Enable the pieces you want to calculate, then select the current and target stages.","charmPlanner":"Governor Charm Planner","charmDesc":"Each gear piece has three independent charms in one simple panel.","enableAll":"Enable all","ownedMaterials":"Materials you own","summary":"Summary","copySummary":"Copy summary","reset":"Reset","current":"Current","target":"Target","disabled":"None","pieces":"pieces","remaining":"Remaining","required":"Required","powerGain":"Power gained","statGain":"Stat gained","copied":"Summary copied","invalidTarget":"Target must be higher than current","completed":"Completed","applyTo3":"Apply to 3","charmsCount":"3 Charms","satin":"Satin","threads":"Gilded Threads","visionMaterial":"Artisan's Vision","guides":"Charm Guides","designs":"Charm Designs","home":"Home","infantry":"Infantry","cavalry":"Cavalry","archer":"Archer","attack":"Attack","defense":"Defense","gearCopyTitle":"Governor Gear","charmsCopyTitle":"Governor Charms","loadError":"Failed to load local database files.","toggle":"Toggle section"},"ar":{"eyebrow":"KINGSHOT · SAIFKS","title":"مركز الحاكم","subtitle":"خطط عتاد الحاكم والتمائم، واحسب المواد المتبقية، واحفظ تقدمك.","gearStages":"مراحل العتاد","charmLevels":"مستويات التمائم","gearTab":"عتاد الحاكم","charmsTab":"تمائم الحاكم","gearPlanner":"مخطط عتاد الحاكم","gearDesc":"فعّل القطع المطلوبة ثم اختر المستوى الحالي والمستوى الهدف.","charmPlanner":"مخطط تمائم الحاكم","charmDesc":"تحتوي كل قطعة عتاد على ثلاث تمائم مستقلة داخل قالب واحد سهل.","enableAll":"تفعيل الكل","ownedMaterials":"المواد الموجودة لديك","summary":"الملخص","copySummary":"نسخ الملخص","reset":"إعادة ضبط","current":"الحالي","target":"الهدف","disabled":"بدون","pieces":"قطع","remaining":"المتبقي","required":"المطلوب","powerGain":"القوة المكتسبة","statGain":"الإحصائيات المكتسبة","copied":"تم نسخ الملخص","invalidTarget":"يجب أن يكون الهدف أعلى من الحالي","completed":"مكتمل","applyTo3":"تطبيق على الثلاث","charmsCount":"3 تمائم","satin":"الساتان","threads":"الخيوط المذهبة","visionMaterial":"رؤية الحرفي","guides":"أدلة التمائم","designs":"تصاميم التمائم","home":"الرئيسية","infantry":"المشاة","cavalry":"الفرسان","archer":"الرماة","attack":"الهجوم","defense":"الدفاع","gearCopyTitle":"عتاد الحاكم","charmsCopyTitle":"تمائم الحاكم","loadError":"تعذر تحميل ملفات قاعدة البيانات.","toggle":"فتح أو إغلاق القسم"},"tr":{"eyebrow":"KINGSHOT · SAIFKS","title":"Vali Merkezi","subtitle":"Vali ekipmanı ve tılsımlarını planlayın, kalan malzemeleri hesaplayın ve ilerlemenizi kaydedin.","gearStages":"Ekipman aşaması","charmLevels":"Tılsım seviyesi","gearTab":"Vali Ekipmanı","charmsTab":"Vali Tılsımları","gearPlanner":"Vali Ekipmanı Planlayıcı","gearDesc":"Hesaplamak istediğiniz parçaları etkinleştirin, ardından mevcut ve hedef aşamaları seçin.","charmPlanner":"Vali Tılsımı Planlayıcı","charmDesc":"Her ekipman parçasında tek panelde üç bağımsız tılsım bulunur.","enableAll":"Tümünü etkinleştir","ownedMaterials":"Sahip olduğunuz malzemeler","summary":"Özet","copySummary":"Özeti kopyala","reset":"Sıfırla","current":"Mevcut","target":"Hedef","disabled":"Yok","pieces":"parça","remaining":"Kalan","required":"Gerekli","powerGain":"Kazanılan güç","statGain":"Kazanılan özellik","copied":"Özet kopyalandı","invalidTarget":"Hedef mevcut seviyeden yüksek olmalı","completed":"Tamamlandı","applyTo3":"Üçüne uygula","charmsCount":"3 Tılsım","satin":"Saten","threads":"Yaldızlı İplikler","visionMaterial":"Zanaatkârın Vizyonu","guides":"Tılsım Kılavuzları","designs":"Tılsım Tasarımları","home":"Ana Sayfa","infantry":"Piyade","cavalry":"Süvari","archer":"Okçu","attack":"Saldırı","defense":"Savunma","gearCopyTitle":"Vali Ekipmanı","charmsCopyTitle":"Vali Tılsımları","loadError":"Veritabanı dosyaları yüklenemedi.","toggle":"Bölümü aç veya kapat"},"fr":{"eyebrow":"KINGSHOT · SAIFKS","title":"Centre du Gouverneur","subtitle":"Planifiez l’équipement et les charmes du gouverneur, calculez les matériaux restants et sauvegardez votre progression.","gearStages":"Niveaux d’équipement","charmLevels":"Niveaux de charme","gearTab":"Équipement du Gouverneur","charmsTab":"Charmes du Gouverneur","gearPlanner":"Planificateur d’équipement","gearDesc":"Activez les pièces à calculer, puis choisissez les niveaux actuel et cible.","charmPlanner":"Planificateur de charmes","charmDesc":"Chaque pièce possède trois charmes indépendants réunis dans un seul panneau.","enableAll":"Tout activer","ownedMaterials":"Matériaux possédés","summary":"Résumé","copySummary":"Copier le résumé","reset":"Réinitialiser","current":"Actuel","target":"Cible","disabled":"Aucun","pieces":"pièces","remaining":"Restant","required":"Requis","powerGain":"Puissance gagnée","statGain":"Statistiques gagnées","copied":"Résumé copié","invalidTarget":"La cible doit être supérieure au niveau actuel","completed":"Terminé","applyTo3":"Appliquer aux 3","charmsCount":"3 Charmes","satin":"Satin","threads":"Fils dorés","visionMaterial":"Vision de l'artisan","guides":"Guides de charme","designs":"Plans de charme","home":"Accueil","infantry":"Infanterie","cavalry":"Cavalerie","archer":"Archer","attack":"Attaque","defense":"Défense","gearCopyTitle":"Équipement du Gouverneur","charmsCopyTitle":"Charmes du Gouverneur","loadError":"Impossible de charger les fichiers de données.","toggle":"Ouvrir ou fermer la section"},"es":{"eyebrow":"KINGSHOT · SAIFKS","title":"Centro del Gobernador","subtitle":"Planifica el equipo y los amuletos del gobernador, calcula los materiales restantes y guarda tu progreso.","gearStages":"Etapas de equipo","charmLevels":"Niveles de amuleto","gearTab":"Equipo del Gobernador","charmsTab":"Amuletos del Gobernador","gearPlanner":"Planificador de equipo","gearDesc":"Activa las piezas que deseas calcular y elige las etapas actual y objetivo.","charmPlanner":"Planificador de amuletos","charmDesc":"Cada pieza tiene tres amuletos independientes dentro de un solo panel.","enableAll":"Activar todo","ownedMaterials":"Materiales que tienes","summary":"Resumen","copySummary":"Copiar resumen","reset":"Restablecer","current":"Actual","target":"Objetivo","disabled":"Ninguno","pieces":"piezas","remaining":"Restante","required":"Necesario","powerGain":"Poder ganado","statGain":"Estadísticas ganadas","copied":"Resumen copiado","invalidTarget":"El objetivo debe ser mayor que el nivel actual","completed":"Completado","applyTo3":"Aplicar a los 3","charmsCount":"3 Amuletos","satin":"Satén","threads":"Hilos dorados","visionMaterial":"Visión del artesano","guides":"Guías de amuletos","designs":"Diseños de amuletos","home":"Inicio","infantry":"Infantería","cavalry":"Caballería","archer":"Arquero","attack":"Ataque","defense":"Defensa","gearCopyTitle":"Equipo del Gobernador","charmsCopyTitle":"Amuletos del Gobernador","loadError":"No se pudieron cargar los archivos de datos.","toggle":"Abrir o cerrar la sección"},"de":{"eyebrow":"KINGSHOT · SAIFKS","title":"Gouverneurszentrum","subtitle":"Plane Gouverneursausrüstung und Talismane, berechne fehlende Materialien und speichere deinen Fortschritt.","gearStages":"Ausrüstungsstufen","charmLevels":"Talismanstufen","gearTab":"Gouverneursausrüstung","charmsTab":"Gouverneurstalismane","gearPlanner":"Ausrüstungsplaner","gearDesc":"Aktiviere die gewünschten Teile und wähle aktuelle sowie Zielstufe.","charmPlanner":"Talismanplaner","charmDesc":"Jedes Ausrüstungsteil enthält drei unabhängige Talismane in einem Panel.","enableAll":"Alle aktivieren","ownedMaterials":"Vorhandene Materialien","summary":"Zusammenfassung","copySummary":"Zusammenfassung kopieren","reset":"Zurücksetzen","current":"Aktuell","target":"Ziel","disabled":"Keine","pieces":"Teile","remaining":"Verbleibend","required":"Benötigt","powerGain":"Gewonnene Stärke","statGain":"Gewonnene Werte","copied":"Zusammenfassung kopiert","invalidTarget":"Das Ziel muss höher als die aktuelle Stufe sein","completed":"Abgeschlossen","applyTo3":"Auf alle 3 anwenden","charmsCount":"3 Talismane","satin":"Satin","threads":"Vergoldete Fäden","visionMaterial":"Vision des Handwerkers","guides":"Talismanführer","designs":"Talismandesigns","home":"Startseite","infantry":"Infanterie","cavalry":"Kavallerie","archer":"Bogenschütze","attack":"Angriff","defense":"Verteidigung","gearCopyTitle":"Gouverneursausrüstung","charmsCopyTitle":"Gouverneurstalismane","loadError":"Die Datendateien konnten nicht geladen werden.","toggle":"Bereich öffnen oder schließen"},"ko":{"eyebrow":"KINGSHOT · SAIFKS","title":"총독 센터","subtitle":"총독 장비와 부적을 계획하고 남은 재료를 계산하며 진행 상황을 저장하세요.","gearStages":"장비 단계","charmLevels":"부적 레벨","gearTab":"총독 장비","charmsTab":"총독 부적","gearPlanner":"총독 장비 플래너","gearDesc":"계산할 장비를 활성화한 뒤 현재 단계와 목표 단계를 선택하세요.","charmPlanner":"총독 부적 플래너","charmDesc":"각 장비에는 하나의 패널 안에 독립된 부적 3개가 있습니다.","enableAll":"모두 활성화","ownedMaterials":"보유 재료","summary":"요약","copySummary":"요약 복사","reset":"초기화","current":"현재","target":"목표","disabled":"없음","pieces":"개","remaining":"남음","required":"필요","powerGain":"획득 전투력","statGain":"획득 능력치","copied":"요약이 복사되었습니다","invalidTarget":"목표가 현재보다 높아야 합니다","completed":"완료","applyTo3":"3개 모두 적용","charmsCount":"부적 3개","satin":"새틴","threads":"도금 실","visionMaterial":"장인의 비전","guides":"부적 가이드","designs":"부적 도안","home":"홈","infantry":"보병","cavalry":"기병","archer":"궁병","attack":"공격","defense":"방어","gearCopyTitle":"총독 장비","charmsCopyTitle":"총독 부적","loadError":"데이터 파일을 불러오지 못했습니다.","toggle":"섹션 열기 또는 닫기"},"ja":{"eyebrow":"KINGSHOT · SAIFKS","title":"総督センター","subtitle":"総督装備とチャームを計画し、残りの素材を計算して進行状況を保存します。","gearStages":"装備段階","charmLevels":"チャームレベル","gearTab":"総督装備","charmsTab":"総督チャーム","gearPlanner":"総督装備プランナー","gearDesc":"計算する装備を有効にし、現在と目標の段階を選択してください。","charmPlanner":"総督チャームプランナー","charmDesc":"各装備には1つのパネル内に独立した3つのチャームがあります。","enableAll":"すべて有効","ownedMaterials":"所持素材","summary":"概要","copySummary":"概要をコピー","reset":"リセット","current":"現在","target":"目標","disabled":"なし","pieces":"個","remaining":"残り","required":"必要","powerGain":"獲得戦力","statGain":"獲得ステータス","copied":"概要をコピーしました","invalidTarget":"目標は現在より高く設定してください","completed":"完了","applyTo3":"3つに適用","charmsCount":"チャーム3個","satin":"サテン","threads":"金糸","visionMaterial":"職人のビジョン","guides":"チャームガイド","designs":"チャーム設計図","home":"ホーム","infantry":"歩兵","cavalry":"騎兵","archer":"弓兵","attack":"攻撃","defense":"防御","gearCopyTitle":"総督装備","charmsCopyTitle":"総督チャーム","loadError":"データファイルを読み込めませんでした。","toggle":"セクションを開閉"},"zh":{"eyebrow":"KINGSHOT · SAIFKS","title":"执政官中心","subtitle":"规划执政官装备与饰品，计算剩余材料并保存进度。","gearStages":"装备阶段","charmLevels":"饰品等级","gearTab":"执政官装备","charmsTab":"执政官饰品","gearPlanner":"执政官装备规划","gearDesc":"启用需要计算的装备，然后选择当前阶段和目标阶段。","charmPlanner":"执政官饰品规划","charmDesc":"每件装备在同一面板中拥有三个独立饰品。","enableAll":"全部启用","ownedMaterials":"已有材料","summary":"汇总","copySummary":"复制汇总","reset":"重置","current":"当前","target":"目标","disabled":"无","pieces":"件","remaining":"剩余","required":"需要","powerGain":"提升战力","statGain":"提升属性","copied":"汇总已复制","invalidTarget":"目标必须高于当前等级","completed":"已完成","applyTo3":"应用到3个","charmsCount":"3个饰品","satin":"缎料","threads":"镀金线","visionMaterial":"工匠之眼","guides":"饰品指南","designs":"饰品设计图","home":"主页","infantry":"步兵","cavalry":"骑兵","archer":"弓兵","attack":"攻击","defense":"防御","gearCopyTitle":"执政官装备","charmsCopyTitle":"执政官饰品","loadError":"无法加载数据文件。","toggle":"展开或收起此部分"}};

const defaultState = {
  activeTab:"gear",
  smartTargetsV1:true,
  language: (() => { const q = new URLSearchParams(location.search).get("lang"); return ["en","ar","tr","fr","es","de","ko","ja","zh"].includes(q) ? q : (localStorage.getItem(langKey) || "en"); })(),
  gearOwned:{satin:0,threads:0,vision:0},
  charmOwned:{guides:0,designs:0},
  gear:{}, charms:{}, charmOpen:{}
};
let state;
let gearDB, charmDB;
const built={gear:false,charms:false};
const governorTabs=["gear","infusion","charms"];

const gearIcons = {hood:"♜",necklace:"◈",cloak:"◆",breeches:"▥",ring:"◉",staff:"⚚"};
const charmIcons = {keenness:"✦",protection:"⬢",vision:"◉"};
const languageNames={en:"English",ar:"العربية",tr:"Türkçe",fr:"Français",es:"Español",de:"Deutsch",ko:"한국어",ja:"日本語",zh:"简体中文"};

function loadState(){
  try {
    const currentState=localStorage.getItem(stateKey);
    const parsed=JSON.parse(currentState??localStorage.getItem(legacyStateKey)??"{}");
    const objectOrEmpty=value=>value&&typeof value==="object"&&!Array.isArray(value)?value:{};
    const saved={
      ...defaultState,
      ...parsed,
      gearOwned:{...defaultState.gearOwned,...objectOrEmpty(parsed.gearOwned)},
      charmOwned:{...defaultState.charmOwned,...objectOrEmpty(parsed.charmOwned)},
      gear:objectOrEmpty(parsed.gear),
      charms:objectOrEmpty(parsed.charms),
      charmOpen:objectOrEmpty(parsed.charmOpen)
    };
    if(parsed.smartTargetsV1!==true){
      Object.values(saved.gear).forEach(item=>{
        if(item?.current===-1&&item?.target===-1){item.current=-2;item.target=-2;}
      });
      Object.values(saved.charms).forEach(group=>Object.values(objectOrEmpty(group)).forEach(item=>{
        if(item?.current===0&&item?.target===0){item.current=-1;item.target=-1;}
      }));
      saved.smartTargetsV1=true;
    }
    if(currentState===null){
      const completedIndices=gearDB.levels.flatMap((row,index)=>row.step===0?[index]:[]);
      Object.values(saved.gear).forEach(item=>{
        if(!item) return;
        if(item.current>=0) item.current=completedIndices[item.current]??-2;
        if(item.target>=0) item.target=completedIndices[item.target]??item.current;
      });
    }
    if(!governorTabs.includes(saved.activeTab)) saved.activeTab="gear";
    if(!i18n[saved.language]) saved.language="en";
    const queryLanguage=new URLSearchParams(location.search).get("lang");
    if(i18n[queryLanguage]) saved.language=queryLanguage;
    return saved;
  }
  catch { return structuredClone(defaultState); }
}
function saveState(){ localStorage.setItem(stateKey,JSON.stringify(state)); }
function h(value){
  return String(value ?? "").replace(/[&<>'"]/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[char]);
}
function n(v){
  const value=Number(v);
  if(!Number.isFinite(value)) return 0;
  return Math.min(Number.MAX_SAFE_INTEGER,Math.max(0,Math.floor(value)));
}
function fmt(v){ return Math.max(0,Math.round(v)).toLocaleString(); }
const charmLabels={en:"Charm",ar:"تميمة",tr:"Tılsım",fr:"Charme",es:"Amuleto",de:"Talisman",ko:"부적",ja:"チャーム",zh:"饰品"};
const deploymentLabels={en:"Deployment capacity gained",ar:"زيادة سعة إرسال الجنود",tr:"Kazanılan birlik gönderme kapasitesi",fr:"Gain de capacité de déploiement",es:"Aumento de capacidad de despliegue",de:"Gewonnene Einsatzkapazität",ko:"증가한 부대 출정 용량",ja:"部隊派遣容量の増加",zh:"部队出征容量提升"};
const selectionLabels={
  en:{chooseCurrent:"Choose current",chooseTarget:"Choose target",chooseCurrentFirst:"Choose current first",levelComplete:"Level complete"},
  ar:{chooseCurrent:"اختر الحالي",chooseTarget:"اختر الهدف",chooseCurrentFirst:"حدد الحالي أولًا",levelComplete:"المستوى مكتمل"},
  tr:{chooseCurrent:"Mevcut seviyeyi seç",chooseTarget:"Hedefi seç",chooseCurrentFirst:"Önce mevcut seviyeyi seç",levelComplete:"Seviye tamamlandı"},
  fr:{chooseCurrent:"Choisir l’actuel",chooseTarget:"Choisir la cible",chooseCurrentFirst:"Choisissez d’abord l’actuel",levelComplete:"Niveau terminé"},
  es:{chooseCurrent:"Elegir actual",chooseTarget:"Elegir objetivo",chooseCurrentFirst:"Elige primero el actual",levelComplete:"Nivel completado"},
  de:{chooseCurrent:"Aktuell wählen",chooseTarget:"Ziel wählen",chooseCurrentFirst:"Zuerst aktuell wählen",levelComplete:"Stufe abgeschlossen"},
  ko:{chooseCurrent:"현재 선택",chooseTarget:"목표 선택",chooseCurrentFirst:"현재를 먼저 선택",levelComplete:"최고 레벨 완료"},
  ja:{chooseCurrent:"現在を選択",chooseTarget:"目標を選択",chooseCurrentFirst:"先に現在を選択",levelComplete:"レベル完了"},
  zh:{chooseCurrent:"选择当前等级",chooseTarget:"选择目标等级",chooseCurrentFirst:"请先选择当前等级",levelComplete:"等级已完成"}
};
function selectionLabel(key){return selectionLabels[state.language]?.[key]||selectionLabels.en[key];}
function charmSelectionLabel(key){return state.language==="ar"?"اختر":selectionLabel(key);}
const uiMessages={
  en:{confirmGear:"Reset all Governor Gear selections and owned materials?",confirmCharms:"Reset all Governor Charm selections and owned materials?",copyFailed:"Copy failed. Please try again.",toggleCharms:"Expand or collapse this charm group"},
  ar:{confirmGear:"هل تريد مسح جميع اختيارات عتاد الحاكم والمواد الموجودة؟",confirmCharms:"هل تريد مسح جميع اختيارات تمائم الحاكم والمواد الموجودة؟",copyFailed:"تعذر النسخ. حاول مرة أخرى.",toggleCharms:"فتح أو إغلاق مجموعة التمائم"},
  tr:{confirmGear:"Tüm Vali Ekipmanı seçimleri ve malzemeleri sıfırlansın mı?",confirmCharms:"Tüm Vali Tılsımı seçimleri ve malzemeleri sıfırlansın mı?",copyFailed:"Kopyalama başarısız. Tekrar deneyin.",toggleCharms:"Tılsım grubunu aç veya kapat"},
  fr:{confirmGear:"Réinitialiser tous les choix et matériaux d’équipement ?",confirmCharms:"Réinitialiser tous les choix et matériaux de charmes ?",copyFailed:"Échec de la copie. Réessayez.",toggleCharms:"Développer ou réduire ce groupe de charmes"},
  es:{confirmGear:"¿Restablecer todas las selecciones y materiales de equipo?",confirmCharms:"¿Restablecer todas las selecciones y materiales de amuletos?",copyFailed:"No se pudo copiar. Inténtalo de nuevo.",toggleCharms:"Expandir o contraer este grupo de amuletos"},
  de:{confirmGear:"Alle Ausrüstungswahlen und Materialien zurücksetzen?",confirmCharms:"Alle Talismanwahlen und Materialien zurücksetzen?",copyFailed:"Kopieren fehlgeschlagen. Bitte erneut versuchen.",toggleCharms:"Diese Talisman-Gruppe ein- oder ausklappen"},
  ko:{confirmGear:"모든 장비 선택과 보유 재료를 초기화할까요?",confirmCharms:"모든 부적 선택과 보유 재료를 초기화할까요?",copyFailed:"복사하지 못했습니다. 다시 시도하세요.",toggleCharms:"부적 그룹 펼치기 또는 접기"},
  ja:{confirmGear:"装備の選択と所持素材をすべてリセットしますか？",confirmCharms:"チャームの選択と所持素材をすべてリセットしますか？",copyFailed:"コピーできませんでした。もう一度お試しください。",toggleCharms:"チャームグループを開閉"},
  zh:{confirmGear:"要重置所有装备选择和已有材料吗？",confirmCharms:"要重置所有饰品选择和已有材料吗？",copyFailed:"复制失败，请重试。",toggleCharms:"展开或收起饰品组"}
};
function uiText(key){return uiMessages[state.language]?.[key]||uiMessages.en[key];}
const gainedStatLabels={
  en:{attack:"Attack gained",defense:"Defense gained",health:"Health gained",lethality:"Lethality gained"},
  ar:{attack:"الهجوم المكتسب",defense:"الدفاع المكتسب",health:"الصحة المكتسبة",lethality:"الفتك المكتسب"},
  tr:{attack:"Kazanılan saldırı",defense:"Kazanılan savunma",health:"Kazanılan sağlık",lethality:"Kazanılan öldürücülük"},
  fr:{attack:"Attaque gagnée",defense:"Défense gagnée",health:"Santé gagnée",lethality:"Létalité gagnée"},
  es:{attack:"Ataque ganado",defense:"Defensa ganada",health:"Salud ganada",lethality:"Letalidad ganada"},
  de:{attack:"Gewonnener Angriff",defense:"Gewonnene Verteidigung",health:"Gewonnene Gesundheit",lethality:"Gewonnene Tödlichkeit"},
  ko:{attack:"획득 공격",defense:"획득 방어",health:"획득 체력",lethality:"획득 치명성"},
  ja:{attack:"獲得攻撃",defense:"獲得防御",health:"獲得体力",lethality:"獲得殺傷力"},
  zh:{attack:"攻击提升",defense:"防御提升",health:"生命提升",lethality:"杀伤提升"}
};
function gainedStatLabel(stat){return gainedStatLabels[state.language]?.[stat]||gainedStatLabels.en[stat]||stat;}
function tr(k){
  const language=state?.language??defaultState.language;
  if(k==="charm") return charmLabels[language]||charmLabels.en;
  if(k==="deploymentGain") return deploymentLabels[language]||deploymentLabels.en;
  if(k.startsWith("infusion")) return window.SaifKSInfusion.label(language,k);
  return (i18n[language]||i18n.en)[k] ?? i18n.en[k] ?? k;
}
const names={
hood:{en:"Hood",ar:"غطاء الرأس",tr:"Başlık",fr:"Capuche",es:"Capucha",de:"Kapuze",ko:"후드",ja:"フード",zh:"兜帽"},
necklace:{en:"Necklace",ar:"القلادة",tr:"Kolye",fr:"Collier",es:"Collar",de:"Halskette",ko:"목걸이",ja:"ネックレス",zh:"项链"},
cloak:{en:"Cloak",ar:"العباءة",tr:"Pelerin",fr:"Cape",es:"Capa",de:"Umhang",ko:"망토",ja:"マント",zh:"披风"},
breeches:{en:"Breeches",ar:"السروال",tr:"Pantolon",fr:"Culotte",es:"Calzones",de:"Beinkleid",ko:"바지",ja:"ズボン",zh:"马裤"},
ring:{en:"Ring",ar:"الخاتم",tr:"Yüzük",fr:"Anneau",es:"Anillo",de:"Ring",ko:"반지",ja:"指輪",zh:"戒指"},
staff:{en:"Staff",ar:"العصا",tr:"Asa",fr:"Bâton",es:"Bastón",de:"Stab",ko:"지팡이",ja:"杖",zh:"法杖"},
keenness:{en:"Keenness",ar:"الحدة",tr:"Keskinlik",fr:"Acuité",es:"Agudeza",de:"Schärfe",ko:"예리함",ja:"鋭敏",zh:"敏锐"},
protection:{en:"Protection",ar:"الحماية",tr:"Koruma",fr:"Protection",es:"Protección",de:"Schutz",ko:"보호",ja:"防護",zh:"防护"},
vision:{en:"Vision",ar:"الرؤية",tr:"Görüş",fr:"Vision",es:"Visión",de:"Vision",ko:"통찰",ja:"視野",zh:"洞察"}
};
function nameOf(id,fallback){return names[id]?.[state.language]||names[id]?.en||fallback||id;}

async function init(){
  [gearDB,charmDB] = await Promise.all([
    fetchJson("data/governor_gear-v2.json"),
    fetchJson("data/governor_charms-v2.json")
  ]);
  if(!Array.isArray(gearDB?.levels)||!Array.isArray(gearDB?.slots)||!Array.isArray(charmDB?.levels)||!Array.isArray(charmDB?.types)) throw new Error("Invalid Governor Center database schema");
  state=loadState();
  setupLanguage();
  bindOwnedInputs();
  setupTabs();
  document.documentElement.classList.add("app-ready");
}
async function fetchJson(url){
  const response=await fetch(url,{cache:"no-store"});
  if(!response.ok) throw new Error(`Failed to load ${url}: ${response.status}`);
  return response.json();
}
function setupLanguage(){
  const picker=document.getElementById("languagePicker");
  const button=document.getElementById("languageButton");
  const menu=document.getElementById("languageMenu");
  const options=[...menu.querySelectorAll("[data-lang]")];
  const closeMenu=(restoreFocus=false)=>{menu.hidden=true;button.setAttribute("aria-expanded","false");if(restoreFocus)button.focus()};
  const updateLabel=()=>{
    document.getElementById("languageButtonText").textContent=languageNames[state.language]||languageNames.en;
    options.forEach(option=>option.setAttribute("aria-checked",String(option.dataset.lang===state.language)));
  };
  const openMenu=()=>{menu.hidden=false;button.setAttribute("aria-expanded","true");(options.find(x=>x.dataset.lang===state.language)||options[0])?.focus()};
  button.addEventListener("click",e=>{e.stopPropagation();menu.hidden?openMenu():closeMenu()});
  button.addEventListener("keydown",e=>{if(["ArrowDown","Enter"," "].includes(e.key)&&menu.hidden){e.preventDefault();openMenu()}});
  options.forEach(option=>option.addEventListener("click",()=>{
    state.language=option.dataset.lang;
    const url=new URL(location.href);
    url.searchParams.set("lang",state.language);
    history.replaceState(null,"",url);
    localStorage.setItem(langKey,state.language);
    saveState();updateLabel();closeMenu(true);applyLanguage();rebuildVisibleCards();renderAll();
  }));
  menu.addEventListener("keydown",e=>{
    const index=Math.max(0,options.indexOf(document.activeElement));
    if(e.key==="Escape"){e.preventDefault();closeMenu(true);return;}
    if(e.key==="ArrowDown"){e.preventDefault();options[(index+1)%options.length].focus();}
    if(e.key==="ArrowUp"){e.preventDefault();options[(index-1+options.length)%options.length].focus();}
    if(e.key==="Home"){e.preventDefault();options[0].focus();}
    if(e.key==="End"){e.preventDefault();options.at(-1).focus();}
  });
  document.addEventListener("click",e=>{if(!picker.contains(e.target))closeMenu()});
  updateLabel();applyLanguage();
}
function applyLanguage(){
  document.documentElement.lang=state.language;
  document.documentElement.dir=state.language==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=tr(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-aria]").forEach(el=>el.setAttribute("aria-label",tr(el.dataset.i18nAria)));
  const languageText=document.getElementById("languageButtonText");
  if(languageText) languageText.textContent=languageNames[state.language]||languageNames.en;
  document.querySelectorAll("#languageMenu [data-lang]").forEach(option=>option.setAttribute("aria-checked",String(option.dataset.lang===state.language)));
  document.title=`${tr("title")} | SaifKS`;
}
function setupTabs(){
  document.querySelectorAll(".tab").forEach(btn=>{
    btn.addEventListener("click",()=>setTab(btn.dataset.tab));
    btn.addEventListener("keydown",event=>{
      if(!["ArrowLeft","ArrowRight","Home","End"].includes(event.key)) return;
      event.preventDefault();
      const tabs=[...document.querySelectorAll(".tab")];
      const current=tabs.indexOf(btn);
      const next=event.key==="Home"?0:event.key==="End"?tabs.length-1:event.key==="ArrowRight"?(current+1)%tabs.length:(current-1+tabs.length)%tabs.length;
      tabs[next].focus();setTab(tabs[next].dataset.tab);
    });
  });
  setTab(location.hash==="#infusion"?"infusion":state.activeTab);
}
function setTab(tab){
  if(!governorTabs.includes(tab)) tab="gear";
  if(tab!=="infusion" && location.hash==="#infusion"){
    const url=new URL(location.href);
    url.hash="";
    history.replaceState(null,"",url);
  }
  state.activeTab=tab; saveState();
  document.querySelectorAll(".tab").forEach(button=>{
    const active=button.dataset.tab===tab;
    button.classList.toggle("active",active);
    button.setAttribute("aria-selected",String(active));
    button.tabIndex=active?0:-1;
  });
  governorTabs.forEach(name=>{
    const panel=document.getElementById(`${name}Panel`),active=name===tab;
    panel.classList.toggle("active",active);panel.hidden=!active;
  });
  ensureTabBuilt(tab);
  if(tab==="gear") renderGear();
  else if(tab==="charms") renderCharms();
  else window.SaifKSInfusion.render();
}
function ensureTabBuilt(tab){
  if(tab==="gear"&&!built.gear){buildGearCards();built.gear=true;}
  if(tab==="charms"&&!built.charms){buildCharmCards();built.charms=true;}
  if(tab==="infusion"&&!built.infusion){
    window.SaifKSInfusion.mount(gearDB.slots,tr,nameOf,copyText);
    built.infusion=true;
  }
}
function rebuildVisibleCards(){
  if(built.gear) buildGearCards();
  if(built.charms) buildCharmCards();
}
function gearCurrentOptions(selected){
  let html=`<option value="-2" disabled ${selected===-2?"selected":""}>${selectionLabel("chooseCurrent")}</option>`;
  html+=`<option value="-1" ${selected===-1?"selected":""}>${tr("disabled")}</option>`;
  html+=groupedGearOptions(0,selected);
  return html;
}
function gearTargetOptions(current,selected){
  if(current===-2) return `<option value="-2" selected>${selectionLabel("chooseTarget")}</option>`;
  let html=current===-1
    ? `<option value="-1" ${selected===-1?"selected":""}>${tr("disabled")}</option>`
    : "";
  html+=groupedGearOptions(Math.max(0,current),selected);
  return html;
}
function groupedGearOptions(startIndex,selected){
  let html="",openTier=null;
  gearDB.levels.forEach((level,index)=>{
    if(index<startIndex) return;
    const tier=level.tier||level.display_name.split(/\s+\d/)[0];
    if(tier!==openTier){if(openTier!==null) html+="</optgroup>";html+=`<optgroup label="${h(tier)}">`;openTier=tier;}
    html+=`<option value="${index}" ${index===selected?"selected":""}>${h(level.display_name)}</option>`;
  });
  return html+(openTier!==null?"</optgroup>":"");
}
function gearTargetControl(current,selected){
  if(current>=gearDB.levels.length-1) return `<div class="stage-select target target-status" role="status">${selectionLabel("levelComplete")}</div>`;
  return `<select class="stage-select target" ${current===-2?"disabled":""}>${gearTargetOptions(current,selected)}</select>`;
}
function charmCurrentOptions(selected){
  let html=`<option value="-1" disabled ${selected===-1?"selected":""}>${charmSelectionLabel("chooseCurrent")}</option>`;
  html+=`<option value="0" ${selected===0?"selected":""}>0</option>`;
  charmDB.levels.forEach(x=>html+=`<option value="${x.level}" ${x.level===selected?"selected":""}>${x.level}</option>`);
  return html;
}
function charmTargetOptions(current,selected){
  if(current===-1) return `<option value="-1" selected>${charmSelectionLabel("chooseTarget")}</option>`;
  let html=`<option value="${current}" ${selected===current?"selected":""}>${current}</option>`;
  charmDB.levels.forEach(x=>{if(x.level>current) html+=`<option value="${x.level}" ${x.level===selected?"selected":""}>${x.level}</option>`;});
  return html;
}
function charmTargetControl(current,selected){
  const last=charmDB.levels.at(-1)?.level||0;
  if(current>=last) return `<div class="stage-select target target-status" role="status">${selectionLabel("levelComplete")}</div>`;
  return `<select class="stage-select target" ${current===-1?"disabled":""}>${charmTargetOptions(current,selected)}</select>`;
}
function buildGearCards(){
  const wrap=document.getElementById("gearCards");
  wrap.innerHTML="";
  gearDB.slots.forEach(slot=>{
    if(!state.gear[slot.id]) state.gear[slot.id]={enabled:false,current:-2,target:-2};
    const s=state.gear[slot.id];
    if(s.current<-2||s.current>=gearDB.levels.length) s.current=-2;
    if(s.current===-2) s.target=-2;
    else if(s.target<s.current||s.target>=gearDB.levels.length) s.target=s.current;
    const card=document.createElement("section");
    card.className="gear-compact-card";
    card.dataset.id=slot.id;
    card.innerHTML=`
      <div class="gear-compact-head">
        <div class="item-icon small" data-image-slot="${slot.id}">${gearIcons[slot.id]||"◆"}</div>
        <div class="item-title">
          <h3>${h(nameOf(slot.id,slot.name))}</h3>
          <p>${h(tr(slot.troop))} · ${h(slot.stats.map(tr).join(" & "))}</p>
        </div>
      </div>
      <div class="gear-compact-row">
        <label class="gear-level-box current-box"><span>${tr("current")}</span><select class="stage-select current">${gearCurrentOptions(s.current)}</select></label>
        <label class="gear-level-box target-box ${s.current>=gearDB.levels.length-1?"level-complete":""}"><span>${tr("target")}</span>${gearTargetControl(s.current,s.target)}</label>
      </div>
      <div class="gear-result-slot"><div class="gear-inline-result"></div></div>`;
    wrap.appendChild(card);
    card.querySelector(".current").addEventListener("change",e=>{
      const nextCurrent=+e.target.value;
      if(s.target<nextCurrent||s.target===-2) s.target=nextCurrent;
      s.current=nextCurrent;
      s.enabled=false;
      saveState();buildGearCards();renderGear();
    });
    const targetSelect=card.querySelector("select.target");
    if(targetSelect) targetSelect.addEventListener("change",e=>{
        s.target=+e.target.value;
        s.enabled=s.target>s.current;
        saveState();renderGear();
      });
  });
}
function buildCharmCards(){
  const wrap=document.getElementById("charmCards");
  wrap.innerHTML="";

  gearDB.slots.forEach((slot,slotIndex)=>{
    if(!state.charms[slot.id]) state.charms[slot.id]={};
    charmDB.types.forEach(type=>{
      if(!state.charms[slot.id][type.id]) state.charms[slot.id][type.id]={current:-1,target:-1};
    });

    const group=document.createElement("section");
    group.className="charm-equipment-card charm-compact-card";
    group.dataset.slot=slot.id;
    const hasActive=charmDB.types.some(type=>state.charms[slot.id][type.id].target>state.charms[slot.id][type.id].current);
    const compact=matchMedia("(max-width: 560px)").matches;
    const open=hasActive || (compact ? (state.charmOpen[slot.id] ?? slotIndex===0) : true);
    group.classList.toggle("collapsed",!open);
    group.innerHTML=`
      <div class="charm-compact-head">
        <div class="charm-head-identity">
          <div class="item-icon small">${gearIcons[slot.id]||"◆"}</div>
          <h3>${h(nameOf(slot.id,slot.name))}</h3>
        </div>
        <div class="charm-head-actions"><span class="charm-active-count">0 / 3</span><button class="charm-toggle" type="button" aria-expanded="${String(open)}" aria-label="${h(uiText("toggleCharms"))}"><span aria-hidden="true">⌄</span></button></div>
      </div>
      <div class="charm-compact-list"></div>`;
    group.querySelector(".charm-toggle").addEventListener("click",event=>{
      event.stopPropagation();
      const nextOpen=group.classList.contains("collapsed");
      group.classList.toggle("collapsed",!nextOpen);
      event.currentTarget.setAttribute("aria-expanded",String(nextOpen));
      state.charmOpen[slot.id]=nextOpen;saveState();
    });

    const list=group.querySelector(".charm-compact-list");
    charmDB.types.forEach((type,index)=>{
      const s=state.charms[slot.id][type.id];
      const lastCharmLevel=charmDB.levels.at(-1)?.level||0;
      if(s.current<-1||s.current>lastCharmLevel) s.current=-1;
      if(s.current===-1) s.target=-1;
      else if(s.target<s.current||s.target>lastCharmLevel) s.target=s.current;
      const row=document.createElement("article");
      row.className="charm-compact-row";
      row.dataset.type=type.id;
      row.innerHTML=`
        <div class="charm-row-identity"><span class="charm-index">${index+1}</span><span class="charm-row-copy"><strong>${h(tr("charm"))} ${index+1}</strong><small>${h(tr(slot.troop))}</small></span></div>
        <label class="charm-level-box current-box"><span>${tr("current")}</span><select class="stage-select current">${charmCurrentOptions(s.current)}</select></label>
        <label class="charm-level-box target-box ${s.current>=lastCharmLevel?"level-complete":""}"><span>${tr("target")}</span>${charmTargetControl(s.current,s.target)}</label>
        <div class="charm-inline-result"></div>`;
      list.appendChild(row);

      row.querySelector(".current").addEventListener("change",e=>{
        const nextCurrent=+e.target.value;
        if(s.target<nextCurrent||s.target===-1) s.target=nextCurrent;
        s.current=nextCurrent;
        saveState(); buildCharmCards(); renderCharms();
      });
      const targetSelect=row.querySelector("select.target");
      if(targetSelect) targetSelect.addEventListener("change",e=>{
          s.target=+e.target.value; saveState(); renderCharms();
        });
    });
    wrap.appendChild(group);
  });
}
function bindOwnedInputs(){
  const ids=[
    ["ownedSatin","gearOwned","satin"],["ownedThreads","gearOwned","threads"],["ownedVision","gearOwned","vision"],
    ["ownedGuides","charmOwned","guides"],["ownedDesigns","charmOwned","designs"]
  ];
  ids.forEach(([id,group,key])=>{
    const el=document.getElementById(id); el.value=state[group][key]||"";
    el.addEventListener("input",()=>{
      const value=n(el.value);
      state[group][key]=value;
      if(el.value!==""&&Number(el.value)!==value) el.value=String(value);
      saveState();renderAll();
    });
  });
}
function gearCalc(s){
  if(s.current<-1 || s.target<0 || s.target<=s.current) return null;
  const rows=gearDB.levels.slice(s.current+1,s.target+1);
  const req=rows.reduce((a,x)=>({
    satin:a.satin+x.materials.satin,threads:a.threads+x.materials.gilded_threads,vision:a.vision+x.materials.artisans_vision
  }),{satin:0,threads:0,vision:0});
  const cur=s.current>=0?gearDB.levels[s.current]:{power_total:0,stat_total_percent:0};
  const tar=gearDB.levels[s.target];
  return {req,power:tar.power_total-cur.power_total,stat:tar.stat_total_percent-cur.stat_total_percent,deployment:tar.deployment_capacity_total-(cur.deployment_capacity_total??0)};
}
function charmCalc(s){
  if(s.current<0 || s.target<=s.current) return null;
  const rows=charmDB.levels.filter(x=>x.level>s.current&&x.level<=s.target);
  const req=rows.reduce((a,x)=>({guides:a.guides+x.materials.charm_guides,designs:a.designs+x.materials.charm_designs}),{guides:0,designs:0});
  const cur=s.current>0?charmDB.levels.find(x=>x.level===s.current):{power_total:0,stat_total_percent:0};
  const tar=charmDB.levels.find(x=>x.level===s.target);
  return {req,power:tar.power_total-cur.power_total,stat:tar.stat_total_percent-cur.stat_total_percent};
}
function metric(label,value){return `<div class="metric"><span>${h(label)}</span><strong>${h(value)}</strong></div>`}
function summaryBox(label,value,complete=false){return `<div class="summary-box ${complete?"complete":""}"><span>${h(label)}</span><strong>${h(value)}</strong></div>`}
function summaryText(key){
  const terms={
    en:{total:"Total Required",owned:"Owned",remaining:"Remaining"},
    ar:{total:"العدد الكلي المطلوب",owned:"الموجود لديك",remaining:"العدد المتبقي"},
    tr:{total:"Toplam Gerekli",owned:"Sahip Olunan",remaining:"Kalan"},
    fr:{total:"Total requis",owned:"Possédé",remaining:"Restant"},
    es:{total:"Total necesario",owned:"Disponible",remaining:"Restante"},
    de:{total:"Insgesamt benötigt",owned:"Vorhanden",remaining:"Verbleibend"},
    ko:{total:"총 필요량",owned:"보유량",remaining:"남은 수량"},
    ja:{total:"必要合計",owned:"所持数",remaining:"残り"},
    zh:{total:"所需总数",owned:"已有数量",remaining:"剩余数量"}
  };
  return (terms[state.language]||terms.en)[key];
}
function summaryDetailed(label,remaining,total,owned=0,complete=false){
  const hasOwned=Number(owned)>0;
  return `<div class="summary-box summary-detailed ${complete?"complete":""}">
    <div class="summary-material-title">${h(label)}</div>
    <div class="summary-number-line total-line"><small>${h(summaryText("total"))}</small><strong>${fmt(total)}</strong></div>
    ${hasOwned?`<div class="summary-number-line owned-line"><small>${h(summaryText("owned"))}</small><strong>${fmt(owned)}</strong></div>
    <div class="summary-number-line remaining-line"><small>${h(summaryText("remaining"))}</small><strong>${fmt(remaining)}</strong></div>`:""}
  </div>`;
}
const emptySummaryLabels={
  en:"Choose a current level and a higher target to see your requirements.",
  ar:"اختر المستوى الحالي ثم هدفًا أعلى لعرض المتطلبات.",
  tr:"Gereksinimleri görmek için mevcut seviyeyi ve daha yüksek bir hedefi seçin.",
  fr:"Choisissez un niveau actuel puis une cible supérieure pour afficher les besoins.",
  es:"Elige el nivel actual y un objetivo superior para ver los requisitos.",
  de:"Wähle die aktuelle Stufe und ein höheres Ziel, um den Bedarf zu sehen.",
  ko:"현재 레벨과 더 높은 목표를 선택하면 필요한 재료가 표시됩니다.",
  ja:"現在のレベルとより高い目標を選ぶと必要素材が表示されます。",
  zh:"选择当前等级和更高目标后即可查看所需材料。"
};
function emptySummary(){return `<div class="summary-empty"><span aria-hidden="true">↗</span><p>${h(emptySummaryLabels[state.language]||emptySummaryLabels.en)}</p></div>`;}
function setSummaryState(id,count){
  const grid=document.getElementById(id);
  grid.closest(".summary-card")?.classList.toggle("has-results",count>0);
  return grid;
}
function renderGear(){
  if(!built.gear) return;
  let total={satin:0,threads:0,vision:0,power:0,stat:0,deployment:0,count:0};
  document.querySelectorAll("#gearCards .gear-compact-card").forEach(card=>{
    const s=state.gear[card.dataset.id],calc=gearCalc(s);
    const active=s.target>s.current&&s.target>=0;
    s.enabled=active;
    card.classList.toggle("enabled",active);
    const box=card.querySelector(".gear-inline-result");
    if(!calc){box.innerHTML="";return;}
    total.count++;Object.keys(calc.req).forEach(k=>total[k]+=calc.req[k]);total.power+=calc.power;total.stat+=calc.stat;
    total.deployment+=calc.deployment;
    box.innerHTML=`
      <span class="gear-result-title">${tr("required")}</span>
      <div class="gear-result-metrics">
        ${metric(tr("satin"),fmt(calc.req.satin))}
        ${metric(tr("threads"),fmt(calc.req.threads))}
        ${metric(tr("visionMaterial"),fmt(calc.req.vision))}
        ${metric(tr("powerGain"),fmt(calc.power))}
      </div>`;
  });
  document.getElementById("gearSelectedCount").textContent=`${total.count} ${tr("pieces")}`;
  document.getElementById("copyGear").disabled=total.count===0;
  const rem={
    satin:Math.max(0,total.satin-state.gearOwned.satin),
    threads:Math.max(0,total.threads-state.gearOwned.threads),
    vision:Math.max(0,total.vision-state.gearOwned.vision)
  };
  const gearSummary=setSummaryState("gearSummary",total.count);
  gearSummary.innerHTML=total.count===0?emptySummary():
    summaryDetailed(tr("satin"),rem.satin,total.satin,state.gearOwned.satin,rem.satin===0&&total.satin>0)+
    summaryDetailed(tr("threads"),rem.threads,total.threads,state.gearOwned.threads,rem.threads===0&&total.threads>0)+
    summaryDetailed(tr("visionMaterial"),rem.vision,total.vision,state.gearOwned.vision,rem.vision===0&&total.vision>0)+
    summaryBox(tr("powerGain"),fmt(total.power))+
    summaryBox(gainedStatLabel("attack"),`${total.stat.toFixed(2)}%`)+
    summaryBox(gainedStatLabel("defense"),`${total.stat.toFixed(2)}%`)+
    (total.deployment>0?summaryBox(tr("deploymentGain"),fmt(total.deployment)):"");
}
function renderCharms(){
  if(!built.charms) return;
  let total={guides:0,designs:0,power:0,stat:0,count:0};
  document.querySelectorAll("#charmCards .charm-compact-row").forEach(card=>{
    const group=card.closest(".charm-equipment-card");
    const s=state.charms[group.dataset.slot][card.dataset.type],calc=charmCalc(s);
    card.classList.toggle("enabled",s.target>s.current);
    const box=card.querySelector(".charm-inline-result");
    if(!calc){ box.innerHTML=""; return; }
    total.count++; total.guides+=calc.req.guides;total.designs+=calc.req.designs;total.power+=calc.power;total.stat+=calc.stat;
    box.innerHTML=`<span class="result-label">${h(tr("required"))}</span><span class="inline-material"><strong>${fmt(calc.req.guides)}</strong><small>${h(tr("guides"))}</small></span><span class="inline-material"><strong>${fmt(calc.req.designs)}</strong><small>${h(tr("designs"))}</small></span>`;
  });
  document.querySelectorAll("#charmCards .charm-equipment-card").forEach(group=>{
    const active=charmDB.types.filter(type=>state.charms[group.dataset.slot][type.id].target>state.charms[group.dataset.slot][type.id].current).length;
    const badge=group.querySelector(".charm-active-count");
    if(badge) badge.textContent=`${active} / 3`;
  });
  document.getElementById("charmSelectedCount").textContent=`${total.count} / 18`;
  document.getElementById("copyCharms").disabled=total.count===0;
  const rem={guides:Math.max(0,total.guides-state.charmOwned.guides),designs:Math.max(0,total.designs-state.charmOwned.designs)};
  const charmSummary=setSummaryState("charmSummary",total.count);
  charmSummary.innerHTML=total.count===0?emptySummary():
    summaryDetailed(tr("guides"),rem.guides,total.guides,state.charmOwned.guides,rem.guides===0&&total.guides>0)+
    summaryDetailed(tr("designs"),rem.designs,total.designs,state.charmOwned.designs,rem.designs===0&&total.designs>0)+
    summaryBox(tr("powerGain"),fmt(total.power))+
    summaryBox(gainedStatLabel("health"),`${total.stat.toFixed(2)}%`)+
    summaryBox(gainedStatLabel("lethality"),`${total.stat.toFixed(2)}%`);
}
function renderAll(){applyLanguage();renderGear();renderCharms();if(built.infusion) window.SaifKSInfusion.render();}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1700)}
async function copyText(text){
  try{await navigator.clipboard.writeText(text);toast(tr("copied"));}
  catch(error){console.error("Clipboard write failed",error);toast(uiText("copyFailed"));}
}
function copyGear(){
  const lines=[`SaifKS.com | ${tr("gearCopyTitle")}`];
  let req={satin:0,threads:0,vision:0};
  gearDB.slots.forEach(slot=>{
    const s=state.gear[slot.id],c=gearCalc(s); if(!c)return;
    Object.keys(req).forEach(k=>req[k]+=c.req[k]);
    lines.push(`${nameOf(slot.id,slot.name)}: ${s.current<0?tr("disabled"):gearDB.levels[s.current].display_name} → ${gearDB.levels[s.target].display_name}`);
  });
  const rem={satin:Math.max(0,req.satin-state.gearOwned.satin),threads:Math.max(0,req.threads-state.gearOwned.threads),vision:Math.max(0,req.vision-state.gearOwned.vision)};
  const gearMaterials=[
    [tr("satin"),req.satin,rem.satin,state.gearOwned.satin],
    [tr("threads"),req.threads,rem.threads,state.gearOwned.threads],
    [tr("visionMaterial"),req.vision,rem.vision,state.gearOwned.vision]
  ];
  gearMaterials.forEach(([label,total,left,owned])=>{
    if(!total)return;
    lines.push(`${label}`);
    lines.push(`${summaryText("total")}: ${fmt(total)}`);
    if(Number(owned)>0){
      lines.push(`${summaryText("owned")}: ${fmt(owned)}`);
      lines.push(`${summaryText("remaining")}: ${fmt(left)}`);
    }
  });
  if(gearMaterials.some(([,total,left,owned])=>total>0&&Number(owned)>0&&left===0)) lines.push(tr("completed"));
  copyText(lines.join("\n"));
}
function copyCharms(){
  const lines=[`SaifKS.com | ${tr("charmsCopyTitle")}`];
  let req={guides:0,designs:0};
  gearDB.slots.forEach(slot=>{
    charmDB.types.forEach((type,index)=>{
      const s=state.charms?.[slot.id]?.[type.id],c=s?charmCalc(s):null; if(!c)return;
      req.guides+=c.req.guides;req.designs+=c.req.designs;
      lines.push(`${nameOf(slot.id,slot.name)} - ${tr("charm")} ${index+1}: ${s.current} → ${s.target}`);
    });
  });
  const rem={guides:Math.max(0,req.guides-state.charmOwned.guides),designs:Math.max(0,req.designs-state.charmOwned.designs)};
  const charmMaterials=[
    [tr("guides"),req.guides,rem.guides,state.charmOwned.guides],
    [tr("designs"),req.designs,rem.designs,state.charmOwned.designs]
  ];
  charmMaterials.forEach(([label,total,left,owned])=>{
    if(!total)return;
    lines.push(`${label}`);
    lines.push(`${summaryText("total")}: ${fmt(total)}`);
    if(Number(owned)>0){
      lines.push(`${summaryText("owned")}: ${fmt(owned)}`);
      lines.push(`${summaryText("remaining")}: ${fmt(left)}`);
    }
  });
  if(charmMaterials.some(([,total,left,owned])=>total>0&&Number(owned)>0&&left===0)) lines.push(tr("completed"));
  copyText(lines.join("\n"));
}
document.getElementById("copyGear").addEventListener("click",copyGear);
document.getElementById("copyCharms").addEventListener("click",copyCharms);
document.getElementById("resetGear").addEventListener("click",(event)=>{
  event.preventDefault();
  if(!window.confirm(uiText("confirmGear"))) return;
  const y=window.scrollY;
  state.gear={};
  state.gearOwned={satin:0,threads:0,vision:0};
  ["ownedSatin","ownedThreads","ownedVision"].forEach(id=>{
    const el=document.getElementById(id);
    if(el){ el.value=""; el.blur(); }
  });
  buildGearCards();
  renderGear();
  saveState();
  requestAnimationFrame(()=>window.scrollTo({top:y,left:0,behavior:"instant"}));
});
document.getElementById("resetCharms").addEventListener("click",(event)=>{
  event.preventDefault();
  if(!window.confirm(uiText("confirmCharms"))) return;
  const y=window.scrollY;
  state.charms={};
  state.charmOpen={};
  state.charmOwned={guides:0,designs:0};
  ["ownedGuides","ownedDesigns"].forEach(id=>{
    const el=document.getElementById(id);
    if(el){ el.value=""; el.blur(); }
  });
  buildCharmCards();
  renderCharms();
  saveState();
  requestAnimationFrame(()=>window.scrollTo({top:y,left:0,behavior:"instant"}));
});
document.getElementById("homeBtn").addEventListener("click",(event)=>{
  event.preventDefault();
  localStorage.setItem(langKey,state.language);
  location.href="../index.html?lang="+encodeURIComponent(state.language);
});


const brandHomeLink=document.getElementById("brandHomeLink");
if(brandHomeLink){
  brandHomeLink.addEventListener("click",(event)=>{
    event.preventDefault();
    localStorage.setItem(langKey,state.language);
    location.href="../index.html?lang="+encodeURIComponent(state.language);
  });
}

window.addEventListener("storage",(event)=>{
  if(state && event.key===langKey && event.newValue && i18n[event.newValue] && event.newValue!==state.language){
    const explicitLanguage=new URLSearchParams(location.search).get("lang");
    if(i18n[explicitLanguage]) return;
    state.language=event.newValue;
    saveState();
    rebuildVisibleCards();
    renderAll();
  }
});

init().catch(err=>{
  console.error(err);
  document.documentElement.classList.add("app-ready");
  document.body.innerHTML=`<main style="padding:30px;color:white">${tr("loadError")}</main>`;
});

// Keep form text large enough to avoid automatic focus zoom on mobile.
document.querySelectorAll('input, select, textarea').forEach((el)=>{
  el.style.fontSize='16px';
  el.addEventListener('focus',()=>{ el.style.fontSize='16px'; },{passive:true});
});
document.addEventListener('wheel',(e)=>{
  const active=document.activeElement;
  if(active && active.matches('input[type="number"]')) active.blur();
},{passive:true});
