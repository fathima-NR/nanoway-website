import React, { useState } from "react";
import { Accordion, Card, Button, Tab, Nav } from "react-bootstrap";

const SmartServices = () => {
  const [activeTab, setActiveTab] = useState("cctv");

  return (
    <div className="container mt-5">
      <div className="row">
        {/* FAQ Section */}
        <div className="col-md-6">
          <h2 className="mb-4">Frequently Asked Questions</h2>
          <Accordion>
            <Card>
              <Accordion.Toggle as={Card.Header} eventKey="0">
                What are the best features to include in a security system?
              </Accordion.Toggle>
              <Accordion.Collapse eventKey="0">
                <Card.Body>
                  Some key features include remote monitoring, motion sensors,
                  and alarm integration.
                </Card.Body>
              </Accordion.Collapse>
            </Card>

            <Card>
              <Accordion.Toggle as={Card.Header} eventKey="1">
                What is a security system and how does it work?
              </Accordion.Toggle>
              <Accordion.Collapse eventKey="1">
                <Card.Body>
                  A security system is designed to detect and prevent
                  unauthorized access using cameras, alarms, and sensors.
                </Card.Body>
              </Accordion.Collapse>
            </Card>

            <Card>
              <Accordion.Toggle as={Card.Header} eventKey="2">
                What type of financial limit should I set before starting?
              </Accordion.Toggle>
              <Accordion.Collapse eventKey="2">
                <Card.Body>
                  It depends on the size and type of security system needed for
                  your premises.
                </Card.Body>
              </Accordion.Collapse>
            </Card>
          </Accordion>
        </div>

        {/* Smart Services Section */}
        <div className="col-md-6">
          <h2 className="mb-4">We are doing smart services</h2>
          <p>
            Helukat ELV provides a broad portfolio of innovative, high
            professional security solutions for all our clients.
          </p>

          <Tab.Container activeKey={activeTab}>
            <Nav variant="tabs" onSelect={(key) => setActiveTab(key)}>
              <Nav.Item>
                <Nav.Link eventKey="cctv">CCTV Solutions</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="home">Home Automation</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="access">Access Control System</Nav.Link>
              </Nav.Item>
            </Nav>

            <Tab.Content className="mt-3">
              <Tab.Pane eventKey="cctv">
                <p>
                  Our CCTV solution offers standard security cameras that meet
                  industry standards and needs of many organizations. It can
                  also be deployed as tailor-made to meet specific needs of
                  individual organizations and companies.
                </p>
              </Tab.Pane>

              <Tab.Pane eventKey="home">
                <p>
                  Our home automation system provides smart control over
                  lighting, security, and appliances for enhanced convenience
                  and efficiency.
                </p>
              </Tab.Pane>

              <Tab.Pane eventKey="access">
                <p>
                  Our access control systems offer advanced security management
                  through biometric and card-based authentication.
                </p>
              </Tab.Pane>
            </Tab.Content>
          </Tab.Container>
        </div>
      </div>
    </div>
  );
};

export default SmartServices;
