import sys,glob
from PIL import Image
r=sys.argv[1]; fs=sorted(glob.glob(f'stills/r{r}/tour*.png'))
ims=[Image.open(f).convert('RGB') for f in fs]
out=Image.new('RGB',(1440,len(ims)*912),'#888')
for i,im in enumerate(ims): out.paste(im,(0,i*912))
out.save(f'compare/r{r}/tour.jpg',quality=85); print(len(ims))
