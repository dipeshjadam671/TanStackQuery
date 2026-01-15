import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
function NewFetch() {
  const [page,setPage] = useState(1)
  const fetch_Api = async(page)=>{
    const limit = 5
    const skip = (page-1)*limit
    const response = await axios.get(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`)
    return response.data.products
  }

  const deletePost = async(id)=>{
    const response = await axios.delete(`https://dummyjson.com/products/${id}`)
    return response.data
  }

  const updatePost = async(id)=>{
    const response = await axios.patch(`https://dummyjson.com/products/${id}`,{title:'i have updated'})
    return response.data
  }

 const queryClient = useQueryClient()

const {data,isLoading,isError} = useQuery({
  queryKey:['users',page],
  queryFn:()=>fetch_Api(page),
  placeholderData:keepPreviousData
})


const deleteMutation = useMutation({
  mutationFn:(id)=>deletePost(id),
  onSuccess:(data,id)=>{
    console.log(data,id)
    queryClient.setQueryData(['users',page],(items)=>{
      return items.filter((value)=>value.id !== id)
    })
  }
})

const updateMutaion = useMutation({
  mutationFn:(id)=>updatePost(id),
  onSuccess:(data,id)=>{
    console.log(data,id)
    queryClient.setQueryData(['users',page],(items)=>{
      return items.map((item)=>item.id === id ? {...data,item}:item)
    })
  }
})

if(isLoading) return <p>Loading....</p>
if(isError) return <p>Error...</p>
  return (
    <div>
      <ul>
        {data.map((item)=>(
          <li key={item.id}>
            <NavLink to={`/ui/${item.id}`}>
              {item.title} <br />
            {item.id}
            </NavLink>
            <button onClick={()=>deleteMutation.mutate(item.id)}>Delete</button>
            <button onClick={()=>updateMutaion.mutate(item.id)}>Update</button>
          </li>
        ))}
        <div className='flex justify-center items-center gap-2 font-bold'>
          <button onClick={()=>setPage((prev)=>prev-1)}
          disabled={page === 1 ? true : false}>Previous</button>
        {page}
        <button onClick={()=>setPage((prev)=>page+1)}>Next</button>
        </div>
      </ul>
    </div>
  )
}

export default NewFetch