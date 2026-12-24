import json,glob,sys
out=[]
for p in glob.glob(sys.argv[1] + '/data/IN/*.json'):
    d=json.load(open(p)); a=d['AddressInfo']
    for k in ('UserComments','MediaItems','SubmittedByUser','OperatorInfo','DataProvider','MetadataValues'): d.pop(k,None)
    if 73.6<a['Longitude']<80.5 and 7.95<a['Latitude']<17.6: out.append(d)
json.dump(out,open('ocm.json','w')); print(len(out))
from collections import Counter
print(Counter((d.get('DateLastStatusUpdate') or '')[:4] for d in out))
