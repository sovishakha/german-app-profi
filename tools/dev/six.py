import sys,subprocess
from PIL import Image
ids=sys.argv[2:]; ims=[]
for i in ids:
    subprocess.run(['node','sheet.js',i],cwd='/home/user/app/tools',check=True)
    im=Image.open('/home/user/sheet.png').convert('RGB'); n=Image.new('RGB',(1230,620));n.paste(im.crop((0,0,1230,305)),(0,0));n.paste(im.crop((0,940,1230,1245)),(0,310));ims.append(n)
h=ims[0].size[1]; w=ims[0].size[0]
m=Image.new('RGB',(w,h*len(ims)))
for k,im in enumerate(ims): m.paste(im,(0,k*h))
m.save(sys.argv[1])
