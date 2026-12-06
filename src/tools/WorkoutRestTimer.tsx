import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { formatDuration } from '../utils/calculations';
import { CalculatorInput, ValidationAlert } from '../components/CalculatorInput';

const PRESET_SECONDS = [
  { label: '30s', seconds: 30 },
  { label: '45s', seconds: 45 },
  { label: '60s', seconds: 60 },
  { label: '90s', seconds: 90 },
  { label: '2 min', seconds: 120 },
  { label: '3 min', seconds: 180 },
  { label: '5 min', seconds: 300 },
];

type TimerStatus = 'idle' | 'running' | 'paused' | 'completed';

function playCompletionChime(audioCtxRef: { current: AudioContext | null }) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const now = ctx.currentTime;
    const notes = [587.33, 880]; // D5 -> A5 crisp pleasant gym chime
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.16);
      gain.gain.setValueAtTime(0.001, now + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.18, now + idx * 0.16 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.16 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.16);
      osc.stop(now + idx * 0.16 + 0.36);
    });
  } catch {
    // Gracefully ignore if browser blocks audio
  }
}

export function WorkoutRestTimer() {
  const [totalSeconds, setTotalSeconds] = useState(90);
  const [remainingSeconds, setRemainingSeconds] = useState(90);
  const [status, setStatus] = useState<TimerStatus>('idle');
  const [customMin, setCustomMin] = useState('1');
  const [customSec, setCustomSec] = useState('30');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [completedSets, setCompletedSets] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const endTimestampRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const soundEnabledRef = useRef(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    if (status !== 'running') return;

    const tick = () => {
      if (endTimestampRef.current === null) return;
      const diffMs = endTimestampRef.current - Date.now();
      if (diffMs <= 0) {
        setRemainingSeconds(0);
        setStatus('completed');
        setCompletedSets((prev) => prev + 1);
        endTimestampRef.current = null;
        if (soundEnabledRef.current) {
          playCompletionChime(audioCtxRef);
        }
      } else {
        setRemainingSeconds(Math.ceil(diffMs / 1000));
      }
    };

    const interval = window.setInterval(tick, 150);
    return () => window.clearInterval(interval);
  }, [status]);

  const selectPreset = useCallback((seconds: number) => {
    setError(null);
    setTotalSeconds(seconds);
    setRemainingSeconds(seconds);
    setStatus('idle');
    endTimestampRef.current = null;
    setCustomMin(String(Math.floor(seconds / 60)));
    setCustomSec(String(seconds % 60));
  }, []);

  const handleApplyCustom = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const m = parseInt(customMin || '0', 10);
    const s = parseInt(customSec || '0', 10);
    if (!Number.isFinite(m) || !Number.isFinite(s) || m < 0 || s < 0 || s > 59) {
      setError('Enter valid minutes (0+) and seconds (0–59).');
      return;
    }
    const nextTotal = m * 60 + s;
    if (nextTotal < 5 || nextTotal > 3600) {
      setError('Please choose a rest duration between 5 seconds and 60 minutes.');
      return;
    }
    setTotalSeconds(nextTotal);
    setRemainingSeconds(nextTotal);
    setStatus('idle');
    endTimestampRef.current = null;
  };

  const handleStart = () => {
    const startFrom = remainingSeconds <= 0 ? totalSeconds : remainingSeconds;
    setRemainingSeconds(startFrom);
    endTimestampRef.current = Date.now() + startFrom * 1000;
    setStatus('running');
  };

  const handlePause = () => {
    if (endTimestampRef.current !== null) {
      const left = Math.max(0, Math.ceil((endTimestampRef.current - Date.now()) / 1000));
      setRemainingSeconds(left);
    }
    endTimestampRef.current = null;
    setStatus('paused');
  };

  const handleResume = () => {
    endTimestampRef.current = Date.now() + remainingSeconds * 1000;
    setStatus('running');
  };

  const handleReset = () => {
    endTimestampRef.current = null;
    setRemainingSeconds(totalSeconds);
    setStatus('idle');
  };

  const handleAdjust = (delta: number) => {
    const nextRemaining = Math.max(5, Math.min(3600, remainingSeconds + delta));
    const nextTotal = Math.max(totalSeconds, nextRemaining);
    setTotalSeconds(nextTotal);
    setRemainingSeconds(nextRemaining);
    if (status === 'running') {
      endTimestampRef.current = Date.now() + nextRemaining * 1000;
    }
  };

  const toggleSoundPermission = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playCompletionChime(audioCtxRef);
      }
      return next;
    });
  };

  const handleCopySummary = async () => {
    const text = `RajFitBox Workout Rest Timer — Interval: ${formatDuration(totalSeconds)} · Completed Rest Intervals: ${completedSets}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const progress = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  const statusText =
    status === 'running'
      ? 'Resting — Countdown Active'
      : status === 'paused'
      ? 'Timer Paused'
      : status === 'completed'
      ? 'Rest Complete — Ready for Next Set'
      : 'Ready to Start';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left: Presets & Custom Duration */}
      <div className="lg:col-span-5 space-y-6">
        <div className="space-y-2.5">
          <p className="text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">
            Preset Rest Durations
          </p>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-4">
            {PRESET_SECONDS.map((preset) => {
              const active = totalSeconds === preset.seconds && status === 'idle';
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => selectPreset(preset.seconds)}
                  className={`font-numeric min-h-[42px] rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-[#16834A] bg-[#16834A] text-white dark:border-[#1D9A58] dark:bg-[#1D9A58]'
                      : 'border-[#E4EDE6] bg-white text-[#202B25] hover:border-[#36B879] hover:text-[#16834A] dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleApplyCustom} className="space-y-3" noValidate>
          <p className="text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">
            Custom Duration
          </p>
          <div className="grid grid-cols-2 gap-3">
            <CalculatorInput
              id="timer-min"
              label="Minutes"
              value={customMin}
              onChange={setCustomMin}
              unit="min"
              min={0}
              max={60}
              step={1}
              required={false}
            />
            <CalculatorInput
              id="timer-sec"
              label="Seconds"
              value={customSec}
              onChange={setCustomSec}
              unit="sec"
              min={0}
              max={59}
              step={1}
              required={false}
            />
          </div>
          <ValidationAlert message={error} />
          <button
            type="submit"
            className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl border border-[#E4EDE6] bg-[#F3FAF5] px-4 py-2 text-sm font-semibold text-[#16834A] hover:border-[#16834A] dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#36B879] dark:hover:border-[#36B879] transition-colors cursor-pointer"
          >
            Set Custom Duration
          </button>
        </form>

        {/* Opt-in Sound Notification */}
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#E4EDE6] bg-[#F3FAF5]/60 p-4 dark:border-[#22352A] dark:bg-[#0D1510]">
          <div className="flex items-center gap-3">
            {soundEnabled ? (
              <Volume2 className="h-5 w-5 text-[#16834A] dark:text-[#36B879] shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="h-5 w-5 text-[#68776D] dark:text-[#9CB0A4] shrink-0" aria-hidden="true" />
            )}
            <div>
              <p className="text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]">
                Completion Sound Chime
              </p>
              <p className="text-xs text-[#68776D] dark:text-[#9CB0A4]">
                {soundEnabled ? 'Enabled — plays a brief chime at 0:00' : 'Muted — click to allow browser audio'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleSoundPermission}
            aria-pressed={soundEnabled}
            className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              soundEnabled
                ? 'bg-[#16834A] text-white dark:bg-[#1D9A58]'
                : 'border border-[#CBE3D2] bg-white text-[#202B25] hover:border-[#16834A] dark:border-[#22352A] dark:bg-[#121C16] dark:text-[#ECF5F0]'
            }`}
          >
            {soundEnabled ? 'Sound On' : 'Enable Sound'}
          </button>
        </div>
      </div>

      {/* Right: Visual Countdown & Controls */}
      <div className="lg:col-span-7 flex flex-col items-center justify-between rounded-2xl border border-[#CBE3D2] bg-[#F3FAF5] p-6 sm:p-8 dark:border-[#22352A] dark:bg-[#121C16]">
        <div className="flex w-full items-center justify-between gap-3">
          <p className="text-sm font-semibold text-[#16834A] dark:text-[#36B879]" aria-live="polite">
            {statusText}
          </p>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#CBE3D2] bg-white px-3 py-1.5 text-xs font-semibold text-[#202B25] hover:border-[#16834A] dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#16834A]" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Result'}</span>
          </button>
        </div>

        {/* Circular SVG Countdown Ring */}
        <div className="relative my-6 flex items-center justify-center">
          <svg width="220" height="220" viewBox="0 0 220 220" className="-rotate-90" aria-hidden="true">
            <circle
              cx="110"
              cy="110"
              r={radius}
              strokeWidth="12"
              fill="none"
              className="stroke-[#DCECE1] dark:stroke-[#1E2E24]"
            />
            <circle
              cx="110"
              cy="110"
              r={radius}
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className="stroke-[#16834A] dark:stroke-[#36B879] transition-all duration-200"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-numeric text-5xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
              {formatDuration(remainingSeconds)}
            </span>
            <span className="mt-1 text-xs font-medium text-[#68776D] dark:text-[#9CB0A4]">
              of {formatDuration(totalSeconds)}
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 w-full">
          {status === 'idle' || status === 'completed' ? (
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex min-h-[44px] min-w-[140px] items-center justify-center gap-2 rounded-xl bg-[#16834A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#126B3C] dark:bg-[#1D9A58] dark:hover:bg-[#16834A] transition-colors cursor-pointer"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>{status === 'completed' ? 'Start Again' : 'Start Timer'}</span>
            </button>
          ) : status === 'running' ? (
            <button
              type="button"
              onClick={handlePause}
              className="inline-flex min-h-[44px] min-w-[140px] items-center justify-center gap-2 rounded-xl bg-[#202B25] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#314038] dark:bg-[#ECF5F0] dark:text-[#0B120E] dark:hover:bg-white transition-colors cursor-pointer"
            >
              <Pause className="h-4 w-4" aria-hidden="true" />
              <span>Pause</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleResume}
              className="inline-flex min-h-[44px] min-w-[140px] items-center justify-center gap-2 rounded-xl bg-[#16834A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#126B3C] dark:bg-[#1D9A58] dark:hover:bg-[#16834A] transition-colors cursor-pointer"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => handleAdjust(15)}
            className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-[#CBE3D2] bg-white px-4 py-2.5 text-sm font-semibold text-[#202B25] hover:border-[#16834A] dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>15s</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#CBE3D2] bg-white px-4 py-2.5 text-sm font-semibold text-[#202B25] hover:border-[#16834A] dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        {/* Completed Sets Counter */}
        <div className="mt-6 flex w-full items-center justify-between border-t border-[#D8EADE] pt-4 text-xs text-[#68776D] dark:border-[#22352A] dark:text-[#9CB0A4]">
          <span>
            Completed Rest Intervals:{' '}
            <strong className="font-numeric text-sm text-[#202B25] dark:text-[#ECF5F0]">
              {completedSets}
            </strong>
          </span>
          {completedSets > 0 && (
            <button
              type="button"
              onClick={() => setCompletedSets(0)}
              className="font-semibold text-[#16834A] hover:underline dark:text-[#36B879] cursor-pointer"
            >
              Clear count
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
