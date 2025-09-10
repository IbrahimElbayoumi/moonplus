const top_agents = require('top-crawler-agents')
const express = require('express')
const { Crawler, middleware } = require('es6-crawler-detect')

const app = express()

app.get('/', (req, res) => {
    const CrawlerDetector = new Crawler()
    // check the current visitor's useragent
  if ( CrawlerDetector.isCrawler() )
    {
      // true if crawler user agent detected
      console.log(CrawlerDetector.getMatches())
    }

    res.send(top_agents)
})  

app.listen(3000, () => console.log('Example app listening on port 3000!'))  