import React, { Component } from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Contacts from "./components/contacts/Contacts";
import AddContact from "./components/contacts/AddContact";
import EditContact from "./components/contacts/EditContacts";
import Header from "./components/layout/Header";
import About from "./components/pages/About";
import NotFound from "./components/pages/NotFound";
import Test from "./components/test/Test";
import { Provider } from "./context";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { useParams } from "react-router-dom";

function RouteWrapper({ Component }) {
  const params = useParams();
  return <Component params={params} />;
}

class App extends Component {
  render() {
    return (
      <Provider>
        <Router>
          <div className="App">
            <Header branding="Contact Manager" />
            <div className="container">
              <Routes>
                <Route path="/" element={<Contacts />} />
                <Route path="/contact/add" element={<AddContact />} />
                <Route
                  path="/contact/edit/:id"
                  element={<RouteWrapper Component={EditContact} />}
                />
                <Route path="/about" element={<About />} />
                <Route path="/about/:id" element={<About />} />
                <Route path="/test" element={<Test />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </div>
        </Router>
      </Provider>
    );
  }
}

export default App;
