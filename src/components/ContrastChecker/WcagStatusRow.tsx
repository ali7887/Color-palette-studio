import styles from './WcagStatusRow.module.css';

interface WcagStatusRowProps {
  label: string;
  threshold: number;
  ratio: number;
}

export default function WcagStatusRow({ label, threshold, ratio }: WcagStatusRowProps) {
  const passes = ratio >= threshold;

  return (
    <div className={styles.row}>
      <span className={styles.label}>{label}</span>
      <span className={`${styles.status} ${passes ? styles.pass : styles.fail}`}>
        {passes ? '✓ Pass' : '✗ Fail'}
      </span>
      <span className={styles.threshold}>({threshold}:1)</span>
    </div>
  );
}

