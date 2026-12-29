import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { quizBank, taskBank, unfinishedPages } from '../../notes.config.mjs';
import { warn } from './warn.mjs';

const drafts = process.env.SHOW_DRAFTS ?? '';
/** A félkész oldalak csak SHOW_DRAFTS=1 mellett készülnek el, vagy ha a nevük szerepel benne: SHOW_DRAFTS=practice,faq. */
export const isWanted = (page) => !unfinishedPages.includes(page) || drafts === '1' || drafts.split(',').includes(page);
export const isUnfinished = (page) => unfinishedPages.includes(page);

// Ezek az oldalak külön repóból épülnek; próbához a QUIZ_BANK és a TASK_BANK változó egy helyi mappára mutathat.
export const banks = {
  quiz: { dir: process.env.QUIZ_BANK || join('.notes', quizBank), list: 'exams.json' },
  tasks: { dir: process.env.TASK_BANK || join('.notes', taskBank.repo), list: 'topics.json' },
};
const usable = {};
/** Ha a külön repó nem olvasható, csak az az oldal marad ki, a jegyzetek ettől még kikerülnek. */
export function isOpen(page) {
  if (!isWanted(page) || !banks[page]) return isWanted(page);
  if (page in usable) return usable[page];
  try {
    JSON.parse(readFileSync(join(banks[page].dir, banks[page].list), 'utf8'));
    usable[page] = true;
  } catch (error) {
    if (process.env.STRICT_BANKS) throw error;
    warn(`a(z) ${page} oldal kimarad: ${error.message}`);
    usable[page] = false;
  }
  return usable[page];
}
/** A hibás kérdés vagy feladat kimarad. STRICT_BANKS=1 mellett megállítja az építést. */
export function reportErrors(name, errors) {
  if (!errors.length) return;
  if (process.env.STRICT_BANKS) throw new Error(`${name}, hibás elemek:\n${errors.join('\n')}`);
  for (const error of errors) warn(`${name}, kimarad: ${error}`);
}
