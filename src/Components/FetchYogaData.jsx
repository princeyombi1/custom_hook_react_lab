import React from 'react'
import useFetch from './UseFetch';
import './FetchData.css'

export default function FetchYogaData() {
    const url = "https://api.npoint.io/4459a9a10e43812e1152";
    const [data] = useFetch(url);
    console.log(data);
    
  return (
    <>
        <ul className='list_data_main'>
            <h1 className='usefetch_heading'>Use Fetch Custom Hook</h1>
            {
            data && data.map((e, index)=>(
                <li key={index} className='list_data'>
                <h3>{e.name}</h3>
                <p><strong>Importance: </strong>{e.beneficts}</p>
                <p><strong>Duration: </strong>{e.time_duration}</p>
                </li>
            ))
            }
        </ul>
    </>
  )
}
