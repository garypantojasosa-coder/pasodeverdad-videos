# uso: bash t1812/sheetall.sh N  -> previsualiza 0.3 s después de cada escena y monta hoja
N=$1
TS=$(node -e "
const fs=require('fs');const vm=require('vm');const ctx={document:{createElement:()=>({getContext:()=>({measureText:()=>({width:10})})}),getElementById:()=>({})},console};vm.createContext(ctx);
vm.runInContext(fs.readFileSync('lib.js','utf8')+fs.readFileSync('t1812/data$N.js','utf8')+fs.readFileSync('t1812/v$N.js','utf8')+';this.__=SCENES.map(s=>s.at);this.__d=DUR',ctx);
console.log(ctx.__.map(a=>(a+0.45).toFixed(2)).join(' ')+' '+(ctx.__d-0.1).toFixed(2))")
echo $TS
rm -f t1812/prev/${N}_*.jpg
python3 shot.py t1812 $N preview 0.0 $TS
python3 sheet.py "t1812/prev/${N}_*.jpg" /tmp/claude-0/sheet$N.jpg
