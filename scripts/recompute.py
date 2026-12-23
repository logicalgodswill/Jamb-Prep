"""Independent expressions for exact stem families, never read generator code or key to derive an answer."""
import math,re,statistics
from fractions import Fraction
# The numbers below select a frozen stem for each rule, not its key or solution.
RULES={
4457:('s',lambda i,n,f,a,b:2*n*(1000*a+b)/f/i),
2270:('Pa',lambda a,b,h,r,g:a*b**5+r*g*h),
2584:('J',lambda m,t,c:m*c*t),2611:('J',lambda m,c,t:m*c*t),
5943:('N',lambda f,t:f*math.sin(math.radians(t))),
2733:('W',lambda k,A,L,d:k*A*d/L),2954:('cm',lambda v,h,u:h*v/u),
3782:('g',lambda m,t,x:m*2**(-x/t)),3540:('N',lambda L,I,B:B*I*L),
2447:('mm',lambda L,a,b,d:L*a*b**-5*d*1000),2328:('N',lambda air,wet:air-wet),
4553:('units',lambda d,r,t,u:r*2**((u-t)/d)),2207:('N/m',lambda x,F:F*100/x),
2667:('%',lambda p,s:100*p/s),240:('N',lambda m,g:m*g),2149:('',lambda l,h:l/h),
3441:('₦',lambda p,h,d,r:p*h*d*r),3541:('Ω',lambda R,I,V:V/I-R),1912:('kg',lambda W,g:W/g),
2090:('N',lambda N,u:N*u),3017:('°',lambda a:2*a),3317:('Ω',lambda n,V,r:r/n),
3496:('Wb',lambda B,A:B*A),4162:('g',lambda t,m,u:m/2**(u/t)),
3113:('',lambda a,b:a/b),121:('m/s',lambda f,l:f*l),2087:('N',lambda m,u,g:m*u*g),
2208:('J',lambda k,x:k*(x/100)**2/2),2451:('mm',lambda L,a,b,d:L*a*b**-5*d*1000),
3196:('N',lambda a,b,r,k,t:a*b*k*t**9*1e-12/r**2),
3257:('μF',lambda a,b:a+b),3437:('J',lambda I,R,t:I*I*R*t),
828:('',lambda c,x,y,z:x+y+z+2*c),2088:('',lambda f,m,g:f/(m*g)),
135:('V',lambda a,b,V:V*b/a),2511:('cm³',lambda v,p,q:v*p/q),2861:('m',lambda v,t:v*t),
3497:('T',lambda flux,a:flux/a),3670:('W',lambda v,i,f:v*i*f),4494:('kJ/mol',lambda h,s,t:h-s*t/1000),
137:('',lambda h,t:2**(-t/h)),253:('Pa',lambda f,a:f/a),830:('',lambda c,e,x:e+c-x),
1967:('N',lambda pivot,w,a,b:w*a/b),1968:('N m',lambda f,d:f*d),2209:('N',lambda k,x:k*x/100),
2269:('N',lambda f,a,b:f*b/a),2330:('g/cm³',lambda m,v:m/v),2668:('mmHg',lambda r,p:r*p/100),
2797:('Hz',lambda a,b:abs(a-b)),3014:('',lambda i,o:i/o),3074:('m',lambda d,n:d/n),
3112:('D',lambda a,b:a+b),4163:('hours',lambda a,b,t:t/math.log2(a/b)),
239:('N',lambda f,t:round(f*math.cos(math.radians(t)),1)),
1730:('%',lambda l,d:100*d/l),2507:('atm',lambda a,p,b:p*b/a),3197:('J',lambda q,v:q*v),
3258:('μC',lambda c,v:c*v),3325:('A',lambda v,r,R:v/(r+R)),3379:('Ω',lambda a,b,c:a+b+c),
4040:('',lambda z,a:a-z),291:('J',lambda c,v:c*1e-6*v*v/2),
710:('',lambda a,b,c:math.ceil((c-b)/a)-1),711:('',lambda a,b,c:math.floor((c-b)/a)+1),
1670:('',lambda a,b,c,d:a*c/(b*d)),1970:('cm',lambda w,d,f:w*d/f),2150:('N',lambda v,e,w:w*100/(v*e)),
2387:('K',lambda c:c+273),2388:('°C',lambda k:k-273),3076:('cm',lambda u,f:u*f/(u-f)),
3198:('V/m',lambda v,d:v/d),3602:('V',lambda n,f,t:n*f/t),3849:('',lambda c,b:c*1000/b),
4257:('g',lambda a,b,t,c,d,u,m,h,l:m*(a/b-c/d)),212:('',lambda n,a,b,c:n*(2*a+(n-1)*(b-a))/2),
887:('',lambda a,b,c,d:a*d-b*c),1368:('',lambda k,n,l,h:k*(h**(n+1)-l**(n+1))/(n+1)),
1432:('',lambda a,b,c,d:a+b+c),1489:('',lambda *a:statistics.median(a)),
1669:('',lambda r,b:r*(r-1)/((r+b)*(r+b-1))),1673:('',lambda w,b,g:(w+b)/(w+b+g)),
2268:('Pa',lambda r,h,g:r*h*g),2509:('atm',lambda p,v,t,w,u:p*v*u/t/w),
2512:('cm³',lambda v,a,b:v*(b+273)/(a+273)),2853:('m',lambda t,v:t*v/2),
2907:('Hz',lambda l,m,t:math.sqrt(t/m)/(2*l)),3316:('V',lambda n,e:n*e),
4041:('',lambda a,b,x,y:(a*x+b*y)/100),4256:('g',lambda t,s,w,m:m*s/w),
4493:('kJ/mol',lambda m,h:-h/(m*1000)),4554:('s',lambda t,a,d,b:t/2**((b-a)/d)),
232:('',lambda *x:sum(abs(i-statistics.mean(x)) for i in x)/len(x)),
709:('',lambda l,h:h-l),888:('',lambda a,b,c:a*b/c),1191:('',lambda a,b,t:a*a+b*b-2*a*b*math.cos(math.radians(t))),
1252:('',lambda a,x,y:3*a*x**2),1548:('',lambda *x:statistics.pvariance(x)),
1608:('',lambda n,r:math.comb(int(n),int(r))),1969:('N m',lambda f,d:f*d),
3850:('μA',lambda b,i:1000*i/b)}
NUM=re.compile(r'[−+-]?[0-9]+(?:\.[0-9]+)?')
def pattern(q):return NUM.sub('#',q)
def value(s,unit):
    if unit=='J' and s.endswith(' μJ'):return float(s[:-3])*1e-6
    if unit=='N' and re.fullmatch(r'[0-9]+√3 N',s):return float(s[:-4])*math.sqrt(3)
    s=s.strip().replace('−','-').replace(',','')
    if unit=='₦':
        if not s.startswith(unit):return
        s=s[1:]
    elif unit:
        if not s.endswith(unit):return
        s=s[:-len(unit)].strip()
    s=s.translate(str.maketrans('⁻⁰¹²³⁴⁵⁶⁷⁸⁹','-0123456789'))
    try:
        if ' × 10' in s:
            m,e=s.split(' × 10')
            return float(m)*10**int(e)
        return float(Fraction(s))
    except (ValueError,ZeroDivisionError):return None

def check(q,templates):
    key=pattern(q['q'])
    if key not in templates:return
    slot=templates[key]
    unit,fn=RULES[slot]
    args=[float(n.replace('−','-')) for n in NUM.findall(q['q'])]
    target=fn(*args)
    values=[value(o,unit) for o in q['o']]
    matches=[i for i,v in enumerate(values) if v is not None and math.isclose(v,target,rel_tol=1e-8,abs_tol=1e-12)]
    if not matches and slot in {2149,2208,3014,3074,3196}:
        matches=[i for i,v in enumerate(values) if v is not None and abs(v-target)<=0.005000001]
    if slot==239:
        matches=[i for i,v in enumerate(values) if v is not None and round(v,1)==target]
    return slot,unit,target,matches
