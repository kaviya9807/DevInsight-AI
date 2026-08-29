import { useState, useEffect } from 'react';
import SearchBox from '../components/SearchBox';
import UserProfileCard from '../components/UserProfileCard';
import RepoList from '../components/RepoList';

function Home() {
  const [searchTerm, setSearchTerm] = useState('octocat'); // Default user
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch data when searchTerm changes
  useEffect(() => {
    const fetchGitHubData = async () => {
      setLoading(true);
      setError(null);
      try {
        const userRes = await fetch(`https://api.github.com/users/${searchTerm}`);
        if (!userRes.ok) throw new Error('User not found');
        const userData = await userRes.json();
        setUser(userData);

        const repoRes = await fetch(`https://api.github.com/users/${searchTerm}/repos?sort=updated&per_page=5`);
        const repoData = await repoRes.json();
        setRepos(repoData);
      } catch (err) {
        setError(err.message);
        setUser(null);
        setRepos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, [searchTerm]);

  const handleSaveToHistory = (savedUser) => {
    const history = JSON.parse(localStorage.getItem('devHistory')) || [];
    if (!history.some((u) => u.login === savedUser.login)) {
      history.push(savedUser);
      localStorage.setItem('devHistory', JSON.stringify(history));
      alert('User saved to history!');
    } else {
      alert('User is already in history.');
    }
  };

  return (
    <div className="home-container">
      <SearchBox onSearch={(term) => setSearchTerm(term)} />

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && user && (
        <div className="dashboard-content">
          <UserProfileCard user={user} onSave={handleSaveToHistory} />
          <RepoList repos={repos} />
        </div>
      )}
    </div>
  );
}

export default Home;