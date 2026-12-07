import { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Upload,
  Trash2,
  FileText,
  Volume2,
  Square,
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { validateFileUpload } from '../utils/validators';

export default function ProductivityPage() {
  useDocumentTitle('Productivity Tools');
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('timer'); // timer | files | voice

  // --- H. Focus Timer (Pomodoro) ---
  const [customMinutes, setCustomMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return undefined;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          showToast('Focus session complete! Take a 5-minute break.', 'success');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, showToast]);

  const formatTime = (secs) => {
    const mins = String(Math.floor(secs / 60)).padStart(2, '0');
    const rem = String(secs % 60).padStart(2, '0');
    return `${mins}:${rem}`;
  };

  const applyCustomDuration = (mins) => {
    const clean = Math.max(1, Math.min(120, Number(mins) || 25));
    setCustomMinutes(clean);
    setIsRunning(false);
    setSecondsLeft(clean * 60);
  };

  // --- I. File Manager ---
  const [files, setFiles] = useLocalStorage('unismart_uploaded_files', []);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;

    const validFiles = [];
    for (const file of selected) {
      const err = validateFileUpload(file);
      if (err) {
        showToast(`${file.name}: ${err}`, 'error');
      } else {
        validFiles.push({
          id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          sizeKB: Math.max(1, Math.round(file.size / 1024)),
          type: file.type,
          uploadedAt: new Date().toLocaleDateString(),
        });
      }
    }

    if (validFiles.length > 0) {
      setFiles((prev) => [...validFiles, ...prev]);
      showToast(`Uploaded ${validFiles.length} file(s).`, 'success');
    }
    e.target.value = '';
  };

  // --- J. AI Voice (SpeechSynthesis API) ---
  const [voiceText, setVoiceText] = useState(
    'In React, components re-render when state or props change. Use useMemo and useCallback to optimize expensive calculations.'
  );
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) {
      showToast('SpeechSynthesis API is not supported in this browser.', 'error');
      return;
    }
    if (!voiceText.trim()) {
      showToast('Enter some study notes to read aloud.', 'warning');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(voiceText);
    utterance.rate = 1;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleStopVoice = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  return (
    <div>
      <div className="page-header animate-fade-up">
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Productivity Tools</h2>
          <p className="page-subtitle">
            Pomodoro Focus Timer, Academic File Manager, and AI Voice Reader.
          </p>
        </div>
      </div>

      <div className="tabs-row animate-fade-up delay-100" style={{ marginBottom: '22px' }}>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'timer' ? 'active' : ''}`}
          onClick={() => setActiveTab('timer')}
        >
          Focus Timer
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'files' ? 'active' : ''}`}
          onClick={() => setActiveTab('files')}
        >
          File Manager ({files.length})
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'voice' ? 'active' : ''}`}
          onClick={() => setActiveTab('voice')}
        >
          AI Voice Reader
        </button>
      </div>

      {/* Tab 1: Pomodoro Timer */}
      {activeTab === 'timer' && (
        <section className="card animate-fade-up" style={{ maxWidth: '520px', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>
            Pomodoro Focus Timer
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
            Stay focused with timed study intervals.
          </p>

          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '4rem',
              fontWeight: 800,
              color: 'var(--color-primary)',
              letterSpacing: '0.02em',
              marginBottom: '22px',
            }}
          >
            {formatTime(secondsLeft)}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '24px' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setIsRunning((r) => !r)}
            >
              {isRunning ? <Pause size={17} /> : <Play size={17} />}
              {isRunning ? 'Pause' : 'Start'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setIsRunning(false);
                setSecondsLeft(customMinutes * 60);
              }}
            >
              <RotateCcw size={17} /> Reset
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
            <label htmlFor="timer-mins" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
              Duration (mins):
            </label>
            <input
              id="timer-mins"
              type="number"
              min="1"
              max="120"
              className="form-control"
              style={{ width: '90px' }}
              value={customMinutes}
              onChange={(e) => applyCustomDuration(e.target.value)}
            />
          </div>
        </section>
      )}

      {/* Tab 2: File Manager */}
      {activeTab === 'files' && (
        <section className="card animate-fade-up" style={{ maxWidth: '720px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Academic File Manager</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Supports PDF, TXT, DOCX, PNG, JPG up to 5 MB.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={16} /> Upload File
            </button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf,.txt,.docx,.png,.jpg,.jpeg,.webp"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </div>

          {files.length === 0 ? (
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', padding: '20px 0' }}>
              No files uploaded yet. Click &ldquo;Upload File&rdquo; to store notes or assignments.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {files.map((file) => (
                <div
                  key={file.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-page)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <FileText size={18} color="var(--color-primary)" />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {file.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {file.sizeKB} KB · Uploaded {file.uploadedAt}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`Remove ${file.name}`}
                    onClick={() => {
                      setFiles((prev) => prev.filter((f) => f.id !== file.id));
                      showToast('File removed.', 'info');
                    }}
                  >
                    <Trash2 size={15} color="var(--color-danger)" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Tab 3: AI Voice */}
      {activeTab === 'voice' && (
        <section className="card animate-fade-up" style={{ maxWidth: '680px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '6px' }}>
            AI Voice Study Reader
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
            Uses the browser SpeechSynthesis API to read your notes aloud.
          </p>

          <div className="form-group">
            <label htmlFor="voice-textarea" className="form-label">
              Study Notes Text
            </label>
            <textarea
              id="voice-textarea"
              rows={5}
              className="form-control"
              value={voiceText}
              onChange={(e) => setVoiceText(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSpeak}
              disabled={speaking}
            >
              <Volume2 size={17} /> {speaking ? 'Speaking...' : 'Play Aloud'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleStopVoice}
              disabled={!speaking}
            >
              <Square size={15} /> Stop
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
