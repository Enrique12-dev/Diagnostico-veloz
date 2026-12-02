// Base educativa de relaciones entre síntomas y afecciones.
// Las coincidencias NO constituyen probabilidades ni diagnósticos médicos.
const conditions = [
  { name: "Resfriado común", symptoms: ["cabeza", "ojos", "nariz", "articulaciones"], note: "Puede acompañarse de congestión, estornudos, secreción nasal y malestar general." },
  { name: "Gripe", symptoms: ["cabeza", "cuello", "espalda", "articulaciones"], note: "Suele producir fiebre, tos, cansancio y dolores musculares." },
  { name: "Sinusitis", symptoms: ["ojos", "nariz", "dental", "cabeza"], note: "Puede causar presión facial, congestión nasal y secreción espesa." },
  { name: "Migraña", symptoms: ["cabeza", "ojos", "cuello", "estomago"], note: "Puede asociarse con náuseas y sensibilidad a la luz o al sonido." },
  { name: "Infección viral", symptoms: ["cabeza", "articulaciones", "espalda", "estomago"], note: "Es una categoría amplia; las manifestaciones dependen del virus." },
  { name: "Infección estomacal", symptoms: ["estomago", "espalda"], note: "Puede acompañarse de diarrea, vómitos, fiebre o deshidratación." },
  { name: "Reflujo gástrico", symptoms: ["estomago", "pecho", "cuello"], note: "Puede causar ardor que asciende desde el estómago hacia el pecho o la garganta." },
  { name: "Gastritis", symptoms: ["estomago", "pecho"], note: "Puede provocar ardor o dolor en la parte superior del abdomen, náuseas o llenura." },
  { name: "Dolor muscular", symptoms: ["cuello", "espalda", "cabeza"], note: "Puede relacionarse con esfuerzo, tensión o postura; no identifica por sí solo la causa." },
  { name: "Artritis", symptoms: ["articulaciones", "cuello", "espalda"], note: "Puede producir dolor, inflamación y rigidez articular." },
  { name: "Alergia", symptoms: ["ojos", "nariz", "cabeza"], note: "Son frecuentes el picor ocular, lagrimeo, estornudos y congestión." },
  { name: "Infección dental", symptoms: ["dental", "cabeza"], note: "Puede acompañarse de hinchazón, fiebre, sensibilidad o dolor al masticar. Requiere valoración odontológica." },
  { name: "Infección de garganta", symptoms: ["cuello", "cabeza"], note: "Puede causar dolor al tragar, fiebre o inflamación de garganta." },
  { name: "Infección urinaria", symptoms: ["estomago", "espalda"], note: "Puede acompañarse de ardor al orinar, urgencia o aumento de frecuencia urinaria." },
  { name: "Problemas cardíacos", symptoms: ["pecho", "espalda", "cuello", "estomago"], note: "El dolor o presión torácica puede tener causas graves. No es posible descartarlas mediante esta herramienta." },
  { name: "Conjuntivitis", symptoms: ["ojos"], note: "Puede causar enrojecimiento, secreción, picazón o sensación arenosa." },
  { name: "Ojo seco", symptoms: ["ojos"], note: "Puede causar ardor, sensación de arenilla, irritación o visión fluctuante." },
  { name: "Glaucoma agudo", symptoms: ["ojos"], note: "El dolor ocular intenso, ojo rojo, visión borrosa o halos puede ser una emergencia oftalmológica." },
  { name: "Rinitis", symptoms: ["nariz"], note: "Puede producir estornudos, picazón, secreción o congestión nasal." },
  { name: "Sequedad nasal", symptoms: ["nariz"], note: "Puede provocar irritación, costras o pequeñas hemorragias nasales." },
  { name: "Pólipos nasales", symptoms: ["nariz"], note: "Suelen asociarse con obstrucción nasal y disminución del olfato; el dolor no es específico." },
  { name: "Caries dental", symptoms: ["dental"], note: "Puede causar dolor localizado o sensibilidad al frío, calor o dulce." },
  { name: "Sensibilidad dental", symptoms: ["dental"], note: "Puede provocar dolor breve ante estímulos fríos, calientes, dulces o ácidos." },
  { name: "Bruxismo", symptoms: ["dental"], note: "Puede asociarse con apretamiento de mandíbula, desgaste dental o dolor al despertar." },
  { name: "Cefalea tensional", symptoms: ["cabeza"], note: "A menudo se describe como presión u opresión, aunque debe evaluarse según sus características." },
  { name: "Cefalea en racimos", symptoms: ["cabeza", "ojos"], note: "Puede causar dolor muy intenso alrededor de un ojo, lagrimeo o congestión nasal del mismo lado." },
  { name: "Contractura cervical", symptoms: ["cuello"], note: "Puede generar rigidez y limitación del movimiento del cuello." },
  { name: "Tortícolis", symptoms: ["cuello"], note: "Produce dolor y dificultad para girar o inclinar el cuello." },
  { name: "Lumbalgia", symptoms: ["espalda"], note: "Es dolor en la zona baja de la espalda y puede tener distintas causas." },
  { name: "Ciática", symptoms: ["espalda"], note: "El dolor puede extenderse desde la zona lumbar hacia glúteo y pierna." },
  { name: "Escoliosis", symptoms: ["espalda"], note: "Es una curvatura de la columna; algunas personas presentan dolor y otras no." },
  { name: "Tendinitis", symptoms: ["articulaciones"], note: "Puede causar dolor localizado cerca de un tendón, a menudo al mover la zona." },
  { name: "Artrosis", symptoms: ["articulaciones"], note: "Puede producir dolor relacionado con el movimiento y rigidez." },
  { name: "Úlcera gástrica", symptoms: ["estomago"], note: "Puede causar dolor o ardor abdominal; vómito con sangre o heces negras requieren atención urgente." },
  { name: "Intolerancia alimentaria", symptoms: ["estomago"], note: "Puede relacionarse con gases, distensión, diarrea o dolor después de ciertos alimentos." }
];

