// src/components/WCAGAnalyzer/ComplianceBadge.tsx
import styles from './WCAGAnalyzer.module.css';

interface ComplianceBadgeProps {
  passes: boolean;
}

export const ComplianceBadge = ({ passes }: ComplianceBadgeProps) => {
  return (
    <span
      className={`${styles.badge} ${
        passes ? styles.badgePass : styles.badgeFail
      }`}
    >
      {passes ? '✓ Pass' : '✗ Fail'}
    </span>
  );
};
