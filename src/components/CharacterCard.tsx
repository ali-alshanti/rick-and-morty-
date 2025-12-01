import React from 'react';
import { Character } from '../types/character';
import { Link } from 'react-router-dom';

interface CharacterCardProps {
  character: Character;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ character }) => {
  return (
    <div className="character-card">
      <img 
        src={character.image} 
        alt={character.name}
      />
      <div>
        <h3>
          <Link to={`/character/${character.id}`}>
            {character.name}
          </Link>
        </h3>
        <p className="character-info">
          {character.status} - {character.species}
        </p>
        <p className="character-info">
          Gender: {character.gender}
        </p>
        <p className="character-info">
          Origin: {character.origin.name}
        </p>
      </div>
    </div>
  );
};