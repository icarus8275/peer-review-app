import React from 'react';
import { useSession } from '../../context/SessionContext';

function AppHeader() {
  const { user, logout } = useSession();

  return (
    <header className="app-header">
      <h1>Team Work - Peer Review</h1>
      {user && (
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      )}
    </header>
  );
}

export default AppHeader;
