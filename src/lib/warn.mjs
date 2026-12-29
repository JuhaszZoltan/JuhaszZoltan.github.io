/** Figyelmeztetés, amely nem állítja meg az építést; a GitHubon a futás összefoglalójában is látszik. */
export const warn = (text) => console.warn(`${process.env.GITHUB_ACTIONS ? '::warning::' : 'FIGYELEM: '}${text.replace(/\n/g, ' ')}`);
