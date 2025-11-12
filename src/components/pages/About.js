import React from "react";
import { useParams } from "react-router-dom";

const About = () => {
  const { id } = useParams();
  return (
    <div>
      <h1 className="display-4">About Contact Manager</h1>
      <h1 className="display-4">{id}</h1>
      <p className="lead">Simple App to manage Contacts</p>
      <p className="text-secondary">Version 1.0.0</p>
    </div>
  );
};
export default About;
