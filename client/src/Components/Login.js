import logo from "../Images/logo-t.png";
import { Link } from "react-router-dom";
import "../App.css";
import React from "react";
import {
  Container,
  Row,
  Col,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
} from "reactstrap";

const Login = () => {
  return (
    <div>
      <Container className="mt-5">
        <Form>
          {/* Row 1: Logo */}
          <Row className="justify-content-center mb-4">
            <Col md={6} className="text-center">
              <img
                src={logo} // Replace with your actual logo path
                alt="Logo"
                style={{ maxWidth: "150px", height: "auto" }}
              />
            </Col>
          </Row>

          {/* Row 2: Email Input */}
          <Row className="justify-content-center mb-3">
            <Col md={6}>
              <FormGroup>
                <Label for="email">Email</Label>
                <Input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Enter your email"
                />
              </FormGroup>
            </Col>
          </Row>

          {/* Row 3: Password Input and Login Button */}
          <Row className="justify-content-center">
            <Col md={6}>
              <FormGroup>
                <Label for="password">Password</Label>
                <Input
                  type="password"
                  name="password"
                  id="password"
                  placeholder="Enter your password"
                />
              </FormGroup>
              <Button color="primary" block>
                Login
              </Button>
              {/* Link to Register */}
              <p className="smalltext mt-3 text-center">
                No Account? <Link to="/register">Sign Up now.</Link>
              </p>
            </Col>
          </Row>
        </Form>
      </Container>
    </div>
  );
};

export default Login;
