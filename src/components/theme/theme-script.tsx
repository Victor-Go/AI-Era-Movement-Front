/** Runs before first paint to apply the stored/system theme and avoid a flash. */
const script = `(function(){try{var p=localStorage.getItem('aem-theme');var d=p==='dark'||(p!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export function ThemeScript() {
  // suppressHydrationWarning: browser extensions may touch scripts; the content is static.
  return <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: script }} />;
}
