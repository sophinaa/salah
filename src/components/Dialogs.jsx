import { Dialog } from './Dialog.jsx';
import { Icon } from './Icon.jsx';
import { MadhhabChooser, madhhabName } from './common.jsx';
import { THEMES, usePrefs } from '../state/prefs.jsx';
import { useUI } from '../state/ui.jsx';

function DialogHead({ id, title, onClose }) {
  return (
    <header className="dialog-head">
      <h2 id={id}>{title}</h2>
      <button type="button" className="icon-btn" aria-label="Close" onClick={onClose}>
        <Icon name="close" />
      </button>
    </header>
  );
}

export function PickerDialog() {
  const { prefs } = usePrefs();
  const { dialog, closeDialog } = useUI();
  return (
    <Dialog open={dialog === 'picker'} onClose={closeDialog} labelledBy="picker-title">
      <div className="dialog-inner">
        <DialogHead id="picker-title" title="Which prayer guide would you like to follow?" onClose={closeDialog} />
        <p className="muted">
          {prefs.madhhab && (
            <>
              Currently following: <strong>{madhhabName(prefs.madhhab)}</strong>.{' '}
            </>
          )}
          The guide updates straight away when you choose.
        </p>
        <MadhhabChooser compact labelledBy="picker-title" onChosen={closeDialog} showFeedback={false} />
      </div>
    </Dialog>
  );
}

function RadioGroup({ legend, name, options }) {
  const { prefs, update } = usePrefs();
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="radio-row">
        {options.map(([value, label]) => (
          <label className="radio" key={value}>
            <input type="radio" name={name} value={value} checked={prefs[name] === value} onChange={() => update({ [name]: value })} />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Toggle({ name, label, hint }) {
  const { prefs, update } = usePrefs();
  return (
    <label className="switch">
      <input type="checkbox" checked={prefs[name]} onChange={(e) => update({ [name]: e.target.checked })} />
      <span>
        {label}
        {hint && <small>{hint}</small>}
      </span>
    </label>
  );
}

/** Theme choices shown as small swatches, so each theme can be seen before choosing. */
function ThemePicker() {
  const { prefs, update } = usePrefs();
  return (
    <fieldset>
      <legend>Theme</legend>
      <div className="theme-row">
        {THEMES.map((t) => (
          <label className="theme-opt" key={t.id} data-swatch={t.id}>
            <input type="radio" name="theme" value={t.id} checked={prefs.theme === t.id} onChange={() => update({ theme: t.id })} />
            <span className="theme-swatch" aria-hidden="true" />
            <span className="theme-name">{t.label}</span>
          </label>
        ))}
      </div>
      <p className="fine">{THEMES[0].hint}.</p>
    </fieldset>
  );
}

export function SettingsDialog() {
  const { prefs, update, reset } = usePrefs();
  const { dialog, closeDialog } = useUI();
  return (
    <Dialog open={dialog === 'settings'} onClose={closeDialog} labelledBy="settings-title">
      <div className="dialog-inner">
        <DialogHead id="settings-title" title="Reading and display" onClose={closeDialog} />
        <ThemePicker />
        <RadioGroup legend="Text size" name="textSize" options={[['normal', 'Standard'], ['large', 'Large'], ['larger', 'Larger']]} />
        <fieldset>
          <legend>Arabic text size</legend>
          <div className="range-row">
            <input
              type="range"
              min="0"
              max="4"
              step="1"
              value={prefs.arabicSize}
              aria-label="Arabic text size"
              aria-valuetext={`Size ${prefs.arabicSize + 1} of 5`}
              onChange={(e) => update({ arabicSize: Number(e.target.value) })}
            />
            <p className="arabic range-preview" lang="ar" dir="rtl" aria-hidden="true">
              بِسْمِ اللَّهِ
            </p>
          </div>
        </fieldset>
        <fieldset>
          <legend>Show with each recitation</legend>
          <Toggle name="showTransliteration" label="Transliteration" />
          <Toggle name="showTranslation" label="English meaning" />
        </fieldset>
        <fieldset>
          <legend>Motion</legend>
          <Toggle name="reduceMotion" label="Reduce motion" hint="Turns off animations. Your device setting is also respected." />
        </fieldset>
        <div className="dialog-foot">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => confirm('Reset your madhhab choice, reading settings and bookmarks on this device?') && reset()}
          >
            Reset all preferences
          </button>
          <button type="button" className="btn btn-primary" onClick={closeDialog}>
            Done
          </button>
        </div>
      </div>
    </Dialog>
  );
}
