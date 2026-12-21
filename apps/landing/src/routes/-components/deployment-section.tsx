import {
  IconBuildingBank,
  IconChartBar,
  IconCircleCheck,
} from '@tabler/icons-react';
import { Section } from '@/components/section';

const STEPS = [
  {
    step: '01',
    title: 'Evaluate',
    text: 'Agree on test criteria, specimen equipment, capture conditions and how officers review results.',
  },
  {
    step: '02',
    title: 'Integrate',
    text: 'Assess device compatibility, private hosting and fit with existing inspection procedures.',
  },
  {
    step: '03',
    title: 'Operate',
    text: 'Proposed enterprise licensing by site or device fleet, with integration, training and support. Pricing has not been set.',
  },
];

const QUESTIONS = [
  {
    icon: IconBuildingBank,
    title: 'Who uses it and who pays?',
    text: 'Inspection officers and supervisors use it. An authorised institution or document-security provider would buy and administer it.',
  },
  {
    icon: IconChartBar,
    title: 'What justifies adoption?',
    text: 'Time per check, missed altered specimens, referrals and training effort compared with the current workflow, including equipment and support costs.',
  },
  {
    icon: IconCircleCheck,
    title: 'When can a site go live?',
    text: 'Only after agreed tests pass, data handling is verified, staff are trained and the responsible authority approves operational use.',
  },
];

const APPROACH = [
  [
    'Start with the inspection team',
    'Study capture conditions, hardware and how officers handle exceptions before agreeing on an installation.',
  ],
  [
    'Make results usable',
    'Show the reason for review, name the missing evidence and leave the decision to the officer.',
  ],
  [
    'Keep the institution in control',
    'Plan for local hosting, approved updates, restricted access and an auditable inspection record.',
  ],
];

export function DeploymentSection() {
  return (
    <Section
      eyebrow="Enterprise deployment"
      id="deployment"
      lead="PassGuard is intended for authorised border and immigration institutions and document-security providers. We propose a controlled evaluation before any operational use."
      title="Fit the product into the inspection desk."
      tone="card"
    >
      <ol className="relative grid gap-4 md:grid-cols-3">
        <span
          aria-hidden="true"
          className="absolute top-7 right-[16%] left-[16%] hidden h-px bg-border md:block"
        />
        {STEPS.map((item) => (
          <li className="relative" key={item.title}>
            <span className="relative flex size-14 items-center justify-center rounded-2xl border border-border bg-background font-mono text-primary text-sm md:mx-auto">
              {item.step}
            </span>
            <h3 className="mt-5 font-semibold text-xl tracking-tight md:text-center">
              {item.title}
            </h3>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed md:mx-auto md:max-w-xs md:text-center">
              {item.text}
            </p>
          </li>
        ))}
      </ol>
      <ul className="mt-14 grid gap-4 md:grid-cols-3">
        {QUESTIONS.map((item) => (
          <li
            className="rounded-3xl border border-border bg-background p-6"
            key={item.title}
          >
            <item.icon
              aria-hidden="true"
              className="text-primary"
              size={22}
              stroke={1.6}
            />
            <h3 className="mt-4 font-semibold">{item.title}</h3>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              {item.text}
            </p>
          </li>
        ))}
      </ul>
      <div
        className="mt-14 grid gap-10 rounded-3xl bg-muted p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16"
        id="company"
      >
        <div>
          <p className="font-mono text-[11px] text-primary uppercase tracking-[0.16em]">
            About PassGuard
          </p>
          <h3 className="mt-4 text-balance font-semibold text-3xl tracking-[-0.035em] sm:text-4xl">
            Built around the officer&apos;s work.
          </h3>
          <p className="mt-4 text-pretty text-muted-foreground leading-relaxed">
            We are building an Android officer app, a verification service and a
            supervisor console as one product, so officers spend less time
            switching systems and have clearer reasons to refer a document. The
            proposed model is annual enterprise licensing with installation,
            training and support; demand and pricing still need testing.
          </p>
        </div>
        <ol className="space-y-5">
          {APPROACH.map(([title, text], index) => (
            <li className="flex gap-4" key={title}>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-background font-mono text-primary text-xs">
                {index + 1}
              </span>
              <div>
                <p className="font-semibold">{title}</p>
                <p className="mt-1 text-muted-foreground text-sm leading-relaxed">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
