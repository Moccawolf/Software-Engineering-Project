import React, {useState, useEffect} from 'react';
import axios from 'axios';
import {Toast} from 'react-bootstrap';
import EventTable from './Components/EventTable';
import './App.css';
import NavBarConstructor from './Components/NavBarConstructor';
import { StateProvider } from './Components/States';
import { FetchIdData } from './Components/MediaHandlers';
function App() {

    const djangoAPI = './api/updates/'
    const [events,
        setEvents] = useState([]);
    

    const [toasts,
        setToasts] = useState([]);
    const [ImportPopup,
        setImportPopup] = useState(false);
    //Gets the data from django.
    const fetchData = async() => {
        try {
            const response = await axios.get(djangoAPI);
            response
                .data
                .sort((a, b) => new Date(b.date) - new Date(a.date));
            setEvents(response.data);
        } catch (error) {
            console.error('Error fetching data: ', error);
        }
    };
    useEffect(() => {
        fetchData();
    }, []);

    return (
        <StateProvider>
        <div className='mainPage'>
            <NavBarConstructor
                mode={"table"}
                setImportPopup={setImportPopup}
                toasts={toasts}
                setToasts={setToasts}
                fetchData={fetchData}/>
            <EventTable
                toasts={toasts}
                setToasts={setToasts}
                fetchData={fetchData}
                setEvents={setEvents}
                events={events}/>
            <div
                style={{
                position: 'fixed',
                top: 20,
                left: 20
            }}>
                {toasts.map((toast) => (
                    <Toast
                        key={toast.id}
                        show={true}
                        onClose={() => setToasts(toasts.filter((t) => t.id !== toast.id))}
                        delay={3000}
                        autohide
                        bg={toast.type === 'danger'
                        ? 'danger'
                        : toast.type === 'success'
                            ? 'success'
                            : 'warning'}
                        style={{
                        marginBottom: '10px'
                    }}>
                        <Toast.Header>
                            <strong className='me-auto'>Event Notification</strong>
                        </Toast.Header>
                        <Toast.Body>{toast.message}</Toast.Body>
                    </Toast>
                ))}
            </div>
        </div>
        </StateProvider>
    );
};

export default App;