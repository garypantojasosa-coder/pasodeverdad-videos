# uso: bash t2012/sheetall.sh N  -> previsualiza 0.3 s después de cada escena y monta hoja
N=$1
TS=$(node -e "
const fs=require('fs');const vm=require('vm');const ctx={document:{createElement:()=>({getContext:()=>({measureText:()=>({width:10})})}),getElementById:()=>({})},console};vm.createContext(ctx);
vm.runInContext(fs.readFileSync('lib.js','utf8')+fs.readFileSync('t2012/data$N.js','utf8')+fs.readFileSync('t2012/v$N.js','utf8')+';this.__=SCENES.map(s=>s.at);this.__d=DUR',ctx);
console.log(ctx.__.map(a=>(a+0.45).toFixed(2)).join(' ')+' '+(ctx.__d-0.1).toFixed(2))")
echo $TS
rm -f t2012/prev/${N}_*.jpg
python3 shot.py t2012 $N preview 0.0 $TS
python3 sheet.py "t2012/prev/${N}_*.jpg" /tmp/claude-0/-home-claude-pasodeverdad-videos/4f994854-4786-5e1e-875e-cc82ded17a5d/scratchpad/sheet$N.jpg
