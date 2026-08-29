import { useState, useEffect } from 'react';

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem('devHistory')) || [];
    setHistory(savedHistory);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem('devHistory');
    setHistory([]);
  };

  return (
    <div className="history-container">
      <h2>Search History</h2>
      {history.length === 0 ? (
        <p>No saved developers yet.</p>
      ) : (
        <>
          <button className="clear-btn" onClick={clearHistory}>Clear History</button>
          <div className="history-grid">
            {history.map((user) => (
              <div key={user.id} className="history-card">
                <img src={user.avatar_url} alt={user.login} />
                <h4>{user.name || user.login}</h4>
                <a href={user.html_url} target="_blank" rel="noreferrer">View Profile</a>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default History;