import React, { useEffect, useMemo, useState } from 'react';

function AssignExam({ examId: examIdProp }) {
  const [allCandidates, setAllCandidates] = useState([]); // cached in-memory
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [examIdInput, setExamIdInput] = useState(examIdProp ?? '');
  const [query, setQuery] = useState('');
  const [selectedCandidateId, setSelectedCandidateId] = useState(null);

  const [assigning, setAssigning] = useState(false);
  const [assignError, setAssignError] = useState('');
  const [assignSuccess, setAssignSuccess] = useState('');

  // Fetch candidates once and keep them in memory (not displayed by default)
  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setLoadError('');
      try {
        const resp = await fetch('http://localhost:8080/api/v1/candidates', {
          method: 'GET',
          headers: { Accept: 'application/json' },
        });
        if (!resp.ok) throw new Error(`Failed to fetch candidates: ${resp.status}`);
        const data = await resp.json();
        const list = Array.isArray(data?.candidates) ? data.candidates : [];
        if (active) {
          setAllCandidates(list);
        }
      } catch (e) {
        if (active) setLoadError(e.message || 'Failed to load candidates');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  // Filter candidates by name or email on every keystroke (not auto-showing the full list)
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allCandidates.filter((c) => {
      const name = `${c.firstName || ''} ${c.lastName || ''}`.trim().toLowerCase();
      const email = (c.email || '').toLowerCase();
      // Optional: filter out inactive/blocked
      const isEligible = (c.status || '').toLowerCase() === 'active';
      return isEligible && (name.includes(q) || email.includes(q));
    });
  }, [query, allCandidates]);

  async function handleAssign(e) {
    e.preventDefault();
    setAssignError('');
    setAssignSuccess('');

    const chosenExamId = Number(examIdProp ?? examIdInput);
    if (!Number.isFinite(chosenExamId) || chosenExamId <= 0) {
      setAssignError('Please provide a valid examId.');
      return;
    }
    if (!selectedCandidateId) {
      setAssignError('Please select a candidate.');
      return;
    }

    try {
      setAssigning(true);
      const resp = await fetch("http://localhost:8081/api/v1/exams/assign", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          candidateId: selectedCandidateId,
          examId: chosenExamId,
        }),
      });
      if (!resp.ok) {
        const text = await resp.text();
        throw new Error(`Assign failed (${resp.status}): ${text || 'Unknown error'}`);
      }
      setAssignSuccess(`Assigned exam ${chosenExamId} to candidate ${selectedCandidateId} successfully.`);
      // Optionally clear selection
      // setSelectedCandidateId(null);
    } catch (e) {
      setAssignError(e.message || 'Failed to assign exam');
    } finally {
      setAssigning(false);
    }
  }

  return (
    <div style={{ fontFamily: 'sans-serif', lineHeight: 1.5, maxWidth: 720, margin: '0 auto' }}>
      <h2>Assign Exam to Candidate</h2>

      {loading && <div>Loading candidates...</div>}
      {loadError && <div style={{ color: 'red' }}>{loadError}</div>}

      <form onSubmit={handleAssign} style={{ marginTop: 12 }}>
        {/* If examId passed by parent, show it read-only; else allow manual entry */}
        <div style={{ marginBottom: 12 }}>
          <label>
            Exam ID
            <input
              type="number"
              value={examIdProp ?? examIdInput}
              onChange={(e) => setExamIdInput(e.target.value)}
              disabled={typeof examIdProp !== 'undefined' && examIdProp !== null}
              style={{ display: 'block', width: 240, padding: 8, marginTop: 4 }}
            />
          </label>
          {typeof examIdProp !== 'undefined' && examIdProp !== null && (
            <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
              Provided by the previous Create Exam step.
            </div>
          )}
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>
            Search candidate by name or email
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setAssignSuccess('');
                setAssignError('');
              }}
              placeholder="e.g. Alice or alice@example.com"
              style={{ display: 'block', width: '100%', padding: 8, marginTop: 4 }}
            />
          </label>
          <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
            Only matching candidates are shown; full list is not displayed.
          </div>
        </div>

        {/* Results list (only when searching) */}
        {query.trim() && (
          <div
            style={{
              border: '1px solid #ddd',
              borderRadius: 8,
              padding: 12,
              marginBottom: 12,
              background: '#fafafa',
            }}
          >
            <div style={{ marginBottom: 8, fontWeight: 600 }}>
              Matching Candidates ({filtered.length})
            </div>
            {filtered.length === 0 ? (
              <div>No matching active candidates.</div>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {filtered.map((c) => (
                  <li
                    key={c.candidateId}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 0',
                      borderBottom: '1px dashed #eee',
                      gap: 12,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600 }}>
                        {c.firstName} {c.lastName} {c.status ? `(${c.status})` : ''}
                      </div>
                      <div style={{ fontSize: 13, color: '#555' }}>{c.email}</div>
                      <div style={{ fontSize: 12, color: '#888' }}>
                        Phone: {c.phoneNumber || '—'}
                      </div>
                    </div>
                    <div>
                      <label style={{ cursor: 'pointer' }}>
                        <input
                          type="radio"
                          name="selectedCandidate"
                          value={c.candidateId}
                          checked={selectedCandidateId === c.candidateId}
                          onChange={() => setSelectedCandidateId(c.candidateId)}
                          style={{ marginRight: 8 }}
                        />
                        Select
                      </label>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {assignError && <div style={{ color: 'red', marginBottom: 8 }}>{assignError}</div>}
        {assignSuccess && <div style={{ color: 'green', marginBottom: 8 }}>{assignSuccess}</div>}

        <button type="submit" disabled={assigning || loading}>
          {assigning ? 'Assigning…' : 'Assign Exam'}
        </button>
      </form>
    </div>
  );
}

export default AssignExam;
