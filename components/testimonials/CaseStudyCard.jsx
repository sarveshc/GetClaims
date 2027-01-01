import styles from "./CaseStudies.module.css";

// "₹2,30,257 settled" → the amount shown large, "settled" beneath it
const splitOutcome = (outcome = "") => {
  const match = outcome.match(/^(₹\s?[\d,.]+(?:\s?(?:lakh|crore|Cr)\b)?\+?)\s*(.*)$/i);
  return match ? { amount: match[1], state: match[2] } : { amount: "", state: outcome };
};

// One row of the public ledger; the admin preview renders this same component
const CaseStudyCard = ({ item, defaultOpen = false }) => {
  const { amount, state } = splitOutcome(item.outcome);

  return (
    <details className={styles.case} open={defaultOpen || undefined}>
      <summary className={styles.summary}>
        <span className={styles.result}>
          {amount && <span className={styles.amount}>{amount}</span>}
          <span className={amount ? styles.state : styles.stateOnly}>{state}</span>
        </span>
        <span className={styles.head}>
          <span className={styles.title}>{item.title}</span>
          <span className={styles.who}>{item.clientLabel}</span>
        </span>
        <span className={styles.toggle} aria-hidden="true" />
      </summary>
      <div className={styles.detail}>
        <p>{item.summary}</p>
        {item.quote && <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>}
        {item.tags?.length > 0 && <p className={styles.tags}>{item.tags.join(", ")}</p>}
      </div>
    </details>
  );
};

export default CaseStudyCard;
