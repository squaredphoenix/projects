import React, { useState } from 'react';
import { Card } from 'react-bootstrap';
import { Calendar, momentLocalizer, Views } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import '../css/CalendarCard.css';

const localizer = momentLocalizer(moment);

// Custom Toolbar Component
const CustomToolbar = ({ onNavigate, onView, view, views }) => (
    <div className="custom-toolbar">
        <button onClick={() => onNavigate('PREV')}>Prev</button>
        <button onClick={() => onNavigate('NEXT')}>Next</button>
        <button onClick={() => onNavigate('TODAY')}>Today</button>
        {/* <div className="view-selector"> */}
            {views.map(v => (
                <button
                    key={v}
                    onClick={() => onView(v)}
                    className={v === view ? 'active' : ''}
                >
                    {v.charAt(0).toUpperCase() + v.slice(1)}
                </button>
            ))}
        {/* </div> */}
    </div>
);

const CalendarCard = () => {
    const [events] = useState([
        {
            title: 'Interview with TechCorp',
            start: new Date(2024, 9, 18, 10, 0), // September 18, 2024, 10:00 AM
            end: new Date(2024, 9, 18, 11, 0),   // September 18, 2024, 11:00 AM
            location: '123 Tech Lane',
        },
        {
            title: 'Follow-up with Code Solutions',
            start: new Date(2024, 9, 20, 14, 0), // September 20, 2024, 2:00 PM
            end: new Date(2024, 9, 20, 15, 0),   // September 20, 2024, 3:00 PM
            location: 'Virtual Meeting',
        },
    ]);

    return (
        <Card className="calendar-container shadow-sm border-0 rounded-lg">
            <Card.Header className="text-center font-weight-bold">Calendar</Card.Header>
            <Card.Body>
                <div className="calendar-container">
                    <Calendar
                        localizer={localizer}
                        events={events}
                        startAccessor="start"
                        endAccessor="end"
                        defaultView={Views.WEEK}
                        components={{ toolbar: CustomToolbar }}
                        style={{ height: 355 }}
                        className="weekly-calendar"
                    />
                </div>
            </Card.Body>
        </Card>
    );
};

export default CalendarCard;