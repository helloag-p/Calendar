import { useState, useMemo, useEffect } from "react";
import styles from "./Calendar.module.css";

const HERO_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=900&auto=format&fit=crop&q=80",
    label: "Arctic Stillness",
    palette: "#4a90d9",
  },
  {
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&auto=format&fit=crop&q=80",
    label: "Alpine Summit",
    palette: "#5b8dd9",
  },
  {
    url: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=900&auto=format&fit=crop&q=80",
    label: "Wildflower Bloom",
    palette: "#5baa6b",
  },
  {
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&auto=format&fit=crop&q=80",
    label: "Coastal Drift",
    palette: "#3aa8c1",
  },
  {
    url: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=900&auto=format&fit=crop&q=80",
    label: "Mountain Mist",
    palette: "#6b8fa8",
  },
  {
    url: "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=900&auto=format&fit=crop&q=80",
    label: "Desert Dusk",
    palette: "#d4834a",
  },
  {
    url: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=900&auto=format&fit=crop&q=80",
    label: "Lake Mirror",
    palette: "#4a85c9",
  },
  {
    url: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=900&auto=format&fit=crop&q=80",
    label: "Golden Canopy",
    palette: "#c9a84c",
  },
  {
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&auto=format&fit=crop&q=80",
    label: "Autumn Embers",
    palette: "#c9703a",
  },
  {
    url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&auto=format&fit=crop&q=80",
    label: "City Lights",
    palette: "#8b78d9",
  },
  {
    url: "https://images.unsplash.com/photo-1519120944692-1a8d8cfc107f?w=900&auto=format&fit=crop&q=80",
    label: "Frost Morning",
    palette: "#6ab4d4",
  },
  {
    url: "https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=900&auto=format&fit=crop&q=80",
    label: "Winter Solace",
    palette: "#7aaec4",
  },
];

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const MONTH_SHORT = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];
const DAY_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const HOLIDAYS = {
  "1-1": "New Year's Day",
  "1-26": "Republic Day",
  "3-8": "Women's Day",
  "4-14": "Ambedkar Jayanti",
  "5-1": "Labour Day",
  "8-15": "Independence Day",
  "10-2": "Gandhi Jayanti",
  "10-24": "Dussehra",
  "11-1": "Diwali",
  "12-25": "Christmas Day",
};

function getDaysInMonth(y, m) {
  return new Date(y, m + 1, 0).getDate();
}
function getFirstDay(y, m) {
  const d = new Date(y, m, 1).getDay();
  return d === 0 ? 6 : d - 1;
}

