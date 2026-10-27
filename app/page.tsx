import type { CSSProperties } from "react";
import Image from "next/image";
import CareerMap from "@/components/CareerMap";
import NextStopBar from "@/components/NextStopBar";
import Reveal from "@/components/Reveal";
import { HubSign, StationNumber } from "@/components/Signs";
import { person, skills, stations, type Rich } from "./content";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

function RichText({ parts }: { parts: Rich }) {
  return (
    <>
      {parts.map((p, i) => (typeof p === "string" ? <span key={i}>{p}</span> : <strong key={i}>{p.b}</strong>))}
    </>
  );
}

export default function Home() {
  const stops = stations.map(({ id, short, line, number }) => ({ id, short, line, number }));
  const byId = Object.fromEntries(stations.map((s) => [s.id, s]));

  return (
    <>
      <NextStopBar stops={stops} email={person.email} />

      <header className="sign" id="sign">
        <div className="wrap bar">
          <a className="home" href="#top">
            {person.name}
          </a>
          <nav aria-label="Jump to a stop">
            <ul className="routes">
              {stations.map((s) => (
                <li key={s.id}>
                  <a className="route" href={`#${s.id}`} aria-label={s.short} title={s.short}>
                    <StationNumber line={s.line} number={s.number} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="wrap title" id="top">
          <h1>{person.name}</h1>
          <p className="lead">{person.lead}</p>
          <div className="actions">
            <a className="btn btn-light" href={`mailto:${person.email}`}>
              Email me
            </a>
            <a className="btn btn-line" href={person.resume} download>
              Download résumé
            </a>
          </div>
        </div>
        <div className="wrap">
          <CareerMap />
        </div>
      </header>

      <main className="wrap stops">
        {stations.map((s) => (
          <Reveal
            key={s.id}
            id={s.id}
            className={`stop line-${s.line}${s.local ? " local" : ""}`}
            aria-labelledby={`${s.id}-h`}
          >
            <div className="rail" aria-hidden="true">
              {s.code ? (
                <HubSign className="mark" code={s.code} line={s.line} number={s.number} />
              ) : (
                <StationNumber className="mark" line={s.line} number={s.number} />
              )}
            </div>
            <div className="body">
              <h2 id={`${s.id}-h`} className="rv" style={order(0)}>
                {s.name}
              </h2>
              {(s.role || s.when) && (
                <p className="meta rv" style={order(1)}>
                  {s.role && <strong>{s.role}</strong>}
                  {s.place && <span>{s.place}</span>}
                  {s.when && <span>{s.when}</span>}
                  {s.link && (
                    <span>
                      <a href={s.link.href}>{s.link.label}</a>
                    </span>
                  )}
                </p>
              )}
              {s.summary && (
                <p className="summary rv" style={order(2)}>
                  {s.summary}
                </p>
              )}
              {(s.facts || s.stack || s.image) && (
                <div className="cols rv" style={order(3)}>
                  {s.facts && (
                    <ul className="facts">
                      {s.facts.map((f, i) => (
                        <li key={i}>
                          <RichText parts={f} />
                        </li>
                      ))}
                    </ul>
                  )}
                  {(s.stack || s.image) && (
                    <div className="side">
                      {s.stack && (
                        <div className="transfers">
                          <p className="transfers-label">Built with</p>
                          <ul>
                            {s.stack.map((t) => (
                              <li key={t}>{t}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {s.image && (
                        <figure className="shot">
                          <Image src={s.image.src} alt={s.image.alt} width={s.image.width} height={s.image.height} />
                          <figcaption>{s.image.caption}</figcaption>
                        </figure>
                      )}
                    </div>
                  )}
                </div>
              )}
              {s.schools && (
                <div className="edu-row rv" style={order(1)}>
                  {s.schools.map((sc) => (
                    <div key={sc.name}>
                      <h3>
                        <StationNumber line={s.line} number={sc.number} />
                        {sc.name}
                      </h3>
                      <p>{sc.detail}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </main>

      <Reveal className="key" aria-labelledby="skills">
        <div className="wrap">
          <h2 id="skills" className="rv" style={order(0)}>
            Skills
          </h2>
          <p className="intro rv" style={order(1)}>
            The tools I reach for, grouped the way the work splits.
          </p>
          <div className="key-grid rv" style={order(2)}>
            {skills.map((k) => (
              <div key={k.title}>
                <h3>{k.title}</h3>
                <ul className="used" aria-label="Used at">
                  {k.usedAt.map((id) => (
                    <li key={id}>
                      <a className="code" href={`#${id}`} title={byId[id].short}>
                        {byId[id].code}
                        <span className="sr-only"> ({byId[id].short})</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p>{k.items}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <footer className="end" aria-labelledby="contact">
        <div className="wrap">
          <h2 id="contact">Get in touch</h2>
          <a className="mail" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <div className="actions">
            <a className="btn btn-light" href={person.linkedin}>
              LinkedIn
            </a>
            <a className="btn btn-line" href={person.resume} download>
              Download résumé
            </a>
          </div>
          <div className="foot">
            <span>Roger Luo, 2026</span>
            <a href="#top">Back to the top</a>
          </div>
        </div>
      </footer>
    </>
  );
}
