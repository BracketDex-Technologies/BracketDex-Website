import { questions } from "@/content/questions";

import styles from "./questions.module.css";

export function Questions() {
  return (
    <section aria-labelledby="questions" className={styles.section}>
      <h2 className={styles.headline} id="questions">
        {questions.headline}
      </h2>
      <div>
        {questions.items.map((item, index) => (
          // A shared name lets the browser keep one answer open at a time.
          <details className={styles.item} key={item.question} name="questions" open={index === 0}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
