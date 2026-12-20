"""Vẽ icon app (chữ 中 bằng hình học, nền đỏ). Chạy: python3 tools/build-icons.py icons  (cần Pillow)"""
import sys
from PIL import Image, ImageDraw
out=sys.argv[1]
RED=(200,35,27,255); WHITE=(255,255,255,255); GOLD=(255,196,64,255)
def glyph(d,S,scale):
    # chữ 中: khung chữ nhật + nét sổ, vẽ bằng hình học
    c=S/2; w=S*0.46*scale; h=S*0.30*scale; t=S*0.075*scale; r=t*0.45
    x0,y0,x1,y1=c-w/2,c-h/2-S*0.02*scale,c+w/2,c+h/2-S*0.02*scale
    d.rounded_rectangle([x0,y0,x1,y1],radius=r*2,outline=WHITE,width=int(round(t)))
    vt=t*1.05
    d.rounded_rectangle([c-vt/2,c-S*0.34*scale,c+vt/2,c+S*0.34*scale],radius=r,fill=WHITE)
    # chấm vàng nhỏ góc trên phải như con dấu
    R=S*0.06*scale; cx,cy=c+S*0.30*scale,c-S*0.30*scale
    d.ellipse([cx-R,cy-R,cx+R,cy+R],fill=GOLD)
def make(S,maskable,name):
    big=S*4
    im=Image.new('RGBA',(big,big),(0,0,0,0)); d=ImageDraw.Draw(im)
    if maskable: d.rectangle([0,0,big,big],fill=RED); glyph(d,big,0.72)
    else: d.rounded_rectangle([0,0,big-1,big-1],radius=big*0.22,fill=RED); glyph(d,big,1.0)
    im.resize((S,S),Image.LANCZOS).save(f'{out}/{name}')
import os; os.makedirs(out,exist_ok=True)
make(192,False,'icon-192.png'); make(512,False,'icon-512.png')
make(512,True,'icon-maskable-512.png')
# apple-touch-icon: nền đầy, iOS tự bo góc
im=Image.new('RGBA',(720,720),RED); glyph(ImageDraw.Draw(im),720,0.9); im.convert('RGB').resize((180,180),Image.LANCZOS).save(f'{out}/apple-touch-icon.png')