export default function Calendar() {
  const today = new Date();

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [rangeStart, setRangeStart] = useState(null);
  const [rangeEnd, setRangeEnd] = useState(null);
  const [hoverDay, setHoverDay] = useState(null);
  const [isRangeEdit, setIsRangeEdit] = useState(false);
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wc_notes2") || "{}");
    } catch {
      return {};
    }
  });
  const [editKey, setEditKey] = useState(null);
  const [noteText, setNoteText] = useState("");
  const [flipping, setFlipping] = useState(false);
  const [flipDir, setFlipDir] = useState(1);
  // ── Year picker: yearPage offset is relative to viewYear ──
  const [yearPage, setYearPage] = useState(0);
  const [showYearPicker, setShowYearPicker] = useState(false);
  const [activeTab, setActiveTab] = useState("notes");

  const hero = HERO_IMAGES[viewMonth];

  useEffect(() => {
    localStorage.setItem("wc_notes2", JSON.stringify(notes));
  }, [notes]);

  // ── Grid ──────────────────────────────────────────
  const grid = useMemo(() => {
    const first = getFirstDay(viewYear, viewMonth);
    const total = getDaysInMonth(viewYear, viewMonth);
    const cells = [];
    for (let i = 0; i < first; i++) cells.push(null);
    for (let d = 1; d <= total; d++) cells.push(d);
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [viewYear, viewMonth]);

  // ── Navigate months ───────────────────────────────
  function navigate(dir) {
    setFlipDir(dir);
    setFlipping(true);
    setTimeout(() => {
      setViewMonth((prev) => {
        let nm = prev + dir;
        if (nm < 0) {
          setViewYear((y) => y - 1);
          return 11;
        }
        if (nm > 11) {
          setViewYear((y) => y + 1);
          return 0;
        }
        return nm;
      });
      setFlipping(false);
    }, 380);
  }

  function goToday() {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    setShowYearPicker(false);
  }

  // ── Year picker: each page = 12 years, centred on viewYear ──
  // yearPage=0 → years [viewYear-5 … viewYear+6]
  // yearPage=+1 → shift 12 forward, etc.
  const yearBase = viewYear - 5 + yearPage * 12;
  const yearList = Array.from({ length: 12 }, (_, i) => yearBase + i); // always serial!

  function openYearPicker() {
    setYearPage(0);
    setShowYearPicker((v) => !v);
  }
  function pickYear(y) {
    setViewYear(y);
    setYearPage(0);
    setShowYearPicker(false);
  }

  // ── Date status ───────────────────────────────────
  function dateStatus(day) {
    if (!day) return {};
    const d = new Date(viewYear, viewMonth, day);
    const cmp = (a, b) => a && b && a.toDateString() === b.toDateString();
    const effEnd =
      rangeEnd ||
      (rangeStart &&
      hoverDay &&
      new Date(viewYear, viewMonth, hoverDay) > rangeStart
        ? new Date(viewYear, viewMonth, hoverDay)
        : null);
    return {
      isToday: cmp(d, today),
      isStart: cmp(d, rangeStart),
      isEnd: cmp(d, rangeEnd),
      inRange: rangeStart && effEnd && d > rangeStart && d < effEnd,
      isHover: hoverDay === day && !cmp(d, rangeStart) && !cmp(d, rangeEnd),
    };
  }

  // ── Day click ─────────────────────────────────────
  function handleDayClick(day) {
    if (!day) return;
    const d = new Date(viewYear, viewMonth, day);
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(d);
      setRangeEnd(null);
      const key = `${viewYear}-${viewMonth}-${day}`;
      setEditKey(key);
      setNoteText(notes[key] || "");
      setActiveTab("notes");
    } else {
      if (d < rangeStart) {
        setRangeEnd(rangeStart);
        setRangeStart(d);
      } else setRangeEnd(d);

      setIsRangeEdit(true);
      setEditKey(null);
      setNoteText("");
    }
  }
  function saveNote() {
    if (!noteText.trim()) return;

    // RANGE SAVE
    if (isRangeEdit && rangeStart && rangeEnd) {
      setNotes((prev) => {
        const updated = { ...prev };

        let start = new Date(rangeStart);
        let end = new Date(rangeEnd);

        for (
          let d = new Date(start);
          d <= end;
          d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)
        ) {
          const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
          updated[key] = noteText.trim();
        }

        return updated;
      });

      setIsRangeEdit(false);
    }

    // SINGLE DATE SAVE
    else if (editKey) {
      setNotes((prev) => ({
        ...prev,
        [editKey]: noteText.trim(),
      }));
    }

    setEditKey(null);
  }

  function deleteNote(key, e) {
    e.stopPropagation();
    setNotes((p) => {
      const n = { ...p };
      delete n[key];
      return n;
    });
    if (editKey === key) setEditKey(null);
  }

  function clearRange() {
    setRangeStart(null);
    setRangeEnd(null);
    setHoverDay(null);
    setEditKey(null);
  }

  const rangeLabel = useMemo(() => {
    if (!rangeStart) return null;
    const fmt = (d) =>
      d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    if (!rangeEnd) return `${fmt(rangeStart)} — pick end date`;
    const diff = Math.round((rangeEnd - rangeStart) / 86400000);
    return `${fmt(rangeStart)} → ${fmt(rangeEnd)}  ·  ${diff} day${diff !== 1 ? "s" : ""}`;
  }, [rangeStart, rangeEnd]);

  const monthNotes = Object.entries(notes).filter(([k]) =>
    k.startsWith(`${viewYear}-${viewMonth}-`),
  );
  const monthHolidays = Object.entries(HOLIDAYS).filter(([k]) =>
    k.startsWith(`${viewMonth + 1}-`),
  );

  return (
    <div className={styles.page}>
      <div className={styles.blob1} style={{ "--c": hero.palette }} />
      <div className={styles.blob2} style={{ "--c": hero.palette }} />

      <div
        className={`${styles.calendar} ${flipping ? (flipDir > 0 ? styles.fnext : styles.fprev) : ""}`}
      >
        {/* Spiral binding */}
        <div className={styles.binding}>
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} className={styles.coil}>
              <div className={styles.coilUpper} />
              <div className={styles.coilLower} />
            </div>
          ))}
        </div>

        {/* ═══ HERO ═══════════════════════════════════ */}
        <div className={styles.hero}>
          <img
            key={hero.url}
            src={hero.url}
            alt={hero.label}
            className={styles.heroImg}
          />
          <div className={styles.heroScrim} />

          <div className={styles.heroTop}>
            <div className={styles.photoTag}>
              <span
                className={styles.photoTagDot}
                style={{ background: hero.palette }}
              />
              {hero.label}
            </div>
            <div className={styles.heroNav}>
              <button
                className={styles.navBtn}
                onClick={() => navigate(-1)}
                aria-label="Previous month"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                className={styles.navBtn}
                onClick={() => navigate(1)}
                aria-label="Next month"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>

          <div className={styles.heroBottom}>
            <div>
              <div className={styles.bigMonth}>{MONTH_NAMES[viewMonth]}</div>
              <button
                className={styles.yearBadge}
                onClick={openYearPicker}
                style={{ "--c": hero.palette }}
              >
                {viewYear}
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  style={{ marginLeft: 4 }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            </div>
            <button
              className={styles.todayBtn}
              style={{ "--c": hero.palette }}
              onClick={goToday}
            >
              Jump to Today
            </button>
          </div>
        </div>

        {/* ═══ YEAR PICKER ════════════════════════════ */}
        {showYearPicker && (
          <div className={styles.yearPicker}>
            <div className={styles.ypHeader}>
              <button
                className={styles.ypArrow}
                onClick={() => setYearPage((p) => p - 1)}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <span className={styles.ypRange}>
                {yearList[0]} – {yearList[11]}
              </span>
              <button
                className={styles.ypArrow}
                onClick={() => setYearPage((p) => p + 1)}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
            <div className={styles.ypGrid}>
              {yearList.map((y) => (
                <button
                  key={y}
                  className={[
                    styles.ypBtn,
                    y === viewYear ? styles.ypBtnSel : "",
                    y === today.getFullYear() ? styles.ypBtnToday : "",
                  ].join(" ")}
                  style={y === viewYear ? { "--c": hero.palette } : {}}
                  onClick={() => pickYear(y)}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ═══ BODY (grid + sidebar) ══════════════════ */}
        <div className={styles.body}>
          {/* Grid side */}
          <div className={styles.gridSide}>
            {rangeLabel && (
              <div
                className={styles.rangeBanner}
                style={{ "--c": hero.palette }}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                {rangeLabel}
                <button className={styles.clearBtn} onClick={clearRange}>
                  ✕ Clear
                </button>
              </div>
            )}

            <div className={styles.dayHeaders}>
              {DAY_SHORT.map((d, i) => (
                <div
                  key={d}
                  className={`${styles.dh} ${i >= 5 ? styles.dhWE : ""}`}
                >
                  {d}
                </div>
              ))}
            </div>

            <div className={styles.grid}>
              {grid.map((day, i) => {
                const st = dateStatus(day);
                const holiday = day
                  ? HOLIDAYS[`${viewMonth + 1}-${day}`]
                  : null;
                const hasNote = day && notes[`${viewYear}-${viewMonth}-${day}`];
                const isWE = i % 7 >= 5;

                return (
                  <button
                    key={i}
                    disabled={!day}
                    className={[
                      styles.cell,
                      !day ? styles.cEmpty : "",
                      st.isToday ? styles.cToday : "",
                      st.isStart ? styles.cStart : "",
                      st.isEnd ? styles.cEnd : "",
                      st.inRange ? styles.cRange : "",
                      st.isHover ? styles.cHover : "",
                      isWE && day ? styles.cWE : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    style={
                      st.isStart || st.isEnd ? { "--c": hero.palette } : {}
                    }
                    onClick={() => handleDayClick(day)}
                    onMouseEnter={() => day && setHoverDay(day)}
                    onMouseLeave={() => setHoverDay(null)}
                  >
                    {day && (
                      <>
                        <span className={styles.num}>{day}</span>
                        {(holiday || hasNote) && (
                          <span className={styles.dots}>
                            {holiday && <i className={styles.dotH} />}
                            {hasNote && <i className={styles.dotN} />}
                          </span>
                        )}
                      </>
                    )}
                  </button>
                );
              })}
            </div>

            <div className={styles.legend}>
              <span className={styles.li}>
                <i className={`${styles.lm} ${styles.lmToday}`} />
                Today
              </span>
              <span className={styles.li}>
                <i
                  className={`${styles.lm} ${styles.lmSel}`}
                  style={{ "--c": hero.palette }}
                />
                Selected
              </span>
              <span className={styles.li}>
                <i className={`${styles.lm} ${styles.lmRange}`} />
                Range
              </span>
              <span className={styles.li}>
                <i className={`${styles.lm} ${styles.lmH}`} />
                Holiday
              </span>
              <span className={styles.li}>
                <i className={`${styles.lm} ${styles.lmN}`} />
                Note
              </span>
            </div>
          </div>

          {/* Sidebar */}
          <div className={styles.sidebar}>
            {/* Month quick-nav */}
            <div className={styles.monthGrid}>
              {MONTH_SHORT.map((m, i) => (
                <button
                  key={m}
                  className={`${styles.mPill} ${i === viewMonth ? styles.mPillOn : ""}`}
                  style={i === viewMonth ? { "--c": hero.palette } : {}}
                  onClick={() => setViewMonth(i)}
                >
                  {m}
                </button>
              ))}
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
              {["notes", "holidays"].map((tab) => (
                <button
                  key={tab}
                  className={`${styles.tab} ${activeTab === tab ? styles.tabOn : ""}`}
                  style={activeTab === tab ? { "--c": hero.palette } : {}}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  {tab === "notes" && monthNotes.length > 0 && (
                    <em className={styles.badge}>{monthNotes.length}</em>
                  )}
                  {tab === "holidays" && monthHolidays.length > 0 && (
                    <em className={styles.badge}>{monthHolidays.length}</em>
                  )}
                </button>
              ))}
            </div>

            <div className={styles.tabBody}>
              {/* ── Notes ── */}
              {activeTab === "notes" &&
                (editKey || isRangeEdit ? (
                  <div className={styles.editor}>
                    {/* <div className={styles.editorDate} style={{ '--c': hero.palette }}>
                      {(() => {
                        const p = editKey.split('-')
                        return new Date(+p[0], +p[1], +p[2]).toLocaleDateString('en-US',
                          { weekday: 'long', month: 'long', day: 'numeric' })
                      })()}
                    </div> */}
                    <div
                      className={styles.editorDate}
                      style={{ "--c": hero.palette }}
                    >
                      {isRangeEdit && rangeStart && rangeEnd
                        ? `${rangeStart.toLocaleDateString()} → ${rangeEnd.toLocaleDateString()}`
                        : (() => {
                            const p = editKey.split("-");
                            return new Date(
                              +p[0],
                              +p[1],
                              +p[2],
                            ).toLocaleDateString("en-US", {
                              weekday: "long",
                              month: "long",
                              day: "numeric",
                            });
                          })()}
                    </div>
                    <textarea
                      className={styles.editorTA}
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                      placeholder="Write a note…"
                      rows={5}
                      autoFocus
                    />
                    <div className={styles.editorBtns}>
                      <button
                        className={styles.btnSave}
                        style={{ "--c": hero.palette }}
                        onClick={saveNote}
                      >
                        Save
                      </button>
                      <button
                        className={styles.btnDiscard}
                        onClick={() => {
                          setEditKey(null);
                          setIsRangeEdit(false);
                        }}
                      >
                        Discard
                      </button>
                    </div>
                  </div>
                ) : monthNotes.length === 0 ? (
                  <div className={styles.empty}>
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    >
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                    </svg>
                    <span>Click any date to add a note</span>
                  </div>
                ) : (
                  <div className={styles.noteList}>
                    {monthNotes
                      .sort(([a], [b]) => {
                        const pa = a.split("-"),
                          pb = b.split("-");
                        return +pa[2] - +pb[2];
                      })
                      .map(([k, v]) => {
                        const p = k.split("-");
                        const lbl = new Date(
                          +p[0],
                          +p[1],
                          +p[2],
                        ).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        });
                        return (
                          <div
                            key={k}
                            className={styles.noteCard}
                            onClick={() => {
                              setEditKey(k);
                              setNoteText(v);
                            }}
                          >
                            <div className={styles.ncTop}>
                              <span
                                className={styles.ncDate}
                                style={{ "--c": hero.palette }}
                              >
                                {lbl}
                              </span>
                              <button
                                className={styles.ncDel}
                                onClick={(e) => deleteNote(k, e)}
                              >
                                ✕
                              </button>
                            </div>
                            <p className={styles.ncText}>{v}</p>
                          </div>
                        );
                      })}
                  </div>
                ))}

              {/* ── Holidays ── */}
              {activeTab === "holidays" &&
                (monthHolidays.length === 0 ? (
                  <div className={styles.empty}>
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <span>No holidays this month</span>
                  </div>
                ) : (
                  <div className={styles.holList}>
                    {monthHolidays.map(([k, name]) => {
                      const d = +k.split("-")[1];
                      return (
                        <div key={k} className={styles.holItem}>
                          <div
                            className={styles.holNum}
                            style={{ "--c": hero.palette }}
                          >
                            {d}
                          </div>
                          <div>
                            <div className={styles.holName}>{name}</div>
                            <div className={styles.holSub}>
                              {MONTH_NAMES[viewMonth]} {viewYear}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
