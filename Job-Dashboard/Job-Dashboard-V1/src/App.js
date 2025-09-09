import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { db } from './firebase';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import 'bootstrap/dist/css/bootstrap.min.css';

import NavBar from './components/Navbar';
import InfoCards from './components/InfoCards';
import ProfileCard from './components/Profile';
import JobListCard from './components/JobListCard';
import CalendarCard from './components/CalenderCard';
import UpcomingInterviewCard from './components/UpcomingInterviewCard';
import JobManagerCard from './components/JobManagerCard';

import './App.css';

function App() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedJob, setSelectedJob] = useState(null);
    const [selectedFormType, setSelectedFormType] = useState();

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                setLoading(true);
                const jobsQuery = await query(
                    collection(db, 'jobs'),
                    orderBy('date', 'desc')
                );

                const querySnapshot = await getDocs(jobsQuery);

                const jobsData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                setJobs(jobsData);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching jobs:', error);
                setError(error);
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    return (
        <Container className="app" fluid>
            <header>
                <NavBar />
            </header>
            <main>
                <Row>
                    <Col xs={12} md={6} lg={6} xl={3} className="mb-4">
                        <ProfileCard />
                        <br />
                        <UpcomingInterviewCard />
                    </Col>
                    <Col xs={12} md={6} lg={6} xl={3} className="mb-4">
                        <InfoCards jobs={jobs} />
                    </Col>
                    <Col xs={12} md={8} lg={8} xl={4} className="mb-4">
                        <CalendarCard />
                    </Col>
                    <Col xs={12} md={4} lg={4} xl={2} className="mb-4">
                        <JobManagerCard formType={selectedFormType} selectedJob={selectedJob} />
                    </Col>
                </Row>
                <Row>
                    <Col lg={12} className="stacked">
                        {loading ? (
                            <div>Loading jobs...</div> // Show loading message
                        ) : error ? (
                            <div className="error-message">{error}</div> // Show error message
                        ) : (
                            <JobListCard jobs={jobs} setSelectedFormType={setSelectedFormType} setSelectedJob={setSelectedJob} />
                        )}
                    </Col>
                </Row>
            </main>
            <footer>
                &copy; 2024 Your Company. All rights reserved.
            </footer>
        </Container>
    );
}

export default App;