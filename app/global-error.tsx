'use client';

import React from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="nl">
      <body className="bg-cream text-charcoal font-sans min-h-screen flex items-center justify-center p-6 text-center">
        <div>
          <h2 className="font-serif text-2xl font-bold text-burgundy mb-2">Systeemfout</h2>
          <p className="text-sm text-charcoal/70 mb-4">
            Er is een kritieke fout opgetreden.
          </p>
          <button
            onClick={() => reset()}
            className="px-5 py-2.5 bg-terracotta text-white font-bold text-xs rounded-xl shadow"
          >
            Opnieuw laden
          </button>
        </div>
      </body>
    </html>
  );
}
