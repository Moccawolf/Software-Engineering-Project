import React, { useState } from 'react';
import './table.css';
import { Button, Col, Form, Row, button } from 'react-bootstrap';
import { FindAssetById, handleLinkChange, removeLinkField, addLinkField, removeImage, handleEditEvent} from './MediaHandlers';
import { AppState } from './States';
import axios from 'axios';
/*
  This is the javascript file for the edit button. Most of the main functions are in App.js, but the overall window is defined here.
  Styles also in table.css. 
*/

const EditForm = (props) => {
  //Edits a item on django based on id.
  const { links, images, newimages, videos, newvideos, eventToEdit} = AppState();

  return (
    <div>
    {props.showEditPopup && (
        <div className='new-event-popup'>
            <h2>Edit Event #{props.eventToEdit.id}</h2>
            <Form.Control className='popup-date'
                type="date"
                placeholder="Date"
                value={props.eventToEdit.date}
                onChange={(e) => props.setEvent({ ...props.eventToEdit, date: e.target.value })}
            />

            {FindAssetById(props.eventToEdit.links, links, 'link').map((link, index) => (
                <div key={index} className='d-flex align-items-center'>
                <Form.Control className='popup-link'
                    type="url"
                    pattern='https://.+'
                    required title='Requires https://'
                    placeholder="Link"
                    value={link}
                    onChange={(e) => handleLinkChange(props.eventToEdit, props.setEvent, index, e.target.value)}
                />
                <Button 
                    variant='danger' 
                    title='Delete link'
                    onClick={() => removeLinkField(props.eventToEdit, props.setEvent, index)}>
                    <img src='delete.png' alt='delete icon' width='20px' height='20px'/>
                </Button>
                </div>
              ))}
              <Button onClick={() => addLinkField(props.eventToEdit, props.setEvent)}>Add Link</Button>         

            <Form.Control
              as="textarea"
              className='popup-description'
              type="text"
              placeholder="Description"
              value={props.eventToEdit.description}
              onChange={(e) => props.setEvent({ ...props.eventToEdit, description: e.target.value })}
            />

            <div className='popup-image'>
                <label>Choose Image files: </label>
                <Form.Control                   
                    type="file"
                    placeholder="Images"
                    accept="image/*"
                    onChange={(e) => {props.setEvent({ ...props.eventToEdit, newimages: e.target.files });
                    }}
                />
                <Form.Group as={Row}>
                  <Form.Label column>Current Files:</Form.Label>
                  <Col sm="10">
                  {props.eventToEdit.images && 
                    FindAssetById(props.eventToEdit.images, images, 'image').map((image, index)=>(
                      <div key={index} className='d-flex align-items-center'>
                      <Form.Control 
                        key={index}
                        disabled 
                        readOnly 
                        defaultValue={image}
                      />
                      <Button 
                        variant='danger' 
                        title='Delete link'
                        onClick={() => removeImage(props.eventToEdit, props.setEvent, index)}>
                        <img src='delete.png' alt='delete icon' width='20px' height='20px'/>
                      </Button></div>))} 
                  </Col>
                </Form.Group>
            </div>

            <div className='popup-video'>
                <label>Choose Video File: </label>
                <Form.Control
                    type="file"
                    placeholder="Video"
                    multiple
                    accept="video/*"
                    onChange={(e) => props.setEvent({ ...props.eventToEdit, newvideos: e.target.files })}
                />
                <Form.Group as={Row}>
                <Form.Label column>Current Files:</Form.Label>
                <Col sm="10">
                {props.eventToEdit.videos && 
                  FindAssetById(props.eventToEdit.videos, videos, 'video').map((video, index)=>(
                    <Form.Control 
                      key={index}
                      disabled 
                      readOnly 
                      defaultValue={video}
                    />))} 
                </Col>
                </Form.Group>
            </div>
      <Button variant='success' className="add-event-button-popup" onClick={() => handleEditEvent(props, props.eventToEdit)}>Save Changes</Button>
      <Button variant='danger' className="cancel-button" onClick={() => props.changeEditPopupState(false)}>Close</Button>
    </div>
  )}
  </div> 
  )}

export default EditForm;