import React from 'react';

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const highlightText = (text: string, query: string): React.ReactNode => {
  const needle = query.trim();
  if (!needle || !text) return text;

  const pattern = new RegExp(`(${escapeRegExp(needle)})`, 'gi');
  return text.split(pattern).map((piece, index) =>
    piece.toLowerCase() === needle.toLowerCase() ? (
      <mark className="search-hit" key={`hit-${index}`}>
        {piece}
      </mark>
    ) : (
      <React.Fragment key={`text-${index}`}>{piece}</React.Fragment>
    )
  );
};

export const countMatches = (text: string, query: string): number => {
  const needle = query.trim();
  if (!needle || !text) return 0;
  const pattern = new RegExp(escapeRegExp(needle), 'gi');
  return (text.match(pattern) ?? []).length;
};
