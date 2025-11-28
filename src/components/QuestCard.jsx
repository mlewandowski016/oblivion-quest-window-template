import { forwardRef } from "react";
import styles from "../styles/QuestCard.module.css";

let QuestCard = forwardRef(({ title, text, icon }, ref) => {
  return (
    <>
      <div className={styles.card} ref={ref}>
        <div className={styles.edgeTop}>
          <div className={styles.cornerTopLeft}></div>
          <div className={styles.edgeTop}></div>
          <div className={styles.cornerTopRight}></div>
        </div>
        <div className={styles.frameRow}>
          <div className={styles.edgeLeft}></div>
          <div className={styles.cardContent}>
            <div className={styles.header}>
              <h2>Quest added</h2>
            </div>
            <div className={styles.titleRow}>
              <div>
                <img src={icon.src} alt={icon.name} />
              </div>
              <div className={styles.titleCell}>
                <div className={styles.title}>{title}</div>
                <div className={styles.date}>27th of Last Seed, 3E433</div>
              </div>
            </div>
            <div className={styles.content}>
              <p>{text}</p>
            </div>
            <div className={styles.actions}>
              <button className={styles.btn}>Continue</button>
            </div>
          </div>
          <div className={styles.edgeRight}></div>
        </div>
        <div className={styles.edgeBottom}>
          <div className={styles.cornerBottomLeft}></div>
          <div className={styles.edgeBottom}></div>
          <div className={styles.cornerBottomRight}></div>
        </div>
      </div>
    </>
  );
});

QuestCard.displayName = "QuestCard";

export default QuestCard;