const form = document.getElementById("symptomForm");
const results = document.getElementById("results");
const resultList = document.getElementById("resultList");
const resultIntro = document.getElementById("resultIntro");
const urgentAlert = document.getElementById("urgentAlert");
const selectedCount = document.getElementById("selectedCount");
const checkboxes = [...document.querySelectorAll('input[name="symptoms"]')];

function selectedSymptoms() {
  return checkboxes.filter(box => box.checked).map(box => box.value);
}

function updateCount() {
  const count = selectedSymptoms().length;
  selectedCount.textContent = `${count} ${count === 1 ? "síntoma seleccionado" : "síntomas seleccionados"}`;
}

checkboxes.forEach(box => box.addEventListener("change", updateCount));

document.getElementById("clearBtn").addEventListener("click", () => {
  checkboxes.forEach(box => { box.checked = false; });
  updateCount();
  results.hidden = true;
  resultList.replaceChildren();
  urgentAlert.hidden = true;
});

form.addEventListener("submit", event => {
  event.preventDefault();
  const selected = selectedSymptoms();
  if (selected.length === 0) {
    alert("Selecciona al menos un síntoma para obtener las coincidencias orientativas.");
    return;
  }

  const matches = conditions.map(condition => {
    const matched = condition.symptoms.filter(symptom => selected.includes(symptom));
    return { ...condition, matched, score: matched.length / condition.symptoms.length };
  })
  .filter(item => item.matched.length > 0)
  .sort((a, b) => b.score - a.score || b.matched.length - a.matched.length || a.name.localeCompare(b.name));

  resultIntro.textContent = `Has seleccionado ${selected.length} ${selected.length === 1 ? "síntoma" : "síntomas"}. Se encontraron ${matches.length} afecciones con al menos una coincidencia.`;
  resultList.replaceChildren();

  matches.forEach(item => {
    const card = document.createElement("article");
    card.className = "result-card";

    const top = document.createElement("div");
    top.className = "result-top";

    const title = document.createElement("h3");
    title.textContent = item.name;

    const score = document.createElement("span");
    score.className = "score";
    score.textContent = `${Math.round(item.score * 100)}% de coincidencia`;

    top.append(title, score);

    const matchedText = document.createElement("p");
    const label = document.createElement("span");
    label.className = "match-label";
    label.textContent = "Síntomas coincidentes: ";
    matchedText.append(label, document.createTextNode(item.matched.map(key => symptomLabels[key]).join(", ") + "."));

    const note = document.createElement("p");
    note.textContent = item.note;
    card.append(top, matchedText, note);
    resultList.append(card);
  });

  const chestPain = selected.includes("pecho");
  const eyePain = selected.includes("ojos");
  urgentAlert.hidden = !(chestPain || eyePain);
  if (chestPain) {
    urgentAlert.innerHTML = "<strong>Atención: seleccionaste dolor de pecho.</strong> El dolor torácico nuevo, intenso, persistente o acompañado de falta de aire, sudor frío, náuseas, mareo, desmayo o dolor hacia brazo, mandíbula o espalda necesita atención de emergencia. No asumas que se trata de reflujo o gastritis.";
  } else if (eyePain) {
    urgentAlert.innerHTML = "<strong>Atención: seleccionaste dolor ocular.</strong> Si es intenso o aparece con ojo rojo, visión borrosa, halos, náuseas o pérdida de visión, busca atención oftalmológica de emergencia.";
  }

  results.hidden = false;
  results.scrollIntoView({ behavior: "smooth", block: "start" });
});

const symptomLabels = {
  ojos: "dolor de ojos",
  nariz: "dolor de nariz",
  dental: "dolor dental",
  cuello: "dolor de cuello",
  espalda: "dolor de espalda",
  cabeza: "dolor de cabeza",
  pecho: "dolor de pecho",
  estomago: "dolor de estómago",
  articulaciones: "dolor de articulaciones"
};

updateCount();
