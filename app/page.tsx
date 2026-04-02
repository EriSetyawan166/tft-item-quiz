'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

const QuizMode = dynamic(() => import('@/components/QuizMode'), { ssr: false });
const CheatSheet = dynamic(() => import('@/components/CheatSheet'), { ssr: false });

type Tab = 'quiz' | 'sheet';

export default function Home() {
  const [tab, setTab] = useState<Tab>('quiz');

  return (
    <>
      <header>
        <h1>TFT FORGE</h1>
        <p>Set 16 &nbsp;·&nbsp; Item Mastery Training</p>
      </header>

      <nav>
        <button
          className={`tab ${tab === 'quiz' ? 'active' : ''}`}
          onClick={() => setTab('quiz')}
        >
          ⚔&nbsp; Quiz
        </button>
        <button
          className={`tab ${tab === 'sheet' ? 'active' : ''}`}
          onClick={() => setTab('sheet')}
        >
          📖&nbsp; Cheat Sheet
        </button>
      </nav>

      <main>
        {tab === 'quiz' ? <QuizMode /> : <CheatSheet />}
      </main>
    </>
  );
}
