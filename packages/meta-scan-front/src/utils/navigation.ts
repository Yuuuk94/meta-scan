// Full page navigation (not client-side router). Used for the language switch
// so the inline <head> theme script re-runs and data-theme survives (#106).
export const hardNavigate = (url: string) => {
  window.location.assign(url);
};
