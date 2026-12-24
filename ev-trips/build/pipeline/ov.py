import os,sys,pyarrow as pa, pyarrow.fs as fs, pyarrow.dataset as ds
def s3():
    return fs.S3FileSystem(anonymous=True,region='us-west-2',proxy_options=os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy'),connect_timeout=30,request_timeout=120)
REL='overturemaps-us-west-2/release/2026-12-16.0'
def dset(theme,typ): return ds.dataset(f'{REL}/theme={theme}/type={typ}/',filesystem=s3(),format='parquet')
