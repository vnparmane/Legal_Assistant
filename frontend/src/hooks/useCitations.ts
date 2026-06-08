import { useState } from 'react';
import apiClient from '../api/client';

export function useCitations() {
  const [citationText, setCitationText] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchCitation = async (citation: string) => {
    setLoading(true);
    try {
      const { data } = await apiClient.post('/citations/resolve', { citation });
      setCitationText(data.text);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return { citationText, loading, fetchCitation };
}