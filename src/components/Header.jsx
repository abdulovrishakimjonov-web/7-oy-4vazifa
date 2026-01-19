import React from 'react'
import logoimg from "../img/logo.png"
import dashboard from "../img/home-2.svg"
import icon from "../img/icon.svg"
import { NavLink } from 'react-router-dom'
import teacher from "../img/teacher.svg"
import bank from '../img/bank.svg'

const Header = () => {
  return (
    <div className='w-[300px] bg-[#152259] text-[white] h-[100vh]'>
        <div className='w-full flex flex-col gap-2'>
            <div className='w-full flex items-center justify-center flex-col pt-10 pb-5'>
                <img src={logoimg} alt="" />
                <h1 className='pt-5 pb-5'>Udemy Inter. school</h1>
            </div>
            <hr />
            <div className='p-5 pr-7 pl-7 flex flex-col gap-3'>
                <NavLink to={"/dashboard"} className={({isActive}) => isActive ? "flex w-60 p-2.5 pl-3 pr-3 justify-between rounded-[5px] bg-[#509CDB]" : "flex w-60 p-2.5 pl-3 pr-3 justify-between rounded-[5px]"}><div className='flex gap-2'><img src={dashboard} alt="" /> Dashboard</div><img src={icon} alt="" /></NavLink>
                <NavLink to={"/teachers"} className={({isActive}) => isActive ? "flex w-60 p-2.5 pl-3 pr-3 justify-between rounded-[5px] bg-[#509CDB]" : "flex w-60 p-2.5 pl-3 pr-3 justify-between rounded-[5px]"}><div className='flex gap-2'><img src={dashboard} alt="" /> Teachers</div><img src={icon} alt="" /></NavLink>
                <NavLink to={"/billing"} className={({isActive}) => isActive ? "flex w-60 p-2.5 pl-3 pr-3 justify-between rounded-[5px] bg-[#509CDB]" : "flex w-60 p-2.5 pl-3 pr-3 justify-between rounded-[5px]"}><div className='flex gap-2'><img src={teacher} alt="" /> Billing</div><img src={icon} alt="" /></NavLink>
                <NavLink to={"/students"} className={({isActive}) => isActive ? "flex w-60 p-2.5 pl-3 pr-3 justify-between rounded-[5px] bg-[#509CDB]" : "flex w-60 p-2.5 pl-3 pr-3 justify-between rounded-[5px]"}><div className='flex gap-2'><img src={bank} alt="" /> Students</div><img src={icon} alt="" /></NavLink>
                <NavLink to={"/settings"} className={({isActive}) => isActive ? "flex w-60 p-2.5 pl-3 pr-3 justify-between rounded-[5px] bg-[#509CDB]" : "flex w-60 p-2.5 pl-3 pr-3 justify-between rounded-[5px]"}><div className='flex gap-2'><img src={dashboard} alt="" /> Settings and profile</div><img src={icon} alt="" /></NavLink>
                <NavLink to={"/exams"} className={({isActive}) => isActive ? "flex w-60 p-2.5 pl-3 pr-3 justify-between rounded-[5px] bg-[#509CDB]" : "flex w-60 p-2.5 pl-3 pr-3 justify-between rounded-[5px]"}><div className='flex gap-2'><img src={dashboard} alt="" /> Exams</div><img src={icon} alt="" /></NavLink>
            </div>
            <div className='p-5 pr-7 pl-7'>
                <NavLink to={"/features"} className={({isActive}) => isActive ? "flex w-60 p-2.5 pl-3 pr-3 justify-between rounded-[5px] bg-[#509CDB]" : "flex w-60 p-2.5 pl-3 pr-3 justify-between rounded-[5px]"}><div className='flex gap-2'><img src={bank} alt="" /> Exams</div><img src={icon} alt="" /></NavLink>
            </div>
        </div>
    </div>
  )
}

export default Header