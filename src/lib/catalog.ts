// Admin-friendly catalog: edit tests, packages and prices here.
export type Test = {
  name: string;
  description: string;
  prep?: string;
};

export type Category = {
  slug: string;
  title: string;
  blurb: string;
  tests: Test[];
};

export const categories: Category[] = [
  {
    slug: "clinical-pathology",
    title: "Clinical Pathology",
    blurb: "Routine body fluid analysis for a first look at your health.",
    tests: [
      { name: "Complete Urine Examination", description: "Physical, chemical and microscopic urine analysis.", prep: "First morning mid-stream sample preferred." },
      { name: "Stool Routine & Microscopy", description: "Detects infections, parasites and digestive issues.", prep: "Fresh sample in sterile container." },
      { name: "Semen Analysis", description: "Fertility assessment and sperm health check.", prep: "3–5 days abstinence advised." },
    ],
  },
  {
    slug: "biochemistry",
    title: "Biochemistry",
    blurb: "Metabolic, liver, kidney and lipid profiles.",
    tests: [
      { name: "Fasting Blood Sugar (FBS)", description: "Screening and monitoring of diabetes.", prep: "8–12 hours overnight fasting." },
      { name: "HbA1c", description: "3-month average blood sugar level.", prep: "No fasting required." },
      { name: "Lipid Profile", description: "Cholesterol, HDL, LDL, Triglycerides.", prep: "9–12 hours fasting recommended." },
      { name: "Liver Function Test (LFT)", description: "Comprehensive liver enzyme panel." },
      { name: "Kidney Function Test (KFT)", description: "Urea, Creatinine, Uric acid, electrolytes." },
    ],
  },
  {
    slug: "hematology",
    title: "Hematology",
    blurb: "Blood cell counts, anaemia and clotting studies.",
    tests: [
      { name: "Complete Blood Count (CBC)", description: "RBC, WBC, platelets and haemoglobin." },
      { name: "ESR", description: "Erythrocyte Sedimentation Rate — general inflammation marker." },
      { name: "Peripheral Smear", description: "Microscopic review of blood cell morphology." },
      { name: "PT / INR", description: "Blood clotting time assessment." },
    ],
  },
  {
    slug: "immunology-serology",
    title: "Immunology & Serology",
    blurb: "Infection and immune-response testing.",
    tests: [
      { name: "Widal Test", description: "Screening for typhoid fever." },
      { name: "Dengue NS1 / IgG / IgM", description: "Detection of dengue infection." },
      { name: "CRP (Quantitative)", description: "Acute inflammation marker." },
      { name: "Rheumatoid Factor", description: "Screening for rheumatoid arthritis." },
    ],
  },
  {
    slug: "hormone-testing",
    title: "Hormone Testing",
    blurb: "Thyroid, reproductive and metabolic hormones.",
    tests: [
      { name: "Thyroid Profile (T3, T4, TSH)", description: "Complete thyroid function assessment." },
      { name: "Vitamin D (25-OH)", description: "Vitamin D deficiency screening." },
      { name: "Vitamin B12", description: "B12 deficiency and anaemia screening." },
      { name: "Testosterone / Estradiol", description: "Reproductive hormone evaluation." },
    ],
  },
  {
    slug: "histopathology",
    title: "Histopathology",
    blurb: "Tissue biopsy examination for accurate diagnosis.",
    tests: [
      { name: "Biopsy — Small Specimen", description: "Microscopic examination of tissue biopsies." },
      { name: "Excision Biopsy", description: "Complete surgical specimen analysis." },
      { name: "IHC Markers", description: "Immunohistochemistry for tumour typing.", prep: "Referred by treating specialist." },
    ],
  },
  {
    slug: "cytology",
    title: "Cytology",
    blurb: "Cellular studies including Pap smear and FNAC.",
    tests: [
      { name: "PAP Smear", description: "Cervical cancer screening for women." },
      { name: "FNAC", description: "Fine Needle Aspiration Cytology of lumps and swellings." },
      { name: "Fluid Cytology", description: "Ascitic, pleural and other body fluid analysis." },
    ],
  },
  {
    slug: "microbiology",
    title: "Microbiology",
    blurb: "Culture, sensitivity and infection identification.",
    tests: [
      { name: "Urine Culture & Sensitivity", description: "Identifies UTIs and matching antibiotics." },
      { name: "Blood Culture", description: "Detects bloodstream infections." },
      { name: "Sputum for AFB", description: "Tuberculosis screening." },
      { name: "Wound Swab Culture", description: "Bacterial identification from wounds." },
    ],
  },
];

