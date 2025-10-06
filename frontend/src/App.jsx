import React, { useState } from 'react';
import axios from 'axios';
import './App.css'; // Import our custom styles

function App() {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission
    if (!originalUrl) {
      setError('Please enter a URL to shorten.');
      return;
    }

    // Reset state for new submission
    setLoading(true);
    setError('');
    setShortUrl('');
    setCopied(false);

    try {
      // The POST request is sent to `/api/url`, which Vite will proxy to `http://localhost:8001/url`
      const response = await axios.post('http://localhost:8001/url', {
        url: originalUrl,
      });

      // Your backend responds with { id: "shortId" }
      const shortId = response.data.id;
      // We construct the full, clickable short URL
      const fullShortUrl = `${window.location.protocol}//${window.location.hostname}:8001/${shortId}`;
      setShortUrl(fullShortUrl);
      setOriginalUrl(''); // Clear the input field after success

    } catch (err) {
      console.error('API Error:', err);
      setError('Failed to shorten URL. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  const handleCopy = () => {
    // A robust way to copy text to the clipboard
    const textArea = document.createElement("textarea");
    textArea.value = shortUrl;
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      setCopied(true);
    } catch (err) {
      console.error('Unable to copy to clipboard', err);
    }
    document.body.removeChild(textArea);

    // Reset copied status message after 2 seconds
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container">
      <h1 className="title">URL Shortener</h1>
      <p className="subtitle">Create clean, short links in seconds</p>

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="url"
          className="input"
          placeholder="Enter a long URL here..."
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
          disabled={loading}
        />
        <button type="submit" className="button" disabled={loading}>
          {loading ? '...' : 'Shorten'}
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}

      {shortUrl && (
        <div className="result-card">
          <p className="result-header">Your shortened link:</p>
          <div className="result-content">
            <a href={shortUrl} target="_blank" rel="noopener noreferrer" className="short-url">
              {shortUrl}
            </a>
            <button 
              onClick={handleCopy} 
              className={`copy-button ${copied ? 'copied' : ''}`}
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

