import React from 'react'
import notifi from "../img/notification.svg"
import { Input } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import err from "../img/err.png"
import music from "../img/music.svg"
import icon from '../img/icon.svg'

const Dashboard = () => {
  return (
    <div className='p-6 pr-20 w-full'>
        <div className='flex items-center justify-end gap-8 w-full'>
            <div><img src={notifi} alt="" /></div>
            <div><button className='pl-2 pr-2 rounded-[7px] hover:bg-[#ffbb00] hover:text-[white] cursor-pointer'>Log out</button></div>
        </div>
        <div className='flex w-full justify-between items-center pt-5 pb-5'>
          <div><h1 className='text-[20px]'>Teachers</h1></div>
          <div><button className='p-2 pl-3 pr-3 bg-[#509CDB] text-white rounded-[7px]'>Add Teachers</button></div>
        </div>
        <div className='w-full pb-5'>
          <Input placeholder='Search for a student by name or email' size='large' className='h-[2.5rem] !text-[#8A8A8A] border-0 !bg-[#FCFAFA]' prefix={<SearchOutlined/>}/>
        </div>
        <div>
          <div className='w-full bg-[#FCFAFA] rounded-[7px] p-2 flex items-center justify-center flex-col pb-35 pt-5'>
            <div className='flex items-center w-full text-center flex-col justify-center gap-1'><img src={err} alt="" />
            <h1 className='text-2xl text-[#4F4F4F]'>No Teachers at this time</h1>
            <p className='text-[#4F4F4F] text-[14px]'>Teachers will appear here after they enroll in your school.  </p>
            </div>
          </div>
          <div className='w-50 p-4 pl-6 pr-6 bg-[#152259] flex items-center justify-between text-white rounded-full absolute right-30 bottom-55 shadow'>
            <div className='flex items-center gap-3'><img src={music} alt="" />Support</div>
            <div><img src={icon} alt="" /></div>
          </div>
        </div>
    </div>
  )
}

export default Dashboard