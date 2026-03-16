import { useState } from 'react';
import { sendBulkEmail } from '../api/emailApi';

const STATUS = { idle: '', sending: 'Sending emails...', success: 'Emails sent successfully!', error: '' };

export default function BulkEmailForm() {
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    try {
      await sendBulkEmail(subject, body);
      setStatus('success');
    } catch (err) {
      setErrorMsg(err.message);
      setStatus('error');
    }
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>📧 Bulk Email Sender</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Subject</label>
        <input
          style={styles.input}
          type="text"
          placeholder="Enter email subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
        />

        <label style={styles.label}>Email Body</label>
        <textarea
          style={styles.textarea}
          placeholder="Enter email body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={6}
          required
        />

        <button style={styles.button} type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Send Email'}
        </button>
      </form>

      {status === 'sending' && <p style={styles.info}>⏳ Sending emails...</p>}
      {status === 'success' && <p style={styles.success}>✅ Emails sent successfully!</p>}
      {status === 'error' && <p style={styles.error}>❌ {errorMsg}</p>}
    </div>
  );
}

const styles = {
  card: {
    maxWidth: 520,
    margin: '60px auto',
    padding: '36px',
    borderRadius: 12,
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    background: '#fff',
    fontFamily: 'Arial, sans-serif',
  },
  title: { marginBottom: 24, color: '#007bff', textAlign: 'center' },
  form: { display: 'flex', flexDirection: 'column', gap: 12 },
  label: { fontWeight: 'bold', fontSize: 14, color: '#444' },
  input: { padding: '10px 14px', borderRadius: 6, border: '1px solid #ccc', fontSize: 14 },
  textarea: { padding: '10px 14px', borderRadius: 6, border: '1px solid #ccc', fontSize: 14, resize: 'vertical' },
  button: {
    marginTop: 8,
    padding: '12px',
    background: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    fontSize: 15,
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  info: { marginTop: 16, color: '#555', textAlign: 'center' },
  success: { marginTop: 16, color: '#28a745', textAlign: 'center', fontWeight: 'bold' },
  error: { marginTop: 16, color: '#dc3545', textAlign: 'center' },
};
