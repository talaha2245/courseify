import React from 'react'
import { useAtom } from 'jotai'
import { IsadminAtom , urlAtom } from '../atoms/auth.atom'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'


const RenderCourse = ({props}) => {
    const navigate = useNavigate()
    const [admin,_] = useAtom(IsadminAtom)
    const [urls , temp1] = useAtom(urlAtom)
    const handelBuynow = async (id)=>{
        // /users/courses/:courseId
        const response = await axios({
            url: urls + "/users/courses/" + id,
            method :"POST",
            withCredentials:true
        })
        if(response.data.msg == "sucessfully purchased course"){
            console.log("sucess")
            navigate("/dashboard")
        }
        alert(response.data.msg)
    }
  return (
    <div className='bg-gray-200 border-2 rounded-2xl p-7 max-w-[50vh] flex flex-col items-center shadow-2xl'>
        <h1 className='font-extrabold shadow-2xs text-xl '> {props.title}</h1>
        <h2 className='mt-5 font-semibold shadow-2xs text-red-400'> {props.description}</h2>
        <img src={props.imageLink} alt="image not loading " className=' h-40 object-contain p-2 object-center rounded-2xl mt-5' />
        <div className='ml-auto mr-6 mt-5 flex gap-2'>
            <h2 className='text-lg font-bold'> Price : </h2>
            <div className='flex gap-1'>
                <p className='text-gray-600 line-through text-lg font-bold'>{props.price + 500}</p>
            <p className='text-lg font-bold'>{props.price}</p>
            </div>
        </div>
        {!admin && <button className='bg-green-400 p-3 rounded-xl mt-4 hover:bg-green-600 w-full'
        onClick={(e)=>{
            console.log(props._id)
            handelBuynow(props._id)
            console.log(e.target)
        }}
        >Buynow </button>}
    </div>
  )
}

export default RenderCourse