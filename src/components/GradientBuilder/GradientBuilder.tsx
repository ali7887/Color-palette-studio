// src/components/GradientBuilder/GradientBuilder.tsx
import { useState } from 'react';
import { useContext } from 'react';
import { AppContext } from '../../store/appStore';
import { createGradient } from '../../lib/gradientEngine';
import { createColor } from '../../lib/colorMath';
import type { Color } from '../../types/color.types';
import styles from './GradientBuilder.module.css';

export const GradientBuilder = () => {
  const context = useContext(AppContext);
  const [type, setType] = useState<'linear' | 'radial' | 'conic'>('linear');
  const [angle, setAngle] = useState(90);
  const [stops, setStops] = useState<Array<{ color: Color; position: number }>>([
    { color: createColor('#3b82f6'), position: 0 },
    { color: createColor('#8b5cf6'), position: 100 },
  ]);

  const gradient = createGradient(type, stops, angle);

  const addStop = () => {
    const newPosition = stops.length > 0 ? (stops[stops.length - 1].position + 50) % 100 : 50;
    setStops([...stops, { color: createColor('#000000'), position: newPosition }]);
  };

  const removeStop = (index: number) => {
    if (stops.length > 2) {
      setStops(stops.filter((_, i) => i !== index));
    }
  };

  const updateStop = (index: number, updates: Partial<{ color: Color; position: number }>) => {
    setStops(stops.map((stop, i) => (i === index ? { ...stop, ...updates } : stop)));
  };

  const handleSave = () => {
    context?.dispatch({ type: 'SET_GRADIENT', payload: gradient });
  };

  return (
    <div className={styles.gradientBuilder}>
      <h1 className={styles.title}>Gradient Builder</h1>

      <div className={styles.preview} style={{ background: gradient.cssValue }} />

      <div className={styles.controls}>
        <div className={styles.typeSelector}>
          {(['linear', 'radial', 'conic'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`${styles.typeButton} ${type === t ? styles.active : ''}`}
            >
              {t}
            </button>
          ))}
        </div>

        {type === 'linear' && (
          <div className={styles.angleControl}>
            <label>Angle: {angle}°</label>
            <input type="range" min="0" max="360" value={angle} onChange={(e) => setAngle(Number(e.target.value))} />
          </div>
        )}

        <div className={styles.stops}>
          <h3>Color Stops</h3>
          {stops.map((stop, i) => (
            <div key={i} className={styles.stop}>
              <input
                type="color"
                value={stop.color.hex}
                onChange={(e) => updateStop(i, { color: createColor(e.target.value) })}
              />
              <input
                type="number"
                min="0"
                max="100"
                value={stop.position}
                onChange={(e) => updateStop(i, { position: Number(e.target.value) })}
              />
              <button onClick={() => removeStop(i)} disabled={stops.length <= 2}>
                Remove
              </button>
            </div>
          ))}
          <button onClick={addStop} className={styles.addButton}>
            Add Stop
          </button>
        </div>

        <div className={styles.cssOutput}>
          <label>CSS Output:</label>
          <code>{gradient.cssValue}</code>
        </div>

        <button onClick={handleSave} className={styles.saveButton}>
          Save Gradient
        </button>
      </div>
    </div>
  );
};
