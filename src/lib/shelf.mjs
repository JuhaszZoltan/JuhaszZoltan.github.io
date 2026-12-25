// A főoldali könyvkupac méretezése. A kupac magassága alig nő a jegyzetek számával: a könyvek osztoznak rajta,
// a vastagságuk továbbra is az oldalszámmal arányos.
const BASE_HEIGHT = 690;
const SHARED = 200; // legalább ennyi képpont jut az oldalszám szerinti különbségekre
const SHIFTS = [0, 0.5, 0.25, 0.75, 0.28, 0.9, 0.3, 0.45, 0.8, 0.15, 0.6, 0.35];
const WIGGLE = [0, 0, -4, 5, 0, 3, -5, 0];

/** Felülről lefelé: a legvékonyabbtól a legvastagabbig. */
export function stackBooks(notes) {
  const count = notes.length;
  const thin = count > 10 ? 36 : 40;
  const shared = Math.max(SHARED, BASE_HEIGHT - count * thin);
  const total = notes.reduce((sum, note) => sum + note.pdfPages, 0);
  return notes.toSorted((a, b) => b.pdfPages - a.pdfPages).map((note, i) => {
    const height = Math.round(thin + (shared * note.pdfPages) / total);
    const width = Math.round(100 - 52 * (i / Math.max(1, count - 1)) + WIGGLE[i % WIGGLE.length]);
    const size = Math.round(Math.min(46, Math.max(17, 17 + (height - 50) * 0.32)));
    return {
      note, height, width,
      shift: Math.round((100 - width) * SHIFTS[i % SHIFTS.length]),
      font: size > 21 ? `clamp(${Math.max(17, Math.round(size * 0.68))}px, ${(size / 12).toFixed(2)}vw, ${size}px)` : `${size}px`,
    };
  }).reverse();
}
