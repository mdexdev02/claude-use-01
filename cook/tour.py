import sys,glob
from PIL import Image
r=sys.argv[1]; fs=sorted(glob.glob(f'stills/r{r}/tour*.png'))
ims=[Image.open(f).convert('RGB').resize((720,450)) for f in fs]
out=Image.new('RGB',(720,len(ims)*458),'#888')
for i,im in enumerate(ims): out.paste(im,(0,i*458))
out.save(f'compare/r{r}/tour.jpg',quality=85); print(len(ims))
