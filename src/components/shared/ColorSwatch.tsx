import React, { useState } from 'react';
import type { Color } from '../../types/color.types';
import { getTextColorForBackground } from '../../lib/colorMath';
import styles from './ColorSwatch.module.css';

interface ColorSwatchProps {
  color: Color;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showHex?: boolean;
  showLabel?: boolean;
  onClick?: (color: Color) => void;
  isSelected?: boolean;
  label?: string;
}

export const ColorSwatch: React.FC<ColorSwatchProps> = ({
  color,
  size = 'md',
  showHex = false,
  showLabel = false,
  onClick,
  isSelected = false,
  label,
}) => {
  const [copied, setCopied] = useState(false);

  const textColor = getTextColorForBackground(color);

  const handleClick = () => {
    if (onClick) {
      onClick(color);
    }
  };

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(color.hex).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const classes = [
    styles.swatch,
    styles[size],
    isSelected ? styles.selected : '',
    onClick ? styles.clickable : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={styles.wrapper}>
      <div
        className={classes}
        style={{ backgroundColor: color.hex }}
        onClick={handleClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={
          onClick
            ? (e) => e.key === 'Enter' && handleClick()
            : undefined
        }
        aria-label={`Color ${color.hex}`}
        aria-pressed={isSelected}
      >
        {isSelected && (
          <span className={styles.checkmark} style={{ color: textColor }}>
            ✓
          </span>
        )}

        <button
          className={styles.copyBtn}
          style={{ color: textColor, borderColor: `${textColor}40` }}
          onClick={handleCopy}
          title={copied ? 'Copied!' : 'Copy HEX'}
          aria-label={copied ? 'Copied!' : `Copy ${color.hex}`}
        >
          {copied ? '✓' : '⎘'}
        </button>
      </div>

      {(showHex || showLabel) && (
        <div className={styles.meta}>
          {showLabel && label && (
            <span className={styles.label}>{label}</span>
          )}
          {showHex && (
            <span className={styles.hex}>{color.hex}</span>
          )}
        </div>
      )}
    </div>
  );
};
