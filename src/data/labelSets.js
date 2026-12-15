// Label sets: one tap on the printer prints several labels together.
// Open Heart is copied from Vigilant's own CVICU Open Heart video (the labels,
// wording and change intervals as printed there). Each hospital builds its own
// sets on the printer; this is the example shown in the video.
// kind 'med' = medication or line label; kind 'misc' = a label from miscLabels.js by name.
// tri: false = drug information with no warning triangle (as printed in the video).
export const labelSets = {
  'Open Heart': [
    { kind: 'med', line1: 'Primary Infusion', line2: 'Primary Infusion', hrs: 96 },
    { kind: 'med', line1: 'Insulin', line2: 'Insulin', hrs: 24, warn: 'decreases blood sugar\nmonitor blood sugar levels' },
    { kind: 'med', line1: 'Dexmedetomidine', line2: 'Precedex', hrs: 96, warn: 'sedation' },
    { kind: 'med', line1: 'Propofol', line2: 'Diprivan', hrs: 12, warn: 'anesthetic\nmonitor for resp depression' },
    { kind: 'med', line1: 'Aminocaproic acid', line2: 'Amicar', hrs: 96, warn: 'hemostatic agent', tri: false },
    { kind: 'misc', name: 'PA Catheter' },
    { kind: 'misc', name: 'Art Line' },
    { kind: 'med', line1: 'Norepinephrine', line2: 'Levophed', hrs: 96, warn: 'increases BP\nvasoconstrictor' },
    { kind: 'med', line1: 'Nitroglycerin', line2: 'Nitro-Bid', hrs: 96, warn: 'lowers BP\nvasodilator' },
  ],
};
