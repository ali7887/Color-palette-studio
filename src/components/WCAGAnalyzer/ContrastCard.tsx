// src/components/WCAGAnalyzer/ContrastCard.tsx
import { ComplianceBadge } from './ComplianceBadge';
import styles from './WCAGAnalyzer.module.css';

interface ContrastCardProps {
  title: string;
  required: number;
  actual: number;
  passes: boolean;
}

export const ContrastCard = ({
  title,
  required,
  actual,
  passes,
}: ContrastCardProps) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <ComplianceBadge passes={passes} />
      </div>
      <div className={styles.cardBody}>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Required</span>
          <span className={styles.metricValue}>{required}:1</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Actual</span>
          <span className={styles.metricValue}>{actual.toFixed(2)}:1</span>
        </div></div>
    </div>
  );
};
