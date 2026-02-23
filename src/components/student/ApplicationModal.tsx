import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { toast } from 'sonner';
import { getApiErrorMessage } from '@/lib/utils';

export const ApplicationModal = ({ isOpen, onClose, internship, studentId }: any) => {
  const [loading, setLoading] = useState(false);
  const [appCount, setAppCount] = useState(0);

  // Fetch application count on mount
  useEffect(() => {
    const fetchCount = async () => {
      const res = await fetch(`http://localhost:8080/api/applications/count/${studentId}`);
      const count = await res.json();
      setAppCount(count);
    };
    if(isOpen) fetchCount();
  }, [isOpen, studentId]);

  const handleQuickApply = async () => {
    if (appCount >= 3) {
      toast.error("Limit reached. You cannot apply more than 3 internships.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/applications/quick-apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: studentId,
          companyRequestId: internship.id
        }),
      });

      if (response.ok) {
        toast.success('Applied successfully!');
        setAppCount(prev => prev + 1);
        onClose();
      } else {
        const err = await response.json().catch(() => ({}));
        toast.error(getApiErrorMessage(err, 'Submission failed'));
      }
    } catch (error) {
      toast.error('Connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* UI Elements */}
      <Button 
        onClick={handleQuickApply} 
        disabled={loading || appCount >= 3}
      >
        {appCount >= 3 ? 'Limit Reached' : (loading ? 'Processing...' : 'Apply Now')}
      </Button>
    </div>
  );
};