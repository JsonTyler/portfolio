
import { LocalizedContent } from '@/components/LanguageProvider';
export function DesignLibraryCaseStudy() {
  return <LocalizedContent>{<div className="container-max case-story">
    <section className="story-summary">
      <p className="eyebrow">Springbrook Software · 2022–present</p>
      <h1>Springbrook’s Design Library</h1>
      <p className="lead">I own and maintain the Design Library, Springbrook’s shared Blazor component library for its ERP platform. I also lead front-end work and document UI standards.</p>
      <dl className="story-facts">
        <div><dt>My role</dt><dd>Component-library ownership, front-end team leadership, and UX design</dd></div>
        <div><dt>Work delivered</dt><dd>Maintained shared components, documented standards, and coordinated front-end implementation</dd></div>
        <div><dt>Production result</dt><dd>Reusable controls and interface patterns, with a public playground for exploring the system.</dd></div>
      </dl>
      <p><a className="story-link focus-ring" href="https://design.sprbrk.com/" target="_blank" rel="noopener noreferrer">Explore the design system ↗<span className="sr-only"> (new tab)</span></a></p>
    </section>
    <section>
      <h2>My part in it</h2>
      <p>I took over an existing library. My work includes maintaining the components, documenting how to use them, and helping product and engineering teams apply the same patterns across the ERP.</p>
      <p>The implementation uses Blazor, C#, SASS, TypeScript, and Azure DevOps.</p>
    </section>
    <section>
      <h2>Testing the shared library</h2>
      <p>I built TestCafe end-to-end tests for the shared component library and use bUnit for Blazor component testing.</p>
    </section>
    <section>
      <h2>Related work</h2>
      <p><a className="story-link focus-ring" href="/projects/cirrus">Read the compact-mode case study →</a></p>
    </section>
  </div>}</LocalizedContent>;
}
