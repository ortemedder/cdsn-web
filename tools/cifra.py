# Letra «CDSN Cifra»: 24 signos propios para la transmisión cifrada (van en las letras A a X). python3 cifra.py salida.woff2
import math,sys
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
G=60 # medio grosor
def c(x,y,r,a=0,b=360,n=16): return [(x+r*math.cos(math.radians(a+(b-a)*i/n)),y+r*math.sin(math.radians(a+(b-a)*i/n))) for i in range(n+1)]
# rejilla: x 0..4, y 0..6
D={'A':[[(1,0),(1,6)],[(1,6),(3,5)],[(1,4),(3,3)]],'B':[[(2,6),(2,3)],[(0,3),(4,3)],[(.8,1.8),(3.2,1.8)],[(1.5,.6),(2.5,.6)]],'C':[[(1,0),(1,6)],[(1,5),(3,3.5),(1,2)]],
'D':[[(2,6),(0,1),(4,1),(2,6)],[(2,6),(2,0)]],'E':[[(0,0),(1.4,6)],[(1.6,0),(3,6)],[(2.8,0),(4,5)]],'F':[[(2,0),(2,6)],[(0,3),(0,1.5),(4,1.5),(4,3)]],
'G':[[(2,0),(2,6)],[(.4,4),(3.6,4)],[(1,2),(3,2)]],'H':[c(2,3,1.2),[(2,4.2),(2,6)],[(2,1.8),(2,0)]],'I':[[(0,1),(4,1)],[(4,5.5),(.4,5.5),(.4,2.4),(4,2.4)],[(.4,4),(4,4)]],
'J':[c(1.5,2.2,1.4),[(2.5,3.2),(4,5.5)],[(2.6,5.5),(4,5.5),(4,4)]],'K':[[(0,1),(0,5),(2,5),(2,1),(4,1),(4,5)]],'L':[[(1,6),(2.6,5),(1.4,4),(2.6,3),(1.4,2),(2.6,1),(1.6,0)]],
'M':[[(0,1),(0,5),(4,5),(4,1),(0,1)],[(2,0),(2,6)]],'N':[[(0,5.5),(4,0.5)],[(.5,2),(3.5,4)]],'O':[[(2,0),(2,2.4)],[(0,6),(2,2.4),(4,6)],[(2,2.4),(2,6)]],
'P':[c(2,4.4,1.3),[(2,3.1),(2,0)],[(.6,1.2),(3.4,1.2)]],'Q':[c(2,3,1.9),c(2,3,.35)],'R':[[(0,0),(4,6)]],'S':[[(2,2.6),(2,3.4)]],'T':[[(0,0),(2,6),(4,0)],[(1,3),(3,3)]],
'U':[[(0,6),(4,6)],[(2,6),(2,0)],[(0,3),(2,1.6),(4,3)]],'V':[[(.6,3),(2,5.4),(3.4,3),(2,.6),(.6,3)],[(2,.6),(2,5.4)]],'W':[[(0,1),(1.2,5),(2.4,1),(3.6,5)],[(0,3),(4,3)]],'X':[[(.5,0),(.5,6)],[(3.5,0),(3.5,6)],[(.5,3),(3.5,3)],[(2,1.6),(2,4.4)]]}
P=lambda p:(110+p[0]*95,p[1]*118)
def dib(tr):
    pen=TTGlyphPen(None)
    def pol(L):
        L=[(round(x),round(y)) for x,y in L]
        if sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(L,L[1:]+L[:1]))>0:L=L[::-1]
        pen.moveTo(L[0]);[pen.lineTo(q) for q in L[1:]];pen.closePath()
    g=27
    for t in tr:
        t=[P(q) for q in t]
        for (a,b),(d,e) in zip(t,t[1:]):
            l=math.hypot(d-a,e-b) or 1;u,v=(d-a)/l*g,(e-b)/l*g
            pol([(a-u*.8-v,b-v*.8+u),(d+u*.8-v,e+v*.8+u),(d+u*.8+v,e+v*.8-u),(a-u*.8+v,b-v*.8-u)])
    return pen.glyph()
o=['.notdef','space',*D];fb=FontBuilder(1000,isTTF=True);fb.setupGlyphOrder(o);fb.setupCharacterMap({32:'space',**{ord(k):k for k in D}})
fb.setupGlyf({'.notdef':dib([]),'space':dib([]),**{k:dib(v) for k,v in D.items()}});fb.setupHorizontalMetrics({k:(600,0) for k in o});fb.setupHorizontalHeader(ascent=800,descent=-200)
fb.setupNameTable({'familyName':'CDSN Cifra','styleName':'Regular'});fb.setupOS2(sTypoAscender=800,sTypoDescender=-200,usWinAscent=800,usWinDescent=200);fb.setupPost();fb.font.flavor='woff2';fb.save(sys.argv[1])
