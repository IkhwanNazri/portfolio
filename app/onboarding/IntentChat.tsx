"use client";

import { useEffect, useState } from "react";

const INTENTS = ["Nak hire", "Nak collab projek", "Saja tengok-tengok"];
const STORAGE_KEY = "onboarding-intent";

type IntentChatProps = {
  role: string;
  onAnswer: (intent: string | null) => void;
};

// Scripted assistant: one question, quick replies, answer kept in localStorage.
export const IntentChat = ({ role, onAnswer }: IntentChatProps) => {
  const [intent, setIntent] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && INTENTS.includes(saved)) {
      setIntent(saved);
      onAnswer(saved);
    }
  }, [onAnswer]);

  const choose = (value: string) => {
    setIntent(value);
    localStorage.setItem(STORAGE_KEY, value);
    onAnswer(value);
  };

  return (
    <div className="flex flex-col gap-2 text-sm" aria-live="polite">
      <p key={role} className="bubble-in squircle max-w-[92%] bg-[#16181d] self-start px-4 py-2.5 text-white">
        Hai! Kau pilih {role}. Sebelum masuk, kau datang sini nak buat apa?
      </p>
      {intent ? (
        <button
          onClick={() => {
            setIntent(null);
            onAnswer(null);
          }}
          className="bubble-in squircle press self-end bg-white px-4 py-2.5 font-semibold text-text-dark shadow-sm"
          aria-label={`${intent}. Tekan untuk tukar jawapan`}
        >
          {intent}
        </button>
      ) : (
        <div className="flex flex-wrap justify-end gap-2">
          {INTENTS.map((option) => (
            <button key={option} onClick={() => choose(option)} className="glass squircle press px-3.5 py-2 font-semibold text-text-dark">
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
