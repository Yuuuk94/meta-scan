import { allowTheme, defaultTheme, themeKey } from "@/constans";

// issue #94 — inline <head> script that applies the saved theme before first
// paint. Replaces the SSR cookie read (`cookies()`), which forced every page
// to render dynamically. Reads the same `theme` cookie ToggleSetting writes.
export const themeInitScript = `(function(){try{var m=document.cookie.match(/(?:^|; )${themeKey}=([^;]*)/);var t=m&&m[1];var ok=${JSON.stringify(allowTheme)};document.documentElement.setAttribute("data-theme",ok.indexOf(t)>-1?t:${JSON.stringify(defaultTheme)});}catch(e){document.documentElement.setAttribute("data-theme",${JSON.stringify(defaultTheme)});}})();`;
