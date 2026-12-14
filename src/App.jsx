import React, { useState, useEffect, useMemo } from 'react';
import './App.css';

const STORAGE_KEY = 'quick_notes_app_data_v1';
const THEME_STORAGE_KEY = 'quick_notes_app_theme_v1';

const PASTEL_COLORS = [
  {
    id: 'lavender',
    name: 'Lavender',
    lightBg: '#F6EEFF',
    lightBorder: '#DFC7FF',
    lightAccent: '#9D6BFF',
    darkAccent: '#C084FC',
    darkBg: 'rgba(192, 132, 252, 0.14)',
    darkBorder: 'rgba(192, 132, 252, 0.42)',
  },
  {
    id: 'pink',
    name: 'Pink',
    lightBg: '#FFF0F6',
    lightBorder: '#FFC8DE',
    lightAccent: '#EC5E9A',
    darkAccent: '#F472B6',
    darkBg: 'rgba(244, 114, 182, 0.14)',
    darkBorder: 'rgba(244, 114, 182, 0.42)',
  },
  {
    id: 'mint',
    name: 'Mint Green',
    lightBg: '#EBFAF2',
    lightBorder: '#BCECD2',
    lightAccent: '#26A668',
    darkAccent: '#34D399',
    darkBg: 'rgba(52, 211, 153, 0.14)',
    darkBorder: 'rgba(52, 211, 153, 0.42)',
  },
  {
    id: 'peach',
    name: 'Peach',
    lightBg: '#FFF2E8',
    lightBorder: '#FFD2B3',
    lightAccent: '#E87A38',
    darkAccent: '#FB923C',
    darkBg: 'rgba(251, 146, 60, 0.14)',
    darkBorder: 'rgba(251, 146, 60, 0.42)',
  },
  {
    id: 'yellow',
    name: 'Yellow',
    lightBg: '#FFFBEB',
    lightBorder: '#FCE38A',
    lightAccent: '#D49B00',
    darkAccent: '#FACC15',
    darkBg: 'rgba(250, 204, 21, 0.14)',
    darkBorder: 'rgba(250, 204, 21, 0.42)',
  },
  {
    id: 'blue',
    name: 'Sky Blue',
    lightBg: '#EEF7FF',
    lightBorder: '#C2E2FF',
    lightAccent: '#2B8AE2',
    darkAccent: '#38BDF8',
    darkBg: 'rgba(56, 189, 248, 0.14)',
    darkBorder: 'rgba(56, 189, 248, 0.42)',
  },
];

const INITIAL_SAMPLE_NOTES = [
  {
    id: 'welcome-note-1',
    title: 'Welcome to Quick Notes 🌸',
    description:
      'Switch between Floral Light and Starry Neon Dark using the theme toggle in the header. Pin priorities to the top, search instantly, or click + Add Note.',
    color: 'lavender',
    isPinned: true,
    createdAt: new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
  },
];

/* Botanical Floral Decorations for Floral Light Theme */
const CherryBlossomSvg = ({ className = '', style = {} }) => (
  <svg
    className={className}
    style={style}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <g transform="translate(60,60)">
      {[0, 72, 144, 216, 288].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path
            d="M0 -8 C14 -24, 26 -42, 8 -52 C3 -54, 0 -46, 0 -46 C0 -46, -3 -54, -8 -52 C-26 -42, -14 -24, 0 -8 Z"
            fill="url(#petalPink)"
          />
          <path
            d="M0 -10 L0 -34 M0 -12 L6 -28 M0 -12 L-6 -28"
            stroke="#D9468F"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.6"
          />
        </g>
      ))}
      <circle cx="0" cy="0" r="9" fill="#FDE047" />
      <circle cx="0" cy="0" r="4.5" fill="#F59E0B" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <circle
          key={deg}
          cx={Math.cos((deg * Math.PI) / 180) * 13}
          cy={Math.sin((deg * Math.PI) / 180) * 13}
          r="1.8"
          fill="#EC4899"
        />
      ))}
    </g>
    <defs>
      <linearGradient id="petalPink" x1="0" y1="-8" x2="0" y2="-52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F472B6" />
        <stop offset="55%" stopColor="#FBCFE8" />
        <stop offset="100%" stopColor="#FFF1F2" />
      </linearGradient>
    </defs>
  </svg>
);

