import type { Metadata } from 'next';
import { locales, localeNames } from '@/i18n/routing';

export const metadata: Metadata = {
  title: 'AI Era Movement',
  other: { refresh: '0; url=/en/' },
  alternates: { canonical: '/en/' },
};

// Static hosting cannot do server-side locale negotiation, so pick a language client-side.
const script = `(function(){try{var L=${JSON.stringify(locales)};var n=(navigator.languages||[navigator.language]);for(var i=0;i<n.length;i++){var c=n[i];var m=L.find(function(l){return l.toLowerCase()===c.toLowerCase()})||L.find(function(l){return l.toLowerCase()===c.split('-')[0].toLowerCase()})||(/^zh-(tw|hk|mo|hant)/i.test(c)?'zh-TW':(c.toLowerCase().indexOf('zh')===0?'zh-CN':null));if(m){location.replace('/'+m+'/');return}}location.replace('/en/')}catch(e){location.replace('/en/')}})();`;

export default function RootRedirect() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <h1>AI Era Movement</h1>
      <ul>
        {locales.map((l) => (
          <li key={l}><a href={`/${l}/`} hrefLang={l}>{localeNames[l]}</a></li>
        ))}
      </ul>
    </>
  );
}
