// Example medication labels for the printer demo. Hours are the most common
// published change rules; every hospital sets its own on the printer.
// line1 = brand (or the only name), line2 = generic.
export const medCategories = [
  { id: 'vaso', label: 'Vasoactive', hrs: 96, items: [
    { line1: 'Levophed', line2: 'Norepinephrine', warn: 'vasopressor' },
    { line1: 'Epinephrine', line2: 'Adrenalin', warn: 'vasopressor' },
    { line1: 'Vasostrict', line2: 'Vasopressin', warn: 'vasopressor' },
    { line1: 'Phenylephrine', line2: 'Neo-Synephrine', warn: 'vasopressor' },
    { line1: 'Dopamine', line2: 'Dopamine', warn: 'vasopressor' },
    { line1: 'Dobutamine', line2: 'Dobutamine', warn: 'inotrope' },
    { line1: 'Cardene', line2: 'Nicardipine', warn: 'antihypertensive' },
    { line1: 'Nitroglycerin', line2: 'Tridil', warn: 'vasodilator' },
  ] },
  { id: 'sed', label: 'Sedation/\nParalytic', hrs: 96, items: [
    { line1: 'Diprivan', line2: 'Propofol', warn: 'Exp 12 hr\nsedation', hrs: 12 },
    { line1: 'Precedex', line2: 'Dexmedetomidine', warn: 'sedation' },
    { line1: 'Midazolam', line2: 'Versed', warn: 'sedation' },
    { line1: 'Fentanyl', line2: 'Sublimaze', warn: 'opioid' },
    { line1: 'Ketamine', line2: 'Ketalar', warn: 'sedation' },
    { line1: 'Nimbex', line2: 'Cisatracurium', warn: 'paralyzing agent' },
    { line1: 'Rocuronium', line2: 'Zemuron', warn: 'paralyzing agent' },
    { line1: 'Vecuronium', line2: 'Norcuron', warn: 'paralyzing agent' },
  ] },
  { id: 'abx', label: 'ABX/\nInterMeds', hrs: 24, items: [
    { line1: 'Vancomycin', line2: 'Vancocin', warn: 'antibiotic' },
    { line1: 'Zosyn', line2: 'Pip/Tazo', warn: 'antibiotic' },
    { line1: 'Cefepime', line2: 'Maxipime', warn: 'antibiotic' },
    { line1: 'Ceftriaxone', line2: 'Rocephin', warn: 'antibiotic' },
    { line1: 'Meropenem', line2: 'Merrem', warn: 'antibiotic' },
    { line1: 'Acyclovir', line2: 'Zovirax', warn: 'antiviral' },
    { line1: 'Ofirmev', line2: 'Acetaminophen', warn: '' },
    { line1: 'Calcium Glu', line2: 'Calcium Gluconate', warn: '' },
    { line1: 'Magnesium', line2: 'Magnesium Sulfate', warn: '' },
    { line1: 'Potassium Cl', line2: 'Potassium Chloride', warn: '' },
  ] },
  { id: 'fluids', label: 'Fluids', hrs: 96, items: [
    { line1: '0.9% Sodium Chloride', line2: 'Normal Saline', warn: '' },
    { line1: "Lactated Ringer's", line2: 'LR', warn: '' },
    { line1: 'D5W', line2: 'Dextrose 5%', warn: '' },
    { line1: 'D5 1/2 NS', line2: 'Dextrose 5% / 0.45% NaCl', warn: '' },
    { line1: 'Plasma-Lyte A', line2: 'Multiple Electrolytes', warn: '' },
  ] },
  { id: 'drips', label: 'Drips', hrs: 96, items: [
    { line1: 'Amiodarone', line2: 'Nexterone', warn: 'antiarrhythmic' },
    { line1: 'Heparin', line2: 'Heparin', warn: 'anticoagulant' },
    { line1: 'Insulin', line2: 'Regular Insulin', warn: 'decreases\nblood sugar' },
    { line1: 'Cardizem', line2: 'Diltiazem', warn: 'antiarrhythmic' },
    { line1: 'Esmolol', line2: 'Brevibloc', warn: 'beta blocker' },
    { line1: 'Argatroban', line2: 'Argatroban', warn: 'anticoagulant' },
    { line1: 'Bivalirudin', line2: 'Angiomax', warn: 'anticoagulant' },
  ] },
];
