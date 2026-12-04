import copy
D0=[["tienda",300,0.03,30],["telefono",600,0.02,40],["tarjeta",1500,0.025,60],["prestamo",2500,0.015,90]]
def sim(orden=None,extra=0,rodar=True):
    D=copy.deepcopy(D0); mes=0; inter=0; fin={}
    presu=sum(d[3] for d in D)+extra
    while any(d[1]>0.005 for d in D) and mes<600:
        mes+=1
        for d in D:
            if d[1]>0: i=d[1]*d[2]; d[1]+=i; inter+=i
        disp=presu if rodar else None
        for d in D:
            if d[1]>0:
                p=min(d[3],d[1]); d[1]-=p
                if disp is not None: disp-=p
        if rodar and orden:
            for nombre in orden:
                d=[x for x in D if x[0]==nombre][0]
                if d[1]>0 and disp>0: p=min(disp,d[1]); d[1]-=p; disp-=p
        for d in D:
            if d[1]<=0.005 and d[0] not in fin: fin[d[0]]=mes
    return mes,round(inter),fin
print("solo minimos, sin rodar:",sim(rodar=False))
print("bola nieve (pequeña primero), sin extra:",sim(["tienda","telefono","tarjeta","prestamo"]))
print("avalancha (interes alto):",sim(["tienda","tarjeta","telefono","prestamo"]))
for e in (30,50):
  print("bola +",e,sim(["tienda","telefono","tarjeta","prestamo"],e))
  print("aval +",e,sim(["tienda","tarjeta","telefono","prestamo"],e))
# trampa minimo tarjeta 1500 al 2.5 con minimo = interes+1% o 5% ... fijo 45?
b=1500;m=0;tot=0
while b>0 and m<1000:
    m+=1;i=b*0.025;b+=i;p=max(min(b,25), b*0.04 if b*0.04>25 else 25); p=min(p,b); b-=p; tot+=p
print("minimo 4% (min 25):",m,"meses pagado",round(tot))
