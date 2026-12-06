import Script from 'next/script';

/** Runs before first paint to apply the stored/system theme and avoid a flash. */
const script = `(function(){try{var p=localStorage.getItem('aem-theme');var d=p==='dark'||(p!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export function ThemeScript() {
  return <Script id="theme-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: script }} />;
}
