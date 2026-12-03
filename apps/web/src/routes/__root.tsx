import { createRootRoute, Asset, useTags, Outlet, useRouterState } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import css from '../portal.css?url';
const navigation = [['Architecture','/'],['32 Industries','/sectors'],['Protocols & 774-LGA','/protocols'],['14 RFCs','/rfcs'],['ITB Verifier','/conformance'],['36-State & 774-LGA Atlas','/atlas'],['Governance & Public FAQs','/governance']];
export const Route = createRootRoute({ head: () => ({meta:[{charSet:'utf-8'},{name:'robots',content:'noindex, follow'},{name:'viewport',content:'width=device-width, initial-scale=1'},{title:'Nigeria Stack — Open standards commons'}],links:[{rel:'stylesheet',href:css}]}), component: Document, notFoundComponent: () => <main id="main"><h1>Page not found</h1><p>This route is not in the public standards register.</p><a href="/">Return to the architecture</a></main>, errorComponent: () => <main id="main"><h1>Unable to load this page</h1><p>Please reload or use the public specification downloads.</p><a href="/">Return home</a></main> });
function Document() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === '/' || pathname === '';
  return (
    <html lang="en-NG">
      <head><LiteHead /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="ns-header">
          <a className="wordmark" href="/">Nigeria<span>Stack</span><small>OPEN SPECIFICATION COMMONS</small></a>
          <div className="edition">PUBLIC DOMAIN<br/>v3.0 · EN-NG<br/><span className="badge">Lite mode • on</span></div>
          <nav aria-label="Main navigation">{navigation.map(([label,url])=><a href={url} key={url} aria-current={pathname===url?'page':undefined}>{label}</a>)}</nav>
        </header>
        <div className="utility">
          <span>Independent standards. Institutional ownership.</span>
          <a href="#search">Search the commons ↓</a>
          <details><summary>Language: English</summary><p>English is the authoritative published text. Hausa, Yoruba, Igbo and Pidgin translations await legal and linguistic approval.</p></details>
        </div>
        <Outlet />
        <section className="global-search" id="search">
          <h2 id="global-search-heading">Search the commons</h2>
          <form action="/search" method="get">
            <label htmlFor="global-query">Find a specification, industry, state or council</label>
            <div className="input-row"><input id="global-query" name="q" type="search" maxLength={120}/><button type="submit">Search</button></div>
          </form>
          <div id="search-results" aria-live="polite"/>
        </section>
        <footer className="ns-footer">
          <div className="ns-footer-grid">
            <div><strong className="ns-footer-head">Standards &amp; Specs</strong><ul><li><a href="/protocols">7 Core Protocol Guides</a></li><li><a href="/protocols/lga-governance-stack">14 LGA Municipal Modules</a></li><li><a href="/rfcs">14 Normative Core RFCs</a></li><li><a href="/conformance">Browser Conformance Testbed</a></li></ul></div>
            <div><strong className="ns-footer-head">Sector &amp; Atlas Data</strong><ul><li><a href="/sectors">32-Industry Capability Ledger</a></li><li><a href="/atlas/states">36 States &amp; FCT Atlas</a></li><li><a href="/atlas/lga-774">774 LGAs &amp; Area Councils</a></li><li><a href="/search">Search Registry</a></li></ul></div>
            <div><strong className="ns-footer-head">Governance &amp; Community</strong><ul><li><a href="/governance">Institutional Charter</a></li><li><a href="/governance/wg-01">6 Working Group Portals</a></li><li><a href="/governance#frequently-asked-questions">Frequently Asked Questions</a></li><li><a href="/governance/wg-03">Consent &amp; Revenue (WG-03)</a></li></ul></div>
            <div><strong className="ns-footer-head">Open Source &amp; Charter</strong><ul><li><a href="https://github.com/nigeriastack" rel="noopener noreferrer">GitHub Organization ↗</a></li><li><a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="noopener noreferrer">CC0-1.0 Public Domain</a></li><li><a href="/llms.txt">Machine-readable directory</a></li><li><a href="https://digiteco.org" rel="noopener noreferrer">DIGITECO Stewardship</a></li></ul></div>
          </div>
          {isHome && (
            <div className="ns-home-demarcation" data-slot-id="home-footer-demarcation">
              Independent open specification &amp; conformance commons (<a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="noopener noreferrer">CC0-1.0</a>) · Not a federal regulator or payment switch · <a href="/governance">Charter</a> · Attributed to <a href="https://digiteco.org" rel="noopener noreferrer">DIGITECO</a>
            </div>
          )}
          <p className="ns-footer-note">CC0-1.0 Public Domain · 01 Exit · 02 Code · 03 Audit · 04 Govern · 05 Fork · Specifications describe requirements, not certification of deployed services.</p>
        </footer>
        <script src="/enhance.js" defer/>
      </body>
    </html>
  );
}
export function Panel({children}:{children:ReactNode}) { return <section className="panel">{children}</section>; }

// Preserve route-managed metadata and CSS, without fetching unused hydration chunks.
function LiteHead() { const tags=useTags(); return <>{tags.filter(t=>!(t.tag==='link'&&t.attrs?.rel==='modulepreload')).map((tag,i)=><Asset {...tag} key={i}/>)}</>; }
