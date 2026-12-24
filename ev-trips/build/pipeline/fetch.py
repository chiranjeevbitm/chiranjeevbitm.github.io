from ov import *
import pyarrow.compute as pc, pyarrow.parquet as pq, sys, time
from concurrent.futures import ThreadPoolExecutor
X0,X1,Y0,Y1=73.6,80.5,7.95,17.6
f=lambda n:pc.field(*n.split('.'))
bb=(f('bbox.xmin')<X1)&(f('bbox.xmax')>X0)&(f('bbox.ymin')<Y1)&(f('bbox.ymax')>Y0)
what=sys.argv[1]; t=time.time()
if what=='seg':
    d=dset('transportation','segment'); cols=['id','geometry','class','subclass','connectors','access_restrictions','speed_limits','routes','names']
    flt=bb&f('subtype').__eq__('road')&f('class').isin(['motorway','trunk','primary','secondary','tertiary'])
elif what=='infra':
    d=dset('base','infrastructure'); cols=['id','geometry','names','source_tags','class','sources']; flt=bb&f('class').isin(['charging_station'])
else:
    d=dset('places','place'); cols=['id','geometry','names','basic_category','taxonomy','addresses','brand','confidence','operating_status','phones','websites','sources']; flt=bb
frs=list(d.get_fragments(filter=flt))
print(what,len(frs),'frags',flush=True)
def one(fr):
    parts=fr.split_by_row_group(filter=flt,schema=d.schema)
    return [p.to_table(schema=d.schema,columns=cols,filter=flt) for p in parts]
with ThreadPoolExecutor(16) as ex: ts=[x for l in ex.map(one,frs) for x in l]
tb=pa.concat_tables(ts); pq.write_table(tb,what+'.parquet'); print(what,tb.num_rows,round(time.time()-t))
