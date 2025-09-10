import React from 'react'

function Footer() {
  return (

<footer
  className="flex flex-col items-center gap-1 text-center  bg-back  text-white ">
    
   
  <div className="container  pt- ">
    <div className="mb- flex justify-center gap-5 space-x-2">
      <a
        href="https://www.facebook.com/profile.php?id=61566978459088"
        type="button"
        className="rounded-full bg-transparent p-3 font-medium uppercase leading-normal transition duration-150 ease-in-out  focus:outline-none focus:ring-0  hover:text-purple"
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
        className="rounded-full p-3 font-medium uppercase leading-normal transition duration-150 ease-in-out hover:text-purple focus:outline-none focus:ring-0 dark:text-white dark:hover:bg-secondary-900"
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
        className="rounded-full bg-transparent p-3 font-medium uppercase leading-normal text-surface transition duration-150 ease-in-out hover:text-purple focus:outline-none focus:ring-0  dark:hover:bg-secondary-900"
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

  <div className="w-full bg-back px-4 pb-2 po:text-sm tap:text-base   text-center">
    © 2024 جميع الحقوق محفوظة : 
    <a href="https://www.sportawy.com/"> سبورتاوي   </a>
  </div>
</footer>
  )
}

export default Footer
