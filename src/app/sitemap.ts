import type { MetadataRoute } from "next";
import { allaTjanstsidor, tjanstPath } from "@/data/tjanstsidor";
import { omraden } from "@/data/omraden";
import { guider } from "@/data/guider";
import { site } from "@/lib/site";

/**
 * lastModified = datum då sidan senast ändrades (byggdatum för batchen).
 * Uppdatera datumet för de sidor en batch rör. Sidor som inte nämns får
 * STANDARD_DATUM.
 */
const STANDARD_DATUM = "2026-10-17";
const senastAndrad: Record<string, string> = {
  // Batch 14c (2026-12-15): Däckbyte, Däckhotell, Bilvård för taxi och Bilvård för biluthyrning, däcken på /priser och /boka, Säljklar-fotnoten och R1-R6.
  "/tjanster/dackbyte": "2026-12-15",
  "/tjanster/dackhotell": "2026-12-15",
  "/tjanster/foretag/taxi": "2026-12-15",
  "/tjanster/foretag/biluthyrning": "2026-12-15",
  "/tjanster": "2026-12-15",
  "/tjanster/foretag": "2026-12-15",
  "/priser": "2026-12-15",
  "/boka": "2026-12-15",
  "/tjanster/rekonditionering/infor-bilforsaljning": "2026-12-15",
  // Batch 14b (2026-12-12): motortvätt utan tvätt, Säljklar, gratis hämtning, milen tur och retur och företagens hämtning (R1-R29).
  "/tjanster/biltvatt/motortvatt": "2026-12-12",
  "/tjanster/biltvatt": "2026-12-12",
  "/omraden/hovsta": "2026-12-12",
  "/omraden/hjarsta": "2026-12-12",
  "/omraden/lundby": "2026-12-12",
  "/tjanster/hamtning-och-lamning": "2026-12-12",
  "/tjanster/foretag/bilhandlare": "2026-12-12",
  "/tjanster/foretag/leasingbolag": "2026-12-12",
  "/omraden/hallsberg": "2026-12-12",
  // Batch 14 (2026-12-12): priserna efter prismötet (handtvätt, flygrost, lackskydd 3 eller 5 år), R1-R20 och presentkortet (R21-R22).
  "/": "2026-12-12",
  "/presentkort": "2026-12-12",
  "/tjanster/biltvatt/asfalt-och-flygrost": "2026-12-12",
  "/tjanster/polering": "2026-12-12",
  "/tjanster/lackskydd": "2026-12-12",
  "/tjanster/foretag/firmabilar": "2026-12-12",
  "/omraden/mellringe": "2026-12-12",
  "/omraden/ladugardsangen": "2026-12-12",
  "/omraden/rynninge": "2026-12-12",
  "/guider/keramiskt-lackskydd-vax-eller-lackforsegling": "2026-12-12",
  "/guider/ordlista": "2026-12-12",
  // Batch 13b (2026-11-27): startsidans title enligt SOP:en (R1).
  // Batch 13 (2026-11-21): Kumla och Hallsberg, områdeslistan, hubben och rättelserna R2-R5; lördag 10-16 i texten (R6-R9) och knapparna på företagsundersidorna.
  "/omraden/kumla": "2026-11-21",
  "/kontakt": "2026-11-21",
  "/omraden": "2026-11-21",
  "/omraden/mosas": "2026-11-21",
  "/om-oss": "2026-11-21",
  "/vanliga-fragor": "2026-11-21",
  // Batch 12d (2026-11-18): öppettider mån-fre 08-18 och lör 09-16 (R1-R4), 6 månaders lackförsegling (R5-R57) och helrekond upp till 4 timmar (R58-R91). /boka får datumet via prislistans namn (R16).
  "/tjanster/rekonditionering": "2026-11-18",
  "/tjanster/rekonditionering/leasingaterlamning": "2026-11-18",
  "/guider": "2026-11-18",
  "/guider/hur-ofta-ska-man-rekonda-bilen": "2026-11-18",
  "/omraden/almby": "2026-11-18",
  "/omraden/baronbackarna": "2026-11-18",
  "/omraden/bjorkhaga": "2026-11-18",
  "/omraden/lillan": "2026-11-18",
  "/omraden/marieberg": "2026-11-18",
  "/omraden/markbacken": "2026-11-18",
  "/omraden/ormesta": "2026-11-18",
  "/omraden/sorby": "2026-11-18",
  "/omraden/tybble": "2026-11-18",
  "/omraden/varberga": "2026-11-18",
  "/omraden/vivalla": "2026-11-18",
  "/guider/hur-lang-tid-tar-en-rekond": "2026-11-18",
  "/omraden/adolfsberg": "2026-11-18",
  "/omraden/brickebacken": "2026-11-18",
  // Batch 12b (2026-11-08): företagsformuläret på Bilvård för företag, integritetspolicyn och R7-R9 på guiderna.
  // Batch 12c (2026-11-08): omdömen via Reco i integritetspolicyn, samma byggdatum.
  "/integritetspolicy": "2026-11-08",
  // Batch 12 (2026-11-05): hubben /guider och fyra guider, rättelserna R1-R5 och öppettiderna i R6-R9.
  "/tjanster/polering/repborttagning": "2026-11-05",
  // Batch 11 (2026-11-03): fem nya stadsdelar, områdeslistan, hubben och rättelserna R2-R11.
  "/omraden/vasthaga": "2026-11-03",
  "/omraden/rosta": "2026-11-03",
  "/omraden/sorbyangen": "2026-11-03",
  "/tjanster/polering/stralkastarpolering": "2026-11-03",
  "/tjanster/lackskydd/glasforsegling": "2026-11-03",
  // Batch 10 (2026-11-01): fem nya stadsdelar, områdeslistan, hubben och rättelserna R2-R10.
  "/omraden/oxhagen": "2026-11-01",
  "/tjanster/invandig-rekond/kemtvatt-kladsel": "2026-11-01",
  // Batch 09 (2026-11-01): fyra företagssidor, För företag på /tjanster, kontaktformuläret och R2-R7.
  // Batch 08 (2026-10-24): fem nya stadsdelar, områdeslistan, hubben och rättelserna R2-R10.
  // Batch 07 (2026-10-17): menyn och footern ändrades på alla sidor, så övriga har det datumet.
  // Tidigare: batch 01 (2026-10-10) till batch 06 och 05b (2026-10-17).
};

const datum = (path: string) => new Date(senastAndrad[path] ?? STANDARD_DATUM);

export default function sitemap(): MetadataRoute.Sitemap {
  const statiska = ["", "/tjanster", "/priser", "/omraden", "/fore-och-efter", "/vanliga-fragor", "/guider", "/presentkort", "/kontakt", "/boka", "/om-oss", "/integritetspolicy"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: datum(path || "/"),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const tjanstSidor = allaTjanstsidor.map((t) => ({
    url: `${site.url}${tjanstPath(t)}`,
    lastModified: datum(tjanstPath(t)),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const omradesSidor = omraden.map((o) => ({
    url: `${site.url}/omraden/${o.slug}`,
    lastModified: datum(`/omraden/${o.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const guideSidor = guider.map((g) => ({
    url: `${site.url}/guider/${g.slug}`,
    lastModified: datum(`/guider/${g.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...statiska, ...tjanstSidor, ...omradesSidor, ...guideSidor];
}
