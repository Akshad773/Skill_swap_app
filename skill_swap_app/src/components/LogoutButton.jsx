import { useAuth } from '../contexts/useAuth';

export default function LogoutButton({ onAfterLogout }) {
  const { logout } = useAuth();

  return (
    <button
      type="button"
      className="dropdown-item"
      onClick={() => {
        logout();
        if (onAfterLogout) onAfterLogout();
      }}
    >
      Sign Out
    </button>
  );
}

