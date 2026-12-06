import React, {useEffect, useState} from 'react'
import './NewCollection.css'
import Item from '../Item/Item'

const NewCollection = () => {

const [new_collection, setNew_collection] = useState([]);


useEffect(() =>{
    const API_URL = import.meta.env?.VITE_API_URL || process.env.REACT_APP_API_URL || 'https://my-app-backend-lime.vercel.app/';

    fetch(`${API_URL}/newcollection`)
    .then(response => response.json())
    .then(data => setNew_collection(data))
},[]);

  return (
    <div className='new-collection'>
        <h1>NEW COLLECTIONS</h1>
        <hr />
        <div className="collection">
            {new_collection.map((item,i) => {
                return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
            })}

        </div>
    </div>
  )
}

export default NewCollection
