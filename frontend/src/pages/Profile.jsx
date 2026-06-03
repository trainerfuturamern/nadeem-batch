import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import { useSelector } from 'react-redux'

const Profile = () => {
  const{user} = useSelector((state) => state.authState);

  return (
    <Container>
      <Row>
        <Col>
        {user && (
          <Card >
      <Card.Body>
        <Card.Title>
          {user?.fullName}
        </Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          {user?.email}
        </Card.Subtitle>
     
      </Card.Body>
    </Card>
        )}
          
        </Col>
      </Row>
    </Container>
  )
}

export default Profile