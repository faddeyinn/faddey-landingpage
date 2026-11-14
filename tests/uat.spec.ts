import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { articles } from "../app/lib/articles";

test("homepage, header booking and shared footer", async ({page}) => {
  const errors:string[]=[];
  page.on("pageerror",error=>errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading",{level:1})).toContainText("Somewhere to rest.");
  await expect(page.locator(".inn-header").getByRole("link",{name:"Book a Room"})).toHaveAttribute("href",/^https:\/\/wa.me\/917200864304/);
  const footer=page.getByRole("contentinfo");
  await expect(footer).toHaveCount(1);
  await footer.scrollIntoViewIfNeeded();
  await expect(footer.getByRole("link",{name:"Blogs & travel guides"})).toHaveAttribute("href","/blogs");
  await expect(footer.locator("address")).toContainText("YMCA Square");
  await expect(footer.getByRole("link",{name:"+91 72008 64304",exact:true})).toHaveAttribute("href","tel:+917200864304");
  await expect(footer.getByRole("link",{name:"Get directions"})).toHaveAttribute("target","_blank");
  await footer.screenshot({path:`test-results/footer-${test.info().project.name}.png`});
  expect(errors).toEqual([]);
});

test("room banner directly supports booking",async({page})=>{
  await page.goto("/");
  const banner=page.locator(".stay-banner");
  await banner.scrollIntoViewIfNeeded();
  await expect(banner.locator("img")).toHaveAttribute("src",/faddey-property-5/);
  await expect(banner.getByRole("link",{name:"Book your stay on WhatsApp"})).toHaveAttribute("href",/wa.me\/917200864304/);
  await expect(banner).not.toContainText("Explore southern Tamil Nadu");
});

test("destination filters and suggested routes work",async({page})=>{
  await page.goto("/");
  const filters=page.getByRole("group",{name:"Filter destinations"});
  await filters.getByRole("button",{name:"Coast & water",exact:true}).click();
  await expect(page.locator(".destination")).toHaveCount(2);
  await expect(page.locator(".destination").first()).toContainText("Manapad");
  await filters.getByRole("button",{name:"All discoveries"}).click();
  await expect(page.locator(".destination")).toHaveCount(12);
  await page.getByRole("button",{name:"02 — Stories of the south"}).click();
  await expect(page.locator(".route-panel")).toContainText("Adichanallur");
  await expect(page.locator(".route-panel a")).toHaveAttribute("href",/waypoints=Korkai%7CAdichanallur%7CSrivaikuntam/);
});

test("map pins, zoom boundaries, reset and destination links",async({page,isMobile})=>{
  await page.goto("/");
  const map=page.locator("#discovery-map");
  await map.getByRole("button",{name:"Discover Manapad",exact:true}).click();
  await expect(map.locator(isMobile ? ".map-card h3" : ".map-popover h3")).toHaveText("Manapad");
  await expect(map.locator(isMobile ? ".map-card a" : ".map-popover a")).toHaveAttribute("href",/Manapad%20Holy%20Cross%20Church/);
  const controls=map.getByRole("group",{name:"Map zoom controls"});
  await expect(controls.getByRole("button",{name:"Zoom out"})).toBeDisabled();
  for(let i=0;i<3;i++) await controls.getByRole("button",{name:"Zoom in"}).click();
  await expect(controls).toContainText("250%");
  await expect(controls.getByRole("button",{name:"Zoom in"})).toBeDisabled();
  await controls.getByRole("button",{name:"Reset zoom"}).click();
  await expect(controls).toContainText("100%");
  await map.getByRole("group",{name:"Places by distance from Faddey Inn"}).getByRole("button",{name:/St. John’s Cathedral/}).click();
  await expect(map.locator(isMobile ? ".map-card h3" : ".map-popover h3")).toHaveText("St. John’s Cathedral");
  await map.screenshot({path:`test-results/map-${test.info().project.name}.png`});
});

test("hero slideshow selection and pause",async({page})=>{
  await page.goto("/");
  const hero=page.locator("#home");
  await hero.getByRole("button",{name:"Pause slideshow"}).click();
  await expect(hero.getByRole("button",{name:"Play slideshow"})).toBeVisible();
  await hero.getByRole("button",{name:"Show room image 03"}).click();
  await expect(hero.locator(".inn-hero-photo.active img")).toHaveAttribute("src",/faddey-property-2/);
});

test("mobile navigation closes on selection and Escape",async({page,isMobile})=>{
  test.skip(!isMobile,"Mobile navigation only");
  await page.goto("/");
  const toggle=page.locator(".menu-toggle");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded","true");
  await page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Stay",exact:true}).click();
  await expect(toggle).toHaveAttribute("aria-expanded","false");
  await toggle.click(); await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded","false");
});

test("blogs list and all fourteen article routes have SEO and booking links",async({page,request})=>{
  await page.goto("/blogs");
  await expect(page.locator(".journal-grid article")).toHaveCount(14);
  await expect(page.getByRole("contentinfo")).toHaveCount(1);
  for(const article of articles){
    const response=await request.get(`/blogs/${article.slug}`);
    expect(response.status(),article.slug).toBe(200);
    const html=await response.text();
    expect(html).toContain('name="description"');
    expect(html).toContain('application/ld+json');
    expect(html).toContain("BlogPosting");
    expect(html).toContain('href="https://wa.me/917200864304');
    expect(html).not.toContain('/journal/');
  }
  await page.locator(".journal-grid article").first().getByRole("link").click();
  await expect(page.getByRole("heading",{level:1})).toBeVisible();
  await expect(page.getByRole("link",{name:"All blogs"})).toHaveAttribute("href","/blogs");
});

test("legacy journal URLs redirect and unknown articles return 404",async({request})=>{
  for(const path of ["",`/${articles[0].slug}`]){
    const response=await request.get(`/journal${path}`,{maxRedirects:0});
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe(`/blogs${path}`);
  }
  expect((await request.get('/blogs/not-a-real-post')).status()).toBe(404);
});

test("layout has no horizontal overflow at supported widths",async({page})=>{
  test.setTimeout(120000);
  await page.emulateMedia({reducedMotion:"reduce"});
  for(const width of [320,375,390,768,1024,1440]){
    await page.setViewportSize({width,height:900});
    for(const route of ["/","/blogs","/blogs/family-stay-in-nazareth"]){
      await page.goto(route, {waitUntil:"domcontentloaded"}); await page.evaluate(()=>document.fonts.ready);
      const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
      expect(dimensions.scroll,`${route} at ${width}px`).toBeLessThanOrEqual(dimensions.client+1);
    }
  }
});

test("accessibility scans and reduced motion",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});
  for(const route of ["/","/blogs","/blogs/nazareth-tamil-nadu-travel-guide"]){
    await page.goto(route);
    await expect(page.locator("html")).not.toHaveClass(/lenis/);
    const results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
    expect(results.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))).toEqual([]);
  }
});

test("horizontal discovery gallery supports arrow navigation",async({page,isMobile})=>{
  await page.goto("/");
  const gallery=page.locator(".explore-gallery");
  await gallery.scrollIntoViewIfNeeded();
  const first=gallery.locator(".explore-gallery-card").first();
  const before=(await first.boundingBox())!.x;
  await gallery.getByRole("button",{name:"Next destinations"}).click();
  await expect.poll(async()=>(await first.boundingBox())!.x).toBeLessThan(before-30);
  if(isMobile){await gallery.screenshot({path:"test-results/discovery-gallery-mobile.png"});}
  else{await page.screenshot({path:"test-results/discovery-gallery-desktop.png"});}
});
