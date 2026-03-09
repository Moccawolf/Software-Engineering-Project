import React, { useEffect} from 'react';
import './table.css';
import axios from 'axios';
import {useReactTable, flexRender, getCoreRowModel} from '@tanstack/react-table'
import Button from 'react-bootstrap/Button';
import {Image, Carousel} from 'react-bootstrap';
import EditForm from './EditForm';
import { FetchIdData, FindAssetById} from './MediaHandlers';
import { AppState } from './States';
export default function EventTable(props) {
    const { links, images, videos, eventToEdit, setEventToEdit, showEditPopup, setShowEditPopup} = AppState();
    function changeEditPopupState (a){
      if (a=="true"){
        setShowEditPopup(true)
      }
      else{
        setShowEditPopup(false)
      }
    }
    FetchIdData();
/*
This is the Event table file. Contains the main table definitions. Also fetches the delete function from the App.js.
Styles found in table.css
*/
    /** @type import{'@tanstack/react-table}.columnDef<any>'} */
    const handleDeleteEvent = (id) => {
        const csrfToken = document.cookie.match(/csrftoken=([^;]*)/)?.[1];
        axios
            .delete(`./api/updates/${id}/`, {
                headers: {
                    'X-CSRFToken': csrfToken
                }
            })
            .then((res) => {
                props.fetchData();
            })
            .catch((err) => {
                console.error('Error deleting event: ', err);
            })
    };

    const formData = props.events
    const columns = [
        {
            header: 'ID',
            accessorKey: 'id'
        }, {
            header: 'Date',
            accessorKey: 'date'
        }, {
            header: 'Description',
            accessorKey: 'description'
        }, {
            header: 'links',
            accessorKey: 'links',
            cell: ({row}) => {
                const foundLink = FindAssetById(row.original.links, links, "link");
                return (
                    <div>
                    {foundLink.map((link, index) => (
                        <div key={index}>
                            <a href={link} target="_blank" rel="noopener noreferrer">{link}</a>
                        </div>
                    ))}
                </div>
                )
            }
          }  , {
            header: 'Images',
            accessorKey: 'images',
            cell: ({row}) => {
                if (row.original.images) {
                    const foundImages = FindAssetById(row.original.images, images, "image");
                    return (
                        <Carousel controls={foundImages.length > 1} interval={null}>
                          {foundImages.map((image, index) => (
                            <Carousel.Item key={{index}}>
                                <Image
                                    className='tableImage'
                                    src={image}                                   
                                    onClick={() => window.open(image)}
                                />
                            </Carousel.Item>
                          ))}                                             
                        </Carousel>
                      );
                } else {
                        return null;
                }
        }}, {
            header: 'Videos',
            accessorKey: 'videos',
            cell: ({row}) => {
                if (row.original.videos) {
                        const foundVideos = FindAssetById(row.original.videos, videos, "video");    
                    return (
                        <div>
                        {foundVideos.map((video, index) => (
                            <div>{index}
                          <video key={index} src={video} className='tableVideo' controls></video>
                          </div>
                        ))}
                      </div>
                    );
                }   else {
                        return null;
                }
            
        }}, {
            header: 'Edit',
            accessorKey: 'id',
            cell: ({row}) => {
                return (
                    <div>
                        <Button
                            className='event-button'
                            variant='warning'
                            title='Edit Event'
                            onClick={() => {
                            setEventToEdit(row.original);
                            setShowEditPopup(true)
                        }}><img src='edit.png' alt='edit icon' width='20px' height='20px'/></Button>
                        <Button
                            className='event-button'
                            variant='danger'
                            title='Delete Event'
                            onClick={() => handleDeleteEvent(row.original.id)}><img src='delete.png' alt='delete icon' width='20px' height='20px'/></Button>
                    </div>
                )
            }
        }
    ]
    const table = useReactTable({data: props.events, columns, getCoreRowModel: getCoreRowModel()})

    return (
        <div>
            <table cellPadding={'0'} cellSpacing={'0'}>
                <thead>
                    {table
                        .getHeaderGroups()
                        .map(headerGroup => (
                            <tr key={headerGroup.id}>
                                {headerGroup
                                    .headers
                                    .map(header => (
                                        <th key={header.id}>
                                            {flexRender(header.column.columnDef.header, header.getContext())}
                                        </th>
                                    ))}
                            </tr>
                        ))}
                </thead>
                <tbody>
                    {table
                        .getRowModel()
                        .rows
                        .map(row => (
                            <tr key={row.id}>
                                {row
                                    .getVisibleCells()
                                    .map(cell => (
                                        <td key={cell.id}>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </td>
                                    ))}
                            </tr>
                        ))}
                </tbody>
            </table>
            {showEditPopup && (<EditForm
                eventToEdit={eventToEdit}
                changeEditPopupState={changeEditPopupState}
                showEditPopup={showEditPopup}
                setEvent={setEventToEdit}
                setEvents={props.setEvents}
                formData={props.formData}
                toasts={props.toasts}
                setToasts={props.setToasts}
                fetchData={props.fetchData}/>)}
                
        </div>
    )
};