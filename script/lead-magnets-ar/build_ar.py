# -*- coding: utf-8 -*-
import json, re, html
D=json.load(open('tables.json'))
E=html.escape

LOC={'New Cairo':'التجمع الخامس','Sheikh Zayed':'الشيخ زايد','6th October':'6 أكتوبر','Maadi':'المعادي','Nasr City':'مدينة نصر'}
DET={'70 street':'شارع 70','AUC Axis':'محور الجامعة الأمريكية','Al Sadat Axis':'محور السادات','Elsadat Axes':'محور السادات','Ben Zayed Axis':'محور بن زايد',
'EL Narges':'النرجس','El Mhkama':'المحكمة','El Rehab':'الرحاب','el rehab':'الرحاب','El Sadat street -':'شارع السادات','El nasr street':'شارع النصر','el nasr street':'شارع النصر',
'Gamal Abdelnaser Axis':'محور جمال عبد الناصر','Golden Square':'المربع الذهبي','Maadi – on the Ring Road':'المعادي على الطريق الدائري','Middle Ring Road':'الطريق الدائري الأوسطي',
'Mohamed Naguib Axis':'محور محمد نجيب','New Cairo':'التجمع الخامس','North 90 Street':'شارع التسعين الشمالي','October':'6 أكتوبر','Ring Road':'الطريق الدائري',
'Sheikh Zayed':'الشيخ زايد','Shekh Zayed':'الشيخ زايد','Sheraton':'شيراتون','Sokhna Road':'طريق السخنة','South 90 Street':'شارع التسعين الجنوبي','Suez Road':'طريق السويس',
'Weast town Shekh Zayed':'ويستاون، الشيخ زايد','shofiat - ring road':'الشويفات، الطريق الدائري','shorok':'الشروق','AUC':'محور الجامعة الأمريكية'}
TYPE={'Business Building':'مبنى إداري','Business Park':'بيزنس بارك','Mega Mall':'مول تجاري كبير','Mixed Use mall':'مول متعدد الاستخدامات','Strip Mall':'ستريب مول','medical hub':'مجمع طبي'}
SURVEY_H={'Developers':'المطور','Project name':'المشروع','Average Space':'متوسط المساحة (م²)','Average Rent Price Core&Shell':'متوسط الإيجار كور آند شل',
'Average Rent Price Finished':'متوسط الإيجار متشطب','Average Price Resale':'متوسط سعر إعادة البيع','Primary price':'سعر الشراء من المطور',
'Average Maintenance Fees':'متوسط رسوم الصيانة','loading ratio':'نسبة التحميل'}
PORT_H={'Developer':'المطور','Projects':'المشروع','Location':'المنطقة','Location details':'الموقع','Type':'النوع'}

def clean(c): return re.sub(r'\s+',' ',(c or '').replace('\n',' ')).strip()

def val(v):
    """Translate the words in a price/size cell; numbers stay exactly as they are."""
    if not v: return ''
    s=v
    s=s.replace('24OK','240K')  # letter O typed for zero in the original
    s=re.sub(r'N\s*[\\/]\s*[Aa]','غير متاح',s)
    s=s.replace('Maintenance deposit Paid','وديعة صيانة مدفوعة').replace('Government','حكومي')
    s=s.replace('(Commercial )','(تجاري)').replace('white box without Ac','وايت بوكس بدون تكييف').replace('( El Swedy )','(السويدي)')
    s=re.sub(r'\b[Uu]p\s*t?[TtO0]o\b|\b[Uu]p [Tt]0\b|\bUp\b','إلى',s)
    s=re.sub(r'\b(to|To|TO)\b','إلى',s)
    s=re.sub(r'(\d)\s*:\s*(\d)',r'\1 إلى \2',s)
    s=re.sub(r'(\d)\s*[kK]\b',r'\1 ألف',s)
    s=re.sub(r'\bEGP\b','ج.م',s); s=re.sub(r'\b(USD|usd)\b','دولار',s)
    s=re.sub(r'(\d)\s+%',r'\1%',s)
    s=re.sub(r'\s+',' ',s).strip()
    s=re.sub(r'^إلى ','حتى ',s)  # "up to 3317"
    # Keep each number (with %, $, commas) left-to-right, and on one line with its unit.
    s=re.sub(r'\$?\d[\d,.]*%?\$?',lambda m:'\u2066'+m.group(0)+'\u2069',s)
    s=re.sub(r'\u2069 (ج\.م|ألف|دولار)','\u2069\u00a0\\1',s)
    return s

