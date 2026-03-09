import React, { useState } from 'react';
import './table.css';
import axios from 'axios';
import { Button, Form } from 'react-bootstrap';

const UploadImportFile = ({ImportPopup, setImportPopup}) => {
    const [selectedFile, setSelectedFile] = useState(null);
    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    const handleConfirm = () => {
        const csrfToken = document.cookie.match(/csrftoken=([^;]*)/)?.[1];
        if (selectedFile) {
            const formData = new FormData();
            formData.append('file', selectedFile);
            formData.append('csrfmiddlewaretoken', csrfToken);
            axios.post('call-import-script/', formData)
              .then((response) => {
                console.log('File imported successfully', response.data);
              })
              .catch((error) => {
                console.error('Error importing file', error);
              })
              .finally(() => {
                setImportPopup(false);
                window.location.reload();
              });
          }
        };

    return(
        <div>
            {ImportPopup && (
                <div className='new-event-popup'>
                <p>Note: This will overwrite the current table</p>
                <Form.Control type="file" onChange={handleFileChange}/>
                <Button className='formButton' variant='success' onClick={handleConfirm}>Confirm</Button>
                <Button className='formButton' variant="danger" onClick={() => setImportPopup(false)}>Close</Button>
            </div>
            )}
        </div>
    );
    
}

export default UploadImportFile;