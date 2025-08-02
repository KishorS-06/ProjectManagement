import React, { useEffect, useState } from 'react';
import '../App.css';

function getFormattedDate(date) {
  return date.toISOString().split('T')[0];
}

function getMonthYearLabel(year, month) {
  const date = new Date(year, month);
  return `${date.toLocaleString('default', { month: 'long' })} ${year}`;
}

function HolidayCalendar() {
  const [holidays, setHolidays] = useState([]);
  const [approvedLeaves, setApprovedLeaves] = useState([]);
  const [pendingLeaves, setPendingLeaves] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        const holidayRes = await fetch('http://localhost:8082/api/holidays');
        const holidayData = await holidayRes.json();

        const leaveRes = await fetch('http://localhost:8082/api/leaves/all');
        const leaveData = await leaveRes.json();
        const approved = leaveData.filter(l => l.status === "Approved");
        const pending = leaveData.filter(l => l.status === "Pending");

        setHolidays(holidayData);
        setApprovedLeaves(approved);
        setPendingLeaves(pending);
      } catch (err) {
        setError('Error loading data');
      }
    }
    fetchData();
  }, []);

  if (error) return <div className="alert alert-danger mt-4">{error}</div>;

  const months = Array.from({ length: 12 }, (_, i) => i);
  const year = new Date().getFullYear();
  const month = months[currentIndex];
  const label = getMonthYearLabel(year, month);

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const holidayMap = new Map();
  holidays.forEach(h => holidayMap.set(h.date, h.name));

  const approvedLeaveDates = new Set();
  approvedLeaves.forEach(leave => {
    let current = new Date(leave.start);
    const end = new Date(leave.end);
    while (current <= end) {
      approvedLeaveDates.add(getFormattedDate(current));
      current.setDate(current.getDate() + 1);
    }
  });

  const pendingLeaveDates = new Set();
  pendingLeaves.forEach(leave => {
    let current = new Date(leave.start);
    const end = new Date(leave.end);
    while (current <= end) {
      pendingLeaveDates.add(getFormattedDate(current));
      current.setDate(current.getDate() + 1);
    }
  });

  const firstDayOfMonth = new Date(year, month, 1);
  const jsDay = firstDayOfMonth.getDay();
  const startDay = jsDay === 0 ? 6 : jsDay - 1;

  const weeks = [];
  let week = new Array(startDay).fill(null);
  for (let day = 1; day <= daysInMonth; day++) {
    const fullDate = new Date(year, month, day);
    week.push(fullDate);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) {
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }

  return (
    <div className="container mt-4" style={{ minHeight: '90vh' }}>
      <h2 className="mb-4 text-center">Holiday Calendar</h2>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <button
          className="btn btn-outline-secondary rounded-pill px-4"
          onClick={() => setCurrentIndex(i => Math.max(i - 1, 0))}
          disabled={currentIndex === 0}
        >
          &larr; Previous
        </button>
        <h4 className="mb-0 text-primary fw-semibold">{label}</h4>
        <button
          className="btn btn-outline-secondary rounded-pill px-4"
          onClick={() => setCurrentIndex(i => Math.min(i + 1, 11))}
          disabled={currentIndex === 11}
        >
          Next &rarr;
        </button>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-12 mb-3">
          <div className="card calendar-card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Calendar View</h5>

              <div className="d-flex mb-2 text-center" style={{ gap: '6px' }}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => (
                  <div key={i} className="calendar-day-name">
                    {d}
                  </div>
                ))}
              </div>

              {weeks.map((week, wi) => (
                <div className="d-flex mb-2" key={wi} style={{ gap: '130px' }}>
                  {week.map((date, di) => {
                    if (!date) {
                      return <div key={di} className="calendar-cell empty" />;
                    }

                    const dateStr = getFormattedDate(date);
                    const day = date.getDate();
                    const isHoliday = holidayMap.has(dateStr);
                    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
                    const isLeave = approvedLeaveDates.has(dateStr);
                    const isPending = pendingLeaveDates.has(dateStr);

                    const title = isHoliday
                      ? holidayMap.get(dateStr)
                      : isLeave
                      ? 'Approved Leave'
                      : isPending
                      ? 'Pending Leave'
                      : isWeekend
                      ? date.toLocaleString('default', { weekday: 'long' })
                      : 'Working Day';

                    const bgClass = isHoliday
                      ? 'holiday'
                      : isLeave
                      ? 'leave'
                      : isPending
                      ? 'pending'
                      : isWeekend
                      ? 'weekend'
                      : '';

                    return (
                      <div
                        key={di}
                        className={`calendar-cell ${bgClass}`}
                        title={title}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      >
                        {day}
                      </div>
                    );
                  })}
                </div>
              ))}

              <div className="mt-4 d-flex flex-wrap gap-3 justify-content-center">
                <span className="d-flex align-items-center"><span className="legend-square bg-danger me-2"></span>Holiday</span>
                <span className="d-flex align-items-center"><span className="legend-square bg-success me-2"></span>Weekend</span>
                <span className="d-flex align-items-center"><span className="legend-square bg-primary me-2"></span>Approved Leave</span>
                <span className="d-flex align-items-center"><span className="legend-square bg-warning me-2"></span>Pending Leave</span>
                <span className="d-flex align-items-center"><span className="legend-square bg-light border me-2"></span>Working Day</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HolidayCalendar;