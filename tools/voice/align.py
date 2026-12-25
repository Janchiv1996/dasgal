# text + recording -> start and end of every word. CTC forced alignment with Meta's Mongolian recognizer
import sys,json,re,numpy as np,torch
import asr
def align(f,text):
    P,M=asr.P,asr.M; V=P.tokenizer.get_vocab(); y=asr.load(f); x=P(y,sampling_rate=16000,return_tensors='pt')
    with torch.no_grad(): L=M(x.input_values.to(torch.bfloat16)).logits.float().log_softmax(-1)[0].numpy()
    words=text.split(); T=[]; own=[]
    for i,w in enumerate(words):
        for c in re.sub('[^а-яөүё]','',w.lower()):
            opts=[c]+{'ө':['ѳ'],'ш':['щ']}.get(c,[]); T.append([V[o] for o in opts if o in V] or [V.get('|',0)]); own.append(i)
        T.append([V.get('|',V.get(' ',0))]); own.append(-1)
    blank=P.tokenizer.pad_token_id; N=len(L); S=2*len(T)+1; em=np.full((N,S),-1e9,np.float32); em[:,0::2]=L[:,[blank]]
    for k,o in enumerate(T): em[:,2*k+1]=L[:,o].max(1)
    D=np.full(S,-1e9); D[0]=em[0,0]; D[1]=em[0,1]; B=np.zeros((N,S),np.int8); same=np.zeros(S,bool)
    for k in range(1,len(T)): same[2*k+1]=T[k][0]==T[k-1][0]
    for t in range(1,N):
        a=D; b=np.r_[-1e9,D[:-1]]; c=np.r_[-1e9,-1e9,D[:-2]]; c[0::2]=-1e9; c[same]=-1e9; Z=np.stack([a,b,c]); k=Z.argmax(0); D=Z[k,np.arange(S)]+em[t]; B[t]=k
    s=S-1 if D[-1]>D[-2] else S-2; path=[s]
    for t in range(N-1,0,-1): s-=int(B[t,s]); path.append(s)
    path=path[::-1]; dt=len(y)/16000/N; out=[]
    for i,w in enumerate(words):
        fr=[t for t,s in enumerate(path) if s%2 and own[s//2]==i]
        if fr: out.append((w,round(fr[0]*dt,2),round((fr[-1]+1)*dt,2),round(float(np.exp(np.mean([em[t,path[t]] for t in fr]))),2)))
    return out
if __name__=='__main__':
    for f in sys.argv[1:]: print(f,' '.join(f'{w}[{a}-{b} {c}]' for w,a,b,c in align(f,open('sample.txt',encoding='utf8').read())))
