"""Portada: python3 cover.py DIR N ESCENA 'L1|L2|L3' PALABRA_RESALTADA salida.jpg"""
import asyncio, sys, os, json
from playwright.async_api import async_playwright
HERE=os.path.dirname(os.path.abspath(__file__))
d,n,i,lines,hi,out=sys.argv[1:7]; dy=sys.argv[7] if len(sys.argv)>7 else '0'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={"width":1080,"height":1920})
        pg.on("pageerror",lambda e:print("PAGEERROR",e))
        await pg.goto(f"file://{HERE}/player.html?d={d}&v={n}");await pg.wait_for_function("window.READY===true")
        await pg.evaluate(f"renderCover({i},{json.dumps(lines.split('|'),ensure_ascii=False)},{json.dumps(hi,ensure_ascii=False)},{dy})")
        await pg.screenshot(path=out,type='jpeg',quality=92);await b.close()
asyncio.run(main())
