# Uso: python3 datos/generar.py <alpha123/uma-tools> <insilications/UmaTools>
import json,sys,os,ast,re
T,G=sys.argv[1:3]
L=lambda p:json.load(open(p,encoding='utf-8'))
g=T+'/umalator-global/'
m,n,d,u,c,t=[L(g+x+'.json') for x in ('skill_meta','skillnames','skill_data','umas','course_data','tracknames')]
sk={i:[n[i][0],str(v.get('iconId','')),d[i]['rarity'],v['baseCost'],v['groupId'],v['order'],[[a['condition'],a.get('precondition',''),a['baseDuration'],[[e['type'],e['modifier']] for e in a['effects']]] for a in d[i]['alternatives']]] for i,v in m.items() if i in n and i in d}
um=[[k,x['name'][1],o['epithet'],o['aptitudes'],o['strategy'],o['awakenings']] for x in u.values() for k,o in x.get('outfits',{}).items()]
cu=[[i,t[str(v['raceTrackId'])][1],v['distance'],v['distanceType'],v['surface'],v['turn'],v['raceTrackId']] for i,v in c.items() if str(v['raceTrackId']) in t]
ca=[]
for x in L(G+'/assets/support_hints.json'):
    if x['SupportServer']!='global': continue
    h=x['SupportHints']; h=ast.literal_eval(h) if isinstance(h,str) else h
    f=x['SupportEffects']; f=ast.literal_eval(f) if isinstance(f,str) else f
    fx=[e['name']+' '+str(max(e['values']))+('%' if e.get('symbol')=='percent' else '') for e in f if e.get('values') and max(e['values'])>0]
    ca.append([x['SupportId'],x['SupportName'],x['SupportType'],[str(s['SkillId']) for s in h if str(s.get('SkillId')) in sk],fx])
ev=[]
for f in ('support_card','career'):
    for e in L(G+'/assets/'+f+'.json'):
        for o,txt in e['EventOptions'].items(): ev.append([e['EventName'],o,txt])
out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','datos.js')
open(out,'w',encoding='utf-8').write('const DATOS='+json.dumps({'s':sk,'u':um,'c':cu,'k':ca,'ev':ev},ensure_ascii=False,separators=(',',':'))+';')
print('habilidades',len(sk),'personajes',len(um),'pistas',len(cu),'cartas',len(ca),'eventos',len(ev))
