#!/usr/bin/env python3
"""第一冊生字的共用錄音：國語遊戲（guoyu）和字音小遊戲（ziyin）都讀這兩個檔
  guoyu/data/zi_115a-1_n.json（快）、zi_115a-1_s.json（慢 0.85），{朗讀文字: mp3的base64}
要改發音：python3 guoyu/tools/zi_record.py "什=神" "什麼的什=神嚜的神"
  等號左邊是朗讀文字，右邊是錄音用的同音字；左邊可以是單字，或「詞的字」。
  等號右邊寫 @檔名.mp3 就直接用那個檔。
會更新共用檔，也更新 ziyin/index.html 裡的備份；加 --claude 檔名.html 會連同 Claude 版一起更新（再自行發布）。
"""
import sys,os,re,json,base64,asyncio,subprocess,ssl
R=os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
FN=lambda m:f'{R}/guoyu/data/zi_115a-1_{m}.json'
TRIM='silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.08,areverse,loudnorm=I=-21:TP=-2'
def tts(t,out):
    import certifi,edge_tts,edge_tts.communicate as c
    ca=os.path.expanduser('~/.ccr/ca-bundle.crt')
    if os.path.exists(ca): c._SSL_CTX=ssl.create_default_context(cafile=ca)
    for k in range(5):
        try: asyncio.run(edge_tts.Communicate(t,'zh-TW-HsiaoChenNeural',rate='-5%',proxy=os.environ.get('HTTPS_PROXY')).save(out)); return
        except Exception as e: err=e
    raise err
def enc(src,af,out): subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-af',af,'-ar','24000','-ac','1','-b:a','48k',out],check=True); return base64.b64encode(open(out,'rb').read()).decode()
def make(v):
    if v[0]=='@': src,af=v[1:],'volume=-2dB'
    else: tts(v,'/tmp/zi_r.mp3'); src,af='/tmp/zi_r.mp3',TRIM
    n=enc(src,af,'/tmp/zi_n.mp3'); return n,enc(src,af+',atempo=0.85','/tmp/zi_s.mp3')
def dump(o,f): open(f,'w',encoding='utf8').write(json.dumps(o,ensure_ascii=False,separators=(',',':')))
def save(items,htmls):
    N,S=[json.load(open(FN(m),encoding='utf8')) if os.path.exists(FN(m)) else {} for m in 'ns']
    for k,v in items.items(): N[k],S[k]=make(v)
    dump(N,FN('n')); dump(S,FN('s'))
    for f in htmls:
        z=open(f,encoding='utf8').read(); m=re.search(r'(<script type="application/json" id="data">)(.*?)(</script>)',z,re.S); d=json.loads(m[2])
        au=d.setdefault('au',{})
        for k in items: au[k]=N[k]
        open(f,'w',encoding='utf8').write(z[:m.start(2)]+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+z[m.end(2):])
if __name__=='__main__':
    a=sys.argv[1:]; H=[R+'/ziyin/index.html']
    if '--claude' in a: i=a.index('--claude'); H.append(a[i+1]); del a[i:i+2]
    if not a: sys.exit(__doc__)
    save(dict(x.split('=',1) for x in a),H); print('已更新',[x.split('=')[0] for x in a])
