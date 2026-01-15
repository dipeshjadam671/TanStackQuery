import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import { useParams } from 'react-router-dom'

function MainUi() {
  const {id} = useParams()
  const fetch_Main = async()=>{
    const response = await axios.get('https://dummyjson.com/products')
    return response.data.products
  }

  const {data} = useQuery({
    queryKey:['main'],
    queryFn:()=>fetch_Main(id)
  })
  return (
    <div>
      <ul>
        {data.map((value)=>(
          <li key={value.id}>
            {value.category}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default MainUi