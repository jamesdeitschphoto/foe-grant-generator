import argparse,json,re
from openpyxl import load_workbook
p=argparse.ArgumentParser();p.add_argument('workbook'); args=p.parse_args()
w=load_workbook(args.workbook,data_only=True,read_only=True)
d=w['Charity Directory']; headers=[c.value for c in next(d.iter_rows(max_row=1))]
expected=['Charity','Department/Site','Charity Fund','Contact first','Contact last','Email','Phone','Address','City','State','ZIP','Legal check payee','FEIN','Notes']
assert headers[:13]==expected[:13],headers
charities=[]
for row in d.iter_rows(min_row=2,values_only=True):
 if not row[0]: continue
 a,b,c,f,l,e,p,ad,city,st,z,pa,ein,*_=row
 rec=dict(name=a,department=b,fund=c,contact=' '.join(str(x) for x in [f,l] if x),email=e,phone=p,address=ad,city=city,state=st,zip=str(z),payee=pa,ein=str(ein))
 if any(not rec[k] for k in rec) or len(re.sub(r'\D','',rec['ein']))!=9: raise ValueError('Incomplete directory row: '+a)
 charities.append(rec)
grants=[]
for a,b,c,d,e,f,g,h,*_ in w['State'].iter_rows(max_col=8,values_only=True):
 if not (isinstance(c,(int,float)) and c>0 and d in ['Joint','Aerie','Auxiliary'] and h): continue
 matches=[r for r in charities if h==r['fund'] and a in [r['name'],r['department']]]
 if len(matches)!=1: raise ValueError('Nonunique recipient '+str(a))
 grants.append(dict(recipient=a,charity=matches[0],grant=dict(amount=c,organization=d,type='State Funded',presentationDate='')))
print(json.dumps(grants))
