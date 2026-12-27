'use client';

import { useEffect, useRef, useState } from 'react';
import { CASES, PERSON } from '@/lib/profile';
import stats from '@/data/profile.json';

const modes = ['auto', 'dawn', 'day', 'dusk', 'night'] as const;
const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
});

export function Light() {
  const [mode, setMode] = useState(0);
  const [time, setTime] = useState('');
  useEffect(() => {
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, []);
  const hour = Number(time.slice(0, 2));
  const light =
    modes[mode] === 'auto'
      ? !time
        ? 'day'
        : hour < 6 || hour >= 19
          ? 'night'
          : hour < 9
            ? 'dawn'
            : hour >= 17
              ? 'dusk'
              : 'day'
      : modes[mode];
  return (
    <button
      type="button"
      className="light-switch"
      data-light={light}
      onClick={() => setMode((mode + 1) % modes.length)}
      aria-label={`Change coastal lighting. ${modes[mode]}: ${light}. ${time} in Mangaluru`}
    >
      <span aria-hidden="true">{light === 'night' ? '☾' : '☼'}</span> {time} IST ·{' '}
      {mode ? light : 'auto'}
    </button>
  );
}

export function Recruiter() {
  const panel = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className="hire" onClick={() => panel.current?.showModal()}>
        Hire me ↗
      </button>
      <dialog className="brief" ref={panel} data-lenis-prevent="" aria-labelledby="brief-title">
        <button
          className="close-brief"
          onClick={() => panel.current?.close()}
          aria-label="Close recruiter view"
        >
          ×
        </button>
        <small>Remote · Part-time · Mangaluru, India</small>
        <h2 id="brief-title">{PERSON.name}</h2>
        <strong>{PERSON.role}</strong>
        <p>I build AI agents, secure their tool permissions and test how they recover from failures.</p>
        <p>
          Across Hermes Agent and its official and labs plugins, GitHub credits me with{' '}
          <b>{stats.agent + stats.official + stats.labs} commit contributions</b> and{' '}
          <b>{stats.merged} merged pull requests</b> as of {stats.asOf}.
        </p>
        <a href="https://github.com/NousResearch/hermes-agent/commit/8bf50cbdf9d841b2bbb22a33117f0519a3fe1815">
          Read my tool timeout fix ↗
        </a>
        <div className="brief-links">
          <a href={`mailto:${PERSON.email}?subject=Part-time%20AI%20project`}>Email Salman ↗</a>
          <a download href="/Mahammad-Salman-Resume.pdf">
            Résumé PDF ↓
          </a>
          <a href={PERSON.github}>GitHub ↗</a>
        </div>
      </dialog>
    </>
  );
}

const objects = [
  ['Computer', 'Project lab'],
  ['Notebook', 'Field notes'],
  ['Disk', 'Résumé'],
  ['Envelope', 'Contact'],
  ['Coffee', 'Break'],
];
function ObjectArt({ i }: { i: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 110"
      fill="#ffedc4"
      stroke="#102f36"
      strokeWidth="3"
      strokeLinejoin="round"
    >
      {
        [
          <g key="crt">
            <rect x="16" y="6" width="88" height="84" rx="7" />
            <rect x="24" y="14" width="72" height="50" rx="9" fill="#153e43" />
            <path stroke="#acf4ba" fill="none" d="m37 30 10 8-10 8m15 1h13" />
            <path d="M63 77h29M18 89h84l10 15H8z" />
            <path d="M22 96h74" strokeDasharray="4 2" />
            <circle cx="30" cy="76" r="3" fill="#fc6438" />
          </g>,
          <g key="notes" transform="rotate(-10 60 56)">
            <rect x="25" y="13" width="72" height="90" rx="4" fill="#ffa66b" />
            <path d="M38 14v88M19 28h12m-12 14h12M19 56h12M19 70h12M19 84h12" />
            <path d="M48 28h39v29H48z" />
            <path d="M54 37h26m-26 8h18" />
          </g>,
          <g key="disk" transform="rotate(7 60 60)">
            <path fill="#81b9ac" d="M20 22h68l12 12v68H20z" />
            <path d="M36 22h43v30H36zM32 102V65h56v37" />
            <path strokeWidth="7" d="M68 29v16" />
            <path d="M40 76h39M40 86h29" />
          </g>,
          <g key="mail" transform="rotate(-6 60 70)">
            <path d="M9 34h102v66H9z" />
            <path d="m9 99 51-42 51 42M9 35l51 41 51-41" />
            <circle cx="60" cy="73" r="10" fill="#ff754e" />
          </g>,
          <g key="coffee">
            <path fill="none" stroke="#ffe2b2" d="M42 37q10-8 0-16t0-15m21 31q10-8 0-16t0-15" />
            <path strokeWidth="8" fill="none" stroke="#f7cf9c" d="M82 55c37-3 28 34-4 28" />
            <path fill="#ff8855" d="M22 47h61l-5 50q-23 10-50 0z" />
            <ellipse cx="52.5" cy="47" rx="30.5" ry="7" fill="#49332a" />
            <path d="M53 65v22M42 76h22m-19-8 16 16m0-16-16 16" />
          </g>,
        ][i]
      }
    </svg>
  );
}

