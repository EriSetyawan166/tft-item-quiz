'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { ITEMS, QUIPS_OK, QUIPS_BAD, Item } from '@/lib/items';
import { Weights, weightedPick, wrongOptions, shuffled } from '@/lib/quiz';
import HexIcon from './HexIcon';

export default function QuizMode() {
  const [hideEmblems, setHideEmblems] = useState(false);
  const [weights, setWeights] = useState<Weights>({});
  const [mastered, setMastered] = useState<Set<string>>(new Set());
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [streak, setStreak] = useState(0);
  const [current, setCurrent] = useState<Item | null>(null);
  const [options, setOptions] = useState<Item[]>([]);
  const [locked, setLocked] = useState(false);
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ text: string; ok: boolean } | null>(null);
  const [flashClass, setFlashClass] = useState('');
  const [cardKey, setCardKey] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const getPool = useCallback(
    (hide: boolean) => ITEMS.filter((i) => !hide || !i.e),
    []
  );

  const nextQuestion = useCallback(
    (w: Weights, hide: boolean) => {
      const pool = getPool(hide);
      const initW = { ...w };
      pool.forEach((i) => { if (initW[i.name] == null) initW[i.name] = 1; });
      const item = weightedPick(pool, initW);
      const opts = shuffled([item, ...wrongOptions(item, pool)]);
      setCurrent(item);
      setOptions(opts);
      setFeedback(null);
      setFlashClass('');
      setSelectedName(null);
      setCardKey((k) => k + 1);
      return initW;
    },
    [getPool]
  );

  // init
  useEffect(() => {
    const w = nextQuestion({}, false);
    setWeights(w);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAnswer = (name: string) => {
    if (locked || !current) return;
    setLocked(true);
    setSelectedName(name);

    setTotal((t) => t + 1);
    const isCorrect = name === current.name;

    if (isCorrect) {
      setCorrect((c) => c + 1);
      setStreak((s) => s + 1);
      setWeights((prev) => {
        const updated = { ...prev };
        updated[current.name] = Math.max(1, (updated[current.name] ?? 1) - 1);
        if (updated[current.name] <= 1) {
          setMastered((m) => new Set([...m, current.name]));
        }
        return updated;
      });
      setFlashClass('flash-ok');
      setFeedback({
        text: '✓ ' + QUIPS_OK[Math.floor(Math.random() * QUIPS_OK.length)],
        ok: true,
      });
    } else {
      setStreak(0);
      setWeights((prev) => {
        const updated = { ...prev };
        updated[current.name] = (updated[current.name] ?? 1) + 2;
        return updated;
      });
      setMastered((m) => {
        const updated = new Set(m);
        updated.delete(current.name);
        return updated;
      });
      setFlashClass('flash-bad');
      setFeedback({
        text:
          '✗ ' +
          QUIPS_BAD[Math.floor(Math.random() * QUIPS_BAD.length)] +
          ' — ' +
          current.name.toUpperCase(),
        ok: false,
      });
    }

    timeoutRef.current = setTimeout(() => {
      setLocked(false);
      setWeights((w) => nextQuestion(w, hideEmblems));
    }, 1600);
  };

  useEffect(() => {
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, []);

  const handleFilterChange = (hide: boolean) => {
    setHideEmblems(hide);
    setLocked(false);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setWeights((w) => nextQuestion(w, hide));
  };

  const pool = getPool(hideEmblems);
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

  const optionClass = (opt: Item) => {
    if (!locked || selectedName === null) return 'option';
    if (opt.name === current?.name) return 'option correct';
    if (opt.name === selectedName) return 'option wrong';
    return 'option';
  };

  return (
    <div>
      {/* Score bar */}
      <div className="score-bar">
        <div style={{ textAlign: 'center' }}>
          <span className="score-num">{correct}</span>
          <span>CORRECT</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <div style={{ textAlign: 'center' }}>
          <span className="score-num">{streak}</span>
          <span>STREAK</span>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-chip">
          <span className="stat-val">{total}</span>answered
        </div>
        <div className="stat-chip">
          <span className="stat-val">{mastered.size}</span>mastered
        </div>
        <div className="stat-chip">
          <span className="stat-val">{pool.length - mastered.size}</span>remaining
        </div>
      </div>

      {/* Quiz card */}
      <div key={cardKey} className={`quiz-card ${flashClass}`}>
        <div className="question-label">What does this combination forge?</div>

        {current && (
          <div className="components-row">
            <div className="item-block">
              <HexIcon name={current.c1} size="lg" />
              <span className="item-name">{current.c1}</span>
            </div>
            <span className="plus-sign">+</span>
            <div className="item-block">
              <HexIcon name={current.c2} size="lg" />
              <span className="item-name">{current.c2}</span>
            </div>
          </div>
        )}

        <div className="equals-row">= &nbsp; ? ? ?</div>

        <div className="options">
          {options.map((opt) => (
            <button
              key={opt.name}
              className={optionClass(opt)}
              disabled={locked}
              onClick={() => handleAnswer(opt.name)}
            >
              <HexIcon name={opt.name} size="sm" />
              <span>{opt.name}</span>
            </button>
          ))}
        </div>

        {feedback && (
          <div className={`feedback ${feedback.ok ? 'ok-msg' : 'bad-msg'}`}>
            {feedback.text}
          </div>
        )}
      </div>

      {/* Filter */}
      <div className="filter-row">
        <label className="toggle">
          <input
            type="checkbox"
            checked={hideEmblems}
            onChange={(e) => handleFilterChange(e.target.checked)}
          />
          <div className="toggle-track">
            <div className="toggle-thumb" />
          </div>
        </label>
        <span className="toggle-label">Hide emblem items</span>
      </div>
    </div>
  );
}
