/**
 * Alla priser på sajten. En enda källa: tjänstekorten, prisrutorna,
 * prislistorna på tjänstesidorna och bokningssidan läser härifrån.
 * Kundens prislista 2026-10-11 (fakta.md). Inga priser i Service-schemat.
 *
 * Belopp i kronor som tal. `kr()` formaterar med mellanslag som tusenavgränsare.
 */

export type Prisrad = { id: string; label: string; pris: number };

export type Tillagg = {
  id: string;
  label: string;
  pris: number;
  /** Tillägg i samma grupp utesluter varandra (högst ett). */
  grupp?: "polering" | "lackskydd";
};

export type Tjanstpris = {
  id: string;
  namn: string;
  /** Pris per bilstorlek eller per steg. Saknas: ett fast pris i `pris`. */
  val?: { etikett: "Bilstorlek" | "Antal steg" | "Lackskydd" | "Antal säten"; rader: Prisrad[] };
  pris?: number;
  /** Pristillägg per bilstorlek ovanpå valt pris (polering, kompletta paketet). */
  storlekstillagg?: Prisrad[];
  tillagg: Tillagg[];
  /** Går att välja på /boka. */
  bokningsbar: boolean;
};

const TVATT_TILLAGG: Tillagg[] = [
  { id: "asfalt", label: "Asfalts- och saltborttagning", pris: 99 },
  { id: "flygrost", label: "Flygrostborttagning", pris: 149 },
  { id: "motortvatt", label: "Motortvätt", pris: 399 },
];

/** Kemtvätt av sätena: tillägg till helrekond och invändig rekond (kundens besked 2026-10-15). */
const KEMTVATT_TILLAGG: Tillagg = { id: "kemtvatt-4-saten", label: "Kemtvätt av alla fyra säten, mittsätet ingår", pris: 1000 };

/** Kemtvätt per säte. Visas bara i prislistorna; på /boka skriver kunden enstaka säten i meddelandet. */
export const KEMTVATT_PER_SATE = { label: "Kemtvätt per säte", pris: 250 };

/** Batch 14b: hämtningen inom centrala Örebro är gratis när jobbet kostar över beloppet (Goran via Oscar 2026-11-21, bara inom Örebro enligt Oscar 2026-11-23). Beloppet står bara här. */
export const GRATIS_HAMTNING_OVER = 2000;

const LACKSKYDD_TILLAGG: Tillagg[] = [
  { id: "lackskydd-3", label: "Lackskydd 3 år", pris: 2995, grupp: "lackskydd" },
  { id: "lackskydd-5", label: "Lackskydd 5 år", pris: 3795, grupp: "lackskydd" },
];

