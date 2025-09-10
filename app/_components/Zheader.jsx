'use client'
import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";

// import Image from 'next/image'
// import logo from '@/public/Untitled design.png'

function Header() {
  const [selected, setSelected] = useState("");
  const [open, setOpen] = useState(false);
  const [open1, setOpen1] = useState(false);


  return (
   

<nav className="relative  border-teal bg-gradient-to-b from-purple to-niga shadow-sm shadow-second dark:border-gray-700">
  
          {/* search (open) */}
          <div  className={` h-full w-full bg-niga bg-opacity-60 backdrop-blur-[2px]  z-50 flex justify-center items-center  ${ 
                  open ? " fixed  translate-y-0 transition-all duration-1000 " : "   fixed -translate-y-full  transition-all duration-1000 "
                } `}>
            <div className="w-10/12 h-5/6 flex flex-col items-center justify-center gap-10">
              {/* close the search */}
              <div onClick={() => setOpen(!open)} className="flex flex-col group hover:scale-105 transition-all duration-700 justify-center items-center cursor-pointer ">
                <a  className="font-bold text-white text-7xl group-hover:rotate-180 transition-all duration-1000"> × </a>
                <span className="font-bold text-white text-xl">
                  اغلاق البحث
                </span>
              </div>     
              {/* input */}
              <form className='flex flex-row-reverse w-full' autoComplete="off">
                <input 
                  className="bg-white pr-3 text-end outline-none w-full h-12 text-back font-medium rounded-r-md border-2 transition-colors duration-100 border-solid focus:border-purple border-white"
                  name="s"
                  placeholder=".. ابحث عن الي بدك ياه"
                  type="text"                 
                />         

                <button type="submit" className="rounded-l-md group  cursor-pointer bg-purple bg-opacity-90 bg-transparent p-3 font-medium uppercase leading-normal text-white transition duration-150 ease-in-out hover:bg-purple hover:bg-opacity-70" >
                  <FaSearch className=" w-5 h-5 text-white group-hover:rotate-90 transition-all duration-500"/>
                </button>
              </form>
              {/* results */}
              <div className="h-full w-full flex flex-col  items-end">
                <h5 className="w-full text-end font-bold text-white border-b-[1px] border-purple pb-4 text-lg">نتائج البحث عن : المكتوب في السيرش </h5>
                <div className='grid grid-cols-6  gap-x-2 pt-4 gap-y-3 h-full w-full'>
                  <a className='bg-purple w-full h-[300px] rounded-md cursor-pointer hover:bg-opacity-75 transition-all duration-150 flex justify-end items-start p-2 text-'>نتيجة بحث </a>         
                  <a className='bg-purple w-full h-[300px] rounded-md cursor-pointer hover:bg-opacity-75 transition-all duration-150 flex justify-end items-start p-2 text-'>نتيجة بحث </a>         
                  <a className='bg-purple w-full h-[300px] rounded-md cursor-pointer hover:bg-opacity-75 transition-all duration-150 flex justify-end items-start p-2 text-'>نتيجة بحث </a>         
                  <a className='bg-purple w-full h-[300px] rounded-md cursor-pointer hover:bg-opacity-75 transition-all duration-150 flex justify-end items-start p-2 text-'>نتيجة بحث </a>         
                  <a className='bg-purple w-full h-[300px] rounded-md cursor-pointer hover:bg-opacity-75 transition-all duration-150 flex justify-end items-start p-2 text-'>نتيجة بحث </a>         
                  <a className='bg-purple w-full h-[300px] rounded-md cursor-pointer hover:bg-opacity-75 transition-all duration-150 flex justify-end items-start p-2 text-'>نتيجة بحث </a>         
                </div>
              </div>
            </div>  
          </div>

  <div className="max-w-screen-xl flex lap:flex-row po:flex-row-reverse items-center justify-between po:py-2 lap:py-0  px-2">
    {/* side menu */}
   <div className='lap:hidden mr-3' >
    <input type="checkbox" onClick={() => setOpen1(!open1)} id="checkbox" />
      <label htmlFor="checkbox" className="toggle ml-2" >
          <div className="bars" id="bar1"></div>
          <div className="bars" id="bar2"></div>
          <div className="bars" id="bar3"></div>
      </label>

      <div         className={` mt-4 p-4 w-full flex gap-4 bg-gradient-to-b from-purple to-back h-auto z-50 flex-col left-0   ${ 
          open1 ? " absolute  " : " hidden  "
        } `}>


     
        <a href="/" className="pb-1 font-medium text-xl text-white border-b-2 border-gae hover:text-gae rounded md:hover:bg-transparent md:border-0 md:hover:text-blue-700 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">Sportawy </a>
        <a href="/" className="pb-1 font-medium text-xl text-white border-b-2 border-gae hover:text-gae  rounded  " aria-current="page">الرئيسية</a>
        <a href="/" className="pb-1 font-medium text-xl text-white border-b-2 border-gae hover:text-gae  rounded  " aria-current="page"> من نحن</a>
        <a href="/" className="pb-1 font-medium text-xl text-white border-b-2 border-gae hover:text-gae  rounded  " aria-current="page">سياسة الخصوصية</a>

        


        <div className='flex gap-2'>
        <a
        href="https://www.facebook.com/profile.php?id=61566978459088"
        type="button"
        className="rounded-md bg-niga bg-opacity-45 bg-transparent p-3 font-medium uppercase leading-normal transition duration-300 ease-in-out  focus:outline-none focus:ring-0 text-white hover:bg-second"
        data-twe-ripple-init>
        <span className="[&>svg]:h-5 [&>svg]:w-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 320 512">
            <path
              d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
          </svg>
        </span>
      </a>

      <a
        href="https://x.com/sportawylive"
        type="button"
        className="rounded-md bg-niga bg-opacity-45 p-3 font-medium uppercase leading-normal transition duration-150 ease-in-out hover:bg-second focus:outline-none focus:ring-0 text-white dark:hover:bg-secondary-900"
        data-twe-ripple-init>
        <span className="mx-auto [&>svg]:h-5 [&>svg]:w-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 512 512">
            <path
              d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
          </svg>
        </span>
      </a>

     

      <a
        href="https://t.me/sportawylive"
        type="button"
        className="rounded-md bg-niga bg-opacity-45 bg-transparent p-3 font-medium uppercase leading-normal text-white transition duration-150 ease-in-out hover:bg-second focus:outline-none focus:ring-0 dark:text-white dark:hover:bg-secondary-900"
        data-twe-ripple-init>
        <span className="mx-auto [&>svg]:h-5 [&>svg]:w-5">
        <svg xmlns="http://www.w3.org/2000/svg" 
        x="0px" y="0px" width="100" height="100"
        fill="currentColor" 
        viewBox="0 0 50 50">
        <path d="M46.137,6.552c-0.75-0.636-1.928-0.727-3.146-0.238l-0.002,0C41.708,6.828,6.728,21.832,5.304,22.445	c-0.259,0.09-2.521,0.934-2.288,2.814c0.208,1.695,2.026,2.397,2.248,2.478l8.893,3.045c0.59,1.964,2.765,9.21,3.246,10.758	c0.3,0.965,0.789,2.233,1.646,2.494c0.752,0.29,1.5,0.025,1.984-0.355l5.437-5.043l8.777,6.845l0.209,0.125	c0.596,0.264,1.167,0.396,1.712,0.396c0.421,0,0.825-0.079,1.211-0.237c1.315-0.54,1.841-1.793,1.896-1.935l6.556-34.077	C47.231,7.933,46.675,7.007,46.137,6.552z M22,32l-3,8l-3-10l23-17L22,32z"></path>
        </svg>
        </span>
      </a>
        </div>

      


     </div>
   </div>


        {/*left side*/}
        <div className='flex '>
        <div className=" mb-  pc:ml-32 md:ml-20 ml-12 po:hidden lap:flex justify-center  space-x-2">

      <a
        href="https://www.facebook.com/profile.php?id=61566978459088"
        type="button"
        className="rounded-md bg-niga bg-opacity-45 bg-transparent p-3 font-medium uppercase leading-normal transition duration-300 ease-in-out  po:hidden md:block text-white hover:bg-second"
        data-twe-ripple-init>
        <span className="[&>svg]:h-5 [&>svg]:w-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 320 512">
            <path
              d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
          </svg>
        </span>
      </a>

      <a
        href="https://x.com/sportawylive"
        type="button"
        className="rounded-md bg-niga bg-opacity-45 p-3 font-medium uppercase leading-normal transition duration-150 ease-in-out hover:bg-second po:hidden md:block text-white dark:hover:bg-secondary-900"
        data-twe-ripple-init>
        <span className="mx-auto [&>svg]:h-5 [&>svg]:w-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 512 512">
            <path
              d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
          </svg>
        </span>
      </a>

     

      <a
        href="https://t.me/sportawylive"
        type="button"
        className="rounded-md bg-niga bg-opacity-45 bg-transparent p-3 font-medium uppercase leading-normal text-white transition duration-150 ease-in-out hover:bg-second po:hidden md:block"
        data-twe-ripple-init>
        <span className="mx-auto [&>svg]:h-5 [&>svg]:w-5">
        <svg xmlns="http://www.w3.org/2000/svg" 
        x="0px" y="0px" width="100" height="100"
        fill="currentColor" 
        viewBox="0 0 50 50">
        <path d="M46.137,6.552c-0.75-0.636-1.928-0.727-3.146-0.238l-0.002,0C41.708,6.828,6.728,21.832,5.304,22.445	c-0.259,0.09-2.521,0.934-2.288,2.814c0.208,1.695,2.026,2.397,2.248,2.478l8.893,3.045c0.59,1.964,2.765,9.21,3.246,10.758	c0.3,0.965,0.789,2.233,1.646,2.494c0.752,0.29,1.5,0.025,1.984-0.355l5.437-5.043l8.777,6.845l0.209,0.125	c0.596,0.264,1.167,0.396,1.712,0.396c0.421,0,0.825-0.079,1.211-0.237c1.315-0.54,1.841-1.793,1.896-1.935l6.556-34.077	C47.231,7.933,46.675,7.007,46.137,6.552z M22,32l-3,8l-3-10l23-17L22,32z"></path>
        </svg>
        </span>
      </a>
      {/* search */}
      <a  onClick={() => setOpen(!open)} id="search"  className="rounded-md w-full cursor-pointer bg-niga bg-opacity-45 bg-transparent p-3 block font-medium uppercase leading-normal text-white transition duration-150 ease-in-out hover:bg-second"
     >     
       <FaSearch className=" w-5 h-5 text-white "/>
     </a>
        

    </div>
   

</div>
{/* right side*/}
  <div className=" lap:mr-28 md:ml-28 po:mr-0 flex h-full  items-center md:space-x-3">
    <div className=" mt-0 ml-2 md:ml-10 w-full po:hidden lap:block lap:w-full" id="navbar-solid-bg">
    
    <ul className="flex flex-row mr-6 tap:text-base font-bold md:text-lg mt- rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-transparent dark:bg-gray-800 md:dark:bg-transparent dark:border-gray-700">
      
      <li className="group ">
        <a className="flex flex-row px-3 group gap justify-center items-center">    
          <li className="rotate-90 text-white group-hover:text-teal">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="size-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clip-rule="evenodd"
              />
            </svg>
          </li> 
          <a href="/" className="block py-4 pb-  text-white group-hover:text-teal  rounded md:bg-transparent md:text-blue-700 md:dark:text-blue-500 dark:bg-blue-600 md:dark:bg-transparent" aria-current="page"> منوعات </a>
        </a>
        <ul className=" mr-60 hidden rounded-md py- w-52  text-white z-50 bg-back bg-opacity-70 backdrop-blur-[5px] border-2 border-purple group-hover:block absolute"> 
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">مصارعة</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">رياضة</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">برامج تلفزيونية</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">حفلات</a>
          </li>
        </ul>
      </li>
      
      <li className="group ">
        <a className="flex flex-row px-3 group justify-center items-center">     
          <li className="rotate-90 text-white group-hover:text-teal">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="size-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clip-rule="evenodd"
              />
            </svg>
          </li>          
          <a href="/" className="block py-4 pb-  text-white group-hover:text-teal  rounded md:bg-transparent md:text-blue-700 md:dark:text-blue-500 dark:bg-blue-600 md:dark:bg-transparent" aria-current="page"> انمي </a>
        </a>
        <ul className=" mr-60 hidden rounded-md py- w-52  text-white z-50 bg-back bg-opacity-70 backdrop-blur-[5px] border-2 border-purple group-hover:block absolute"> 
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">مسلسلات انمي</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">افلام انمي</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">مسلسلات انمي مدبلج</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">انمي كوري</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">انمي صيني</a>
          </li>
        </ul>
      </li>

      <li className="group ">
        <a className="flex flex-row px-3 group justify-center items-center">     
          <li className="rotate-90 text-white group-hover:text-teal">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="size-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fill-rule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clip-rule="evenodd"
                />
              </svg>
          </li>
          <a href="/" className="block py-4 pb-  text-white group-hover:text-teal  rounded md:bg-transparent md:text-blue-700 md:dark:text-blue-500 dark:bg-blue-600 md:dark:bg-transparent" aria-current="page"> مسلسلات </a>
        </a>
        <ul className=" mr-60 hidden rounded-md py- w-52  text-white z-50 bg-back bg-opacity-70 backdrop-blur-[5px] border-2 border-purple group-hover:block absolute"> 
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">مسلسلات اجنبي</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">مسلسلات عربية</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">مسلسلات اسيوية</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">مسلسلات كرتون</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">مسلسلات تركية</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">مسلسلات هندية</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">مسلسلات وثائقية</a>
          </li>
        </ul>
      </li>

      <li className="group ">
        <a className="flex flex-row px-3 group  justify-center items-center">     
          <li className="rotate-90 text-white group-hover:text-teal">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="size-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fill-rule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clip-rule="evenodd"
                />
              </svg>
          </li>          
          <a href="/" className="block py-4 pb-  text-white group-hover:text-teal  rounded md:bg-transparent md:text-blue-700 md:dark:text-blue-500 dark:bg-blue-600 md:dark:bg-transparent" aria-current="page"> افلام </a>
        </a>
        <ul className=" mr-60 hidden rounded-md py- w-52  text-white z-50 bg-back bg-opacity-70 backdrop-blur-[5px] border-2 border-purple group-hover:block absolute"> 
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">افلام اجنبي</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">افلام عربية</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">افلام اسيوية</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">افلام كرتون</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">افلام تركية</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold border-b-[1px] border-gae border-opacity-60 ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">افلام هندية</a>
          </li>
          <li className="w-full flex  border-dashed text-white text-base text-end font-semibold ">
            <a href="#" className="w-full h-full py-4 pr-2 cursor-pointer hover:text-purple hover:-translate-x-3 transition-all duration-500">افلام وثائقية</a>
          </li>
        </ul>
      </li>
      <li>
        <a href="/" className="block py-4 px-3  text-white hover:text-teal  rounded md:bg-transparent md:text-blue-700 md:dark:text-blue-500 dark:bg-blue-600 md:dark:bg-transparent" aria-current="page">المضاف حديثا</a>

      </li>
      
    </ul>
    </div>
        <img src="https://live.sportawy.com/sportawy.webp" className="  ml-8 tap:ml-40 md:ml-40 ph:ml-24 po:ml-20 " alt=" Logo" />
        
        {/*<img src='https://i.ibb.co/StHP6sM/2316-B015-46-D6-44-E8-A030-022-AD938-CE2-A.png' alt='' className="self-center w-36 h-16"/>*/}
        
  </div>
  {/* search */}
  <a  onClick={() => setOpen(!open)} id="search"  className="rounded-md  lap:hidden po:block cursor-pointer bg-niga bg-opacity-45 bg-transparent p-3 block font-medium uppercase leading-normal text-white transition duration-150 ease-in-out hover:bg-second"
     >     
       <FaSearch className=" w-5 h-5 text-white "/>
     </a>
    {/*
    <button data-collapse-toggle="navbar-solid-bg" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-solid-bg" aria-expanded="false">
        <span className="sr-only">Open main menu</span>
        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h15M1 7h15M1 13h15"/>
        </svg>
    </button>
  */}
    
  </div>
</nav>

  )
}

export default Header
