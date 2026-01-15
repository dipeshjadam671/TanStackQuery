import axios from 'axios'
import React, { useEffect, useState } from 'react'

function OldFetch() {
  const [items,setItems] = useState([])
  const fetch_APi = async()=>{
      const response = await axios.get('https://dummyjson.com/users')
      setItems(response.data.users)
    }
  useEffect(()=>{
    fetch_APi()
  },[])
  return ( 
    <div>
      <ul className='m-2'>
        {items.map((item)=>(
          <li key={item.id}>
            {item.firstName} <br />
            {item.id}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default OldFetch