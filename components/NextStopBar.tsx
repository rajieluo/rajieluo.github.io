"use client";

import { useEffect, useState } from "react";
import type { Line } from "@/app/content";
import { StationNumber } from "@/components/Signs";

type Stop = { id: string; short: string; line: Line; number?: string };

/**
 * A train's next-stop display: once the sign scrolls away, a bar follows the reader
 * with the current station lit and the next one named.
 */
export default function NextStopBar({ stops, email }: { stops: Stop[]; email: string }) {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const sign = document.getElementById("sign");
    // The bar arrives once less than its own height of the sign remains, so a jump that leaves a sliver of sign still gets it
    const signIo = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting), { threshold: 0, rootMargin: "-72px 0px 0px 0px" });
    if (sign) signIo.observe(sign);

    const sections = stops.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const stopIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = stops.findIndex((s) => s.id === e.target.id);
            if (i >= 0) setCurrent(i);
          }
        }
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    sections.forEach((s) => stopIo.observe(s));
    // Past the last station (skills key, contact), keep the last stop lit rather than a stale one
    const after = Array.from(document.querySelectorAll<HTMLElement>(".key, .end"));
    const afterIo = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setCurrent(stops.length - 1);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    after.forEach((el) => afterIo.observe(el));
    return () => {
      signIo.disconnect();
      stopIo.disconnect();
      afterIo.disconnect();
    };
  }, [stops]);

  const now = stops[current];
  const next = stops[current + 1]?.short ?? "Get in touch";

  return (
    <div className="nextstop" data-visible={visible ? "true" : "false"} inert={!visible}>
      <div className="wrap ns-inner">
        <a href="#top" className="ns-home">
          Roger Luo
        </a>
        <p className="ns-now">
          <span className="ns-mark" aria-hidden="true">
            {stops.map((s, i) => (
              <StationNumber key={s.id} line={s.line} number={s.number} className={i === current ? "is-current" : undefined} />
            ))}
          </span>
          <span>
            <span className="ns-label">Now </span>
            {now.short}
          </span>
          <span className="ns-next">
            <span className="ns-label">Next </span>
            {next}
          </span>
        </p>
        <nav aria-label="Stops" className="ns-routes">
          <ul>
            {stops.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={`route${i === current ? " is-current" : ""}`}
                  aria-label={s.short}
                  title={s.short}
                  aria-current={i === current ? "location" : undefined}
                >
                  <StationNumber line={s.line} number={s.number} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="ns-mail" href={`mailto:${email}`}>
          Email me
        </a>
      </div>
    </div>
  );
}
