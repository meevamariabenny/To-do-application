import React from 'react';

function SummaryCards({ total, pending, completed, activeStatus, onSelectStatus }) {
  const cards = [
    {
      key: 'all',
      label: 'Total Tasks',
      count: total,
      tone: 'neutral',
    },
    {
      key: 'pending',
      label: 'Pending',
      count: pending,
      tone: 'amber',
    },
    {
      key: 'completed',
      label: 'Completed',
      count: completed,
      tone: 'green',
    },
  ];

  return (
    <section className="summary-grid" aria-label="Task summary">
      {cards.map((card) => {
        const isActive = activeStatus === card.key;
        return (
          <button
            key={card.key}
            type="button"
            className={`summary-card summary-${card.tone}${
              isActive ? ' is-active' : ''
            }`}
            onClick={() => onSelectStatus(card.key)}
            aria-pressed={isActive}
          >
            <span className="summary-label">{card.label}</span>
            <span className="summary-count">{card.count}</span>
          </button>
        );
      })}
    </section>
  );
}

export default SummaryCards;
