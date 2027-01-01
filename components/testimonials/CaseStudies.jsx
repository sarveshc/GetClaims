"use client";
import { useEffect, useState } from "react";
import CaseStudyCard from "./CaseStudyCard";
import styles from "./CaseStudies.module.css";

const FIRST_SHOWN = 4;

// Published cases load in the browser: the cached home page on Amplify did not
// pick up newly published records. The client's own words are always shown.
const CaseStudies = () => {
  const [items, setItems] = useState(null); // null while loading
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetch("/api/testimonials")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setItems(data?.testimonials ?? []))
      .catch(() => setItems([]));
  }, []);

  const hasCases = items === null || items.length > 0;
  const shown = showAll ? items : items?.slice(0, FIRST_SHOWN);

  return (
    <section className={styles.section} aria-labelledby="client-stories">
      <div className="container">
        <h2 id="client-stories" className={styles.heading}>
          What happened when people pushed back
        </h2>

        <div className={hasCases ? styles.grid : styles.solo}>
          {hasCases && (
            <div>
              <div className={styles.ledger}>
                {items === null ? (
                  <p className={styles.loading}>Loading cases…</p>
                ) : (
                  shown.map((item) => <CaseStudyCard item={item} key={item.id} />)
                )}
              </div>
              {items?.length > FIRST_SHOWN && (
                <button type="button" className={styles.more} onClick={() => setShowAll(!showAll)}>
                  {showAll ? "Show fewer cases" : `Show all ${items.length} cases`}
                </button>
              )}
              <p className={styles.note}>
                Case summaries are anonymised and shared with consent. Every case differs, and past results do not
                guarantee yours.
              </p>
            </div>
          )}

          <figure className={styles.voice}>
            <figcaption className={styles.person}>
              <img src="/images/icon/clientTesti_01.webp" alt="" width={72} height={72} />
              <span>
                <span className={styles.name}>Radha Varshney, USA</span>
                <span className={styles.stars} role="img" aria-label="Rated 5 out of 5">
                  ★★★★★
                </span>
              </span>
            </figcaption>
            <blockquote>
              <p>
                I cannot thank GetClaims.in Team enough for their incredible help in recovering a SBI Life refund for my
                mother after she fell victim to insurance fraud. From the very beginning, team was determined,
                resourceful, and relentless in navigating the complex process. They took the time to gather evidence,
                communicate with the right people, and ensure that my mother&apos;s case was taken seriously.
              </p>
              <p>
                Thanks to their persistence and knowledge, we were able to secure the refund she rightfully deserved.
                Beyond just their expertise, their kindness and support made a stressful situation so much easier to
                handle. I highly recommend GetClaims.in to anyone in need of an advocate who truly cares. We are forever
                grateful!
              </p>
            </blockquote>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
