const firstSite=require("../scraper/firstSite");
const secondSite=require("../scraper/secondSite");
const fs = require("fs");
const path = require("path");

        const csvPath = path.join(__dirname, "../data/products.csv");

const saveToCSV = (site, title, price) => {
  const header = "site,product,price\n";
  const row = `${site},"${title}","${price}"\n`;

  if (!fs.existsSync(csvPath)) {
    fs.writeFileSync(csvPath, header + row);
  } else {
    fs.appendFileSync(csvPath, row);
  }
};


 const findUrl=async (req, res)=>{
    try{
        const {searchTerm, firstUrl, secondUrl}=req.body;
        console.log("CASE 1", searchTerm, firstUrl, secondUrl);

        const firstSiteData=await firstSite(searchTerm, firstUrl);
        const secondSiteData=await secondSite(searchTerm,secondUrl);

        if (firstSiteData) {
  saveToCSV("Flipkart", firstSiteData.title, firstSiteData.price);
}

if (secondSiteData) {
  saveToCSV("Amazon", secondSiteData.title, secondSiteData.price);
}

       return res.json({ firstSiteData, secondSiteData});
    }
    catch(e){
        console.log("error on req", e)
    }
}

module.exports=findUrl;