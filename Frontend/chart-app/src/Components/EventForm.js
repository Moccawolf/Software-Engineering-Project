import React, { useState, useRef } from 'react';
import axios from 'axios';
import './table.css'
import { Form, Button } from 'react-bootstrap';
import { handleLinkChange, addLinkField, removeLinkField } from './MediaHandlers';
/*
This is the javascript file for the new event button. Fetches some fucntions from App.js to use here.
Styles can be found in table.css. 
*/

const EventForm = (props) => {
    const formData = new FormData();
    const djangoAPI = './api/updates/handle-update'
    const [newEvent, setNewEvent] = useState({
        date: '', 
        links: [], 
        description: '', 
        images: null, 
        videos: null 
       });
    const [errors, setErrors] = useState({
        date: '',
        description: '',
      });       
    if (!props.showPopup) {
        return null;
    }

    const handleAddEvent = async () => {
        const newErrors = {
            date: newEvent.date.trim() === '' ? 'Date cannot be empty' : '',
            description: newEvent.description.trim() === '' ? 'Description cannot be empty' : '',
          };
          
          setErrors(newErrors);
      
          if (Object.values(newErrors).some((error) => error !== '')) {
              return; 
          }
      
        const csrfToken = document.cookie.match(/csrftoken=([^;]*)/)?.[1];
        for (var key in newEvent){
          if (newEvent[key]==null){
          }
          else{
            if (key === 'images' || key === 'videos') {
                for (const file of newEvent[key]) {
                    formData.append(key, file);
                }
            } else {
                formData.append(key, newEvent[key]);
            }
          }
        }
        try {
            formData.append('csrfmiddlewaretoken', csrfToken);
            await axios.post(djangoAPI, formData);
            const newToast = { id: Date.now(), message: 'New event has been added!', type: 'success'};
            props.setToasts([...props.toasts, newToast]);
        } catch (error) {
          console.error('Error adding event: ', error);
        }
        props.changePopupState(false);
        props.fetchData();
    };

    return (
        <div>
        {props.showPopup && (
            <div className='new-event-popup'>
                <h2>Create a new event</h2>
                <Form.Control className='popup-date'
                    type="date"
                    placeholder="Date"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                    style={{ borderColor: errors.date ? 'red' : '' }}
                    />
                    <Form.Text className="text-danger">{errors.date}</Form.Text>

                {newEvent.links.map((link, index) => (
                    <div key={index} className='d-flex align-items-center'>
                    <Form.Control className='popup-link'
                        type="url"
                        pattern='https://.+'
                        required title='Requires https://'
                        placeholder="Link"
                        value={link}
                        onChange={(e) => handleLinkChange(newEvent, setNewEvent, index, e.target.value)}
                    />
                    <Button 
                        variant='danger' 
                        title='Delete link'
                        onClick={() => removeLinkField(newEvent, setNewEvent, index)}>
                        <img src='delete.png' alt='delete icon' width='20px' height='20px'/>
                    </Button>
                    </div>
                ))}
                <Button onClick={() => addLinkField(newEvent, setNewEvent)}>Add Link</Button>

                <Form.Control as="textarea" className='popup-description'
                    type="text"
                    placeholder="Description"
                    value={newEvent.description}
                    onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}     
                    style={{ borderColor: errors.description ? 'red' : '' }}
                    />
                    <Form.Text className="text-danger">{errors.description}</Form.Text>

                <div className='popup-image'>
                    <Form.Label>Choose image files: </Form.Label>
                    <Form.Control                   
                        type="file"
                        placeholder="Images"
                        multiple
                        accept="image/*"
                        onChange={(e) => setNewEvent({ ...newEvent, images: e.target.files })}
                    />
                </div>             
                <div className='popup-video'>
                    <Form.Label>Choose video files: </Form.Label>
                    <Form.Control
                        type="file"
                        placeholder="Videos"
                        multiple
                        accept="video/*"
                        onChange={(e) => setNewEvent({ ...newEvent, videos: e.target.files })}
                    />
                </div>
                <Button variant="success" className='add-event-button-popup' onClick={handleAddEvent}>Create Event</Button>
                <Button variant="danger"className='cancel-button' onClick={() => props.changePopupState(false)}>Cancel</Button>
            </div>
        )}
    </div>
  );
};

export default EventForm;