def rows_of(page):
    t=page['tables'][0]
    rows=[[clean(c) for c in r] for r in t]
    rows=[r for r in rows if any(r)]
    hdr=rows[0]; idx={h:i for i,h in enumerate(hdr) if h}
    return hdr,idx,rows[1:]

def table(cols_ar, data, merge_cols):
    # rowspans for merged developer/project cells (empty continuation cells)
    n=len(data); spans=[[1]*len(cols_ar) for _ in range(n)]; hide=[[False]*len(cols_ar) for _ in range(n)]
    for c in merge_cols:
        last=None
        for i in range(n):
            if data[i][c]=='' and last is not None and all(data[i][k]=='' for k in merge_cols if k<c):
                spans[last][c]+=1; hide[i][c]=True
            else: last=i
    out=['<table><thead><tr>'+''.join(f'<th>{E(h)}</th>' for h in cols_ar)+'</tr></thead><tbody>']
    for i,r in enumerate(data):
        tds=''
        for c,v in enumerate(r):
            if hide[i][c]: continue
            rs=f' rowspan="{spans[i][c]}"' if spans[i][c]>1 else ''
            cls=' class="dev"' if c==0 else (' class="name"' if c==1 else '')
            lat=' dir="ltr"' if c<=1 else ''
            tds+=f'<td{rs}{cls}><span{lat}>{E(v)}</span></td>'
        out.append(f'<tr>{tds}</tr>')
    out.append('</tbody></table>')
    return ''.join(out)

pages=[]; check=[]
cover=lambda t,s='': f'<section class="cover"><img src="places-logo.png" class="biglogo"><div class="ct">{E(t)}</div>{f"<div class=cs>{E(s)}</div>" if s else ""}</section>'
pages.append(cover('مسح السوق','أسعار المكاتب الإدارية في مشروعات المطورين، القاهرة 2026'))
for p in D[1:6]:
    hdr,idx,rows=rows_of(p)
    order=['Developers','Project name','Average Space','Average Rent Price Core&Shell','Average Rent Price Finished','Average Price Resale','Primary price','Average Maintenance Fees','loading ratio']
    data=[]
    for r in rows:
        cells=[r[idx[h]] if h in idx and idx[h]<len(r) else '' for h in order]
        cells[0]=' '.join(x for x in r[:idx['Project name']] if x)  # developer may sit in an unlabeled column
        check.append(cells)
        data.append(cells[:2]+[val(x) for x in cells[2:]])
    pages.append('<section class="tp"><img src="places-logo.png" class="logo">'+table([SURVEY_H[h] for h in order],data,[0,1])+'</section>')
pages.append(cover('خريطة مشروعات المطورين','مشروعات كل مطور ومواقعها ونوعها'))
unk=set()
for p in D[7:16]:
    hdr,idx,rows=rows_of(p)
    order=['Developer','Projects','Location','Location details','Type']
    data=[]
    for r in rows:
        cells=[r[idx[h]] if h in idx and idx[h]<len(r) else '' for h in order]
        cells[0]=' '.join(x for x in r[:idx['Projects']] if x)  # developer may sit in an unlabeled column (page 15)
        check.append(cells)
        loc=LOC.get(cells[2],cells[2]); det=DET.get(cells[3],cells[3]); typ=TYPE.get(cells[4],DET.get(cells[4],cells[4]))
        for v,m in [(cells[2],LOC),(cells[3],DET),(cells[4],{**TYPE,**DET})]:
            if v and v not in m: unk.add(v)
        data.append([cells[0],cells[1],loc,det,typ])
    pages.append('<section class="tp"><img src="places-logo.png" class="logo">'+table([PORT_H[h] for h in order],data,[0])+'</section>')
pages.append(cover('شكرًا','places-egy.com/ar'))
css=open('style.css').read()
open('survey-ar.html','w').write(f'<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>{css}</style></head><body>{"".join(pages)}</body></html>')
json.dump(check,open('check.json','w'),ensure_ascii=False)
print('pages',len(pages),'| untranslated location/detail/type values:',sorted(unk))
