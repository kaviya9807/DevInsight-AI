function RepoList({ repos }) {
    return (
      <div className="repo-list-container">
        <h3>Recent Public Repositories</h3>
        {repos.length === 0 ? (
          <p>No repositories found.</p>
        ) : (
          <ul className="repo-list">
            {repos.map((repo) => (
              <li key={repo.id} className="repo-item">
                <a href={repo.html_url} target="_blank" rel="noreferrer">
                  {repo.name}
                </a>
                <p>{repo.description || 'No description'}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
  
  export default RepoList;