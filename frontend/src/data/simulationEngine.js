export const PHASES = [
  { id: 'start', label: 'Start', progress: 0 },
  { id: 'response', label: 'Response', progress: 34 },
  { id: 'peak', label: 'Peak Effect', progress: 68 },
  { id: 'recovery', label: 'Recovery', progress: 100 },
];

export const BODY_SYSTEMS = [
  { id: 'nervous', label: 'Nervous System', short: 'Neural', color: '#38bdf8' },
  { id: 'cardiovascular', label: 'Cardiovascular', short: 'Vascular', color: '#f43f5e' },
  { id: 'respiratory', label: 'Respiratory', short: 'Pulmonary', color: '#60a5fa' },
  { id: 'digestive', label: 'Digestive Tract', short: 'Visceral', color: '#f59e0b' },
  { id: 'endocrine', label: 'Endocrine & DNA', short: 'Hormonal', color: '#10b981' },
];

export const DEFAULT_PROFILE = {
  name: 'Subject A-04',
  age: 28,
  sex: 'Male',
  weightKg: 72,
  fitness: 'Average', // Sedentary | Average | Athletic
  condition: 'Healthy', // Healthy | Hypertensive | Asthmatic | Anxious
  location: 'Bhopal, India',
};

export const PRESET_SCENARIOS = [
  {
    id: 'adrenaline-surge',
    title: 'Adrenaline Surge (Fight-or-Flight)',
    prompt: 'Simulate an acute adrenaline surge under high cognitive alertness',
    category: 'Endocrine / Sympathetic',
    badgeColor: '#f59e0b',
    jarvisReply:
      "Hello! I'm BIO-JARVIS. Simulating acute sympathetic adrenaline release across your cardiovascular and neural pathways.",
    insight:
      'Adrenaline prepares your body for action, increasing heart rate, energy and alertness.',
    dnaStatus: 'Stable',
    brainStatus: 'Active',
    // Keyframes at progress 0 (Start), 34 (Response), 68 (Peak Effect), 100 (Recovery)
    keyframes: [
      {
        hr: 61,
        sbp: 109,
        dbp: 68,
        temp: 36.6,
        resp: 13,
        spo2: 99,
        adrenaline: 1.0,
        focus: 68,
        stress: 22,
        alertness: 64,
        cortisol: 1.0,
        dopamine: 1.1,
      },
      {
        hr: 68,
        sbp: 117,
        dbp: 73,
        temp: 36.7,
        resp: 15,
        spo2: 99,
        adrenaline: 2.3,
        focus: 86,
        stress: 64,
        alertness: 84,
        cortisol: 1.6,
        dopamine: 1.7,
      },
      {
        hr: 72,
        sbp: 122,
        dbp: 76,
        temp: 36.8,
        resp: 16,
        spo2: 99,
        adrenaline: 3.2,
        focus: 95,
        stress: 87,
        alertness: 94,
        cortisol: 2.4,
        dopamine: 2.2,
      },
      {
        hr: 64,
        sbp: 113,
        dbp: 71,
        temp: 36.7,
        resp: 14,
        spo2: 99,
        adrenaline: 1.4,
        focus: 76,
        stress: 35,
        alertness: 72,
        cortisol: 1.5,
        dopamine: 1.3,
      },
    ],
    organNotes: {
      brain: 'Prefrontal cortex & amygdala synchronized for rapid threat evaluation.',
      heart: 'Beta-1 adrenergic receptors elevating stroke volume and cardiac output (+18%).',
      lungs: 'Bronchodilation maximizing alveolar O2 exchange at 16 breaths/min.',
      dna: 'Immediate-early stress response genes primed; chromatin integrity stable.',
    },
  },
  {
    id: 'hiit-sprint',
    title: '100m All-Out Sprint',
    prompt: '100m high-intensity anaerobic sprint with VO2 surge',
    category: 'Cardiorespiratory',
    badgeColor: '#f43f5e',
    jarvisReply:
      'Running anaerobic sprint model. Skeletal muscle oxygen demand is spiking 12x above resting baseline.',
    insight:
      'Fast-twitch muscle fibers shift to glycolysis, driving rapid cardiac output and respiratory compensation.',
    dnaStatus: 'Transcriptional',
    brainStatus: 'Motor Peak',
    keyframes: [
      {
        hr: 74,
        sbp: 120,
        dbp: 76,
        temp: 36.7,
        resp: 16,
        spo2: 99,
        adrenaline: 1.4,
        focus: 82,
        stress: 32,
        alertness: 80,
        cortisol: 1.2,
        dopamine: 1.4,
      },
      {
        hr: 138,
        sbp: 148,
        dbp: 82,
        temp: 37.2,
        resp: 28,
        spo2: 97,
        adrenaline: 4.1,
        focus: 90,
        stress: 71,
        alertness: 93,
        cortisol: 2.0,
        dopamine: 2.6,
      },
      {
        hr: 172,
        sbp: 168,
        dbp: 84,
        temp: 37.8,
        resp: 38,
        spo2: 95,
        adrenaline: 5.4,
        focus: 88,
        stress: 82,
        alertness: 96,
        cortisol: 2.9,
        dopamine: 3.1,
      },
      {
        hr: 108,
        sbp: 130,
        dbp: 74,
        temp: 37.4,
        resp: 22,
        spo2: 98,
        adrenaline: 2.1,
        focus: 78,
        stress: 38,
        alertness: 82,
        cortisol: 2.2,
        dopamine: 2.8,
      },
    ],
    organNotes: {
      brain: 'Motor cortex and cerebellum firing rapidly to coordinate stride cadence.',
      heart: 'Sinus tachycardia driving 24 L/min cardiac output to active leg musculature.',
      lungs: 'Minute ventilation surges above 95 L/min to clear rising CO2 & lactate.',
      dna: 'PGC-1alpha mitochondrial biogenesis pathways activated post-sprint.',
    },
  },
  {
    id: 'deep-meditation',
    title: 'Deep Parasympathetic Meditation',
    prompt: '20-minute vagal-tone breathwork & deep mindfulness state',
    category: 'Neuro-Autonomic',
    badgeColor: '#10b981',
    jarvisReply:
      'Engaging vagal nerve parasympathetic dominance. Heart rate variability is climbing smoothly.',
    insight:
      'Slow diaphragmatic breathing activates the vagus nerve, lowering cortisol, blood pressure, and neural noise.',
    dnaStatus: 'Reparative',
    brainStatus: 'Alpha-Theta',
    keyframes: [
      {
        hr: 74,
        sbp: 122,
        dbp: 78,
        temp: 36.7,
        resp: 15,
        spo2: 98,
        adrenaline: 1.1,
        focus: 65,
        stress: 46,
        alertness: 68,
        cortisol: 1.2,
        dopamine: 1.0,
      },
      {
        hr: 63,
        sbp: 114,
        dbp: 72,
        temp: 36.6,
        resp: 10,
        spo2: 99,
        adrenaline: 0.7,
        focus: 80,
        stress: 24,
        alertness: 74,
        cortisol: 0.8,
        dopamine: 1.3,
      },
      {
        hr: 54,
        sbp: 106,
        dbp: 67,
        temp: 36.4,
        resp: 7,
        spo2: 99,
        adrenaline: 0.4,
        focus: 91,
        stress: 11,
        alertness: 78,
        cortisol: 0.5,
        dopamine: 1.6,
      },
      {
        hr: 58,
        sbp: 110,
        dbp: 70,
        temp: 36.5,
        resp: 9,
        spo2: 99,
        adrenaline: 0.6,
        focus: 87,
        stress: 15,
        alertness: 80,
        cortisol: 0.6,
        dopamine: 1.5,
      },
    ],
    organNotes: {
      brain: 'Default mode network quieted; alpha-theta coherence across frontal lobes.',
      heart: 'High heart rate variability (HRV) with calm vagal bradycardia at 54 BPM.',
      lungs: 'Deep 7 breaths/min diaphragmatic cycles maximizing respiratory sinus arrhythmia.',
      dna: 'NF-kB inflammatory signaling suppressed; telomere maintenance protected.',
    },
  },
  {
    id: 'caffeine-espresso',
    title: 'Double Espresso (200mg Caffeine)',
    prompt: '200mg caffeine ingestion blocking adenosine A2A receptors',
    category: 'Neurochemistry',
    badgeColor: '#38bdf8',
    jarvisReply:
      'Simulating adenosine receptor antagonism. Dopamine and norepinephrine sensitivity rising across cortical circuits.',
    insight:
      'Caffeine blocks adenosine fatigue signals, boosting synaptic alertness and mild peripheral vasoconstriction.',
    dnaStatus: 'Stable',
    brainStatus: 'Hyper-Focus',
    keyframes: [
      {
        hr: 68,
        sbp: 116,
        dbp: 74,
        temp: 36.6,
        resp: 14,
        spo2: 99,
        adrenaline: 1.0,
        focus: 62,
        stress: 26,
        alertness: 58,
        cortisol: 1.0,
        dopamine: 1.0,
      },
      {
        hr: 79,
        sbp: 124,
        dbp: 79,
        temp: 36.7,
        resp: 16,
        spo2: 99,
        adrenaline: 1.7,
        focus: 84,
        stress: 42,
        alertness: 86,
        cortisol: 1.4,
        dopamine: 1.8,
      },
      {
        hr: 88,
        sbp: 131,
        dbp: 82,
        temp: 36.9,
        resp: 17,
        spo2: 99,
        adrenaline: 2.1,
        focus: 96,
        stress: 54,
        alertness: 97,
        cortisol: 1.7,
        dopamine: 2.3,
      },
      {
        hr: 74,
        sbp: 120,
        dbp: 76,
        temp: 36.7,
        resp: 15,
        spo2: 99,
        adrenaline: 1.3,
        focus: 79,
        stress: 31,
        alertness: 76,
        cortisol: 1.2,
        dopamine: 1.4,
      },
    ],
    organNotes: {
      brain: 'Adenosine A1/A2A blockade elevates dopaminergic drive and executive focus.',
      heart: 'Mild positive chronotropic effect (+18 BPM) via phosphodiesterase inhibition.',
      lungs: 'Slight bronchodilation and increased central respiratory drive.',
      dna: 'CYP1A2 hepatic enzyme pathway actively metabolizing methylxanthines.',
    },
  },
  {
    id: 'cold-plunge',
    title: 'Ice Bath / Cold Plunge (4°C)',
    prompt: '3-minute cold water immersion at 4 degrees Celsius',
    category: 'Thermoregulation',
    badgeColor: '#22d3ee',
    jarvisReply:
      'Cold shock cascade active. Peripheral vasoconstriction is shunting blood toward vital core organs.',
    insight:
      'Cold exposure triggers a massive norepinephrine & dopamine surge while defending core temperature.',
    dnaStatus: 'Cold Shock',
    brainStatus: 'Alert Spike',
    keyframes: [
      {
        hr: 70,
        sbp: 118,
        dbp: 75,
        temp: 36.7,
        resp: 14,
        spo2: 99,
        adrenaline: 1.0,
        focus: 70,
        stress: 25,
        alertness: 70,
        cortisol: 1.0,
        dopamine: 1.1,
      },
      {
        hr: 106,
        sbp: 146,
        dbp: 90,
        temp: 36.6,
        resp: 28,
        spo2: 98,
        adrenaline: 3.4,
        focus: 88,
        stress: 84,
        alertness: 95,
        cortisol: 1.8,
        dopamine: 2.4,
      },
      {
        hr: 82,
        sbp: 138,
        dbp: 86,
        temp: 36.3,
        resp: 18,
        spo2: 99,
        adrenaline: 2.9,
        focus: 94,
        stress: 62,
        alertness: 98,
        cortisol: 1.6,
        dopamine: 3.4,
      },
      {
        hr: 66,
        sbp: 120,
        dbp: 76,
        temp: 36.5,
        resp: 13,
        spo2: 99,
        adrenaline: 1.6,
        focus: 92,
        stress: 22,
        alertness: 91,
        cortisol: 1.1,
        dopamine: 2.9,
      },
    ],
    organNotes: {
      brain: 'Locus coeruleus releases sustained norepinephrine (+250% mood & focus lift).',
      heart: 'Initial cold-shock tachycardia followed by diving-reflex stabilization.',
      lungs: 'Involuntary cold-gasp reflex transitions to controlled deep exhalations.',
      dna: 'Cold-shock RNA-binding proteins (RBM3) and brown fat UCP1 upregulated.',
    },
  },
  {
    id: 'fever-immune',
    title: 'Acute Viral Fever Cascade',
    prompt: 'Febrile immune response with IL-6 cytokine elevation',
    category: 'Immunology',
    badgeColor: '#ec4899',
    jarvisReply:
      'Hypothalamic thermoregulatory setpoint shifted upward. Pyrogenic immune signaling active across tissues.',
    insight:
      'Elevated core temperature accelerates T-cell proliferation and slows pathogen replication.',
    dnaStatus: 'Cytokine Active',
    brainStatus: 'Fatigued',
    keyframes: [
      {
        hr: 76,
        sbp: 118,
        dbp: 74,
        temp: 37.1,
        resp: 16,
        spo2: 98,
        adrenaline: 1.3,
        focus: 60,
        stress: 44,
        alertness: 58,
        cortisol: 1.5,
        dopamine: 0.9,
      },
      {
        hr: 96,
        sbp: 112,
        dbp: 69,
        temp: 38.2,
        resp: 21,
        spo2: 97,
        adrenaline: 2.0,
        focus: 45,
        stress: 68,
        alertness: 46,
        cortisol: 2.3,
        dopamine: 0.7,
      },
      {
        hr: 108,
        sbp: 108,
        dbp: 66,
        temp: 38.9,
        resp: 24,
        spo2: 96,
        adrenaline: 2.2,
        focus: 34,
        stress: 76,
        alertness: 38,
        cortisol: 2.8,
        dopamine: 0.6,
      },
      {
        hr: 82,
        sbp: 116,
        dbp: 72,
        temp: 37.3,
        resp: 17,
        spo2: 98,
        adrenaline: 1.2,
        focus: 64,
        stress: 38,
        alertness: 62,
        cortisol: 1.6,
        dopamine: 1.0,
      },
    ],
    organNotes: {
      brain: 'Prostaglandin E2 raises hypothalamic thermostat; lethargy conserves metabolic ATP.',
      heart: 'Heart rate climbs ~10 BPM per 1°C temperature rise to meet metabolic demand.',
      lungs: 'Increased respiratory rate dissipates excess thermal load and maintains pH.',
      dna: 'Interferon & cytokine gene transcription heavily upregulated in leukocytes.',
    },
  },
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Synthesizes a custom physiological scenario when the user enters arbitrary text.
 */
export function buildScenarioFromPrompt(rawText) {
  const text = rawText.trim();
  const lower = text.toLowerCase();

  // Check if it closely matches a preset
  const directMatch = PRESET_SCENARIOS.find(
    (s) =>
      s.title.toLowerCase() === lower ||
      s.prompt.toLowerCase() === lower
  );
  if (directMatch) return directMatch;

  // Keyword heuristics for realistic physiological synthesis
  const isExercise =
    /run|sprint|workout|gym|marathon|cardio|lift|cycle|swim|climb|hiit|exercise|training/.test(
      lower
    );
  const isCalm =
    /meditat|sleep|nap|yoga|breath|calm|relax|rest|massage|zen|parasympathetic/.test(
      lower
    );
  const isCold = /cold|ice|plunge|freeze|snow|winter|hypothermia|shower/.test(lower);
  const isHeatOrFever =
    /fever|heat|sauna|hot|sun|dehydrat|infection|virus|flu|burn/.test(lower);
  const isStimulant =
    /coffee|caffeine|espresso|energy|sugar|exam|study|focus|adrenaline|panic|fear|stress|horror|skydiv/.test(
      lower
    );
  const isAltitude = /altitude|mountain|hypoxia|oxygen|space|apnea|hold breath/.test(
    lower
  );

  let base = PRESET_SCENARIOS[0];
  let category = 'Custom Simulation';
  let badgeColor = '#22d3ee';
  let brainStatus = 'Active';
  let dnaStatus = 'Stable';
  let insight =
    'Autonomic and endocrine feedback loops dynamically rebalance oxygen delivery and neural arousal.';

  if (isExercise) {
    base = PRESET_SCENARIOS[1];
    category = 'Exercise Physiology';
    badgeColor = '#f43f5e';
    brainStatus = 'Motor Peak';
    dnaStatus = 'Adaptive';
    insight = `During "${text}", working muscles demand rapid cardiac output and accelerated gas exchange.`;
  } else if (isCalm) {
    base = PRESET_SCENARIOS[2];
    category = 'Parasympathetic Rest';
    badgeColor = '#10b981';
    brainStatus = 'Alpha Calm';
    dnaStatus = 'Reparative';
    insight = `During "${text}", vagal tone rises, decelerating heart rate and shifting neural waves toward restorative coherence.`;
  } else if (isCold) {
    base = PRESET_SCENARIOS[4];
    category = 'Cold Thermogenesis';
    badgeColor = '#22d3ee';
    brainStatus = 'Alert Spike';
    dnaStatus = 'Cold Shock';
    insight = `During "${text}", peripheral vasoconstriction preserves core heat while triggering a surge in norepinephrine.`;
  } else if (isHeatOrFever) {
    base = PRESET_SCENARIOS[5];
    category = 'Thermal / Immune';
    badgeColor = '#ec4899';
    brainStatus = 'Thermal Load';
    dnaStatus = 'Heat-Shock';
    insight = `During "${text}", cutaneous vasodilation and elevated cardiac rate work to dissipate heat and sustain perfusion.`;
  } else if (isAltitude) {
    base = {
      ...PRESET_SCENARIOS[1],
      keyframes: [
        { hr: 72, sbp: 120, dbp: 76, temp: 36.6, resp: 15, spo2: 98, adrenaline: 1.1, focus: 72, stress: 28, alertness: 74, cortisol: 1.1, dopamine: 1.1 },
        { hr: 94, sbp: 132, dbp: 82, temp: 36.5, resp: 23, spo2: 90, adrenaline: 2.2, focus: 68, stress: 62, alertness: 80, cortisol: 1.7, dopamine: 1.3 },
        { hr: 108, sbp: 138, dbp: 86, temp: 36.4, resp: 28, spo2: 86, adrenaline: 2.9, focus: 61, stress: 78, alertness: 84, cortisol: 2.2, dopamine: 1.4 },
        { hr: 84, sbp: 124, dbp: 78, temp: 36.6, resp: 19, spo2: 95, adrenaline: 1.5, focus: 74, stress: 38, alertness: 76, cortisol: 1.4, dopamine: 1.2 },
      ],
    };
    category = 'Hypoxic Adaptation';
    badgeColor = '#818cf8';
    brainStatus = 'Chemo-Drive';
    dnaStatus = 'HIF-1α Active';
    insight = `During "${text}", carotid chemoreceptors drive hyperventilation while HIF-1α pathways adapt cellular oxygen efficiency.`;
  } else if (isStimulant) {
    base = PRESET_SCENARIOS[0];
    category = 'Neuro-Sympathetic';
    badgeColor = '#f59e0b';
    brainStatus = 'Hyper-Focus';
    dnaStatus = 'Stable';
    insight = `During "${text}", catecholamines sharpen prefrontal focus, boost blood pressure, and heighten alertness.`;
  }

  // Slight deterministic variance based on string hash so every custom prompt feels unique
  const hash = text.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const hrJitter = (hash % 7) - 3;
  const tempJitter = ((hash % 3) - 1) * 0.1;

  const keyframes = base.keyframes.map((kf, idx) => ({
    ...kf,
    hr: Math.max(46, Math.round(kf.hr + (idx > 0 ? hrJitter : 0))),
    temp: Number((kf.temp + (idx === 2 ? tempJitter : 0)).toFixed(1)),
  }));

  const shortTitle =
    text.length > 38 ? `${text.slice(0, 36).trim()}…` : text;

  return {
    id: `custom-${Date.now()}`,
    title: shortTitle,
    prompt: text,
    category,
    badgeColor,
    jarvisReply: `Simulating "${shortTitle}". Modeling multi-organ feedback across nervous, cardiovascular, and endocrine systems.`,
    insight,
    dnaStatus,
    brainStatus,
    keyframes,
    organNotes: base.organNotes,
    isCustom: true,
  };
}

/**
 * Computes live physiological snapshot given scenario, timeline progress (0-100),
 * intensity multiplier (0.5 - 2.0), and subject profile.
 */
export function computeTelemetry(scenario, progress, intensity = 1.0, profile = DEFAULT_PROFILE) {
  const kf = scenario.keyframes;
  const anchors = [0, 34, 68, 100];

  let seg = 0;
  if (progress >= 68) seg = 2;
  else if (progress >= 34) seg = 1;

  const startAnchor = anchors[seg];
  const endAnchor = anchors[seg + 1];
  const localT = Math.min(1, Math.max(0, (progress - startAnchor) / (endAnchor - startAnchor)));

  const a = kf[seg];
  const b = kf[seg + 1];

  // Intensity scales delta from resting start frame (kf[0])
  const rest = kf[0];

  // Profile modifiers
  let hrOffset = 0;
  let sbpOffset = 0;
  let dbpOffset = 0;
  let respOffset = 0;

  if (profile.fitness === 'Athletic') hrOffset -= 6;
  if (profile.fitness === 'Sedentary') hrOffset += 8;
  if (profile.age > 45) sbpOffset += Math.round((profile.age - 45) * 0.35);
  if (profile.sex === 'Female') hrOffset += 3;
  if (profile.condition === 'Hypertensive') {
    sbpOffset += 18;
    dbpOffset += 10;
  } else if (profile.condition === 'Asthmatic') {
    respOffset += 3;
  } else if (profile.condition === 'Anxious') {
    hrOffset += 7;
  }

  const applyIntensity = (raw, baseVal) => baseVal + (raw - baseVal) * intensity;

  const rawHr = lerp(a.hr, b.hr, localT);
  const rawSbp = lerp(a.sbp, b.sbp, localT);
  const rawDbp = lerp(a.dbp, b.dbp, localT);
  const rawTemp = lerp(a.temp, b.temp, localT);
  const rawResp = lerp(a.resp, b.resp, localT);
  const rawSpo2 = lerp(a.spo2, b.spo2, localT);
  const rawAdr = lerp(a.adrenaline, b.adrenaline, localT);
  const rawFocus = lerp(a.focus, b.focus, localT);
  const rawStress = lerp(a.stress, b.stress, localT);
  const rawAlert = lerp(a.alertness, b.alertness, localT);
  const rawCortisol = lerp(a.cortisol, b.cortisol, localT);
  const rawDopamine = lerp(a.dopamine, b.dopamine, localT);

  const hr = Math.round(Math.max(42, Math.min(205, applyIntensity(rawHr, rest.hr) + hrOffset)));
  const sbp = Math.round(Math.max(85, Math.min(210, applyIntensity(rawSbp, rest.sbp) + sbpOffset)));
  const dbp = Math.round(Math.max(52, Math.min(130, applyIntensity(rawDbp, rest.dbp) + dbpOffset)));
  const temp = Number(Math.max(35.0, Math.min(40.5, applyIntensity(rawTemp, rest.temp))).toFixed(1));
  const resp = Math.round(Math.max(6, Math.min(46, applyIntensity(rawResp, rest.resp) + respOffset)));
  const spo2 = Math.round(Math.max(82, Math.min(100, applyIntensity(rawSpo2, rest.spo2))));
  const adrenaline = Number(Math.max(0.2, Math.min(8.0, applyIntensity(rawAdr, rest.adrenaline))).toFixed(1));
  const focus = Math.round(Math.max(10, Math.min(99, applyIntensity(rawFocus, rest.focus))));
  const stress = Math.round(Math.max(5, Math.min(99, applyIntensity(rawStress, rest.stress))));
  const alertness = Math.round(Math.max(10, Math.min(99, applyIntensity(rawAlert, rest.alertness))));
  const cortisol = Number(Math.max(0.3, Math.min(6.0, applyIntensity(rawCortisol, rest.cortisol))).toFixed(1));
  const dopamine = Number(Math.max(0.4, Math.min(5.0, applyIntensity(rawDopamine, rest.dopamine))).toFixed(1));

  const hrDeltaPct = Math.round(((hr - rest.hr) / rest.hr) * 100);
  const bpDeltaPct = Math.round(((sbp - rest.sbp) / rest.sbp) * 100);
  const tempDelta = Number((temp - 36.6).toFixed(1));

  // Build 7-point temperature trend curve up to current phase
  const tempSeries = [
    Number((rest.temp - 0.1).toFixed(1)),
    rest.temp,
    Number(lerp(rest.temp, kf[1].temp, 0.7).toFixed(1)),
    Number(applyIntensity(kf[1].temp, rest.temp).toFixed(1)),
    Number(lerp(applyIntensity(kf[1].temp, rest.temp), applyIntensity(kf[2].temp, rest.temp), 0.6).toFixed(1)),
    temp,
    Number(lerp(temp, applyIntensity(kf[3].temp, rest.temp), 0.35).toFixed(1)),
  ];

  // Active phase index
  let activePhaseId = 'start';
  if (progress >= 84) activePhaseId = 'recovery';
  else if (progress >= 50) activePhaseId = 'peak';
  else if (progress >= 18) activePhaseId = 'response';

  return {
    hr,
    sbp,
    dbp,
    temp,
    resp,
    spo2,
    adrenaline,
    focus,
    stress,
    alertness,
    cortisol,
    dopamine,
    hrDeltaPct,
    bpDeltaPct,
    tempDelta,
    tempSeries,
    activePhaseId,
  };
}

/**
 * Generates a 13-sample physiological timeline series across Start -> Initial Response -> Peak -> Recovery
 * for direct binding with React Bits ActivityRibbon.
 */
export function buildTimelineSeries(scenario, intensity = 1.0, profile = DEFAULT_PROFILE) {
  const samples = [
    { progress: 0, label: 'Start (00:00)', phaseLabel: 'Start' },
    { progress: 8, label: 'T+00:30', phaseLabel: 'Start' },
    { progress: 17, label: 'T+01:00', phaseLabel: 'Initial Response' },
    { progress: 25, label: 'T+01:30', phaseLabel: 'Initial Response' },
    { progress: 34, label: 'Response (02:00)', phaseLabel: 'Initial Response' },
    { progress: 45, label: 'T+02:45', phaseLabel: 'Initial Response' },
    { progress: 56, label: 'T+03:30', phaseLabel: 'Peak Response' },
    { progress: 68, label: 'Peak (04:15)', phaseLabel: 'Peak Response' },
    { progress: 76, label: 'T+05:00', phaseLabel: 'Peak Response' },
    { progress: 84, label: 'T+06:00', phaseLabel: 'Recovery' },
    { progress: 92, label: 'T+07:30', phaseLabel: 'Recovery' },
    { progress: 100, label: 'Recovery (09:00)', phaseLabel: 'Recovery' },
  ];

  return samples.map((pt) => {
    const snap = computeTelemetry(scenario, pt.progress, intensity, profile);
    return {
      ...pt,
      value: snap.hr,
      adrenaline: snap.adrenaline,
      temp: snap.temp,
    };
  });
}

