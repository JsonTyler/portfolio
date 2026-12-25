
import { LocalizedContent } from '@/components/LanguageProvider';
import { PrintResume } from '@/components/PrintResume';
import styles from '@/app/resume/page.module.css';
import { SITE_METADATA } from '@/lib/constants';

const skills = {
  testing: ['Playwright', 'axe-core', 'TestCafe', 'bUnit', 'WCAG accessibility testing'],
  development: ['C#', 'TypeScript', 'JavaScript', 'Python', 'Blazor / .NET', 'HTML / CSS'],
  delivery: ['Azure DevOps', 'Git', 'CI/CD', 'Design systems', 'AI-assisted code review'],
};

export function ResumeContent({ embedded = false }: { embedded?: boolean }) {
  return <LocalizedContent>{(
    <div className={`${styles.page} ${embedded ? styles.embedded : ''}`}>
      <section className={embedded ? styles.heading : "gradient-bg text-white hero-padding border-b"}>
        <div className="container-max max-w-4xl">
          <h1 className="hero-title text-4xl md:text-5xl font-bold mb-4">Resume</h1>
          <p className="hero-subtitle text-base md:text-lg max-w-3xl">
            Quality engineering · Test automation · Accessibility
          </p>
          <div className={`resume-actions ${styles.actions}`}>
            <a className={`focus-ring resume-download ${styles.download}`} href="/resume/download" download="Jason-Tyler-Rodriguez-Resume.pdf">Download résumé · PDF</a>
            <PrintResume />
          </div>
        </div>
      </section>

      <div className={`container-max ${styles.document}`}>
        <div className={styles.main}>
          <section>
            <h2 className="text-2xl font-bold mt-0 mb-3">Professional Summary</h2>
            <p className="text-slate-700 leading-relaxed">
              Senior software engineer with eight years in enterprise and aerospace software. Builds accessibility automation, reusable testing workflows, and shared Blazor components.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mt-0 mb-4">Experience</h2>
            <div className="space-y-5">
              <div>
                <h3 className="text-lg font-bold mt-0 mb-1">Springbrook Software, Senior Front-End Software Engineer / Team Lead</h3>
                <p className="text-slate-600 text-sm mb-2">January 2022 to Present</p>
                <ul className="text-slate-700 text-sm space-y-1">
                  <li>Set up a Playwright and axe-core accessibility suite that runs in CI and locally.</li>
                  <li>Built reusable accessibility testing and refactoring skills covering contrast, keyboard navigation, and reflow exceptions.</li>
                  <li>Built TestCafe E2E tests for the shared component library and bUnit tests for Blazor.</li>
                  <li>Owned the ERP’s shared Blazor Design Library, documented UI standards, and mentored engineers.</li>
                  <li>Built Azure DevOps AI review automation with line-level findings updated as code changes.</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold mt-0 mb-1">Moses Lake Industries, Front-End Web Developer / UX Designer</h3>
                <p className="text-slate-600 text-sm mb-2">March 2020 to December 2021</p>
                <ul className="text-slate-700 text-sm space-y-1">
                  <li>Built Blazor, ASP.NET, and C# applications; led 8 application redesigns and 8 new builds.</li>
                  <li>Established UI standards and documentation across 16 projects.</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold mt-0 mb-1">Lockheed Martin (Aeronautics), Software Engineer</h3>
                <p className="text-slate-600 text-sm mb-2">January 2018 to January 2020</p>
                <ul className="text-slate-700 text-sm space-y-1">
                  <li>Built Qt automation tools for subsystem integration and testing; developed flight-subsystem simulations with Python, C/C++, and Linux.</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold mt-0 mb-1">Jackson State University, Undergraduate Student Researcher</h3>
                <p className="text-slate-600 text-sm mb-2">2015 to 2017</p>
                <ul className="text-slate-700 text-sm space-y-1">
                  <li>Built Timely, a chain-of-custody visualization tool for digital forensics.</li>
                  <li>Published research at IEEE SoutheastCon 2019.</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
        <aside className={styles.supporting} aria-label="Skills and qualifications">
          <section>
            <h2>Skills</h2>
            <dl className={styles.skills}>
              {([['Testing', skills.testing], ['Development', skills.development], ['Delivery', skills.delivery]] as const).map(([label, values]) => <div key={label}><dt>{label}</dt><dd>{values.join(' · ')}</dd></div>)}
            </dl>
          </section>

          <section>
            <h2 className="text-2xl font-bold mt-0 mb-3">Education</h2>
            <p className="text-slate-700 text-sm">
              B.S. in Computer Science, Jackson State University (2013 to 2017), Cum Laude (3.57 GPA), Presidential Scholarship, W.E.B. Du Bois Honors College.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mt-0 mb-3">Contact</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-700 text-sm">
              <p>Remote — United States</p>
              <p><strong>Email:</strong> <a href={`mailto:${SITE_METADATA.email}`}>{SITE_METADATA.email}</a></p>
              <p><strong>Website:</strong> <a href={SITE_METADATA.siteUrl}>jasontylerrodriguez.com</a></p>
              <p><strong>GitHub:</strong> <a href={SITE_METADATA.github} target="_blank" rel="noopener noreferrer">{SITE_METADATA.github}</a></p>
              <p><strong>LinkedIn:</strong> <a href={SITE_METADATA.linkedin} target="_blank" rel="noopener noreferrer">{SITE_METADATA.linkedin}</a></p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  )}</LocalizedContent>;
}