export default function Studio() {
  const [item, setItem] = useState(0);
  const [project, setProject] = useState(0);
  const [step, setStep] = useState(0);
  const file = CASES[project];
  return (
    <section id="studio" aria-label="Interactive desk">
      <div className="studio-art">
        <small>01 / Mangaluru studio</small>
        <h2>On my desk.</h2>
        <p>Pick an object to explore.</p>
        <div className="shelf">
          {objects.map(([object, label], i) => (
            <button
              key={object}
              type="button"
              aria-label={`${object}: ${label}`}
              aria-pressed={item === i}
              onClick={() => setItem(i)}
            >
              <ObjectArt i={i} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="readout" aria-live="polite">
        {item === 0 && (
          <>
            <label>
              Project lab{' '}
              <select
                aria-label="Select project"
                value={project}
                onChange={(e) => {
                  setProject(Number(e.target.value));
                  setStep(0);
                }}
              >
                {CASES.map((c, i) => (
                  <option key={c.id} value={i}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <h3>{file.line}</h3>
            <div className="steps">
              {file.flow.map((f, i) => (
                <button key={f} aria-pressed={step === i} onClick={() => setStep(i)} aria-label={f}>
                  0{i + 1}
                </button>
              ))}
            </div>
            <p>{file.flow[step]}</p>
            <a
              href="#work"
              onClick={() => window.dispatchEvent(new CustomEvent('open-case', { detail: project }))}
            >
              Open {file.name} case file ↓
            </a>
          </>
        )}
        {item === 1 && (
          <>
            <small>Engineering note / Hermes Agent</small>
            <h3>One slow tool, one worker.</h3>
            <p>
              A tool check could stall the first model request. I capped the wait at ten seconds and
              reused the pending check, so retries wouldn’t keep starting workers.
            </p>
            <a href="https://github.com/NousResearch/hermes-agent/commit/8bf50cbdf9d841b2bbb22a33117f0519a3fe1815">
              Read the patch ↗
            </a>
          </>
        )}
        {item === 2 && (
          <>
            <small>Personnel file / PDF</small>
            <h3>Mahammad Salman</h3>
            <p>
              {PERSON.role}
              <br />
              {PERSON.location}
            </p>
            <a href="/resume">Read online ↗</a> ·{' '}
            <a download href="/Mahammad-Salman-Resume.pdf">
              Save PDF ↓
            </a>
          </>
        )}
        {item === 3 && (
          <>
            <small>Outgoing mail</small>
            <h3>Tell me about your project.</h3>
            <p>I’m available for paid part-time projects, working remotely from India.</p>
            <a href={`mailto:${PERSON.email}`}>{PERSON.email} ↗</a>
          </>
        )}
        {item === 4 && (
          <>
            <small>Off the clock / Easter egg</small>
            <h3>One more cup?</h3>
            <p>
              Take a stretch. Then try the GitHub palette picker below. It changes the ink across the
              portfolio.
            </p>
            <a href="#record">Mix the inks ↓</a>
          </>
        )}
      </div>
    </section>
  );
}
