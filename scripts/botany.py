"""Generate original cutout foliage for the instanced branch clusters. Run from repo root."""
from PIL import Image,ImageDraw
from math import sin,cos,pi
import random
random.seed(123)
r=random.uniform
for n in range(4):
 im=Image.new('RGBA',(1024,1024))
 p=ImageDraw.Draw(im)
 def leaf(x,y,a,size,value,ratio=.35):
  dx=size*cos(a);dy=size*sin(a)
  def point(u,v):return x+dx*u-dy*v*ratio,y+dy*u+dx*v*ratio
  for s in [-1,1]:
   v=int(min(255,value*(1+s*.095)))
   p.polygon([point(0,0),point(.29,.43*s),point(.66,.4*s),point(1,0),point(.4,0)],(v,v,v,255))
 def twig(x,y,a,l,w,depth):
  X=x+cos(a)*l;Y=y+sin(a)*l
  p.line((x,y,X,Y),(62,56,48,255),int(max(w,1)))
  if depth==0:
   for _ in range(9):
    t=r(0,1);leaf(x+(X-x)*t,y+(Y-y)*t,a+r(-1.6,1.6),r(19,59),r(97,245)*(.72+.34*(1-Y/1024)),.43)
  else:
   for i in [-1,0,1]:twig(X,Y,a+i*r(.42,.95)+r(-.26,.26),l*r(.52,.8),w*.61,depth-1)
 if n<2:
  for i in range(19):
   a=i*2.4
   twig(512+r(-50,50),580,a,r(76,161),8,4)
 elif n==2:
  for j in range(2):
   x=30;y=818
   for i in range(85):
    t=i/85
    X=40+t*940;Y=794-1930*t+1460*t*t
    p.line((x,y,X,Y),(159,147,96,255),int(12-9*t))
    for s in [-1,1]:
     leaf(x,y,-.6+t*.9+s*r(.62,1.32),r(171,270)*(1-t*.64),r(112,255),.09)
    x=X;y=Y
 else:
  for i in range(850):
   x=r(0,1024);leaf(x,1024,r(-2.45,-.72),r(168,879),r(100,227),r(.023,.065))
 im.resize((512,512),Image.Resampling.LANCZOS).save('public/leaf%d.webp'%n,quality=90)
