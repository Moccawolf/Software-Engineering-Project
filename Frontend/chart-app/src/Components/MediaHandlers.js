import { useEffect, useContext } from 'react';
import axios from 'axios';
import { AppState } from './States';
const djangoAPI = './api/updates/handle-update'

export const handleLinkChange = (newEvent, setNewEvent, index, value) => {
    const updatedLinks = [...newEvent.links];
    updatedLinks[index] = value;
    setNewEvent({ ...newEvent, links: updatedLinks });
};
  
export const addLinkField = (newEvent, setNewEvent) => {
    setNewEvent({ ...newEvent, links: [...newEvent.links, ''] });
};
  
export const removeLinkField = (newEvent, setNewEvent, index) => {
    const updatedLinks = [...newEvent.links];
    updatedLinks.splice(index, 1);
    setNewEvent({ ...newEvent, links: updatedLinks });
};



export const removeImage = (newEvent, setNewEvent, index) => {
  const updatedImage = [...newEvent.images];
  updatedImage.splice(index, 1);
  setNewEvent({ ...newEvent, images: updatedImage });
};

export const handleEditEvent = async (props, editedEvent) => {
    try {  
      const formData = new FormData();
      console.log(editedEvent)
      formData.append('id', editedEvent.id)
      formData.append('date', editedEvent.date)
      formData.append('description', editedEvent.description)
      formData.append('links', editedEvent.links)
      formData.append('images', editedEvent.images)
      formData.append('videos', editedEvent.videos)
      if (editedEvent.newimages) {
          for (const file of editedEvent.newimages) {
              formData.append('newimages', file);
          }
      }
      if (editedEvent.newvideos) {
          for (const file of editedEvent.newvideos) {
              formData.append('newvideos', file);
          }
      }
      formData.append('_method', 'PUT');
      const csrfToken = document.cookie.match(/csrftoken=([^;]*)/)?.[1];
      formData.append('csrfmiddlewaretoken', csrfToken);
      await axios.post(djangoAPI, formData, {
      });
      const newToast = { id: Date.now(), message: 'Event has been edited!', type: 'warning'};
      props.setToasts([...props.toasts, newToast]);
      props.fetchData();
    } catch (error) {
      console.error('Error editing event: ', error);
    }
    props.changeEditPopupState(false);
};

export const FindAssetById = (ids, assetArray, assetType) => {
  if (!Array.isArray(ids)) {
    return [];
  }

  return ids.map((id) => {
    const foundAsset = assetArray.find((asset) => asset.id === id);
    return foundAsset ? foundAsset[assetType] : null;
  });
};

export const FetchIdData = () =>  {
    const {setLinks, setImages, setVideos} = AppState();
    useEffect(() => {
        const fetchLinkData = async() => {
            try {
                const response = await axios.get('./api/updatelinks');
                setLinks(response.data)
            } catch (error) {
                console.error('Error fetching links data: ', error);
            }
        };fetchLinkData();}, []);      

    useEffect(() => {
        const fetchImageData = async() => {
            try {
                const response = await axios.get('./api/updateimages');
                setImages(response.data)
            } catch (error) {
                console.error('Error fetching images data: ', error);
            }
        };fetchImageData();}, []);      

    useEffect(() => {
        const fetchVideoData = async() => {
            try {
                const response = await axios.get('./api/updatevideos');
                setVideos(response.data)
            } catch (error) {
                console.error('Error fetching videos data: ', error);
            }
        };  fetchVideoData();}, []);              
};