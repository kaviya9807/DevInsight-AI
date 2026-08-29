function UserProfileCard({ user, onSave }) {
    return (
      <div className="user-profile-card">
        <img src={user.avatar_url} alt={user.login} className="avatar" />
        <h2>{user.name || user.login}</h2>
        <p className="bio">{user.bio || 'No bio available'}</p>
        
        <div className="stats">
          <div>
            <h3>{user.followers}</h3>
            <p>Followers</p>
          </div>
          <div>
            <h3>{user.following}</h3>
            <p>Following</p>
          </div>
          <div>
            <h3>{user.public_repos}</h3>
            <p>Repos</p>
          </div>
        </div>
  
        <button className="save-btn" onClick={() => onSave(user)}>
          Save to History
        </button>
      </div>
    );
  }
  
  export default UserProfileCard;