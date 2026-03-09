import React, { createContext, useContext, useState } from 'react';

const StateContext = createContext();

export const StateProvider = ({ children }) => {
  const [links, setLinks] = useState([]);
  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);
  const [eventToEdit, setEventToEdit] = useState(null);
  const [showEditPopup, setShowEditPopup] = useState(false);
  const [errors, setErrors] = useState({
    date: '',
    description: '',
  });
    
  return (
    <StateContext.Provider
      value={{
        links,
        setLinks,
        images,
        setImages,
        videos,
        setVideos,
        eventToEdit,
        setEventToEdit,
        showEditPopup,
        setShowEditPopup,
        errors, 
        setErrors,
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const AppState = () => {
    const context = useContext(StateContext);
    if (!context) {
      throw new Error('AppState must be used within a StateProvider');
    }
    return context;
  };