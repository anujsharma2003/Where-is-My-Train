import React, { useState } from 'react';
import { Search, Train, MapPin, Clock, AlertCircle, Loader } from 'lucide-react';

function App() {
  const [searchType, setSearchType] = useState('code');
  const [sourceInput, setSourceInput] = useState('');
  const [destinationInput, setDestinationInput] = useState('');
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  const API_BASE_URL = 'http://localhost:8080';

  const handleSearch = async () => {
    if (!sourceInput.trim() || !destinationInput.trim()) {
      setError('Please enter both source and destination');
      return;
    }

    setLoading(true);
    setError(null);
    setSearched(true);
    setTrains([]);

    try {
      const endpoint = searchType === 'code' ? '/search/byCode' : '/search/byName';
      const sourceParam = searchType === 'code' ? 'sourceCode' : 'sourceName';
      const destParam = searchType === 'code' ? 'destinationCode' : 'destinationName';
      
      const response = await fetch(
        `${API_BASE_URL}${endpoint}?${sourceParam}=${sourceInput.toUpperCase()}&${destParam}=${destinationInput.toUpperCase()}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch trains. Please check your input.');
      }

      const data = await response.json();
      setTrains(data);
      
      if (data.length === 0) {
        setError('No trains found for this route');
      }
    } catch (err) {
      setError(err.message || 'Unable to connect to server. Make sure backend is running on port 8080.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSourceInput('');
    setDestinationInput('');
    setTrains([]);
    setError(null);
    setSearched(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Header */}
      <header style={{
        textAlign: 'center',
        color: 'white',
        marginBottom: '40px',
        paddingTop: '20px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '12px' }}>
          <Train size={40} />
          <h1 style={{ margin: 0, fontSize: '2.5rem', fontWeight: '700' }}>Where Is My Train</h1>
        </div>
        <p style={{ margin: 0, fontSize: '1.1rem', opacity: 0.9 }}>Real-time Train Tracking System</p>
      </header>

      {/* Main Container */}
      <div style={{
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        {/* Search Card */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '32px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          marginBottom: '30px'
        }}>
          {/* Search Type Toggle */}
          <div style={{
            display: 'flex',
            gap: '12px',
            marginBottom: '24px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={() => setSearchType('code')}
              style={{
                padding: '10px 24px',
                borderRadius: '8px',
                border: 'none',
                background: searchType === 'code' ? '#667eea' : '#e0e7ff',
                color: searchType === 'code' ? 'white' : '#667eea',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              Search by Station Code
            </button>
            <button
              onClick={() => setSearchType('name')}
              style={{
                padding: '10px 24px',
                borderRadius: '8px',
                border: 'none',
                background: searchType === 'name' ? '#667eea' : '#e0e7ff',
                color: searchType === 'name' ? 'white' : '#667eea',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              Search by Station Name
            </button>
          </div>

          {/* Search Inputs */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: window.innerWidth > 768 ? '1fr 1fr' : '1fr',
            gap: '16px',
            marginBottom: '20px'
          }}>
            {/* Source Input */}
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: '#374151',
                fontSize: '14px'
              }}>
                {searchType === 'code' ? 'Source Station Code' : 'Source Station Name'}
              </label>
              <div style={{ position: 'relative' }}>
                <MapPin size={20} style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#9ca3af'
                }} />
                <input
                  type="text"
                  value={sourceInput}
                  onChange={(e) => setSourceInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={searchType === 'code' ? 'e.g., BCT' : 'e.g., Mumbai'}
                  style={{
                    width: '100%',
                    padding: '12px 12px 12px 44px',
                    borderRadius: '8px',
                    border: '2px solid #e5e7eb',
                    fontSize: '16px',
                    outline: 'none',
                    transition: 'border 0.3s',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>
            </div>

            {/* Destination Input */}
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '600',
                color: '#374151',
                fontSize: '14px'
              }}>
                {searchType === 'code' ? 'Destination Station Code' : 'Destination Station Name'}
              </label>
              <div style={{ position: 'relative' }}>
                <MapPin size={20} style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#9ca3af'
                }} />
                <input
                  type="text"
                  value={destinationInput}
                  onChange={(e) => setDestinationInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={searchType === 'code' ? 'e.g., MAS' : 'e.g., Chennai'}
                  style={{
                    width: '100%',
                    padding: '12px 12px 12px 44px',
                    borderRadius: '8px',
                    border: '2px solid #e5e7eb',
                    fontSize: '16px',
                    outline: 'none',
                    transition: 'border 0.3s',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={handleSearch}
              disabled={loading}
              style={{
                padding: '14px 32px',
                background: loading ? '#9ca3af' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '16px',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'transform 0.2s'
              }}
              onMouseEnter={(e) => !loading && (e.target.style.transform = 'scale(1.05)')}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              {loading ? (
                <>
                  <Loader size={20} style={{ animation: 'spin 1s linear infinite' }} />
                  Searching...
                </>
              ) : (
                <>
                  <Search size={20} />
                  Search Trains
                </>
              )}
            </button>

            {(sourceInput || destinationInput || searched) && (
              <button
                onClick={handleReset}
                style={{
                  padding: '14px 32px',
                  background: 'white',
                  color: '#667eea',
                  border: '2px solid #667eea',
                  borderRadius: '8px',
                  fontWeight: '600',
                  fontSize: '16px',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#667eea';
                  e.target.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'white';
                  e.target.style.color = '#667eea';
                }}
              >
                Reset
              </button>
            )}
          </div>

          {/* Example Hint */}
          <div style={{
            marginTop: '20px',
            padding: '12px',
            background: '#f3f4f6',
            borderRadius: '8px',
            fontSize: '14px',
            color: '#6b7280'
          }}>
            <strong>Available Routes:</strong> Mumbai (BCT) → Chennai (MAS), Chennai (MAS) → Kolkata (HWH), 
            Kolkata (HWH) → Bengaluru (SBC), Bengaluru (SBC) → Mumbai (BCT)
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{
            background: '#fee2e2',
            border: '2px solid #ef4444',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            color: '#991b1b'
          }}>
            <AlertCircle size={24} />
            <span style={{ fontWeight: '500' }}>{error}</span>
          </div>
        )}

        {/* Results */}
        {searched && !loading && trains.length > 0 && (
          <div>
            <h2 style={{
              color: 'white',
              marginBottom: '20px',
              fontSize: '1.8rem',
              textAlign: 'center'
            }}>
              Available Trains ({trains.length})
            </h2>

            <div style={{
              display: 'grid',
              gap: '20px'
            }}>
              {trains.map((schedule, index) => (
                <div
                  key={schedule.id || index}
                  style={{
                    background: 'white',
                    borderRadius: '12px',
                    padding: '24px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                  }}
                >
                  {/* Train Header */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '20px',
                    paddingBottom: '16px',
                    borderBottom: '2px solid #e5e7eb',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}>
                    <div>
                      <h3 style={{
                        margin: '0 0 8px 0',
                        fontSize: '1.5rem',
                        color: '#1f2937',
                        fontWeight: '700'
                      }}>
                        {schedule.train?.trainName || 'Unknown Train'}
                      </h3>
                      <p style={{
                        margin: 0,
                        color: '#6b7280',
                        fontSize: '14px',
                        fontWeight: '600'
                      }}>
                        Train #{schedule.train?.trainNumber || 'N/A'}
                      </p>
                    </div>
                    <div style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontSize: '14px',
                      fontWeight: '600'
                    }}>
                      Available
                    </div>
                  </div>

                  {/* Route Info */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: window.innerWidth > 768 ? '1fr auto 1fr' : '1fr',
                    gap: '16px',
                    alignItems: 'center'
                  }}>
                    {/* Source */}
                    <div style={{
                      textAlign: 'left'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '8px'
                      }}>
                        <MapPin size={20} style={{ color: '#10b981' }} />
                        <span style={{
                          fontSize: '14px',
                          color: '#6b7280',
                          fontWeight: '600'
                        }}>
                          Source
                        </span>
                      </div>
                      <p style={{
                        margin: '0 0 4px 0',
                        fontSize: '1.2rem',
                        fontWeight: '700',
                        color: '#1f2937'
                      }}>
                        {schedule.sourceId?.stationName || 'Unknown'}
                      </p>
                      <p style={{
                        margin: 0,
                        fontSize: '14px',
                        color: '#6b7280'
                      }}>
                        {schedule.sourceId?.stationCode || 'N/A'}
                      </p>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        marginTop: '8px'
                      }}>
                        <Clock size={16} style={{ color: '#667eea' }} />
                        <span style={{
                          fontSize: '16px',
                          fontWeight: '600',
                          color: '#667eea'
                        }}>
                          {schedule.departureTime || 'N/A'}
                        </span>
                      </div>
                    </div>

                    {/* Arrow */}
                    {window.innerWidth > 768 && (
                      <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '4px'
                      }}>
                        <Train size={24} style={{ color: '#667eea' }} />
                        <div style={{
                          width: '80px',
                          height: '2px',
                          background: '#667eea',
                          position: 'relative'
                        }}>
                          <div style={{
                            position: 'absolute',
                            right: '-6px',
                            top: '-4px',
                            width: 0,
                            height: 0,
                            borderLeft: '8px solid #667eea',
                            borderTop: '5px solid transparent',
                            borderBottom: '5px solid transparent'
                          }} />
                        </div>
                      </div>
                    )}

                    {/* Destination */}
                    <div style={{
                      textAlign: window.innerWidth > 768 ? 'right' : 'left'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: window.innerWidth > 768 ? 'flex-end' : 'flex-start',
                        gap: '8px',
                        marginBottom: '8px'
                      }}>
                        <span style={{
                          fontSize: '14px',
                          color: '#6b7280',
                          fontWeight: '600'
                        }}>
                          Destination
                        </span>
                        <MapPin size={20} style={{ color: '#ef4444' }} />
                      </div>
                      <p style={{
                        margin: '0 0 4px 0',
                        fontSize: '1.2rem',
                        fontWeight: '700',
                        color: '#1f2937'
                      }}>
                        {schedule.destinationId?.stationName || 'Unknown'}
                      </p>
                      <p style={{
                        margin: 0,
                        fontSize: '14px',
                        color: '#6b7280'
                      }}>
                        {schedule.destinationId?.stationCode || 'N/A'}
                      </p>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: window.innerWidth > 768 ? 'flex-end' : 'flex-start',
                        gap: '6px',
                        marginTop: '8px'
                      }}>
                        <Clock size={16} style={{ color: '#667eea' }} />
                        <span style={{
                          fontSize: '16px',
                          fontWeight: '600',
                          color: '#667eea'
                        }}>
                          {schedule.arrivalTime || 'N/A'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {searched && !loading && trains.length === 0 && !error && (
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '40px',
            textAlign: 'center',
            color: '#6b7280'
          }}>
            <Train size={64} style={{ margin: '0 auto 16px', opacity: 0.5 }} />
            <p style={{ fontSize: '1.2rem', margin: 0 }}>No trains found for this route</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        color: 'white',
        marginTop: '60px',
        paddingBottom: '20px',
        opacity: 0.8
      }}>
        <p style={{ margin: 0 }}>Developed by Anuj Sharma | Full Stack Java Developer</p>
        <p style={{ margin: '8px 0 0 0', fontSize: '14px' }}>Spring Boot + React.js | Real-time Train Tracking System</p>
      </footer>

      {/* Animations */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default App;