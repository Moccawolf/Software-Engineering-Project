import React, {useState} from 'react';
import NavBarConstructor from '../Components/NavBarConstructor'
import "./Notifier.css"
import {Form, Container} from 'react-bootstrap'
import Button from 'react-bootstrap/Button';
import Toast from 'react-bootstrap/Toast';
function Notifier() {
    const [showA,
        setShowA] = useState(true);
    const toggleShowA = () => setShowA(!showA);
    const [newNotification,
        setNewNotification] = useState({title: '', date: '', description: '', link:'', type: ''});
    return (
        <div>
            <NavBarConstructor mode={"notifier"}></NavBarConstructor>
            <Container className='nContainer'>
                <div className='notifier'>
                    <Form className='form'>
                        <Form.Label>Create a notification</Form.Label>
                        <Form.Group>
                            <Form.Text>Notification title</Form.Text>
                            <Form.Control
                                type='TextInput'
                                onChange={(e) => setNewNotification({
                                ...newNotification,
                                title: e.target.value
                            })}></Form.Control>
                            <Form.Text>Notification date</Form.Text>
                            <Form.Control
                                className='popup-date'
                                type="date"
                                placeholder="Date"
                                onChange={(e) => setNewNotification({
                                ...newNotification,
                                date: e.target.value
                            })}/>
                            <Form.Text>Notification message</Form.Text>
                            <Form.Control
                                as="textarea"
                                onChange={(e) => setNewNotification({
                                ...newNotification,
                                description: e.target.value
                            })}></Form.Control>
                                                        <Form.Text>Notification link</Form.Text>
                            <Form.Control
                                type='TextInput'
                                placeholder='https://www.example.com'
                                onChange={(e) => setNewNotification({
                                ...newNotification,
                                link: e.target.value
                            })}></Form.Control>
                            <Form.Text>Notification type</Form.Text>
                            <Form.Select
                                onChange={(e) => setNewNotification({
                                ...newNotification,
                                type: e.target.value
                            })}>
                                <option className='info'>Info</option>
                                <option className='warning'>Warning</option>
                                <option className='critical'>Critical</option>
                            </Form.Select>
                            <Form.Text muted>This will change the color based on the type of notification</Form.Text>
                        </Form.Group>
                        <Button variant="success" className='add-event-button-popup'>Create Notification</Button>
                        <Button variant="danger" className='cancel-button'>Cancel</Button>


                    </Form>
                    
                </div>
                <div className='preview'>
                        
                            <h2>Live Preview</h2>
                            <Button  className='openPreview' onClick={toggleShowA}>Toggle preview</Button>
                            <Toast show={showA} onClose={toggleShowA}>
                                <Toast.Header>
                                    <strong className="me-auto">{newNotification.title}</strong>
                                    <small>{newNotification.date}</small>
                                </Toast.Header>
                                <Toast.Body>{newNotification.description} </Toast.Body>
                                <Toast.Body><a href={newNotification.link}>{newNotification.link}</a></Toast.Body>
                                
                            </Toast>
                            
                        </div>
            </Container>
        </div>
    )
}

export default Notifier