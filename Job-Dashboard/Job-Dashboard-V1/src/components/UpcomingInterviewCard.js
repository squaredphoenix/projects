import React from 'react';
import { Card } from 'react-bootstrap';
import '../css/UpcomingInterviewCard.css';

const upcomingInterviews = [
  {
    id: 1,
    position: 'Frontend Developer',
    company: 'Tech Innovations',
    date: '2024-09-15',
    time: '10:00 AM',
    location: '123 Tech Lane, San Francisco, CA'
  },
  // {
  //   id: 2,
  //   position: 'Backend Developer',
  //   company: 'Tech Innovations',
  //   date: '2024-10-15',
  //   time: '10:00 AM',
  //   location: '123 Tech Lane, San Francisco, CA'
  // },
];

const UpcomingInterviewCard = () => {
  return (
    <Card className="upcoming-interview-card shadow-sm border-0 rounded-lg">
      <Card.Header className="text-center font-weight-bold">Upcoming Interviews</Card.Header>
      <Card.Body>
        {upcomingInterviews.length > 0 ? (
          <ul className="list-unstyled">
            {upcomingInterviews.map((interview, index) => (
              <li key={interview.id} className="interview-item">
                <div className="interview-details">
                  <h5>{interview.position}</h5>
                  <p><strong>Company:</strong> {interview.company}</p>
                  <p><strong>Date:</strong> {interview.date}</p>
                  <p><strong>Time:</strong> {interview.time}</p>
                  <p><strong>Location:</strong> {interview.location}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center">No upcoming interviews.</p>
        )}
      </Card.Body>
    </Card>
  );
};

export default UpcomingInterviewCard;
