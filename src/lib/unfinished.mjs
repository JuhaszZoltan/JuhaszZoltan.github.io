import { unfinishedPages } from '../../notes.config.mjs';

/** A félkész oldalak csak SHOW_DRAFTS=1 mellett készülnek el. */
export const isOpen = (page) => !unfinishedPages.includes(page) || Boolean(process.env.SHOW_DRAFTS);
export const isUnfinished = (page) => unfinishedPages.includes(page);
