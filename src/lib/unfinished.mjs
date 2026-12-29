import { unfinishedPages } from '../../notes.config.mjs';

const drafts = process.env.SHOW_DRAFTS ?? '';
/** A félkész oldalak csak SHOW_DRAFTS=1 mellett készülnek el, vagy ha a nevük szerepel benne: SHOW_DRAFTS=practice,faq. */
export const isOpen = (page) => !unfinishedPages.includes(page) || drafts === '1' || drafts.split(',').includes(page);
export const isUnfinished = (page) => unfinishedPages.includes(page);
