import { React, forwardRef } from 'react';
import { Card, Button, Col, Row } from 'react-bootstrap';
import '../css/ProfileCard.css';

const ProfileCard = forwardRef((props, ref) => {
    const user = {
        name: 'Nicholas Eriser',
        jobTitle: 'Software Engineer',
        email: 'NicholasEriser@gmail.com',
        profilePicture: 'https://via.placeholder.com/100'
    };

    return (
        <Card className="profile-card shadow-sm border-0 rounded" ref={ref}>
            <Card.Header className="text-center font-weight-bold">Profile</Card.Header>
            <Card.Body>
                <Row className="align-items-center">
                    <Col xs={4} className="text-center">
                        <Card.Img src={user.profilePicture} className="profile-picture" />
                    </Col>
                    <Col xs={8}>
                        <Card.Title>{user.name}</Card.Title>
                        <Card.Subtitle className="text-muted mb-2">{user.jobTitle}</Card.Subtitle>
                        <Card.Text>
                            <span className="mb-1">Email: {user.email}</span>
                        </Card.Text>
                        <Button variant="primary" size="sm">Contact</Button>
                    </Col>
                </Row>
            </Card.Body>
        </Card>
    );
});

export default ProfileCard;