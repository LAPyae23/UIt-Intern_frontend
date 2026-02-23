import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRole } from '@/contexts/RoleContext';

const Index = () => {
  const navigate = useNavigate();
  // Destructure isAuthenticated from the context
  const { currentRole, isAuthenticated } = useRole();

  useEffect(() => {
    if (isAuthenticated && currentRole) {
      // If logged in, go to their role-specific dashboard
      navigate(`/${currentRole}`);
    } else {
      // If NOT logged in (or role is null), go to login
      navigate('/login');
    }
  }, [currentRole, isAuthenticated, navigate]);

  return null;
};

export default Index;