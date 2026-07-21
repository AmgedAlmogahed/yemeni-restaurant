'use client';

import React, { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('App Error Boundary caught an error:', error);
  }, [error]);

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center p-6 text-center">
      <h2 className="font-serif text-2xl font-bold text-burgundy mb-2">Er is iets misgegaan</h2>
      <p className="text-sm text-charcoal/70 mb-4 max-w-md">
        Onze excuses voor het ongemak. Er is een onverwachte fout opgetreden.
      </p>
      <button
        onClick={() => reset()}
        className="px-5 py-2.5 bg-terracotta text-white font-bold text-xs rounded-xl shadow"
      >
        Probeer opnieuw
      </button>
    </div>
  );
}
