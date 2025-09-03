import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { FaUserCircle } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLayoutContext } from "../context/LayoutContext";

function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useLayoutContext();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !password) return;

    login(name, password);
    navigate("/"); // هدایت به Home
  };

  return (
    <Container fluid className="loginpage d-flex align-items-center justify-content-center vh-100">
      <Row className="w-100 justify-content-center">
        <Col xs={11} sm={8} md={6} lg={4}>
          <div className="p-4 glass text-white">
            <FaUserCircle className='like' style={{color:'#079238',fontSize:'100px',marginRight:'auto',display:'block',marginLeft:'auto' }} />
            <Form onSubmit={handleSubmit}>
              <Form.Group controlId="name" className="mb-3">
                <Form.Label className="a">Name</Form.Label>
                <Form.Control 
                  type="text" 
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Form.Group>
              <Form.Group controlId="password" className="mb-3">
                <Form.Label className="a">Password</Form.Label>
                <Form.Control 
                  type="password" 
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Form.Group>
              <Button variant="success" type="submit" className="w-100 mb-2">
                Login
              </Button>
            </Form>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Login;