export const tjanstpriser: Tjanstpris[] = [
  {
    id: "handtvatt-in-ut",
    namn: "Handtvätt in- och utvändigt",
    val: { etikett: "Bilstorlek", rader: [{ id: "vanlig", label: "Vanlig bil", pris: 499 }, { id: "pickup", label: "Pickup/van", pris: 649 }] },
    tillagg: TVATT_TILLAGG,
    bokningsbar: true,
  },
  {
    id: "utvandig-handtvatt",
    namn: "Utvändig handtvätt",
    val: { etikett: "Bilstorlek", rader: [{ id: "vanlig", label: "Vanlig bil", pris: 349 }, { id: "pickup", label: "Pickup/van", pris: 449 }] },
    tillagg: TVATT_TILLAGG,
    bokningsbar: true,
  },
  {
    id: "invandig-tvatt",
    namn: "Invändig tvätt",
    pris: 349,
    tillagg: [],
    bokningsbar: true,
  },
  // Batch 14b: motortvätten bokad för sig (Goran via Oscar 2026-11-21). Ingen hämtning, som tvättarna.
  {
    id: "motortvatt-utan-tvatt",
    namn: "Motortvätt utan tvätt",
    pris: 599,
    tillagg: [],
    bokningsbar: true,
  },
  {
    id: "helrekond",
    namn: "Helrekond med 6 månaders lackförsegling",
    val: {
      etikett: "Bilstorlek",
      rader: [
        { id: "liten", label: "Liten bil (t.ex. Polo, Golf, Clio)", pris: 1195 },
        { id: "sedan-suv", label: "Sedan/SUV", pris: 1595 },
        { id: "7-sits", label: "7-sitsig bil", pris: 1795 },
        { id: "pickup", label: "Pickup/van", pris: 1995 },
      ],
    },
    tillagg: [
      { id: "motortvatt", label: "Motortvätt", pris: 399 },
      { id: "glasforsegling", label: "Glasförsegling 2 år", pris: 499 },
      // Lätt polering tillbaka 2026-10-16: bara glans, ingen lackkorrigering, skyddet håller 6 månader.
      { id: "latt-polering", label: "Lätt polering, bara glans (skyddet håller 6 månader)", pris: 399, grupp: "polering" },
      { id: "1-stegspolering", label: "1-stegspolering", pris: 1495, grupp: "polering" },
      KEMTVATT_TILLAGG,
    ],
    bokningsbar: true,
  },
  // Batch 14b: Säljklar, in- och utvändigt med lätt polering, samma pris för alla bilstorlekar (prismötet 2026-12-03, Oscar 2026-12-12).
  {
    id: "saljklar",
    namn: "Säljklar, rekond inför bilförsäljning",
    pris: 1995,
    tillagg: [],
    bokningsbar: true,
  },
  {
    id: "invandig-rekond",
    namn: "Invändig rekond",
    pris: 1195,
    tillagg: [KEMTVATT_TILLAGG],
    bokningsbar: true,
  },
  {
    id: "polering",
    namn: "Polering med vax",
    val: {
      etikett: "Antal steg",
      rader: [
        { id: "1", label: "1 steg", pris: 2495 },
        { id: "2", label: "2 steg", pris: 3495 },
        { id: "3", label: "3 steg", pris: 4495 },
      ],
    },
    storlekstillagg: [{ id: "vanlig", label: "Vanlig bil", pris: 0 }, { id: "pickup", label: "Pickup/van", pris: 1000 }],
    tillagg: LACKSKYDD_TILLAGG,
    bokningsbar: true,
  },
  {
    id: "lackskydd",
    namn: "Lackskydd",
    val: {
      etikett: "Lackskydd",
      rader: LACKSKYDD_TILLAGG.map((t) => ({ id: t.id, label: t.label, pris: t.pris })),
    },
    tillagg: [],
    // Säljs bara som tillägg till polering och i det kompletta paketet.
    bokningsbar: false,
  },
  {
    id: "komplett",
    namn: "Komplett paket med lackkorrigering och 3 års lackskydd",
    pris: 7495,
    storlekstillagg: [{ id: "vanlig", label: "Vanlig bil", pris: 0 }, { id: "pickup", label: "Pickup/van", pris: 1495 }],
    tillagg: [],
    bokningsbar: true,
  },
  // Batch 04. Hämtning bokas med kryssrutan på /boka, inte som egen tjänst.
  {
    id: "hamtning",
    namn: "Hämtning och lämning av bil",
    val: {
      etikett: "Bilstorlek",
      rader: [
        { id: "centrala", label: "Inom centrala Örebro", pris: 200 },
        { id: "start", label: "Utanför Örebro, startavgift", pris: 300 },
        { id: "mil", label: "Utanför Örebro, per mil tur och retur", pris: 30 },
      ],
    },
    tillagg: [],
    bokningsbar: false,
  },
  {
    id: "kemtvatt-saten",
    namn: "Kemtvätt av säten",
    val: {
      etikett: "Antal säten",
      rader: [
        { id: "1", label: "1 säte", pris: KEMTVATT_PER_SATE.pris },
        { id: "2", label: "2 säten", pris: KEMTVATT_PER_SATE.pris * 2 },
        { id: "3", label: "3 säten", pris: KEMTVATT_PER_SATE.pris * 3 },
        { id: "4", label: "Alla fyra säten, mittsätet ingår", pris: KEMTVATT_TILLAGG.pris },
      ],
    },
    tillagg: [],
    bokningsbar: true,
  },
  {
    id: "stralkastarpolering",
    namn: "Strålkastarpolering",
    pris: 895,
    tillagg: [],
    bokningsbar: true,
  },
  {
    id: "glasforsegling",
    namn: "Glasförsegling 2 år",
    pris: 799,
    tillagg: [{ id: "bakruta", label: "Även bakrutan", pris: 200 }],
    bokningsbar: true,
  },
  // Batch 14c: däckskifte och däckhotell (Goran 2026-11-17 och via Oscar 2026-11-21). Samma pris för alla bilar, ingen hämtning.
  {
    id: "dackskifte",
    namn: "Däckskifte",
    pris: 399,
    tillagg: [{ id: "falgtvatt", label: "Fälgarna spolas av och rengörs", pris: 300 }],
    bokningsbar: true,
  },
  {
    id: "dackhotell",
    namn: "Däckhotell, en säsong",
    pris: 995,
    tillagg: [],
    bokningsbar: true,
  },
];

