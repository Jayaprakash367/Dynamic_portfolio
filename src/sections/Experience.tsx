import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/collection';

const highlights = [
  {
    area: 'AI & privacy',
    role: 'Computer vision projects',
    detail: 'I explored what a camera should leave out. With Scannon.AI, I worked on two versions of the same problem, protecting details in recorded footage and masking them as a camera streams.',
    link: '#case/scannon', title: 'Scannon.AI',
  },
  {
    area: 'Full stack',
    role: 'Application development',
    detail: 'I followed a hospital visit from the first available slot to the final receipt. That meant thinking about the same appointment from the perspective of patients, doctors and staff.',
    link: '#case/hospital', title: 'Hospital Management System',
  },
  {
    area: 'Community',
    role: 'Open source & hackathons',
    detail: 'During my engineering degree, I contributed to open source on GitHub and took part in hackathons and technical events. I also built a competition platform where teams can practice debugging together.',
    link: profile.github, title: 'GitHub profile',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="page-section wrap experience">
      <div className="experience-title">
        <p className="eyebrow"><b /> Projects & academic work</p>
        <h2>Experience<em>.</em></h2>
        <p className="section-intro">From my computer science degree at PPG Institute of Technology to the tools I build today.</p>
        <a className="text-link" href="#education">Education <ArrowUpRight size={16} /></a>
      </div>
      <ol>
        {highlights.map(item => (
          <li key={item.area}>
            <span className="mono">{item.area}</span>
            <h3>{item.role}</h3>
            <p>{item.detail}</p>
            <a href={item.link} className="text-link"
              {...(item.link.startsWith('https:') ? { target: '_blank', rel: 'noreferrer' } : {})}>
              {item.title} <ArrowUpRight size={16} />
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
