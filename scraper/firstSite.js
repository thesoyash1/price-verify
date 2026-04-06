const { chromium } = require("playwright");


const findProductScraper = async (searchTerm, firstUrl) => {
  try {
    const browserLaunch = await chromium.launch({
      headless: false,
      args: ["--disable-blink-features=AutomationControlled"],
    });

    const page = await browserLaunch.newPage();

    await page.goto(firstUrl, { waitUntil: "domcontentloaded" });
    // await page.click("span[role='button']:has-text('✕')");
    try {
      await page.click("//span[@role='button' and text()='✕']", {
        timeout: 5000,
      });
      console.log("cancel button finc");
    } catch (err) {
      console.log("not find the remoe button", err);
    }

    await page.fill("//input[@name='q']", searchTerm);
    console.log("Search submitted");
    await page.keyboard.press("Enter");
    console.log("pressed enter");
    await page.waitForSelector("//a[contains(@href,'/p/')]", {
      timeout: 15000,
    });
    console.log("Search results loaded");

    const [productPage]=await Promise.all([
        page.context().waitForEvent("page"),
        page.click("(//a[contains(@href,'/p/')])[1]")
    ])
    console.log("Product page opened");

// await page.waitForSelector("a[href*='/p/']", { timeout: 15000 });


const title = await productPage.textContent(
  "//span[contains(@class,'B_NuCI')]"
);

console.log("Title:", title);


const price = await productPage.textContent(
  "//div[contains(@class,'_30jeq3')]"
);

console.log("Price:", price);

await browserLaunch.close();
 return {
      title: title?.trim() || "N/A",
      price: price?.trim() || "N/A",
    };


  } catch (error) {
    console.log("error in site searching", error);
  }
};

module.exports = findProductScraper;
