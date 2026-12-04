"""Captura fotogramas: python3 shot.py DIR N  [preview t1 t2 ...] | [part K NPARTS]"""
import asyncio, sys, os
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
async def main():
    d, n, mode = sys.argv[1], sys.argv[2], sys.argv[3]
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1080, "height": 1920})
        pg.on("console", lambda m: print("CONSOLE", m.text) if 'NO WORD' in m.text or 'rror' in m.text else None)
        pg.on("pageerror", lambda e: print("PAGEERROR", e))
        await pg.goto(f"file://{HERE}/player.html?d={d}&v={n}")
        await pg.wait_for_function("window.READY===true")
        dur = await pg.evaluate("DUR")
        if mode == 'preview':
            ts = [float(x) for x in sys.argv[4:]]
            os.makedirs(f"{HERE}/{d}/prev", exist_ok=True)
            for t in ts:
                await pg.evaluate(f"render({t},1)")
                await pg.screenshot(path=f"{HERE}/{d}/prev/{n}_{t:05.2f}.jpg", type='jpeg', quality=70)
        else:
            k, parts = int(sys.argv[4]), int(sys.argv[5])
            nf = int(dur * 30)
            out = f"{HERE}/{d}/frames{n}"; os.makedirs(out, exist_ok=True)
            for i in range(k, nf, parts):
                fn = f"{out}/f{i:05d}.jpg"
                if os.path.exists(fn): continue
                await pg.evaluate(f"render({i/30},{i%7})")
                await pg.screenshot(path=fn, type='jpeg', quality=90)
        await b.close()
asyncio.run(main())
