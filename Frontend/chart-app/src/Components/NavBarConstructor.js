import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Nav from 'react-bootstrap/Nav';
import 'bootstrap/dist/css/bootstrap.min.css';
import './navbar.css'
import * as React from 'react';
import DownloadExportFile from './DownloadExportFile';
import UploadImportFile from './UploadImportFile';
import EventForm from './EventForm';
function NavBarConstructor(props){
  
    const [ImportPopup, setImportPopup] = React.useState(false);
    const [showPopup, addEventPopup] = React.useState(false);
    function changePopupState (a){
      if (a==="true"){
        addEventPopup(true)
      }
      else{
        addEventPopup(false)
      }

    }
    if (props.mode === "table"){
    return(
    <div>
    <Navbar data-bs-theme="light" className='navBar'>
        <Container>
          <Navbar.Brand>Event Flow Chart</Navbar.Brand>
            <Nav data-bs-theme="light">
                <NavDropdown title="Edit Table">
                <NavDropdown.Item onClick={()=>addEventPopup(true)}>New Event</NavDropdown.Item>
                <NavDropdown.Item onClick={()=>props.fetchData()}>Reload Table</NavDropdown.Item>
                <NavDropdown.Item onClick={DownloadExportFile}>Export CSV</NavDropdown.Item>
                <NavDropdown.Item onClick={()=>setImportPopup(true)}>Import CSV</NavDropdown.Item>
                <NavDropdown.Item href='/notifier'>Notifier</NavDropdown.Item>
            </NavDropdown>
            </Nav>
        </Container>

      </Navbar>
      {ImportPopup &&(
        <UploadImportFile
          ImportPopup={ImportPopup}
          setImportPopup={setImportPopup}
        />
      )}
      {showPopup && (
        <EventForm
          fetchData={props.fetchData}
          showPopup={showPopup}
          changePopupState={changePopupState}
          toasts={props.toasts}
          setToasts={props.setToasts}
        />
      )}
      </div>
    );
  }
  else if (props.mode === "notifier"){
    return(
      <Navbar data-bs-theme="light" className='navBar'>
        <Container>
          <Navbar.Brand>Event Flow Chart: Notifier</Navbar.Brand>
          <Nav data-bs-theme="light">
          <Nav.Link href="/">Home</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
  )}
  else {
    console.error('Wrong mode',props.mode)
  }
}
export default NavBarConstructor;