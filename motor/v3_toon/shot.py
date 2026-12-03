import asyncio,sys
from playwright.async_api import async_playwright
async def main(times,prefix):
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        pg=await b.new_page(viewport={"width":1080,"height":1920})
        await pg.goto("file:///home/claude/toon/scene.html")
        for i,t in enumerate(times):
            await pg.evaluate(f"render({t},{i%7})")
            await pg.screenshot(path=f"{prefix}{i:04d}.png" if prefix!='t' else f"test_{t}.png", type='png')
        await b.close()
mode=sys.argv[1]
if mode=='test': asyncio.run(main([1.5,3.2,5.6,6.9,9.5,10.8,12.5,14.5],'t'))
else: asyncio.run(main([i/30 for i in range(450)],'frames/f'))