const LavenderDaisySvg = ({ className = '', style = {} }) => (
  <svg
    className={className}
    style={style}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <g transform="translate(60,60)">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-32"
          rx="11"
          ry="24"
          transform={`rotate(${angle})`}
          fill="url(#petalLavender)"
        />
      ))}
      <circle cx="0" cy="0" r="11" fill="#FACC15" />
      <circle cx="0" cy="0" r="6" fill="#EA580C" opacity="0.7" />
    </g>
    <defs>
      <linearGradient id="petalLavender" x1="0" y1="-8" x2="0" y2="-56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#A855F7" />
        <stop offset="65%" stopColor="#E9D5FF" />
        <stop offset="100%" stopColor="#FAF5FF" />
      </linearGradient>
    </defs>
  </svg>
);

const BotanicalSprigSvg = ({ className = '', style = {} }) => (
  <svg
    className={className}
    style={style}
    viewBox="0 0 160 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M12 104 C44 82, 86 48, 144 18"
      stroke="#34D399"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path d="M46 78 C32 62, 34 44, 52 46 C62 56, 56 72, 46 78 Z" fill="#6EE7B7" />
    <path d="M78 56 C66 38, 70 20, 88 24 C96 36, 90 50, 78 56 Z" fill="#34D399" />
    <path d="M62 68 C80 76, 98 70, 94 54 C84 48, 70 56, 62 68 Z" fill="#A7F3D0" />
    <path d="M98 44 C116 52, 134 46, 130 30 C120 24, 106 32, 98 44 Z" fill="#6EE7B7" />
    <circle cx="144" cy="18" r="7" fill="#F472B6" />
    <circle cx="136" cy="12" r="5" fill="#FBCFE8" />
    <circle cx="150" cy="25" r="5" fill="#FBCFE8" />
  </svg>
);

const MiniCornerFlower = ({ color }) => (
  <svg
    className="note-card__flower-watermark"
    width="46"
    height="46"
    viewBox="0 0 60 60"
    fill="none"
    aria-hidden="true"
  >
    <g transform="translate(30,30)">
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-15"
          rx="6.5"
          ry="12"
          transform={`rotate(${angle})`}
          fill={color}
          opacity="0.28"
        />
      ))}
      <circle cx="0" cy="0" r="4.5" fill={color} opacity="0.55" />
    </g>
  </svg>
);

/* Clean Inline SVG Icons */
const LogoIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 7.5a4.5 4.5 0 1 1 4.5 4.5M12 7.5A4.5 4.5 0 1 0 7.5 12M12 7.5V9m-4.5 3a4.5 4.5 0 1 0 4.5 4.5M7.5 12H9m7.5 0a4.5 4.5 0 1 1-4.5 4.5m4.5-4.5H15m-3 4.5V15" />
    <circle cx="12" cy="12" r="2.5" />
  </svg>
);

const SunIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </svg>
);

const MoonStarsIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    <path d="M19 3v4" />
    <path d="M21 5h-4" />
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const PinIcon = ({ filled }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 17v5" />
    <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
  </svg>
);

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const EmptyNotesIllustration = () => (
  <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="12" y1="18" x2="12" y2="12" />
    <line x1="9" y1="15" x2="15" y2="15" />
  </svg>
);

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
      return 'light';
    } catch {
      return 'light';
    }
  });

  const [notes, setNotes] = useState(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData === null) {
        return INITIAL_SAMPLE_NOTES;
      }
      const parsed = JSON.parse(savedData);
      return Array.isArray(parsed) ? parsed : INITIAL_SAMPLE_NOTES;
    } catch (error) {
      console.error('Failed to parse notes from LocalStorage:', error);
      return [];
    }
  });

  const [searchQuery, setSearchQuery] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteDescription, setNoteDescription] = useState('');
  const [noteColor, setNoteColor] = useState('lavender');
  const [formError, setFormError] = useState('');

  const [noteToDelete, setNoteToDelete] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      console.error('Failed to save theme to LocalStorage:', error);
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch (error) {
      console.error('Failed to save notes to LocalStorage:', error);
    }
  }, [notes]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      setToastMessage('');
    }, 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const showNotification = (message) => {
    setToastMessage(message);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      showNotification(
        next === 'light' ? 'Switched to Floral Light theme 🌸' : 'Switched to Starry Neon Dark theme ✨'
      );
      return next;
    });
  };

  const totalNotesCount = notes.length;
  const pinnedNotesCount = useMemo(
    () => notes.filter((note) => note.isPinned).length,
    [notes]
  );

  const filteredNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matching = query
      ? notes.filter(
          (note) =>
            note.title.toLowerCase().includes(query) ||
            note.description.toLowerCase().includes(query)
        )
      : notes;

    return [...matching].sort((a, b) => {
      if (a.isPinned === b.isPinned) return 0;
      return a.isPinned ? -1 : 1;
    });
  }, [notes, searchQuery]);

  const pinnedFilteredNotes = useMemo(
    () => filteredNotes.filter((n) => n.isPinned),
    [filteredNotes]
  );

  const otherFilteredNotes = useMemo(
    () => filteredNotes.filter((n) => !n.isPinned),
    [filteredNotes]
  );

  const handleOpenCreateModal = () => {
    setEditingNoteId(null);
    setNoteTitle('');
    setNoteDescription('');
    setNoteColor('lavender');
    setFormError('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (note) => {
    setEditingNoteId(note.id);
    setNoteTitle(note.title);
    setNoteDescription(note.description);
    setNoteColor(note.color || 'lavender');
    setFormError('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingNoteId(null);
    setFormError('');
  };

  const handleSaveNote = (e) => {
    e.preventDefault();
    const trimmedTitle = noteTitle.trim();
    const trimmedDescription = noteDescription.trim();

    if (!trimmedTitle && !trimmedDescription) {
      setFormError('Please enter a title or description before saving.');
      return;
    }

    const currentDate = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    if (editingNoteId) {
      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note.id === editingNoteId
            ? {
                ...note,
                title: trimmedTitle || 'Untitled Note',
                description: trimmedDescription,
                color: noteColor,
              }
            : note
        )
      );
      showNotification('Note updated successfully');
    } else {
      const newNote = {
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: trimmedTitle || 'Untitled Note',
        description: trimmedDescription,
        color: noteColor,
        isPinned: false,
        createdAt: currentDate,
      };
      setNotes((prevNotes) => [newNote, ...prevNotes]);
      showNotification('New note added');
    }

    handleCloseModal();
  };

  const handleTogglePin = (id) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) => {
        if (note.id === id) {
          const nextPinned = !note.isPinned;
          showNotification(nextPinned ? 'Note pinned to top' : 'Note unpinned');
          return { ...note, isPinned: nextPinned };
        }
        return note;
      })
    );
  };

  const handleConfirmDelete = () => {
    if (!noteToDelete) return;
    setNotes((prevNotes) => prevNotes.filter((n) => n.id !== noteToDelete.id));
    setNoteToDelete(null);
    showNotification('Note deleted');
  };

  const getColorPalette = (colorId) => {
    return (
      PASTEL_COLORS.find((c) => c.id === colorId) || PASTEL_COLORS[0]
    );
  };

  const renderNoteCard = (note) => {
    const palette = getColorPalette(note.color);
    const isLight = theme === 'light';
    const cardBg = isLight ? palette.lightBg : palette.darkBg;
    const cardBorder = isLight ? palette.lightBorder : palette.darkBorder;
    const accentColor = isLight ? palette.lightAccent : palette.darkAccent;

    return (
      <article
        key={note.id}
        className={`note-card ${note.isPinned ? 'note-card--pinned' : ''}`}
        style={{
          backgroundColor: cardBg,
          borderColor: cardBorder,
          '--note-accent': accentColor,
        }}
      >
        <div
          className="note-card__accent-bar"
          style={{ backgroundColor: accentColor }}
        />

        {isLight && <MiniCornerFlower color={accentColor} />}

        <div className="note-card__header">
          <h3 className="note-card__title">{note.title}</h3>
          <button
            type="button"
            className={`icon-btn pin-btn ${note.isPinned ? 'active' : ''}`}
            onClick={() => handleTogglePin(note.id)}
            aria-label={note.isPinned ? 'Unpin note' : 'Pin note'}
            title={note.isPinned ? 'Unpin note' : 'Pin note'}
          >
            <PinIcon filled={note.isPinned} />
          </button>
        </div>

        <p className="note-card__body">
          {note.description || <span className="muted-placeholder">No description provided.</span>}
        </p>

        <div className="note-card__footer">
          <span className="note-card__date">
            <CalendarIcon />
            <span>{note.createdAt}</span>
          </span>

          <div className="note-card__actions">
            <button
              type="button"
              className="icon-btn edit-btn"
              onClick={() => handleOpenEditModal(note)}
              aria-label="Edit note"
              title="Edit note"
            >
              <EditIcon />
            </button>
            <button
              type="button"
              className="icon-btn delete-btn"
              onClick={() => setNoteToDelete(note)}
              aria-label="Delete note"
              title="Delete note"
            >
              <TrashIcon />
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="app-wrapper">
      {theme === 'dark' && <div className="starfield-layer" aria-hidden="true" />}

      {theme === 'light' && (
        <div className="floral-layer" aria-hidden="true">
          <CherryBlossomSvg className="floral-deco floral-deco--top-left" />
          <LavenderDaisySvg className="floral-deco floral-deco--top-right" />
          <BotanicalSprigSvg className="floral-deco floral-deco--bottom-left" />
          <CherryBlossomSvg className="floral-deco floral-deco--bottom-right" />
          <LavenderDaisySvg className="floral-deco floral-deco--mid-left" />
          <CherryBlossomSvg className="floral-deco floral-deco--mid-right" />
        </div>
      )}

      <header className="app-header">
        <div className="container header-content">
          <div className="brand">
            <div className="brand-logo" aria-hidden="true">
              <LogoIcon />
            </div>
            <div>
              <h1 className="brand-title">Quick Notes</h1>
              <p className="brand-subtitle">
                {theme === 'light'
                  ? 'Botanical pastel garden for bright ideas'
                  : 'Starry neon canvas for midnight thoughts'}
              </p>
            </div>
          </div>

          <div className="header-controls">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={handleToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Floral Light theme' : 'Switch to Starry Neon Dark theme'}
              title={theme === 'dark' ? 'Switch to Floral Light theme' : 'Switch to Starry Neon Dark theme'}
            >
              {theme === 'dark' ? (
                <>
                  <SunIcon />
                  <span className="theme-toggle-label">Floral Light</span>
                </>
              ) : (
                <>
                  <MoonStarsIcon />
                  <span className="theme-toggle-label">Starry Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleOpenCreateModal}
            >
              <PlusIcon />
              <span>Add Note</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container main-content">
        <section className="dashboard-hero">
          {theme === 'light' && (
            <>
              <CherryBlossomSvg className="hero-flower hero-flower--left" />
              <BotanicalSprigSvg className="hero-flower hero-flower--right" />
            </>
          )}

          <div className="hero-text">
            <span className="hero-badge">
              {theme === 'light' ? '🌸 Floral Garden Studio' : '✨ Cosmic Neon Studio'}
            </span>
            <h2>Welcome back! Ready to organize your thoughts?</h2>
            <p>
              Create color-coded notes, pin top priorities, and search your ideas effortlessly.
            </p>
          </div>

          <div className="stats-grid" aria-label="Note statistics">
            <div className="stat-card stat-card--total">
              <span className="stat-value">{totalNotesCount}</span>
              <span className="stat-label">Total Notes</span>
            </div>
            <div className="stat-card stat-card--pinned">
              <span className="stat-value">{pinnedNotesCount}</span>
              <span className="stat-label">Pinned Notes</span>
            </div>
          </div>
        </section>

        <section className="search-section" aria-label="Search notes">
          <div className="search-box">
            <span className="search-icon" aria-hidden="true">
              <SearchIcon />
            </span>
            <input
              type="text"
              className="search-input"
              placeholder="Search notes by title or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search notes by title or description"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                title="Clear search"
              >
                <CloseIcon />
              </button>
            )}
          </div>
        </section>

        {notes.length === 0 ? (
          <section className="empty-state">
            <div className="empty-state__icon">
              {theme === 'light' ? (
                <CherryBlossomSvg style={{ width: '54px', height: '54px' }} />
              ) : (
                <EmptyNotesIllustration />
              )}
            </div>
            <h3>No notes yet</h3>
            <p>
              Your workspace is clean and ready. Click the button below to create your first note.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleOpenCreateModal}
            >
              <PlusIcon />
              <span>Create First Note</span>
            </button>
          </section>
        ) : filteredNotes.length === 0 ? (
          <section className="empty-state">
            <div className="empty-state__icon">
              <SearchIcon />
            </div>
            <h3>No matching notes found</h3>
            <p>
              We couldn&apos;t find any notes matching &ldquo;<strong>{searchQuery}</strong>&rdquo;.
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSearchQuery('')}
            >
              Clear Search
            </button>
          </section>
        ) : (
          <div className="notes-sections">
            {pinnedFilteredNotes.length > 0 && (
              <section className="notes-group" aria-label="Pinned notes">
                <div className="section-heading section-heading--pinned">
                  <PinIcon filled={true} />
                  <h2>Pinned Notes ({pinnedFilteredNotes.length})</h2>
                </div>
                <div className="notes-grid">
                  {pinnedFilteredNotes.map((note) => renderNoteCard(note))}
                </div>
              </section>
            )}

            {otherFilteredNotes.length > 0 && (
              <section className="notes-group" aria-label="All other notes">
                {pinnedFilteredNotes.length > 0 && (
                  <div className="section-heading">
                    <h2>Other Notes ({otherFilteredNotes.length})</h2>
                  </div>
                )}
                <div className="notes-grid">
                  {otherFilteredNotes.map((note) => renderNoteCard(note))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      {isModalOpen && (
        <div
          className="modal-backdrop"
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="note-modal-title"
        >
          <div
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2 id="note-modal-title">
                {editingNoteId ? 'Edit Note' : 'Create New Note'}
              </h2>
              <button
                type="button"
                className="icon-btn"
                onClick={handleCloseModal}
                aria-label="Close modal"
              >
                <CloseIcon />
              </button>
            </div>

            <form onSubmit={handleSaveNote} className="note-form">
              {formError && (
                <div className="form-error" role="alert">
                  {formError}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="note-title-input">Title</label>
                <input
                  id="note-title-input"
                  type="text"
                  className="form-input"
                  placeholder="Enter note title..."
                  value={noteTitle}
                  onChange={(e) => {
                    setNoteTitle(e.target.value);
                    if (formError) setFormError('');
                  }}
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label htmlFor="note-desc-input">Description</label>
                <textarea
                  id="note-desc-input"
                  className="form-textarea"
                  rows="5"
                  placeholder="Write your thoughts, tasks, or ideas here..."
                  value={noteDescription}
                  onChange={(e) => {
                    setNoteDescription(e.target.value);
                    if (formError) setFormError('');
                  }}
                />
              </div>

              <div className="form-group">
                <span className="color-picker-label">Choose Note Color</span>
                <div className="color-options" role="radiogroup" aria-label="Note background color">
                  {PASTEL_COLORS.map((color) => {
                    const swatchHex = theme === 'light' ? color.lightAccent : color.darkAccent;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        className={`color-swatch ${noteColor === color.id ? 'selected' : ''}`}
                        style={{
                          backgroundColor: swatchHex,
                        }}
                        onClick={() => setNoteColor(color.id)}
                        aria-label={color.name}
                        aria-checked={noteColor === color.id}
                        role="radio"
                        title={color.name}
                      >
                        {noteColor === color.id && <span className="swatch-check">✓</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCloseModal}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingNoteId ? 'Save Changes' : 'Save Note'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {noteToDelete && (
        <div
          className="modal-backdrop"
          onClick={() => setNoteToDelete(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div
            className="modal-card modal-card--sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2 id="delete-modal-title">Delete Note?</h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setNoteToDelete(null)}
                aria-label="Close confirmation"
              >
                <CloseIcon />
              </button>
            </div>
            <p className="confirm-text">
              Are you sure you want to delete{' '}
              <strong>&ldquo;{noteToDelete.title}&rdquo;</strong>? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setNoteToDelete(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleConfirmDelete}
              >
                Delete Note
              </button>
            </div>
          </div>
        </div>
      )}

      {toastMessage && (
        <div className="toast-notification" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;