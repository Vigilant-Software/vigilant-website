// OR Verify example case sets, from Vigilant's anesthesia label templates.
// Each case prints on its label type (Small C, Small D, Small U, Medium A, Medium B):
// the colors are the pre-printed color zones of that label stock, so a drug sits on the
// color its slot has on the stock. An empty name is a blank label.
export const orCases = {
 "small": [
  {
   "k": "sgeneral",
   "label": "General",
   "type": "Small U",
   "reminder": "EXP: Start use w/in 4 hr",
   "rows": [
    [
     [
      "fentaNYL 50 mcg/mL",
      "#6AC4EB"
     ],
     [
      "succinylcholine 20 mg/mL",
      "#FF0000"
     ]
    ],
    [
     [
      "Dilaudid 100 mcg/mL",
      "#6AC4EB"
     ],
     [
      "rocuronium 10 mg/mL",
      "#FF0000"
     ]
    ],
    [
     [
      "midazolam 1 mg/mL",
      "#FD8213"
     ],
     [
      "sugammadex 100 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "ketamine 10 mg/mL",
      "#FEE35A"
     ]
    ],
    [
     [
      "glycopyrrolate 0.2 mg/mL",
      "#A2D65C"
     ],
     [
      "lidocaine 1% (10 mg/mL)",
      "#BDBDBD"
     ]
    ],
    [
     [
      "phenylephrine 100 mcg/mL",
      "#DABDDE"
     ],
     [
      "ePHEDrine 5 mg/mL",
      "#DABDDE"
     ]
    ]
   ]
  },
  {
   "k": "lma",
   "label": "General with LMA",
   "type": "Small D",
   "reminder": "EXP: Start use w/in 4 hr",
   "rows": [
    [
     [
      "fentaNYL 50 mcg/mL",
      "#6AC4EB"
     ],
     [
      "succinylcholine 20 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "",
      "#6AC4EB"
     ],
     [
      "rocuronium 10 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "midazolam 1 mg/mL",
      "#FD8213"
     ],
     [
      "lidocaine 2% (20 mg/mL)",
      "#B1A89E"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "zofran 2 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "glycopyrrolate 0.2 mg/mL",
      "#A2D65C"
     ],
     [
      "ancef 1 gm/10 mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "phenylephrine 100 mcg/mL",
      "#DABDDE"
     ],
     [
      "decadron 4 mg/mL",
      "#FFFFFF"
     ]
    ]
   ]
  },
  {
   "k": "gi",
   "label": "GI",
   "type": "Small C",
   "reminder": "EXP: Start use w/in 4 hr",
   "rows": [
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "lidocaine 1%",
      "#B1A89E"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "lidocaine 1%",
      "#B1A89E"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "lidocaine 1%",
      "#B1A89E"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "lidocaine 1%",
      "#B1A89E"
     ]
    ],
    [
     [
      "",
      "#FFFFFF"
     ],
     [
      "",
      "#FFFFFF"
     ]
    ],
    [
     [
      "",
      "#FFFFFF"
     ],
     [
      "",
      "#FFFFFF"
     ]
    ]
   ]
  },
  {
   "k": "endo",
   "label": "Endoscopy",
   "type": "Small C",
   "reminder": "EXP: Start use w/in 4 hr",
   "rows": [
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "lidocaine 2%",
      "#B1A89E"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "lidocaine 2%",
      "#B1A89E"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "lidocaine 2%",
      "#B1A89E"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "fentaNYL 50 mcg/mL",
      "#4285F4"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "fentaNYL 50 mcg/mL",
      "#4285F4"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "glycopyrrolate 0.2 mg/mL",
      "#34A853"
     ]
    ]
   ]
  },
  {
   "k": "ent",
   "label": "ENT",
   "type": "Small C",
   "reminder": "EXP: Start use w/in 4 hr",
   "rows": [
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "dexamethasone 4 mg/mL",
      "#B1A89E"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "dexamethasone 4 mg/mL",
      "#B1A89E"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "dexamethasone 4 mg/mL",
      "#B1A89E"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "dexamethasone 4 mg/mL",
      "#B1A89E"
     ]
    ],
    [
     [
      "ondansetron 4 mg/mL",
      "#FFFFFF"
     ],
     [
      "ondansetron 4 mg/2mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "ondansetron 4 mg/mL",
      "#FFFFFF"
     ],
     [
      "ondansetron 4 mg/2mL",
      "#FFFFFF"
     ]
    ]
   ]
  },
  {
   "k": "tiva",
   "label": "TIVA",
   "type": "Small D",
   "reminder": "EXP: Start use w/in 4 hr",
   "rows": [
    [
     [
      "fentaNYL 50 mcg/mL",
      "#6AC4EB"
     ],
     [
      "succinylcholine 20 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "remifentanil 50 mcg/mL",
      "#6AC4EB"
     ],
     [
      "rocuronium 10 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "midazolam 1 mg/mL",
      "#FD8213"
     ],
     [
      "lidocaine 2% (20 mg/mL)",
      "#B1A89E"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "Precedex 4 mcg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "glycopyrrolate 0.2 mg/mL",
      "#A2D65C"
     ],
     [
      "ancef 1 gm/10 mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "phenylephrine 100 mcg/mL",
      "#DABDDE"
     ],
     [
      "zofran 2 mg/mL",
      "#FFFFFF"
     ]
    ]
   ]
  },
  {
   "k": "radcath",
   "label": "Radiology and Cath",
   "type": "Small D",
   "reminder": "BUD: Start use w/in 1 hr of vial transfer",
   "rows": [
    [
     [
      "fentaNYL 50 mcg/mL",
      "#6AC4EB"
     ],
     [
      "succinylcholine 20 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "Dilaudid 100 mcg/mL",
      "#6AC4EB"
     ],
     [
      "rocuronium 10 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "midazolam 1 mg/mL",
      "#FD8213"
     ],
     [
      "lidocaine 2%",
      "#B1A89E"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "ondansetron 2 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "glycopyrrolate 0.2 mg/",
      "#A2D65C"
     ],
     [
      "atropine 0.4 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "phenylephrine ____ mcg/mL",
      "#DABDDE"
     ],
     [
      "diphenhydrAMINE 50 mg/mL",
      "#FFFFFF"
     ]
    ]
   ]
  },
  {
   "k": "csection",
   "label": "C-Section",
   "type": "Small D",
   "reminder": "EXP: Start use w/in 4 hr",
   "rows": [
    [
     [
      "Duramorph PF 1 mg/mL",
      "#6AC4EB"
     ],
     [
      "succinylcholine 20 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "fentaNYL 50 mcg/mL",
      "#6AC4EB"
     ],
     [
      "rocuronium 10 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "midazolam 1 mg/mL",
      "#FD8213"
     ],
     [
      "",
      "#B1A89E"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "ketorolac 30 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "glycopyrrolate 0.2 mg/mL",
      "#A2D65C"
     ],
     [
      "pitocin 0.06 units/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "phenylephrine 100 mcg/mL",
      "#DABDDE"
     ],
     [
      "ancef 1 gm/10 mL",
      "#FFFFFF"
     ]
    ]
   ]
  },
  {
   "k": "pain",
   "label": "Pain blocks",
   "type": "Small D",
   "reminder": "EXP: Start use w/in 4 hr",
   "rows": [
    [
     [
      "2% Lidocaine",
      "#6AC4EB"
     ],
     [
      "0.5% Bupivacaine",
      "#EB0628"
     ]
    ],
    [
     [
      "1%Lidocaine",
      "#6AC4EB"
     ],
     [
      "0.25% Bupivacaine",
      "#EB0628"
     ]
    ],
    [
     [
      "0.5% Ropivacaine",
      "#FD8213"
     ],
     [
      "LIPO BUPIV",
      "#B1A89E"
     ]
    ],
    [
     [
      "0.5% Ropivacaine",
      "#FEE35A"
     ],
     [
      "dexamethasone",
      "#FFFFFF"
     ]
    ],
    [
     [
      "",
      "#A2D65C"
     ],
     [
      "Clonidine",
      "#FFFFFF"
     ]
    ],
    [
     [
      "",
      "#DABDDE"
     ],
     [
      "",
      "#FFFFFF"
     ]
    ]
   ]
  }
 ],
 "medium": [
  {
   "k": "general",
   "label": "General",
   "type": "Medium A",
   "reminder": "Expires at 23:59 tonight",
   "rows": [
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "ketamine 4 mg/mL",
      "#FEE35A"
     ]
    ],
    [
     [
      "lidocaine 1%",
      "#B1A89E"
     ],
     [
      "bupivacaine 0.25%",
      "#B1A89E"
     ]
    ],
    [
     [
      "midazolam 1 mg/mL",
      "#FD8213"
     ],
     [
      "bupivacaine 0.25%",
      "#B1A89E"
     ]
    ],
    [
     [
      "fentaNYL 50 mcg/mL",
      "#6AC4EB"
     ],
     [
      "hydromorphone 0.2 mg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "remifentanil 50 mcg/mL",
      "#6AC4EB"
     ],
     [
      "meperidine 25 mg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "succinylcholine 20 mg/mL",
      "#EB0628"
     ],
     [
      "rocuronium 10 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "neostigmine 1 mg/mL",
      "#FFFFFF"
     ],
     [
      "cisatracurium 2 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "glycopyrrolate 0.2 mg/mL",
      "#A2D65C"
     ],
     [
      "atropine 0.4 mg/mL",
      "#A2D65C"
     ]
    ],
    [
     [
      "ePHEDrine 5 mg/mL",
      "#DABDDE"
     ],
     [
      "vasopressin 1 unit/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "phenylephrine 100 mcg/mL",
      "#DABDDE"
     ],
     [
      "EPINEPHrine 10 mcg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "ondansetron 2 mg/mL",
      "#FFFFFF"
     ],
     [
      "labetalol 5 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "tranexamic acid 100 mg/mL",
      "#FFFFFF"
     ],
     [
      "metoclopramide 5 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "dexmedetomidine 4 mcg/mL",
      "#FFFFFF"
     ],
     [
      "sugammadex 100 mg/mL",
      "#FFFFFF"
     ]
    ]
   ]
  },
  {
   "k": "adultga",
   "label": "Adult general",
   "type": "Medium A",
   "reminder": "Expires at 23:59 tonight",
   "rows": [
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ]
    ],
    [
     [
      "2% lidocaine",
      "#B1A89E"
     ],
     [
      "0.5% bupivacaine",
      "#B1A89E"
     ]
    ],
    [
     [
      "Versed 1 mg/mL",
      "#FD8213"
     ],
     [
      "dexamethasone 4 mg/mL",
      "#B1A89E"
     ]
    ],
    [
     [
      "fentaNYL 50 mcg/mL",
      "#6AC4EB"
     ],
     [
      "MORPhine 1 mg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "hydromorphone 0.2 mg/mL",
      "#6AC4EB"
     ],
     [
      "remifentanil 10 mcg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "rocuronium 10 mg/mL",
      "#EB0628"
     ],
     [
      "succinylcholine 20 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "ketamine 10 mg/mL",
      "#FFFFFF"
     ],
     [
      "rocuronium 10 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "Robinul 0.2 mg/mL",
      "#A2D65C"
     ],
     [
      "Reglan 5 mg/mL",
      "#A2D65C"
     ]
    ],
    [
     [
      "ePHEDrine 10 mg/mL",
      "#DABDDE"
     ],
     [
      "phenylephrine 100 mcg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "EPINEPHrine 10 mcg/mL",
      "#DABDDE"
     ],
     [
      "vasopressin 20 u/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "esmolol 10 mg/mL",
      "#FFFFFF"
     ],
     [
      "sugammadex 100 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "ceFAZolin ____ gm",
      "#FFFFFF"
     ],
     [
      "labetalol 5 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "zofran 2 mg/mL",
      "#FFFFFF"
     ],
     [
      "hydrALAZINE 20 mg/mL",
      "#FFFFFF"
     ]
    ]
   ]
  },
  {
   "k": "ob",
   "label": "OB",
   "type": "Medium A",
   "reminder": "Expires at 23:59 tonight",
   "rows": [
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "ketamine 10 mg/mL",
      "#FEE35A"
     ]
    ],
    [
     [
      "lidocaine 2% (20 mg/mL)",
      "#B1A89E"
     ],
     [
      "chloroprocaine",
      "#B1A89E"
     ]
    ],
    [
     [
      "midazolam 1 mg/mL",
      "#FD8213"
     ],
     [
      "bupiv 0.25% EPI 1:200k",
      "#B1A89E"
     ]
    ],
    [
     [
      "fentaNYL 50 mcg/mL",
      "#6AC4EB"
     ],
     [
      "HYDROmorphone 200 mcg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "morPHINE 1 mg/mL",
      "#6AC4EB"
     ],
     [
      "morPHINE 1 mg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "succinylcholine 20 mg/mL",
      "#EB0628"
     ],
     [
      "rocuronium 10 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "neostigmine 1 mg/mL",
      "#FFFFFF"
     ],
     [
      "rocuronium 10 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "glycopyrrolate 0.2 mg/mL",
      "#A2D65C"
     ],
     [
      "atropine 0.4 mg/mL",
      "#A2D65C"
     ]
    ],
    [
     [
      "ePHEDrine 5 mg/mL",
      "#DABDDE"
     ],
     [
      "EPINEPHrine ____ mcg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "vasopressin 1 unit/mL",
      "#DABDDE"
     ],
     [
      "",
      "#DABDDE"
     ]
    ],
    [
     [
      "ceFAZolin 2 gm",
      "#FFFFFF"
     ],
     [
      "metoclopramide 5 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "oxytocin 10 unit/mL",
      "#FFFFFF"
     ],
     [
      "ondansetron 2 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "Bicarb",
      "#FFFFFF"
     ],
     [
      "TXA ____ gm",
      "#FFFFFF"
     ]
    ]
   ]
  },
  {
   "k": "vascular",
   "label": "Vascular",
   "type": "Medium A",
   "reminder": "Expires at 23:59 tonight",
   "rows": [
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "etomidate 2 mg/mL",
      "#FEE35A"
     ]
    ],
    [
     [
      "lidocaine 1% (10 mg/mL)",
      "#B1A89E"
     ],
     [
      "lidocaine 2% (20 mg/mL)",
      "#B1A89E"
     ]
    ],
    [
     [
      "midazolam 1 mg/mL",
      "#FD8213"
     ],
     [
      "Precedex ____ mg/mL",
      "#B1A89E"
     ]
    ],
    [
     [
      "fentaNYL 50 mcg/mL",
      "#6AC4EB"
     ],
     [
      "remifentanil 50 mcg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "SUFentanil 5 mcg/mL",
      "#6AC4EB"
     ],
     [
      "HYDROmorphone 200 mcg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "rocuronium 10 mg/mL",
      "#EB0628"
     ],
     [
      "succinylcholine 20 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "neostigmine 1 mg/mL",
      "#FFFFFF"
     ],
     [
      "vecuronium 1 mg/mL",
      "#FF0000"
     ]
    ],
    [
     [
      "glycopyrrolate 0.2 mg/mL",
      "#A2D65C"
     ],
     [
      "atropine 0.4 mg/mL",
      "#A2D65C"
     ]
    ],
    [
     [
      "ePHEDrine 5 mg/mL",
      "#DABDDE"
     ],
     [
      "EPINEPHrine ____ mcg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "vasopressin 1 unit/mL",
      "#DABDDE"
     ],
     [
      "NORepi ____ mcg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "labetalol 5 mg/mL",
      "#FFFFFF"
     ],
     [
      "heparin 1000 unit/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "ondansetron 2 mg/mL",
      "#FFFFFF"
     ],
     [
      "protamine 10 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "dexamethasone 4 mg/mL",
      "#FFFFFF"
     ],
     [
      "sugammadex 100 mg/mL",
      "#FFFFFF"
     ]
    ]
   ]
  },
  {
   "k": "neuro",
   "label": "Neuro",
   "type": "Medium A",
   "reminder": "Expires at 23:59 tonight",
   "rows": [
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "etomidate 2 mg/mL",
      "#FEE35A"
     ]
    ],
    [
     [
      "lidocaine 1% (10 mg/mL)",
      "#B1A89E"
     ],
     [
      "lidocaine 2% (20 mg/mL)",
      "#B1A89E"
     ]
    ],
    [
     [
      "midazolam 1 mg/mL",
      "#FD8213"
     ],
     [
      "Precedex ____ mg/mL",
      "#B1A89E"
     ]
    ],
    [
     [
      "fentaNYL 50 mcg/mL",
      "#6AC4EB"
     ],
     [
      "remifentanil 50 mcg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "Dilaudid 200 mcg/mL",
      "#6AC4EB"
     ],
     [
      "Dilaudid 200 mcg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "rocuronium 10 mg/mL",
      "#EB0628"
     ],
     [
      "succinylcholine 20 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "neostigmine 1 mg/mL",
      "#FFFFFF"
     ],
     [
      "vecuronium 1 mg/mL",
      "#FF0000"
     ]
    ],
    [
     [
      "glycopyrrolate 0.2 mg/mL",
      "#A2D65C"
     ],
     [
      "atropine 0.4 mg/mL",
      "#A2D65C"
     ]
    ],
    [
     [
      "ePHEDrine 5 mg/mL",
      "#DABDDE"
     ],
     [
      "phenylephrine INF",
      "#DABDDE"
     ]
    ],
    [
     [
      "vasopressin 1 unit/mL",
      "#DABDDE"
     ],
     [
      "EPINEPHrine 10 mcg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "dexamethasone 4 mg/mL",
      "#FFFFFF"
     ],
     [
      "ondansetron 2 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "Cardene 100 mcg/mL",
      "#FFFFFF"
     ],
     [
      "heparin 1000 unit/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "sugammadex 100 mg/mL",
      "#FFFFFF"
     ],
     [
      "protamine 10 mg/mL",
      "#FFFFFF"
     ]
    ]
   ]
  },
  {
   "k": "cardiac",
   "label": "Cardiac",
   "type": "Medium A",
   "reminder": "Expires at 23:59 tonight",
   "rows": [
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "etomidate 2 mg/mL",
      "#FEE35A"
     ]
    ],
    [
     [
      "Calcium chloride 10mg/ml",
      "#B1A89E"
     ],
     [
      "Calcium chloride 10mg/ml",
      "#B1A89E"
     ]
    ],
    [
     [
      "midazolam 1 mg/mL",
      "#FD8213"
     ],
     [
      "Heparin 1000units/ml",
      "#B1A89E"
     ]
    ],
    [
     [
      "fentaNYL 50 mcg/mL",
      "#6AC4EB"
     ],
     [
      "SUFENTA",
      "#6AC4EB"
     ]
    ],
    [
     [
      "SUFENTA",
      "#6AC4EB"
     ],
     [
      "SUFENTA",
      "#6AC4EB"
     ]
    ],
    [
     [
      "rocuronium 10 mg/mL",
      "#EB0628"
     ],
     [
      "",
      "#EB0628"
     ]
    ],
    [
     [
      "sugammadex 100 mg/mL",
      "#FFFFFF"
     ],
     [
      "Protamine 10mg/ml",
      "#BDBDBD"
     ]
    ],
    [
     [
      "Oxymetazoline (ARFIN) Nasal 0.05%",
      "#F3F3F3"
     ],
     [
      "Precedex 4mcg/ml",
      "#F3F3F3"
     ]
    ],
    [
     [
      "Phenylephrine 1mcg/mL",
      "#DABDDE"
     ],
     [
      "Epinephrine 1mcg/ml",
      "#DABDDE"
     ]
    ],
    [
     [
      "",
      "#DABDDE"
     ],
     [
      "",
      "#DABDDE"
     ]
    ],
    [
     [
      "sodium bicarb 8.4% 1mEq/ml",
      "#FFFFFF"
     ],
     [
      "Ondansetron 2 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "sodium bicarb 4.2% 0.5mEq/ml",
      "#FFFFFF"
     ],
     [
      "esmolol 10 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "acetaminophen 10 mg/mL",
      "#FFFFFF"
     ],
     [
      "ceFAZolin 1 gm/10 mL",
      "#FFFFFF"
     ]
    ]
   ]
  },
  {
   "k": "pedi",
   "label": "Pediatrics",
   "type": "Medium A",
   "reminder": "Expires at 23:59 tonight",
   "rows": [
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ]
    ],
    [
     [
      "2% lidocaine",
      "#B1A89E"
     ],
     [
      "0.25% bupivacaine",
      "#B1A89E"
     ]
    ],
    [
     [
      "Versed 1 mg/mL",
      "#FD8213"
     ],
     [
      "",
      "#B1A89E"
     ]
    ],
    [
     [
      "p fentaNYL 25 mcg/mL",
      "#6AC4EB"
     ],
     [
      "MORPhine 1 mg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "hydromorphone 0.2 mg/mL",
      "#6AC4EB"
     ],
     [
      "",
      "#6AC4EB"
     ]
    ],
    [
     [
      "rocuronium 5 mg/mL",
      "#EB0628"
     ],
     [
      "succinylcholine 10 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "ketamine 10 mg/mL",
      "#F3F3F3"
     ],
     [
      "cisatracurium 2 mg/mL",
      "#EB0628"
     ]
    ],
    [
     [
      "Robinul 0.2 mg/mL",
      "#A2D65C"
     ],
     [
      "Reglan 5 mg/mL",
      "#A2D65C"
     ]
    ],
    [
     [
      "ePHEDrine 10 mg/mL",
      "#DABDDE"
     ],
     [
      "phenylephrine 100 mcg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "EPINEPHrine 10 mcg/mL",
      "#DABDDE"
     ],
     [
      "EPINEPHrine 1 mcg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "dexamethasone 4 mg/mL",
      "#FFFFFF"
     ],
     [
      "dexmedetomidine 4 mcg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "ceFAZolin ____ gm",
      "#FFFFFF"
     ],
     [
      "atropine 0.1 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "zofran 2 mg/mL",
      "#FFFFFF"
     ],
     [
      "",
      "#FFFFFF"
     ]
    ]
   ]
  },
  {
   "k": "mbgeneral",
   "label": "General (Medium B)",
   "type": "Medium B",
   "reminder": "Expires at 23:59 tonight",
   "rows": [
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "Precedex 100 mcg/mL",
      "#FEE35A"
     ]
    ],
    [
     [
      "Precedex 4 mcg/mL",
      "#FEE35A"
     ],
     [
      "ketamine 10 mg/mL",
      "#FEE35A"
     ]
    ],
    [
     [
      "midazolam 1 mg/mL",
      "#FD8213"
     ],
     [
      "lidocaine 4%",
      "#B1A89E"
     ]
    ],
    [
     [
      "morphine 10 mg/mL",
      "#6AC4EB"
     ],
     [
      "fentaNYL 50 mcg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "remifentanil 20 mcg/mL",
      "#6AC4EB"
     ],
     [
      "HYDROmorphone 1000 mcg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "cisatracurium 2 mg/mL",
      "#EB0628"
     ],
     [
      "",
      "#FFFFFF"
     ]
    ],
    [
     [
      "rocuronium 10 mg/mL",
      "#EB0628"
     ],
     [
      "",
      "#FFFFFF"
     ]
    ],
    [
     [
      "glycopyrrolate 0.2 mg/mL",
      "#A2D65C"
     ],
     [
      "phenylephrine 100 mcg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "EPINEPHrine 10 mcg/mL",
      "#DABDDE"
     ],
     [
      "ePHEDrine 5 mg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "EPINEPHrine 1 mcg/mL",
      "#DABDDE"
     ],
     [
      "",
      "#DABDDE"
     ]
    ],
    [
     [
      "ketorolac 30 mg/mL",
      "#FFFFFF"
     ],
     [
      "calcium chloride 100 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "ondansetron 2 mg/mL",
      "#FFFFFF"
     ],
     [
      "dexamethasone 4 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "neostigmine 1 mg/mL",
      "#FFFFFF"
     ],
     [
      "sugammadex 100 mg/mL",
      "#FFFFFF"
     ]
    ]
   ]
  },
  {
   "k": "ortho",
   "label": "Orthopedics",
   "type": "Medium B",
   "reminder": "Expires at 23:59 tonight",
   "rows": [
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ]
    ],
    [
     [
      "midazolam 1 mg/mL",
      "#FD8213"
     ],
     [
      "lidocaine 2%",
      "#B1A89E"
     ]
    ],
    [
     [
      "fentanyl 50 mcg/mL",
      "#6AC4EB"
     ],
     [
      "HYDROmorphone 2 mg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "morphine 4mg/ ml",
      "#6AC4EB"
     ],
     [
      "morphine 10 mg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "succinylcholine 20 mg/mL",
      "#EB0628"
     ],
     [
      "neostigmine 1 mg/ml",
      "#FFFFFF"
     ]
    ],
    [
     [
      "rocuronium 10 mg/mL",
      "#EB0628"
     ],
     [
      "",
      "#FFFFFF"
     ]
    ],
    [
     [
      "glycopyrrolate 0.2 mg/mL",
      "#A2D65C"
     ],
     [
      "phenylephrine 40mcg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "ePHEDrine 5 mg/mL",
      "#DABDDE"
     ],
     [
      "phenylephrine 40mcg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "ePHEDrine 5 mg/mL",
      "#DABDDE"
     ],
     [
      "phenylephrine 40mcg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "ketorolac 30 mg/mL",
      "#FFFFFF"
     ],
     [
      "ondansetron 2 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "hydrALAZINE 20 mg/mL",
      "#FFFFFF"
     ],
     [
      "esmolol 10 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "labetalol 5 mg/mL",
      "#FFFFFF"
     ],
     [
      "dexamethasone 4 mg/mL",
      "#FFFFFF"
     ]
    ]
   ]
  },
  {
   "k": "spine",
   "label": "Spine",
   "type": "Medium B",
   "reminder": "Expires at 23:59 tonight",
   "rows": [
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ]
    ],
    [
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ],
     [
      "propofol 10 mg/mL",
      "#FEE35A"
     ]
    ],
    [
     [
      "midazolam 1 mg/mL",
      "#FD8213"
     ],
     [
      "lidocaine 2%",
      "#B1A89E"
     ]
    ],
    [
     [
      "fentanyl 50 mcg/mL",
      "#6AC4EB"
     ],
     [
      "hydromorphone 2 mg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "morphine 4mg/ ml",
      "#6AC4EB"
     ],
     [
      "remifentanil 50 mcg/mL",
      "#6AC4EB"
     ]
    ],
    [
     [
      "succinylcholine 20 mg/mL",
      "#EB0628"
     ],
     [
      "neostigmine 1 mg/ml",
      "#FFFFFF"
     ]
    ],
    [
     [
      "rocuronium 10 mg/mL",
      "#EB0628"
     ],
     [
      "sugammadex 100mg/ml",
      "#FFFFFF"
     ]
    ],
    [
     [
      "glycopyrrolate 0.2 mg/mL",
      "#A2D65C"
     ],
     [
      "phenylephrine 40mcg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "ePHEDrine 5 mg/mL",
      "#DABDDE"
     ],
     [
      "phenylephrine 40mcg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "ePHEDrine 5 mg/mL",
      "#DABDDE"
     ],
     [
      "phenylephrine 40mcg/mL",
      "#DABDDE"
     ]
    ],
    [
     [
      "ceFAZolin 100 mg/mL",
      "#FFFFFF"
     ],
     [
      "ondansetron 2 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "Precedex 4 mcg/mL",
      "#FFFFFF"
     ],
     [
      "esmolol 10 mg/mL",
      "#FFFFFF"
     ]
    ],
    [
     [
      "labetalol 5 mg/mL",
      "#FFFFFF"
     ],
     [
      "dexamethasone 4 mg/mL",
      "#FFFFFF"
     ]
    ]
   ]
  }
 ]
};
