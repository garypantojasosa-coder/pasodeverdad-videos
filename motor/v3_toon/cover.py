"""Portada: python3 cover.py DIR N T 'L1|L2|L3' 'COLOR1|COLOR2|COLOR3' salida.jpg"""
import asyncio, sys, os, json
from playwright.async_api import async_playwright
HERE=os.path.dirname(os.path.abspath(__file__))
d,n,t,lines,cols,out=sys.argv[1:7]
L=[[a,b] for a,b in zip(lines.split('|'),cols.split('|'))]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={"width":1080,"height":1920})
        pg.on("pageerror",lambda e:print("PAGEERROR",e))
        await pg.goto(f"file://{HERE}/player.html?d={d}&v={n}");await pg.wait_for_function("window.READY===true")
        await pg.evaluate(f"renderCover({t},{json.dumps(L,ensure_ascii=False)})")
        await pg.screenshot(path=out,type='jpeg',quality=92);await b.close()
asyncio.run(main())
