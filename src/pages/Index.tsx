import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRole } from '@/contexts/RoleContext';

const Index = () => {
  const navigate = useNavigate();
  const { currentRole } = useRole();

  useEffect(() => {
    // Redirect to the appropriate dashboard based on role
    navigate(`/${currentRole}`);
  }, [currentRole, navigate]);

  return null;
};

export default Index;
