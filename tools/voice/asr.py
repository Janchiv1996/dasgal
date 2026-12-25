import sys,torch,glob,re,numpy as np,scipy.io.wavfile as w,scipy.signal as ss
from transformers import Wav2Vec2ForCTC, AutoProcessor
torch.set_num_threads(2)
P=AutoProcessor.from_pretrained('facebook/mms-1b-all',target_lang='mon'); M=Wav2Vec2ForCTC.from_pretrained('facebook/mms-1b-all',target_lang='mon',ignore_mismatched_sizes=True,dtype=torch.bfloat16).eval()
def load(f):
    r,y=w.read(f); y=y.astype(np.float32); y=y.mean(1) if y.ndim>1 else y; y/=max(1e-6,abs(y).max()); g=np.gcd(r,16000); return ss.resample_poly(y,16000//g,r//g)
def hear(f):
    x=P(load(f),sampling_rate=16000,return_tensors='pt')
    with torch.no_grad(): return P.decode(M(x.input_values.to(torch.bfloat16)).logits.float().argmax(-1)[0])
def cer(a,b):
    a,b=[re.sub('[^а-яөүё]','',s.lower().replace('ѳ','ө').replace('щ','ш')) for s in (a,b)]; d=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        p,d[0]=d[0],i
        for j,y in enumerate(b,1): p,d[j]=d[j],min(d[j]+1,d[j-1]+1,p+(x!=y))
    return d[-1]/len(a)
if __name__=='__main__':
    T=open('sample.txt',encoding='utf8').read()
    for f in sys.argv[1:]: h=hear(f); print(f'{f:16} {cer(T,h)*100:5.1f} %  {h}',flush=True)