export type Pkg = {
  slug: string;
  name: string;
  idealFor: string;
  price: string;
  mrp?: string;
  extras?: string[];
  tests: string[];
  featured?: boolean;
};

export const packages: Pkg[] = [
  {
    slug: "prime-health-basic",
    name: "Prime Health Basic",
    idealFor: "Adults above 30 years with no known illness — a baseline yearly check.",
    mrp: "₹ 2,150",
    price: "₹ 999",
    tests: [
      "Anemia — CBC",
      "Diabetes — FBS",
      "Heart — Lipid Profile (Full)",
      "Liver — SGPT",
      "Kidney — Creatinine with GFR, Uric Acid",
      "Thyroid — TSH",
      "Infection — ESR",
      "Bone — Calcium",
      "Urine — Routine & Micro",
    ],
  },
  {
    slug: "prime-health-premium",
    name: "Prime Health Premium",
    idealFor: "Adults 40–45+, family history of lifestyle disease (diabetes, BP, cardiac) or long-standing conditions.",
    mrp: "₹ 7,200",
    price: "₹ 2,999",
    featured: true,
    extras: [
      "M.D. Physician Consultation — Dr. Chirag Saparia",
      "ECG — Electrocardiogram",
    ],
    tests: [
      "Anemia — CBC",
      "Diabetes — FBS, PPBS, HbA1c",
      "Heart — Lipid Profile (Full)",
      "Liver — Bilirubin Total & Direct, SGPT, SGOT, Total Protein, Albumin, Globulin, A:G Ratio, Alkaline Phosphatase",
      "Kidney — Creatinine with GFR, Urea, BUN, Uric Acid",
      "Thyroid Function Test — TSH, T3, T4",
      "Infection — ESR",
      "Electrolytes — Sodium, Potassium, Chloride, Ionized Calcium",
      "Vitamins — B12, D3",
      "Bone — Calcium",
      "Arthritis — RA Factor",
      "Urine — Routine & Micro",
    ],
  },
  {
    slug: "prime-health-exclusive",
    name: "Prime Health Exclusive",
    idealFor: "Known lifestyle disease, chronic illness, long-standing fever or unexplained weight loss.",
    mrp: "₹ 12,100",
    price: "₹ 5,499",
    extras: [
      "M.D. Physician Consultation — Dr. Chirag Saparia",
      "ECG — Electrocardiogram",
    ],
    tests: [
      "Anemia — CBC, Ferritin, Iron",
      "Diabetes — FBS, PPBS, HbA1c",
      "Heart — Lipid Profile (Full), LPa (Lipoprotein a), hs CRP, Homocysteine",
      "Liver — Bilirubin Total & Direct, SGPT, SGOT, Total Protein, Albumin, Globulin, A:G Ratio, Alkaline Phosphatase",
      "Kidney — Creatinine with GFR, Urea, BUN, Uric Acid",
      "Thyroid Function Test — TSH, T3, T4",
      "Electrolytes — Sodium, Potassium, Chloride, Ionized Calcium",
      "Vitamins — B12, D3",
      "Infection — ESR, CRP",
      "Bone — Calcium",
      "Arthritis — RA Factor",
      "Male — PSA · Female — CA-125",
      "Hormones — CEA",
      "Urine — Routine & Micro",
    ],
  },
];
