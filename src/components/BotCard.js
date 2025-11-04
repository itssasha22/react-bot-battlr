import React from 'react';

function BotCard({ bot, onClick, onDischarge, showDischarge = false }) {
  return (
    <div className="bot-card" onClick={() => onClick(bot)}>
      <img src={bot.avatar_url} alt={bot.name} />
      <h3>{bot.name}</h3>
      <p>{bot.catchphrase}</p>
      <p>Health: {bot.health} | Damage: {bot.damage} | Armor: {bot.armor}</p>
      {showDischarge && (
        <button
          className="discharge-button"
          onClick={(e) => {
            e.stopPropagation();
            onDischarge(bot);
          }}
        >
          ❌ Discharge
        </button>
      )}
    </div>
  );
}

export default BotCard;
