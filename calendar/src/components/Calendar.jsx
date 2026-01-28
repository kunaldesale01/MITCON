import React, { useEffect, useState } from "react";

const apiKey = import.meta.env.VITE_HOLIDAY_API_KEY;

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = [
  "January","February","March","April",
  "May","June","July","August",
  "September","October","November","December",
];

export default function Calendar() {
  const todayObj = new Date();
  const today = todayObj.toISOString().split("T")[0];

  const [role, setRole] = useState("EMPLOYEE");
  const canEdit = role === "HR" || role === "MD";

  const [year, setYear] = useState(todayObj.getFullYear().toString());
  const [month, setMonth] = useState(todayObj.getMonth().toString());

  const [events, setEvents] = useState({});
  const [selectedDate, setSelectedDate] = useState(today);
  const [eventText, setEventText] = useState("");
  const [eventType, setEventType] = useState("event");
  const [eventTime, setEventTime] = useState("");
  const [eventDesc, setEventDesc] = useState("");
  const [publicHolidays, setPublicHolidays] = useState({});

  /* ================= FETCH HOLIDAYS ================= */
  useEffect(() => {
    if (!year) return;

    const fetchHolidays = async () => {
      try {
        const res = await fetch(
          `https://calendarific.com/api/v2/holidays?api_key=${apiKey}&country=IN&year=${year}&type=national`
        );
        const data = await res.json();

        const map = {};
        data.response.holidays.forEach(h => {
          map[h.date.iso] = { name: h.name };
        });

        setPublicHolidays(map);
      } catch (err) {
        console.error("Holiday API error:", err);
      }
    };

    fetchHolidays();
  }, [year]);

  /* ================= ADD EVENT ================= */
  const addEvent = () => {
    if (!canEdit || !selectedDate || !eventText || !eventTime) return;

    setEvents(prev => ({
      ...prev,
      [selectedDate]: [
        ...(prev[selectedDate] || []),
        {
          title: eventText,
          type: eventType,
          time: eventTime,
          description: eventDesc,
        },
      ],
    }));

    setEventText("");
    setEventTime("");
    setEventDesc("");
    setSelectedDate(today);
  };

  /* ================= CALENDAR RENDER ================= */
  const renderCalendar = () => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, Number(month) + 1, 0).getDate();

    return (
      <div className="calendar-box">
        <div className="month-title">
          {months[month]} {year}
        </div>

        <div className="week-header">
          {days.map(d => <div key={d}>{d}</div>)}
        </div>

        <div className="grid">
          {[...Array(firstDay)].map((_, i) => <div key={i} />)}

          {[...Array(daysInMonth)].map((_, d) => {
            const date = `${year}-${String(+month + 1).padStart(2,"0")}-${String(d + 1).padStart(2,"0")}`;
            const isWeekend = [0,6].includes(new Date(year, month, d + 1).getDay());

            return (
              <div
  key={date}
  onClick={() => setSelectedDate(date)}
  className={`cell 
    ${date === today ? "today" : ""} 
    ${isWeekend ? "weekend" : ""} 
    ${publicHolidays[date] ? "gov-holiday" : ""}`}
>
                <strong>{d + 1}</strong>

                {publicHolidays[date] && (
                  <span className="tag holiday">
                    🎉 {publicHolidays[date].name}
                  </span>
                )}

                {events[date]?.map((e, i) => (
                  <div key={i} className={`tag ${e.type}`}>
                    {e.time} {e.title}
                  </div>
                ))}

                {/* 🔹 Hover Tooltip */}
                {events[date]?.length > 0 && (
                  <div className="cell-tooltip">
                    {events[date].map((e, i) => (
                      <div key={i} style={{ marginBottom: "6px" }}>
                        <strong>{e.title}</strong><br />
                        ⏰ {e.time}<br />
                        {e.description}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  /* ================= UI ================= */
  return (
    <>
      <style>{`
        * { box-sizing: border-box; }

        html, body {
          margin: 0;
          font-family: system-ui, sans-serif;
          background: #f3f4f6;
        }
         .cell {
  border: 2px solid transparent;
}

.cell:hover {
  border-color: #9c3ed7; /* blue border */
}



        .app {
          width: 100vw;
          height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .top {
          height: 64px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 20px;
          background: white;
          border-bottom: 1px solid #e5e7eb;
        }

        .middle {
          flex: 1;
          padding: 12px;
        }

        .calendar-box {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg,#cfe8ff,#d9d4ff,#f2d9ff);
          border-radius: 14px;
          padding: 12px;
          display: flex;
          flex-direction: column;
        }

        .month-title {
          text-align: center;
          font-size: 18px;
          font-weight: 800;
          background: linear-gradient(135deg,#2563eb,#7c3aed,#db2777);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .week-header {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          text-align: center;
          font-weight: 600;
          margin: 6px 0;
        }

        .grid {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 8px;
        }

        .cell {
          background: white;
          border-radius: 12px;
          padding: 6px;
          font-size: 12px;
          position: relative;
          cursor: pointer;
        }

        .today { border: 2px solid #38bdf8; }
        .weekend { background: #fee2e2; color: #b91c1c; }
        .gov-holiday { background: #dd3700; color: white; }

        .tag {
          margin-top: 4px;
          padding: 4px 6px;
          border-radius: 6px;
          font-size: 11px;
          color: white;
        }

        .holiday { background: #dd3700; font-weight: 700; }
        .event { background: #2563eb; }
        .optional { background: #ca8a04; }
        .reminder { background: #7c3aed; }

        .cell-tooltip {
          position: absolute;
          top: -30px;
          left: 50%;
          transform: translateX(-50%);
          background: white;
          padding: 10px;
          border-radius: 10px;
          box-shadow: 0 12px 30px rgba(0,0,0,0.25);
          font-size: 12px;
          width: 220px;
          opacity: 0;
          pointer-events: none;
          transition: 0.25s ease;
          z-index: 20;
        }

        .cell:hover .cell-tooltip {
          opacity: 1;
          top: -50px;
        }

        .bottom {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          padding: 12px;
          background: white;
          border-top: 1px solid #e5e7eb;
        }

        select, input {
          padding: 8px;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
        }

        button {
          padding: 8px 16px;
          border-radius: 10px;
          border: none;
          font-weight: 700;
          background: linear-gradient(135deg,#cfe8ff,#d9d4ff,#f2d9ff);
          cursor: pointer;
        }
          .gradient-text {
  background: linear-gradient(135deg, #007aed, #786dc9, #a600ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 700;
  font-size:20px;
}

      `}</style>

      <div className="app">
        <div className="top">
<strong className="gradient-text">Calendar</strong>

          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="EMPLOYEE">Employee</option>
            <option value="HR">HR</option>
            <option value="MD">MD</option>
          </select>

          <select value={year} onChange={e => setYear(e.target.value)}>
            {[2025, 2026, 2027].map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
             <button onClick={() => {
  if (month === "0") {
    setMonth("11");
    setYear(y => String(Number(y) - 1));
  } else {
    setMonth(m => String(Number(m) - 1));
  }
}}>◀</button>

          <select value={month} onChange={e => setMonth(e.target.value)}>
            {months.map((m,i) => (
              <option key={m} value={i}>{m}</option>
            ))}
            
          </select>
       

<button onClick={() => {
  if (month === "11") {
    setMonth("0");
    setYear(y => String(Number(y) + 1));
  } else {
    setMonth(m => String(Number(m) + 1));
  }
}}>▶</button>
<button onClick={() => {
  setYear(todayObj.getFullYear().toString());
  setMonth(todayObj.getMonth().toString());
  setSelectedDate(today);
}}>
  Today
</button>
        </div>

        <div className="middle">
          
          {renderCalendar()}
        </div>

        {canEdit && (
          <div className="bottom">
            <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} />
            <input type="text" placeholder="Title" value={eventText} onChange={e => setEventText(e.target.value)} />
            <input type="text" placeholder="Description" value={eventDesc} onChange={e => setEventDesc(e.target.value)} />

            <select value={eventType} onChange={e => setEventType(e.target.value)}>
              <option value="event">Company Event</option>
              <option value="optional">Optional Holiday</option>
              <option value="reminder">Reminder</option>
            </select>

            <input type="time" value={eventTime} onChange={e => setEventTime(e.target.value)} />
            <button onClick={addEvent}>Add</button>
          </div>
        )}
      </div>
    </>
  );
}
