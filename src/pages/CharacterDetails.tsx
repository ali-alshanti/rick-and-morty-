import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCharacter } from '../hooks/useCharacter';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const CharacterDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { character, episodes, isLoading, error } = useCharacter(id!);

  if (error) {
    return (
      <div className="error-message">
        Error: {error.message}
        <div style={{ marginTop: '20px' }}>
          <Link to="/">Back to Characters</Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!character) {
    return (
      <div className="error-message">
        Character not found
        <div style={{ marginTop: '20px' }}>
          <Link to="/">Back to Characters</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-sm">
      <Link to="/" className="back-link">
        ← Back to Characters
      </Link>

      <div className="character-header">
        <img 
          src={character.image} 
          alt={character.name}
          className="character-image-large"
        />
        
        <div>
          <h1>{character.name}</h1>
          
          <div style={{ marginBottom: '20px' }}>
            <h3>Basic Information</h3>
            <p><strong>Status:</strong> {character.status}</p>
            <p><strong>Species:</strong> {character.species}</p>
            <p><strong>Type:</strong> {character.type || 'Unknown'}</p>
            <p><strong>Gender:</strong> {character.gender}</p>
            <p><strong>Origin:</strong> {character.origin.name}</p>
            <p><strong>Location:</strong> {character.location.name}</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3>Episodes ({episodes?.length || 0})</h3>
        {episodes && episodes.length > 0 ? (
          <div className="episodes-grid">
            {episodes.map(episode => (
              <div 
                key={episode.id}
                className="episode-card"
              >
                <strong>{episode.episode}</strong> - {episode.name}
                <div className="episode-date">
                  Air Date: {episode.air_date}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No episodes found</p>
        )}
      </div>
    </div>
  );
};