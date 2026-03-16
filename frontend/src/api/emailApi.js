const API_BASE = 'http://localhost:5000/api';

export const sendBulkEmail = async (subject, body) => {
  const res = await fetch(`${API_BASE}/send-bulk-email`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ subject, body }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
};