export function getTjanstpris(id: string): Tjanstpris | undefined {
  return tjanstpriser.find((t) => t.id === id);
}

/** "1195" -> "1 195". Tusental med mellanslag, enligt fakta.md. */
export function kr(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/** Lägsta pris för en tjänst (från-pris på kort och i prisrutor). */
export function franPris(t: Tjanstpris): number {
  if (t.val) return Math.min(...t.val.rader.map((r) => r.pris));
  return t.pris ?? 0;
}

export type Val = {
  tjanst: string;
  /** id i val.rader (bilstorlek eller steg). */
  val?: string;
  /** id i storlekstillagg. */
  storlek?: string;
  tillagg: string[];
};

/**
 * Räknar fram uppskattat pris från datakällan. Används både i webbläsaren
 * (prisväljaren) och på servern (bokningsmejlet), så att summan aldrig
 * kommer från klienten. Returnerar null om valet är ofullständigt.
 */
export function beraknaPris(v: Val): number | null {
  const t = getTjanstpris(v.tjanst);
  if (!t) return null;
  let summa = 0;
  if (t.val) {
    const rad = t.val.rader.find((r) => r.id === v.val);
    if (!rad) return null;
    summa += rad.pris;
  } else {
    summa += t.pris ?? 0;
  }
  if (t.storlekstillagg) {
    const s = t.storlekstillagg.find((r) => r.id === v.storlek);
    if (!s) return null;
    summa += s.pris;
  }
  const valda = new Set(v.tillagg);
  const grupper = new Set<string>();
  for (const x of t.tillagg) {
    if (!valda.has(x.id)) continue;
    if (x.grupp) {
      if (grupper.has(x.grupp)) return null; // högst ett per grupp
      grupper.add(x.grupp);
    }
    summa += x.pris;
  }
  return summa;
}

/** Läsbar sammanfattning av ett val (till mejlet). */
export function beskrivVal(v: Val) {
  const t = getTjanstpris(v.tjanst);
  if (!t) return null;
  const rad = t.val?.rader.find((r) => r.id === v.val);
  const storlek = t.storlekstillagg?.find((r) => r.id === v.storlek);
  const tillagg = t.tillagg.filter((x) => v.tillagg.includes(x.id));
  return {
    tjanst: t.namn,
    valEtikett: t.val?.etikett ?? (t.storlekstillagg ? "Bilstorlek" : null),
    val: rad ? `${rad.label} (${kr(rad.pris)} kr)` : null,
    storlek: storlek ? `${storlek.label}${storlek.pris ? ` (+${kr(storlek.pris)} kr)` : ""}` : null,
    tillagg: tillagg.map((x) => `${x.label} (${kr(x.pris)} kr)`),
  };
}

/* ---------- prislistor på tjänstesidorna (grundfix 2, batch 02b) ---------- */

export type Prisgrupp = { rubrik?: string; rader: { label: string; pris: string }[] };

/** Fotnoten under prislistan. undefined = standardfotnoten, null = ingen fotnot. */
export const STANDARD_FOTNOT = "* Slutpris beror på bilens storlek och skick.";

const rader = (t: Tjanstpris) => (t.val?.rader ?? []).map((r) => ({ label: r.label, pris: `${kr(r.pris)} kr` }));
const tillaggRader = (t: Tjanstpris) => t.tillagg.map((x) => ({ label: x.label, pris: `${kr(x.pris)} kr` }));
/** Tilläggsgrupp med kemtvätt per säte före raden för alla fyra säten. */
const tillaggMedKemtvatt = (t: Tjanstpris) => {
  const rader = tillaggRader(t);
  const i = rader.findIndex((r) => r.label === KEMTVATT_TILLAGG.label);
  rader.splice(i, 0, { label: KEMTVATT_PER_SATE.label, pris: `${kr(KEMTVATT_PER_SATE.pris)} kr` });
  return rader;
};
const p = (id: string) => getTjanstpris(id)!;

const komplettGrupp = (): Prisgrupp => {
  const k = p("komplett");
  const extra = k.storlekstillagg!.find((s) => s.id === "pickup")!;
  return {
    rubrik: k.namn,
    rader: [
      { label: "Vanlig bil", pris: `${kr(k.pris!)} kr` },
      { label: "Pickup/van", pris: `+${kr(extra.pris)} kr` },
    ],
  };
};

/** Hämtningens rader med gratisraden efter priset inom centrala Örebro (batch 14b). */
const hamtningRader = () => {
  const r = rader(p("hamtning"));
  r.splice(1, 0, { label: `Inom centrala Örebro, när jobbet kostar över ${kr(GRATIS_HAMTNING_OVER)} kr`, pris: "gratis" });
  return r;
};

/** Prislista och från-pris per tjänstesida (sökväg under /tjanster, t.ex. "polering/repborttagning"). */
export const sidPriser: Record<string, { fran: number; grupper: Prisgrupp[]; fotnot?: string | null }> = {
  biltvatt: {
    fran: franPris(p("utvandig-handtvatt")),
    grupper: [
      { rubrik: p("handtvatt-in-ut").namn, rader: rader(p("handtvatt-in-ut")) },
      { rubrik: p("utvandig-handtvatt").namn, rader: rader(p("utvandig-handtvatt")) },
      { rubrik: p("invandig-tvatt").namn, rader: [{ label: p("invandig-tvatt").namn, pris: `${kr(p("invandig-tvatt").pris!)} kr` }] },
      // Batch 14b
      { rubrik: p("motortvatt-utan-tvatt").namn, rader: [{ label: p("motortvatt-utan-tvatt").namn, pris: `${kr(p("motortvatt-utan-tvatt").pris!)} kr` }] },
      { rubrik: "Tillägg", rader: tillaggRader(p("utvandig-handtvatt")) },
    ],
  },
  rekonditionering: {
    fran: franPris(p("helrekond")),
    grupper: [
      // Batch 07, grundfix 8: rubriken från helrekondens namn, bara på Bilrekond.
      { rubrik: p("helrekond").namn, rader: rader(p("helrekond")) },
      { rubrik: "Tillägg", rader: tillaggMedKemtvatt(p("helrekond")) },
      komplettGrupp(),
    ],
  },
  polering: {
    fran: franPris(p("polering")),
    grupper: [
      {
        rader: [
          ...rader(p("polering")),
          { label: "Pickup/van", pris: `+${kr(p("polering").storlekstillagg!.find((s) => s.id === "pickup")!.pris)} kr` },
        ],
      },
      { rubrik: "Tillägg", rader: tillaggRader(p("polering")) },
    ],
  },
  lackskydd: {
    fran: franPris(p("lackskydd")),
    grupper: [{ rader: rader(p("lackskydd")) }, komplettGrupp()],
  },
  "invandig-rekond": {
    fran: franPris(p("invandig-rekond")),
    grupper: [
      { rader: [{ label: p("invandig-rekond").namn, pris: `${kr(p("invandig-rekond").pris!)} kr` }] },
      { rubrik: "Tillägg", rader: tillaggMedKemtvatt(p("invandig-rekond")) },
    ],
  },
  // Batch 04
  "hamtning-och-lamning": {
    // Från-priset är det fasta priset inom centrala Örebro, inte milavgiften.
    fran: p("hamtning").val!.rader[0].pris,
    grupper: [{ rader: hamtningRader() }],
    fotnot: "* Utanför Örebro avrundas priset till närmaste tiotal.",
  },
  "polering/repborttagning": {
    fran: 0,
    grupper: [
      {
        rader: [
          { label: "Enstaka repa", pris: "efter bedömning" },
          { label: "Stenskott", pris: "efter bedömning" },
          { label: "1-stegspolering, vid många repor", pris: `fr ${kr(p("polering").val!.rader[0].pris)} kr` },
        ],
      },
    ],
    fotnot: "* Enstaka repor och stenskott prissätts efter storlek och tid.",
  },
  "invandig-rekond/kemtvatt-kladsel": {
    fran: KEMTVATT_PER_SATE.pris,
    grupper: [
      {
        rader: [
          { label: KEMTVATT_PER_SATE.label, pris: `${kr(KEMTVATT_PER_SATE.pris)} kr` },
          { label: "Alla fyra säten, mittsätet ingår", pris: `${kr(KEMTVATT_TILLAGG.pris)} kr` },
        ],
      },
    ],
    fotnot: "* Samma priser när kemtvätten är ett tillägg till helrekond eller invändig rekond.",
  },
  "polering/stralkastarpolering": {
    fran: p("stralkastarpolering").pris!,
    grupper: [{ rader: [{ label: "Båda strålkastarna, inklusive lackskydd", pris: `${kr(p("stralkastarpolering").pris!)} kr` }] }],
    fotnot: null,
  },
  // Batch 05
  "biltvatt/motortvatt": {
    fran: p("utvandig-handtvatt").tillagg.find((x) => x.id === "motortvatt")!.pris,
    // Från-priset i heron är tilläggspriset. Batch 14b: raden för motortvätt utan tvätt under.
    grupper: [
      {
        rader: [
          { label: "Motortvätt, som tillägg", pris: `${kr(p("utvandig-handtvatt").tillagg.find((x) => x.id === "motortvatt")!.pris)} kr` },
          { label: p("motortvatt-utan-tvatt").namn, pris: `${kr(p("motortvatt-utan-tvatt").pris!)} kr` },
        ],
      },
    ],
    fotnot: "* Tilläggspriset gäller med utvändig handtvätt, handtvätt in- och utvändigt eller helrekond.",
  },
  "biltvatt/asfalt-och-flygrost": {
    fran: p("utvandig-handtvatt").tillagg.find((x) => x.id === "asfalt")!.pris,
    grupper: [
      {
        rader: p("utvandig-handtvatt").tillagg
          .filter((x) => x.id === "asfalt" || x.id === "flygrost")
          .map((x) => ({ label: x.label, pris: `${kr(x.pris)} kr` })),
      },
    ],
    fotnot: "* Tillägg till utvändig handtvätt och handtvätt in- och utvändigt. I helrekonden ingår båda.",
  },
  "rekonditionering/infor-bilforsaljning": {
    fran: franPris(p("helrekond")),
    grupper: [
      // Batch 14b: Säljklar först, sedan helrekonden med rubrik från namnet.
      { rubrik: "Säljklar", rader: [{ label: "In- och utvändigt med lätt polering", pris: `${kr(p("saljklar").pris!)} kr` }] },
      { rubrik: p("helrekond").namn, rader: rader(p("helrekond")) },
      { rubrik: "Tillägg", rader: tillaggMedKemtvatt(p("helrekond")) },
      {
        rubrik: "Fler tjänster",
        rader: [
          { label: p("stralkastarpolering").namn, pris: `${kr(p("stralkastarpolering").pris!)} kr` },
          { label: p("invandig-rekond").namn, pris: `${kr(p("invandig-rekond").pris!)} kr` },
        ],
      },
    ],
    // Batch 14c: Säljklar har samma pris för alla bilar, så standardfotnoten gäller inte hela listan.
    fotnot: "* Säljklar har ett fast pris. Helrekondens pris beror på bilens storlek och skick.",
  },
  "rekonditionering/leasingaterlamning": {
    fran: franPris(p("helrekond")),
    grupper: [
      { rader: rader(p("helrekond")) },
      { rubrik: "Tillägg", rader: tillaggMedKemtvatt(p("helrekond")) },
      {
        rubrik: "Fler tjänster",
        rader: [
          { label: p("stralkastarpolering").namn, pris: `${kr(p("stralkastarpolering").pris!)} kr` },
          { label: p("invandig-rekond").namn, pris: `${kr(p("invandig-rekond").pris!)} kr` },
        ],
      },
    ],
  },
  "lackskydd/glasforsegling": {
    fran: p("glasforsegling").pris!,
    grupper: [
      {
        rader: [
          { label: "Vindruta och sidorutor fram och bak", pris: `${kr(p("glasforsegling").pris!)} kr` },
          { label: "Även bakrutan", pris: `+${kr(p("glasforsegling").tillagg[0].pris)} kr` },
        ],
      },
      {
        rubrik: "Som tillägg till helrekond",
        rader: [{ label: "Glasförsegling 2 år", pris: `${kr(p("helrekond").tillagg.find((x) => x.id === "glasforsegling")!.pris)} kr` }],
      },
    ],
    fotnot: null,
  },
  // Batch 14c. Däckpriserna beror inte på bilens storlek, därför ingen standardfotnot.
  dackbyte: {
    fran: p("dackskifte").pris!,
    grupper: [
      { rader: [{ label: p("dackskifte").namn, pris: `${kr(p("dackskifte").pris!)} kr` }] },
      { rubrik: "Tillägg", rader: tillaggRader(p("dackskifte")) },
      { rubrik: p("dackhotell").namn, rader: [{ label: "Däckskifte, avspolning av fälgarna och förvaring", pris: `${kr(p("dackhotell").pris!)} kr` }] },
    ],
    fotnot: null,
  },
  dackhotell: {
    fran: p("dackhotell").pris!,
    grupper: [
      { rader: [{ label: p("dackhotell").namn, pris: `${kr(p("dackhotell").pris!)} kr` }] },
      { rubrik: "Utan förvaring", rader: [{ label: p("dackskifte").namn, pris: `${kr(p("dackskifte").pris!)} kr` }] },
    ],
    fotnot: "* I däckhotellet ingår däckskiftet, avspolning av fälgarna och förvaring av hjulen under säsongen.",
  },
};

/* ---------- prissidan /priser (batch 07, grundfix 7) ---------- */

export type Prisavsnitt = {
  /** Nyckel som kopplar till texten i src/data/priserSida.ts. */
  id: string;
  grupper: Prisgrupp[];
  /** undefined = standardfotnoten, null = ingen fotnot, text = egen fotnot. */
  fotnot?: string | null;
};

const sp = (nyckel: string) => sidPriser[nyckel];

/**
 * Avsnitten på /priser i sidpaketets ordning. Grupperna kommer från sidPriser,
 * så att ett pris bara behöver ändras på ett ställe. Inga belopp skrivs in här.
 */
export const prissidan: Prisavsnitt[] = [
  { id: "biltvatt", grupper: sp("biltvatt").grupper },
  // Utan den sista gruppen (det kompletta paketet). Batch 14b: Säljklar-gruppen från Rekond inför bilförsäljning sist.
  {
    id: "rekond",
    grupper: [...sp("rekonditionering").grupper.slice(0, -1), sp("rekonditionering/infor-bilforsaljning").grupper[0]],
    // Batch 14c
    fotnot: "* Helrekondens pris beror på bilens storlek och skick. Säljklar har ett fast pris.",
  },
  { id: "invandig-rekond", grupper: sp("invandig-rekond").grupper },
  { id: "kemtvatt", grupper: sp("invandig-rekond/kemtvatt-kladsel").grupper, fotnot: sp("invandig-rekond/kemtvatt-kladsel").fotnot },
  // Bara steg och pickup/van, utan gruppen Tillägg.
  { id: "polering", grupper: [sp("polering").grupper[0]] },
  {
    id: "lackskydd",
    grupper: [{ rubrik: "Tillägg till polering", rader: sp("lackskydd").grupper[0].rader }, sp("lackskydd").grupper[1]],
  },
  { id: "glasforsegling", grupper: sp("lackskydd/glasforsegling").grupper, fotnot: null },
  { id: "stralkastarpolering", grupper: sp("polering/stralkastarpolering").grupper, fotnot: null },
  { id: "repor", grupper: sp("polering/repborttagning").grupper, fotnot: sp("polering/repborttagning").fotnot },
  // Batch 14c
  { id: "dack", grupper: sp("dackbyte").grupper, fotnot: null },
  { id: "hamtning", grupper: sp("hamtning-och-lamning").grupper, fotnot: sp("hamtning-och-lamning").fotnot },
  { id: "presentkort", grupper: [], fotnot: null },
];
