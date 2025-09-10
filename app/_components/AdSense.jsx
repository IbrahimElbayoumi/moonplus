import Script from 'next/script';
import React from 'react'
// <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5478961959695519"
//      crossorigin="anonymous"></script>
const AdSense = () => {
   return (
    <Script
    async
    src = {`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5478961959695519`}
    strategy='afterInteractive'
    />
  )
}
export default AdSense