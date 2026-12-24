'use strict';
// Non-security content fingerprint. Reject collisions when indexing the bank.
function itemID(item) {
  const key = JSON.stringify([item.subject,item.p || '',item.q,item.o.slice().sort()]);
  let a=2166136261, b=5381;
  for (let i=0;i<key.length;i++) {
    const code=key.charCodeAt(i);
    a=Math.imul(a^code,16777619);
    b=Math.imul(b,33)^code;
  }
  return 'q'+(a>>>0).toString(36)+'-'+(b>>>0).toString(36);
}
// Corrections that leave canonical choice ranks unchanged keep the historical ID.
const revisedIDs = new Map([
  ['q18vb4fi-18jmgf8','qt460cl-cipjij'],
  ['q8irco5-r5clsv','q1hl0541-1yi2fqn'],
  ['q18p6j5k-1kb4avk','q7ryh23-p20jqj'],
  ['q99ffu0-3fjyj4','q10s9tz3-1yklu97'],
  ['qxeeu0q-lonlam','q1ik5vlu-10jc5xw'],
  ['qjyvihg-flcx74','qtz4szj-7630ff'],
  ['qz897lo-l644m2','q1ebnnm3-psm3k3'],
  ['q11wh7b2-x4kbym','q1cppmyg-1iw0iiq'],
  ['qclw58l-og2lv7','qbnlz9s-wqavni'],
  ['qm663bo-lie7de','q1khi3ye-lbab7u'],
  ['quwntxg-vkbnqg','q1e7ky7h-6uzn5h'],
  ['q16av586-ugl84s','q1cgbayh-krnokp'],
  ['qejpl9c-hv3b3e','q10il552-1dozdu6'],
  ['qd9zqx-luh793','qwk4w05-1vcmq97'],
  ['q19gptwk-175isr6','qs5gbjc-x0hkfo'],
  ['q24tdkr-15ta69h','q1xdd0gz-y05mkb'],
  ['qcm0id1-jrwakx','q1xq5iql-qkmxg7'],
  ['q1xcv1p8-1n8r82i','qmwwiiy-192q2xo'],
  ['q5q21dn-uft4qj','ql19q5e-14s58ya'],
  ['qczdf0t-1fk2o67','qruicq6-7l0nj6'],
  ['q1itsur7-nxmrvr','qvpn7b4-a5plvs'],
  ['qaqh4pd-9k2xn','q1kejocp-vu4ovp'],
  ['qqn76f8-ch15fa','q1w3czd1-180816h'],
  ['qri9a96-1478krs','q1bunpmy-1gcvsbo'],
  ['q16zxizu-1mbc4cu','q1nolnhx-7ohg5n'],
  ['q1lvca2-syaa44','qmqvp8v-z1lutz'],
  ['q1745ee0-eg7b4q','q1h15nq1-1x0yy5v'],
  ['q1rkrfzt-1l1nzyh','qcyfuwv-1upgqgn'],
  ['q11a1ggs-26mvba','q1ijo75f-yid2of'],
  ['qvccyi2-1v21p7c','qbnbeor-yecatd'],
  ['q1ajxk9w-1gbe7wk','qe6gx89-qebpjj'],
  ['qmcioc0-e00awm','q1jz1n1c-13eu5u2'],
  ['q1ay1xpa-19uvxga','q7sh0uq-uqvup8'],
  ['q1v5lv3y-a12d7m','q4s1nbg-6mk8e6'],
  ['q1fumtdh-1vd12y9','qwwemn1-orn6mf'],
  ['q1iseycl-vrg8dt','q1n0vpqd-1nkjb2l'],
  ['qg5j4rv-gvbrvh','q1yzh7rj-1vuyjsb'],
  ['qh0fie7-1fsmnlr','q11az04v-gwdrcz'],
  ['q14a7eib-155rk3b','q1awg7uv-1am7lvv'],
  ['q1u3ma76-pdgpwi','q1sl72hw-89024e'],
  ['q1fa1frt-au94kr','q1acnblv-1xvcwon'],
  ['qgvs6n2-1xpnadc','qgy599y-vo0qeu'],
  ['q1n8u60v-43aohn','q1eh13oj-1syqglj'],
  ['q1j9dhdj-3bbymb','q886ogz-gotl85'],
  ['qrg84jt-mcioul','qzeqv2t-p5c4a9'],
  ['q1fdx7m4-u0rngu','q18wp39y-1ckcu36'],
  ['q565vh2-hdsytu','q62ighj-1gd06x1'],
  ['q1uqmqj1-8ovt8n','qkjcvqs-1e23nk8'],
  ['q1b2eunb-nipbjh','q1shxezo-17ppaa4'],
  ['q1wfscc9-1a80g7x','qltivph-zyszjz'],
  ['qanq5od-no58yp','q1m5ehvo-pimk50'],
  ['qzcsop1-1wo96w5','qhysujl-xxw35d'],
  ['qzqf3us-16no3wc','q1pkrgj4-kws1r6'],
  ['q12n53m8-7v8pq4','q14pzvc3-sa5s0z'],
  ['q1rrtehu-13a2t2u','q1lu1ai8-1htciv6'],
  ['q1anpuzj-1n33bb','qkntmig-sg6ufy'],
  ['qu9yvyd-1o9x12b','q1mzsb3s-1xq835y'],
  ['qtjr98w-p17rxc','qs5dgpc-1fak4c6'],
  ['q1edju9m-5nljk','q1xvhgle-1800j08'],
  ['q422kz6-od6hu0','q1cv4g89-63sjgx'],
  ['qhfoujl-e1lvl','qkpu3gs-1f9pk10'],
  ['q1l4qabx-1hjimfr','q1n53nx8-a1wwry'],
  ['q1usyjid-3ime4t','q1p6ro0-1nt7dt4'],
  ['qc4655f-opkj5x','q11r6gn8-om05b0'],
  ['q1dau2ua-1ikkmc4','q1bkf2jg-11gqbow'],
  ['q1ve7cgs-a9mgeo','q1rqu949-gxayax'],
  ['q1m6usss-z1gl1y','q1b0iuos-yaqjf6'],
  ['qpxi6ze-1eq2cxk','q57itr1-hz4zdt'],
  ['q1328lnr-4xpez9','q16rphb4-13betow'],
  ['q16idhgk-uh612k','q1ui6usf-1v2er05'],
  ['q6cqake-gkyuqs','q1nkvwxq-15eskf4'],
  ['q9s0m21-qbjliz','q1s8dljy-5j7iea'],
  ['q31beaa-7w0ahi','q1fgxo7t-fl2mvn'],
  ['q185w5u3-16luxo3','qvsc1hy-bkl2tm'],
  ['q1j29oe8-zk317o','q1o7rf9t-1h9570h'],
  ['q8hlp4g-1n5votk','qg4rpqd-1huylzl'],
  ['qxt1pm4-ecqs4s','qj5oreh-blqukp'],
  ['qd4uimn-1dttm29','qshi9mi-1r5ztzc'],
  ['q1mgnn3z-89hc09','q6nohnx-bff1wt'],
  ['qahrg7e-1zgk32','q12bwfan-ges8wn'],
  ['q4a6q1g-1n0tm14','qej64e2-1a20ylo'],
  ['q1u6nvdb-51j5nx','q1t2kz38-g7k2wk'],
  ['q1m9x20a-19he6wg','q5z10k9-1v28gol'],
  ['q2b7fgz-1vyrokh','q6auum4-z9cvqw'],
  ['qzs0yq-1s1eh2y','q19ii94g-7jz9cu'],
  ['q1o2iy1v-q1khgd','q1jo3yju-1ahan8k'],
  ['qyaa4ym-12gzyqo','q1kfedaa-hfypgk'],
  ['q1rwcchd-1tomm23','qq52ste-1toxf3m'],
  ['q1jxj7w0-1ake6v6','q1os6235-1muz7c7'],
  ['q9g7uon-ul72k5','q19esxbg-16mp0to'],
  ['q1wh46em-12ig5mq','qj02pvm-1x2b96u'],
  ['q15ga75h-1f72593','qxpyam4-qolqcu'],
  ['q1fixzof-1l4fzit','q4aokxk-uk5lsc'],
  ['q1swcv33-nkr4wx','q1tx3acu-i836o4'],
  ['qfsebmu-7t3c7o','qmbv345-13m7k3x'],
  ['q6tnwp1-1d9khg5','qii3n7x-1n423tb'],
  ['qr6qzze-10dzidu','q1xkkp50-9qdpgu'],
  ['q1l6hpcs-n896ns','q1rhix45-1lg6v9x'],
  ['q17c1jr5-uzeeld','q1jf3fcv-jlzl4b'],
  ['qxpcyfu-c2ti6m','q1r1xw0c-1yq58ok'],
  ['q1i85tl7-1xfpvxr','qnsi69e-tgmqbs'],
  ['q6pcln9-njz211','q1y80ovz-7sczan'],
  ['qyu75yh-175dinv','q1oiyey0-y60cg0'],
  ['q1r6xhqc-oq4wka','qlqypfr-1uopnkn'],
  ['q23nbs2-7oxz66','qjy7o1f-2pd6w3'],
  ['qeu0vga-2x6hxm','q15ppvrv-1uwrbp'],
  ['q17hn5se-tvjttw','qa2benp-1uu1awh'],
  ['q54xw40-1lmgiva','q1obpw74-1dorlmi'],
  ['q1dotls9-1hcmkr3','q1p2vsd8-18tr8ro'],
  ['qnv04x-p4p925','qrs5tto-1nhbfce'],
  ['q1dm57gu-y5k3ba','qi1lv0s-hlkypi'],
  ['q1l9op22-dc1n6m','q1xgtpl2-1ln4rny'],
  ['q1po88vp-1y2qtkh','qxrth7l-12q3wer'],
  ['q1w63vbs-pr9y42','q7qd494-k4qrhk'],
  ['qkaa4ex-1im8d0l','qswpuv0-imm0pi'],
  ['q1u6b0wy-4umeg4','q3ao1h1-1odvnvl'],
  ['q17a8c9q-71tite','q1io25pd-157j9up'],
  ['q1hx9iz0-154isxy','qvs7b6c-1ekv7n8'],
  ['q1qohl6c-1n06hdk','qtlu4v-ujb139'],
  ['q2yu5me-16iz166','qnqb92x-1izit5v'],
  ['q9e0zhr-unjbox','q4yhght-jgtxo3'],
  ['q1yt2m7j-1ybrp0z','q1be869k-gn86sc'],
  ['q1brlqfl-aoufxr','q1fawmla-a2qlk'],
  ['qrbxun6-1ndqnnk','q1lqa73f-1cnzjov'],
  ['q6pnqna-10aajg2','qtv2v29-1qvli5h'],
  ['q112lvxh-1poswrt','qqmna23-15nt7it'],
  ['q1imds2q-1y0xtj8','q1qmvk8b-12xclyx'],
  ['q1yab3sl-13q9n67','q1f0oyf6-19249oe'],
  ['qay7ppt-5echef','qbte0m6-18h4yqu'],
  ['q1yg3tmn-1o3767d','q1xjaq2g-340ko8'],
  ['qnum257-z9p4lh','q10xw1mx-14i7v6v'],
  ['q8f1j9t-1tkn7hp','q1mjnn44-2p7528'],
  ['q3fwrkk-hc4yu0','q1a5mbxn-bqixkt'],
  ['q1iwrp1i-1mrjxno','q6ks1k0-67g88'],
  ['q17trp3i-1ofgn0q','qemh5k5-19c33br'],
  ['q1bikrw1-4lwiht','qdtzfbu-1elx34i'],
  ['q1b4uvtd-1gqe2m5','qgk1dbd-1eueoq7'],
  ['q1gn3ve6-ypzg96','qbw19cm-1fwurg'],
  ['qa9hiqm-g37mc0','qu0rqhl-1pae4j7'],
  ['q1qclyxx-1t4wju5','q1cc8a2j-1q29m0f'],
  ['qgb7owo-ysulxq','q1h3ro7w-inke6o'],
  ['q1qnil9m-187ckam','q1kzla31-1yilqb'],
  ['queam5l-wq2atr','qsl41ir-oi2yc1'],
  ['q1y20f2i-5tuxcc','q7mxo6o-jmfh1g'],
  ['q11lbv1-1npl51n','q1nkdia5-1983qpt'],
  ['q1dn351p-ehr1r9','qzyam9b-11ceg49'],
  ['q11k74ye-1r76e1w','q1xf03uw-627sbw'],
  ['q1rpk7tl-3b1rcj','q15ug66s-1rfkqaa'],
  ['q1lwz4e2-pe2zcw','q1o5v1az-vvcbqx'],
  ['q1rv4ge1-1pzuic1','q167o9hx-uaq9s7'],
  ['quwvum5-ncsf91','qh08yhe-79ciuy'],
  ['q19v1k8y-8vrjh8','q1fsx06p-17ekxhv'],
  ['qihxo4t-n6srn5','q13xdjzy-5ivoqo'],
  ['qiojd5k-1l2wkx4','q19493aj-adtzuz'],
  ['q5my2lx-167f9up','q3vbzpq-a2472m'],
  ['qtqtaw2-ux7kau','qtb88dv-894fmz'],
  ['q6dzy6y-18k0ge0','qfn0zp-1snb4ef'],
  ['q9a1l32-1147gxu','q1c4xizu-472fjm'],
  ['q1gegquq-u9trnm','q1of5t82-8vph4e'],
  ['qhvk5ot-1mlk77p','q1undqmp-ap9t8l'],
  ['qi2n2le-1ov9osy','q1lmarjp-1nk4xkj'],
  ['q1og4cj3-110f1t','qb6a1vw-y5td04'],
  ['q1g45qzl-xp31jp','q1ea7x9b-7rgjj7'],
  ['qmvkere-3k5524','qcwy9p0-bvbz4q'],
  ['qi83y9x-187jzyf','q1kidm79-uzgd9p'],
  ['qlkysiy-64qycq','q1f0qdle-17s5khk'],
  ['q1w6w2pl-vnfn2p','qn7ae8m-149hou8'],
  ['q1aw1kvc-1d49eeu','q1dwpqxl-12ac8hf'],
  ['q174ofd6-1a0qg7i','q9jl26a-g6xm6w'],
  ['qzm8i2r-epgzpf','q1jt3fyl-9a0qsp'],
  ['q106hzw2-1mr2m9q','qymta89-1sb7nlb'],
  ['qfw1bjd-ilzo47','qo7big-30gpty'],
  ['q1bpd6hp-1dqj6qh','q1bk4xwl-1h5s7yf'],
  ['q1lu8652-1w03o9i','q81j6p-ysnqr7'],
  ['q1rnrgvq-37yr5u','qisxfa5-1yfwhbj'],
  ['qolunt8-19urk0k','q1yjqywp-t86tv3'],
  ['q1tr16de-1klbqa6','qahml5c-1f3t9bi'],
  ['qp6o79h-1q8jnpb','q1uva8vo-1c5fi5e'],
  ['qqoidlh-5xziab','q6hy9df-bspo61'],
  ['q1o2z2sh-9rlep9','q1iveavc-dklcna'],
  ['q1yi69dz-y3dztb','q14yp84o-1314dw8'],
  ['q1ui63kc-1j4hmeg','q9x9rbs-14jpohu'],
  ['qeyriyw-l18594','q1tom256-1ococcm'],
  ['qus814y-1r0p8f8','q1gqcws7-one3np'],
  ['q1b4t66k-19gkyvq','q1gskz8e-7e85q6'],
  ['q1qa9pof-1bvyko1','q12in6yv-10wpe5l'],
  ['qn3u0c1-81jrdb','q1ruz822-1r070pu'],
  ['q1dlk5om-eti4ja','qkeqqr3-1klu6dt'],
  ['qna9ej-uem6p7','q165jdwi-yylpqs'],
  ['qstcvt2-1cn9ija','q1sp4eq2-r2kb4g'],
  ['q1wnywot-1q2ua4n','q1529r88-1yg4vj4'],
  ['q15eis77-1ymxmz7','q75huas-1qbjzyq'],
  ['q210x32-t3meww','q1qsedh-fsi843'],
  ['q1o50geo-1nxkypm','qs1jqzm-1y846pa'],
  ['qkq361g-ga918a','q18bs3ns-1xr1rrk'],
  ['qegop8h-crzmb','qia0ic8-1qzatfs'],
  ['q1if9gu7-1metrl','q3hap20-1p9i7xq'],
  ['q1y9akeh-i3kh23','q646t3v-12jo9e3'],
  ['q19xvvxd-ouc2jz','q11r4cfq-1bnves4'],
  ['q14555t2-1lspnqc','qusuk2n-x7ua3'],
  ['q11axpah-isgh1l','q1g0306k-i2sg9m'],
  ['qx57w6r-16vf0n5','q159lm5h-1wr2unx'],
  ['q1oatijw-1efqi9a','q14gvwe1-128jhmz'],
  ['qihrxkl-mpmjo1','q10t3ynb-10dcien'],
  ['qleycxc-1q810mq','qrxw5fb-1f2dfcn'],
  ['q1kg6fjo-y8mpye','q10xksgm-s0ce54'],
  ['q1h67ret-153vtr1','qnpuzfk-17yazi0'],
  ['q125rnq0-16c2jm6','q12wib4y-134ux0w'],
  ['q1igc7al-yna11n','qutts1e-1mjqwb2'],
  ['q1nxgj25-1cuzxkp','q5pbddj-1vzjkg7'],
  ['q6hucf3-fiu1hx','qcupey8-ibx61c'],
  ['q13jschf-1p01er3','qpgvym3-1hsjto1'],
  ['q1a9zhwt-1eujem5','qrs8mhm-6w6k6w'],
  ['qyni9t1-1lozn3l','qjj37gn-108woy7'],
  ['qr1u9t-1gg0xk1','q1ccr28q-1q5hqsk'],
  ['q36g6ri-nisbrm','q19nh7r2-1anj1os'],
  ['q1hk2to7-nfms6n','q1366zis-cthm5m'],
  ['q1f1zpc1-bgtxfd','q11jg8l5-11kvzon'],
  ['q1pse3gz-fr8ygv','q1wcxzlw-m2f6nu'],
  ['q1wjfqup-1g99n7r','q5s2ykp-4g8py1'],
  ['qhr2b42-cdahxg','q1vvuhsj-2xbm3l'],
  ['q1cofrqr-8kfcl3','q1o8datw-i22bn6'],
  ['qvni5t9-185dk2j','q1f5a6tn-9cbj51'],
  ['qyy88p5-1e8rnov','q15rnfq0-vq7uy'],
  ['q1s10f90-urm1xc','q1gi7rmu-lv6mim'],
  ['q1qgs4s6-1vy93uk','q1u43k3j-eptv2x'],
  ['q1ms0js4-119hf0w','q2v3bci-qwize6'],
  ['q1bu0rlj-2cx60v','q14hkics-1fqtkq'],
  ['q27njuu-1xxms40','qsar478-15wk6y6'],
  ['q1xn9m07-1odpap1','q1i4b3ge-1237wg0'],
  ['q4k1egr-vfrq4l','qrgvxob-l7x07v'],
  ['qxd8i7d-fn70m1','q16sob24-16dm6d8'],
  ['qpt7at1-1txwayn','qnj5jsn-vsd1s1'],
  ['q1uhvd73-jnl2ad','q15dh96f-5xpe3'],
  ['q1l2pdkr-fhtz45','qd8f3v8-12yoygw'],
  ['qgpnsj3-1g923y9','qaefq2p-k69ddr'],
  ['q1uwgh8s-by7mpq','q1kej4pm-9zbgzk'],
  ['q1g1xvm-j78436','qo17psb-1gn0vrr'],
  ['q1hyc21d-1q9cpvl','q1u9wzvw-180874g'],
  ['qki6dw7-1q62cr9','qxfyi3q-pohwhw'],
  ['qny36i5-ytyzll','q62mu8i-vmuxvs'],
  ['q320lxy-1ta4hic','qiyo987-1k6cby5'],
  ['qh3fgz3-oxx7vv','q1eficxa-belsje'],
  ['q1x30kbb-16x9hqx','q1arcv2c-19fn1xg'],
  ['q1hb12ql-8a9qo7','q1igo7v4-1v6f6om'],
  ['q1wbo9oa-d7bxsc','q7wsw8z-14ifz31'],
  ['qdc6zfb-15xbtsv','q1a9qn68-1a6wwvi'],
  ['q5anmuh-1ixxx33','qhjty0a-h3e4ge'],
  ['q1jhzkey-11rmbk6','q32brvf-1t0r9hz'],
  ['q7y8jzx-1y1fo11','q78ppic-q3p7n8'],
  ['q3xu5wt-dxh3et','qkkxfbq-1oztlf8'],
  ['q1u8w5x4-334e2a','q1pjrnzt-144cz6r'],
  ['q1era877-167izrb','q19snttw-1kj0ily'],
  ['q1idbtwq-o8ryqe','q1157b2f-1csyy87'],
  ['q1ifh7jg-7hh51o','qrv4xk5-1g0gdgd'],
  ['q1sg3en2-tw7iv4','q12qt71x-rrgfch'],
  ['q1glb2pr-1972kf3','q6x7tu6-1m7e4pa'],
  ['qyrqm3o-6aparu','qpias1t-v4jj6d'],
  ['q1jcnytz-1nd5j1l','q1vf5byo-1hwcis8'],
  ['q2ljxnb-1eg1z11','q1jbuit0-98caiu'],
  ['q1c15paa-1nf6dfc','q16eghz-14i4fp'],
  ['q1jwdjy7-36xcef','q1tjypi0-1ee1u2e'],
  ['q1bdvzel-gbl2i9','qhv9oj8-19yk38g'],
  ['q1lbqo3b-12ces9x','q1xrbmsg-1srm6dw'],
  ['ql2z6xo-17smwio','qrri94v-25u3f1'],
  ['q1ciygg0-1ufwona','q1jfesfp-cinemx'],
  ['q1k6u49k-nmc9x6','q8r0vrx-l9oqnf'],
  ['q14881dm-jumxe','qr2zj3x-grd7vn'],
  ['q1qj61pd-ekicp1','qtrrs48-19tl6dw'],
  ['qun4m2x-38oudx','q18rvtem-1mnedus'],
  ['q95x7pn-1wkcxa7','q1f2rzpg-1k0jj0u'],
  ['qt5liql-4jltnt','q18yiwh8-8iwn3s'],
  ['qj9h1ff-kwn4nx','q1msl0k-z74yb0'],
  ['q1qnueff-1klq6q5','qdjmpc0-93xxz0'],
  ['qd1kiiv-155n7j','qe9ihzy-z52e9a'],
  ['qlijh1e-xg7gq2','qtiknbx-1vighnf'],
  ['q1vfogkp-1ldfj7z','q1gwkms2-1ql5qgu'],
  ['qjob5do-8g6hac','q10jnol9-1ay5c5x'],
  ['qlyrzpq-18ffqy8','q29rldx-1dhgfpd'],
  ['qasiyqe-ixkuvm','qm0317p-zqyj8j'],
  ['q17pxxaf-xtkgtd','q1dsz118-lobh3g'],
  ['qw4wfoy-uudpcg','q1rigydz-1hem4ld'],
  ['qwmx16x-1ethk2p','qfvao8g-wlacfk'],
  ['qi2osl4-10z1fug','q2u3w3-16odhl'],
  ['q1srzi4u-vr7xu2','qfga473-77yj17'],
  ['q6j6ftk-mi2hk4','q14w5pfp-1tf5k6t'],
  ['qdqg0ib-bdlzot','q1x1eisi-1vwj09k'],
  ['q1dh2fqv-z5vt3j','qihraug-101hd96'],
  ['q1vdkit5-148a9ip','q18c4et2-b1antw'],
  ['q6ua05d-dv4z41','q1kq7uau-1bgn13o'],
  ['qpj74ri-1g8m2hi','q4jscu8-1p4i4kq'],
  ['q1t05fn9-1ge4jbp','q12cvn8e-1fjiwrq'],
  ['qlso7hr-xf1l93','q1n3qqkg-14b9wis'],
  ['q16ttkab-130odg7','q1531a8-pxdi5g'],
  ['q3vbpmi-rude34','q1j9z1td-1uybdgj'],
  ['q36l5hm-iizhxe','q3rvd78-8szfkw'],
  ['qz0wx0j-1gpshmp','qo2442l-onc36r'],
  ['q1pdenhh-1gnxbur','q11z56h7-rjqcrl'],
  ['q1d4h6h-rwleib','qmi2t7y-jbmlog'],
  ['q1juhjhm-16vjcbo','q1rjdjuk-upkah2'],
  ['q194b7xo-lymbnm','q1uk9lkv-1aqqb5d'],
  ['qn1vjgw-2dr2fa','qumylaz-hxn4hh'],
  ['q57alpz-8krw07','qee2kp0-1my2rg4'],
  ['qr3j3xw-1vpsb4m','qfps51r-qxsnj9'],
  ['q1fiq6g7-1ikqeo3','q180q790-19hn7u8'],
  ['qe0hcot-wfqzph','q1de45cy-1ez34vq'],
  ['qofvf0a-h53fro','q1ipsrzd-1pdbjl3'],
  ['qtl71qr-1l1xdep','q5bdecs-5bkg5u'],
  ['q1b0m3sk-83595i','q1vd31kj-xrrvxh'],
  ['qq91jio-16s32i6','q1yucf4n-17vdoy3'],
  ['q1qsycrl-1ai1svf','qw0b0m4-14umu7i'],
  ['q1xzku1k-3ovhmq','q1lyl0ht-1c8b5jb'],
  ['q6ehijy-e247am','qfvj3gp-wkr2iz'],
  ['qpg9itj-rogpw9','q16ecczg-izgk3g'],
  ['q1fck8an-1t9p03n','q1vr76za-ye1zba'],
  ['q1b6rjc6-1bjyk3u','q1l7o7y5-htiynj'],
  ['qre84qg-1gyewbo','q17lsvjq-18ygquo'],
  ['qzar7go-10qd0r0','qtjv0hj-cshn1l'],
  ['q163thzh-fi4zb','qoxakeq-vrfoia'],
  ['q1sfmoe9-zsca5h','q1cqj2ps-j72x9c'],
  ['q16m56xb-9ljc6z','q30zgnm-1kvf08u'],
  ['qol5tjx-34txd','qed2giy-1yva82s'],
  ['q1fgp343-1viz7p1','q1re1wvw-1x4ljf4'],
  ['q1gg6m7d-vgo39r','qohdj0w-129sa8a'],
  ['qiki6vh-nrikml','qstmro4-1e0qy7c'],
  ['qgtxru2-1hnwh3y','qbcv5un-3tzhp7'],
  ['qnkgqi5-h83mbj','q18efmq-1ewjc7u'],
  ['q1uond7y-1r4lym4','q4gwtup-1ypdc61'],
  ['q1z0p0j0-qcjfqg','q6avbed-23llnx'],
  ['qkmrdjl-15fp9nf','qsx8pno-1mzh7ku'],
  ['qmrlw0z-1pqv3wp','qxfci8k-1et40oc'],
  ['q1geo80v-70ikj9','qkh7922-11iqy9c'],
  ['qc6tzqy-t5a4ti','qq8dutv-dvdmzn'],
  ['qt7tyic-11pnn9q','qfotwlt-178o1xn'],
  ['q1neh8ba-1kie0t6','q1k8q3g5-iinmv3'],
  ['qx0rk7u-ku4mc','q1xy5x4n-tin881'],
  ['qpw5cld-1a5nlpd','qu0vyla-1p6mrwk'],
  ['qiynu33-1fu3g65','q18md6ri-1rw5d5k'],
  ['q1yacr9r-1rdt2qz','q1oegyj6-1mggb1q'],
  ['qmeebgn-1rld4h3','qjaw7ju-1npgqle'],
  ['qnfzoyp-1yvyvtr','q1oajyha-pjjpfe'],
  ['q9a9h7s-53biqw','q18q146l-1ul1dkd'],
  ['q1n992sf-r7nzi5','q1473jum-1q74o8o'],
  ['q1abgy3p-plh4xp','q1yy93s7-1f2hlt5'],
  ['qgv3jul-1mha1i9','qk20flh-i0rb11'],
  ['qe0n6tt-omfuo3','q1162jgk-1q06ebq'],
  ['qidgiha-1npb2zm','qnh7w43-11dnpev'],
  ['qi7bkx9-1v15c1t','q13m48l2-nc1vdw'],
  ['q1aur3th-vn9skv','q19oeo6q-1tg7cne'],
  ['qx8tl27-a8vjrj','q2fbn2e-qt5ybu'],
  ['q1v56hzd-1pcaoih','qoa6jbk-qubzh8'],
  ['qncrak1-1x2pvnz','qlbk14g-my4vey'],
  ['q1l11s1n-eynl19','qqdcx9c-2wx34o'],
  ['q8y2faf-svc1cp','q77lvso-10uoddo'],
  ['qmibvmc-1ox8n3g','q1hkbvdd-1gv42cp'],
  ['qieuqzc-cj9j54','q1ie3ot6-1ph8xh8'],
  ['qjlhnrs-2asmtu','q1n5s66h-lofi8n'],
  ['q1crx0fq-ridyxi','q1dn2sgh-cvhpo3'],
  ['qq5vk8q-18fm08y','q1vsaq4b-19kg93'],
  ['q6ivlca-1ck2jyy','qtgj76j-11qn673'],
  ['qfdn75j-xwcbgd','q8vdamc-1ay3u1k'],
  ['qzvev09-8cwn8z','q2teana-sxj17a'],
  ['q1ig5rb0-xyrwey','qm2ux0v-1uprnjz'],
  ['q1p05buc-84bo9c','qtx0lm7-m7tbp1'],
  ['q1fpgc8f-7fxl6l','q1krwx2i-syz9fc'],
  ['q11d95oi-12f4ohy','qzvbvc5-at9qqr'],
  ['qfm2do9-1m0wa55','q1h2vswa-t8w8ak'],
  ['q106meee-vx3xsq','qrr900t-1rkyam7'],
  ['q16ug3b6-1mck3wc','q1nal4r-4oiq9l'],
  ['q1jl8o19-1ibn9e9','qg39yie-bm2a8i'],
  ['q1opwnko-1pj315u','qc2cmwf-1pf4vhh'],
  ['qtks70o-1h5n8es','qh2cost-1ul0whf'],
  ['q7cqoqb-atoxf','qpd39cj-1sisj9v'],
  ['q1uwdwt0-ehxjbg','q23cwac-1h1bxpo'],
  ['quvosih-4nl129','q1fjrc1u-g7y97u'],
  ['q157mu09-16kjwk7','q1oicpte-1a5i36k'],
  ['q1q4rbn0-h48nqe','qc737sr-bbwvql'],
  ['q18ke6qn-1u446ux','q1fdsh8e-81c2qa'],
  ['qfamynb-14e3ta9','q8bw494-1yyvk22'],
  ['q65uyxb-r6gzkp','q1dann7y-16rqbxu'],
  ['q1d9tnmk-9axqls','q5c2fap-1euf6l5'],
  ['q918rjq-11souic','q1454odt-vc39vp'],
  ['qi1pfrg-k7dl10','q1n2pkqh-1evfitr'],
  ['qguhrxc-7am53o','q9kih47-86dg4l'],
  ['q1m4vtjg-1gmmc12','q1d3g319-1w6970b'],
  ['q1wpncea-1thbpgw','q1taaizb-86tktd'],
  ['qzo9jdu-43jrfm','qpvpt53-n7tckz'],
  ['qemjdgv-1h0qpp3','q16f6d1s-6e2pgm'],
  ['q14pk16a-10xn7yy','q1yh44j9-1wo3k2z'],
  ['q1u4ozbl-1f1yie9','qey4shl-18354et'],
  ['q1ayylcx-ppmthl','q1a05ccm-96bkl4'],
  ['q19xvmos-1koi4rm','q107yaf5-1jpj94j'],
  ['q4zng3k-48qec4','q8snqrt-gjsfgl'],
  ['q54r983-1brkdan','qannmdk-sqebsu'],
  ['q1aaiw33-1wy9aop','qtzhvv4-ezfxk'],
  ['qb4ene0-14mjqx6','qebr3un-czcegr'],
  ['qlm53bt-1ya6tvh','q1gojudc-9xcg6k'],
  ['qjqsp10-14synu4','qr9w51h-17c9mt9'],
  ['qzc18bi-1mmi0mi','qmn1cbn-1cbov23'],
  ['qlpo42g-7xr6v2','q2e19jt-19rc8dr'],
  ['q1h3iin8-2wq4cy','qt7z3ow-nff7l6'],
  ['q30trj7-zdqrx9','qdd679o-1f22wz0'],
  ['q79yw7m-1h2t42c','q1t48okl-b3p1t9'],
  ['q1yqv0wp-1wgr3bb','q8c7bm6-1d7r6uu'],
  ['q1xfc51y-b5jnbg','qr9scan-5bt0nx'],
  ['q1t91ehm-1d0greg','qogrtkv-18a5mll'],
  ['qbts8on-16ser9v','q1f50y7d-8f6w23'],
  ['q1i3xsg5-ay89hf','q1cit136-1pbw14i'],
  ['q1gwn3f4-1m7ru3q','q9b9om5-xsded3'],
  ['qrtnjv3-i4zqrv','q1t1bhv4-yneebe'],
  ['qflcq5m-8dii2a','q19vxgj7-1wz7p5v'],
  ['q1ctc34i-g1nk36','qcybm93-f5d8rn'],
  ['qrkaycj-uzaws7','qw4m5oi-yujnl2'],
  ['q1o7xsib-15ytvz5','q10dcjym-so7ek0'],
  ['qlbkr3p-1f8rmxt','qak4h2l-19dj26t'],
  ['qre749i-oy9srs','q1espme7-9uyt7b'],
  ['q86rqx7-ixwzl3','q1enk2jm-1yoe7cu'],
  ['q1qmyrmh-j3llix','qlsa0s9-t8l26l'],
  ['q1orvwga-1jgfqt8','qmdi3gt-1hxf5fj'],
  ['q1caswt3-1ppxktr','qmd0boj-1oikl5'],
  ['q1igit6-ks3po2','qnkocav-lg00od'],
  ['qdfnkgn-1wsgt21','q1ei5pq6-1vzm5iw'],
  ['q1cjtteh-1us71qx','q1h7gkvj-298ywz'],
  ['qegihq-10mmiku','q4mh5vz-7avbzf'],
  ['qpu02lq-1ujb8bo','q8bcqcg-sg9fvq'],
  ['qy03u3y-1cr5b0e','q1qhqbgq-cbmpd0'],
  ['q1juiqz9-k17ehd','qsgmk8g-1flf0xc'],
  ['q1c2tlrc-i0kbve','q4au9dr-vukgn9'],
  ['q1wkwo5v-1ckf10r','qx859rs-1g53vd0'],
  ['q1dgz2pt-1y7pf89','qbsvh3p-11ngzwb'],
  ['qh4h1fy-19k8h26','q1kbjk0w-18n5u04'],
  ['qtq9r4p-7qzfmd','qnhywtg-1trhfqm'],
  ['q1mlm233-78vu6n','q1j8xkdo-46a048'],
  ['q73i7d5-kr0caj','q1w0n4hu-1j3lh5i'],
  ['qbypkvv-odgsab','qk79601-1oe0zbf'],
  ['q1bnbf0z-risqfr','qr4iw3h-1o0ul59'],
  ['q179l6o0-ikem1i','q1tcpnf-bzie5j'],
  ['qlvwr77-1lo0a3x','q1tgc90d-6fqo9h'],
  ['qq8guc-1tq1njc','q1or0ren-1ymis57'],
  ['qd6v2fl-9xff7h','q1faapn5-25p305'],
  ['qvjunnu-1gfcl4a','q9yz5gw-1iz76ha'],
  ['q37kcwe-1qhzyn2','q1789ht-dvbmmv'],
  ['q1nt4b7y-171vrzm','q1y7hq0i-moryei'],
  ['qe4plux-1igwor1','q1sjgst-ixo70x'],
  ['qetmoz0-1fpb52k','qwu9r3o-1uoxqjw'],
  ['qdal2j-y6yff3','q8mjise-4747k8'],
  ['q1tkzplx-13j78h1','qd7jb0p-dhte3h'],
  ['qrhjaz9-1er74un','q4cfto5-wf0403'],
  ['q167baow-15hckxg','qe8n5oq-1b4edze'],
  ['qkw2t6o-1o71wwc','q1jp9l5j-18sh50r'],
  ['qr6dfgj-1o9v7cn','q86tzqh-14vi771'],
  ['q12fjgqc-vluwi6','qbyvyak-105uq4y'],
  ['q1oe9qzb-18uoeff','qjix80z-1ytlq7l'],
  ['q19kij7i-ovc93c','q1w79e06-1f8tqvo'],
  ['qr3rc8-1s3kq66','q14l5xe7-smrwsj'],
  ['qzwmhsq-hh7xcm','qj8vmwn-15elok5'],
  ['q11pguxu-18r3w4o','q1dnfy02-wplctk'],
  ['q2vjsk8-th8h9e','q88w6f3-wf0lzz'],
  ['qnt3rhd-19x8wfp','q12t9ebt-dyvifj'],
  ['q3sr6l4-l5d6o2','q14j2r4n-a60fy1'],
  ['qg7c5rb-3uf2w5','q1rvsti1-fa11pj'],
  ['qxfqkan-18qq0uj','q18vaxqn-pk84y5'],
  ['q1hu5pwz-1cxbc5n','q1t9dvun-3v4lrl'],
  ['qr9cq65-p5ed79','qab6p4s-1eirbd8'],
  ['q1mykf3d-vqook1','qh4anej-dp168j'],
  ['qa2f4ox-tap6lf','qo0zqhf-79nd8n'],
  ['q9vzmab-1vq2lot','q14i02g-1rmr7gy'],
  ['qwh07qo-10orbj4','q6nkir2-h49t16'],
  ['qefuq86-hvtw2g','q1hp4wsx-m7ksnp'],
  ['qwjhvlo-1l3vney','q1xafl47-1lgtknn'],
  ['qoverxy-48fhxi','q1y108c-hpauys'],
  ['q8y2wyn-1gl6ggb','q3bkokv-nnaozx'],
  ['qzu2uc4-sesus0','q1kx3fef-1p0dq2r'],
  ['q1sobng6-12eldk0','q8tm708-1pe5ia'],
  ['q1vnpejx-19ew4tv','q8b8ta4-1nibyk4'],
  ['qr86200-1y1tsk8','q1s62663-1uc3r2t'],
  ['q1f59fw6-1r7t7pc','qgn8i61-1ylvd8t'],
  ['q1utk0j8-1ranr42','q5nlpmo-3qex4c'],
  ['qjoetxe-ci1js2','q1ks14pi-sfyt1o'],
  ['q11p14qx-o37t11','qfmkweb-90vn3v'],
  ['qwao01s-417pn6','q19aurh8-ihwzwc'],
  ['qs3rdsb-d9t4e1','q9bootx-z9qt5'],
  ['q1q8x28x-1e4kivx','q1oahvvj-16y3l47'],
  ['qmjb80c-eg9t56','q3smgqv-3q8i93'],
  ['q1u4sy56-jnor52','q5d23qa-8fbd5w'],
  ['q1u8go8j-6yhif','q155dmvj-vhenp9'],
  ['qsuzudu-108sote','qvf4j00-1t2lu98'],
  ['q35y1pk-o4jjq0','q6v8xoo-139lx8w'],
  ['q1axt0n8-abt16u','qrxmzm5-1sxddjd'],
  ['q6pc2qf-zb7ot1','q1s14fc8-o8xwvq'],
  ['q1d1aqxf-1g4haxh','qgqe1fc-1ogxjzm'],
  ['q1ahvvki-4lyula','qypjvsd-1o4jh9j'],
  ['qfa0vv8-ssga4','q7cgpbu-1mia3sg'],
  ['q2fne3z-1nijukv','qpvpq5b-1ezoj5z'],
  ['qsfk5ue-r9zfu','qxe2jn1-1thkjx7'],
  ['q3zp6ho-147fdce','q9froe2-1pt9qam'],
  ['q1l4aqaz-hj9kj','qlb72p-l84grb'],
  ['q1wleobn-m3qbv5','q1g4ktd9-1a4lytv'],
  ['qph085f-lipoyp','qw6vx2w-1k2mejo'],
  ['q911304-knksmu','q16exogn-1qxvzkt'],
  ['q1ia6x9-kw134j','qnjmf8v-kr255p'],
  ['q7svjd4-olkj4s','q1kfeh53-1is23f9'],
  ['qyrcjy-vlemu','qh2mudl-obqhxv'],
  ['q5aimv2-crxy6k','qxv493k-1raaevk'],
  ['q1gfld92-sdr8mm','q55pegg-14grepq'],
  ['qrczuvk-4pwhwy','q1iy7f8e-39mlko'],
  ['qkbfmh0-a8t7nu','q7goz7j-16e6lbv'],
  ['q1xzuh31-rmerwd','q1rrv6ow-1i2xq6u'],
  ['quxqlyx-1bvhbe1','qqdhqoh-lszljf'],
  ['q7wklfv-jj76ud','q115azy5-n4zn5x'],
  ['q404sgi-n5i296','q18fwd2f-628env'],
  ['q1x11lx0-151988','qcpg8kw-5sw04e'],
  ['qx1yqsl-1n0atv9','q1bfzui9-1yu64oh'],
  ['q1tss7gc-1evmste','q2idfyq-1gnh2q'],
  ['qytirt6-1k09yty','q1vvfio7-19i5id3'],
  ['q1ansb6g-v72lbu','q1c4oopw-qq1w2w'],
  ['q1gkxszb-1inukqh','q1ejdnwp-hs78sr'],
  ['qil3egm-1vfutw','qqk2l14-oponiq'],
  ['q18wlo5d-1coxp4n','qs2nahc-tizevq'],
  ['q18ts05u-1si2922','q14w5tnl-es024h'],
  ['q1cpajlq-eajbjg','q1nkd9kq-1w2lhcs'],
  ['q66ojz4-1qho67q','qswqtrf-unmzk7'],
  ['q95c0e8-o2lop0','q1rm9z09-1ictut'],
  ['q1286lt0-147mz78','q3w8w7u-11hqrp2'],
  ['q9su43x-vikmc3','qzst1i4-7m1ema'],
  ['q1jnta09-1tc8uyz','qnoh104-14glin6'],
  ['qv50kyx-ac8vs3','qhdssby-1n07wk2'],
  ['q12bnekg-13zsexs','q1mvpdzt-10pyo51'],
  ['qw4o6cj-er2upx','qxsl4lp-1k4ca6x'],
  ['q1gru1fa-2qzsa','q16l35w8-nn7x1q'],
  ['q1fuwkbu-1vtf212','q19kvest-10skf7b'],
  ['q1qax0hk-11s2y5w','q1t8j2pl-17iphk5'],
  ['qdhe89y-1ozbs3e','q107j854-1mmrlu'],
  ['q1c2de0c-55g7ky','q1khkpc0-1qa7126'],
  ['q1facxmy-kn8s1q','q15v7apg-sy1u4c'],
  ['q2k6xta-t731f8','qpobs3l-s2dao5'],
  ['qk0357-7oae0b','q1luy2z9-13etf0j'],
  ['q4obrw6-13mw68m','q1hvkpds-s7t7ru'],
  ['qu6hu8g-10mdxuy','qi4kh5u-3orp0m'],
  ['q1kgajob-igmqq9','q1jhl9k-7urf8c'],
  ['q10jj0yf-k20n2p','qvgtire-10xxjr4'],
  ['qbh4jmb-1o5ru6p','qcopffb-1t5udyd'],
  ['qz4v89s-10kb30i','qgtivr0-1grtvfi'],
  ['q119gs03-1qqskyp','qjndkme-5l58n2'],
  ['q1rd6foi-nbn6aa','q1fjkxy-1t2252e'],
  ['q15fyhox-1dx1qyd','q748879-1ouhe95'],
  ['q391dit-10xhyf5','q1v4v1cr-1tq132z'],
  ['qk9dzrr-kybb1','q4vl8rb-12z0rt5'],
  ['qvz18pa-1rls1gy','q13sfy5l-n8x7k9'],
  ['q133th0q-wxbtp8','qfuo7i8-1m3cis2'],
  ['qqoff7i-2tjrpo','qllqvjc-1889wau'],
  ['q1co9afo-6rr73i','q1rv0y8z-npje5x']
]);
// Preserve saved choice IDs when revised distractors change lexical rank.
const priorRanks=new Map([
  ['ql19q5e-14s58ya','0231'],
  ['q1w3czd1-180816h','0213'],
  ['q1bunpmy-1gcvsbo','0312'],
  ['q1nolnhx-7ohg5n','0213'],
  ['q62ighj-1gd06x1','3210'],
  ['qkjcvqs-1e23nk8','2013'],
  ['q1shxezo-17ppaa4','1230'],
  ['qltivph-zyszjz','1203'],
  ['q1m5ehvo-pimk50','2031'],
  ['qhysujl-xxw35d','1203'],
  ['q1pkrgj4-kws1r6','3201'],
  ['q14pzvc3-sa5s0z','2103'],
  ['q1lu1ai8-1htciv6','1203'],
  ['q1xvhgle-1800j08','2301'],
  ['q15ppvrv-1uwrbp','1230'],
  ['qa2benp-1uu1awh','2013'],
  ['q1obpw74-1dorlmi','0213'],
  ['q1p2vsd8-18tr8ro','3102'],
  ['qrs5tto-1nhbfce','2013'],
  ['qi1lv0s-hlkypi','3012'],
  ['q1xgtpl2-1ln4rny','1203'],
  ['qxrth7l-12q3wer','2103'],
  ['q7qd494-k4qrhk','0132'],
  ['qswpuv0-imm0pi','1032'],
  ['q1io25pd-157j9up','1032'],
  ['qvs7b6c-1ekv7n8','3120'],
  ['qtlu4v-ujb139','0312'],
  ['qnqb92x-1izit5v','0312'],
  ['q4yhght-jgtxo3','3102'],
  ['q1be869k-gn86sc','3021'],
  ['q1fawmla-a2qlk','0213'],
  ['q1lqa73f-1cnzjov','0231'],
  ['qtv2v29-1qvli5h','1032'],
  ['qqmna23-15nt7it','3102'],
  ['q1qmvk8b-12xclyx','1032'],
  ['q1f0oyf6-19249oe','3012'],
  ['qbte0m6-18h4yqu','0132'],
  ['q1xjaq2g-340ko8','3012'],
  ['q10xw1mx-14i7v6v','2301'],
  ['q1mjnn44-2p7528','0132'],
  ['q1a5mbxn-bqixkt','2031'],
  ['q6ks1k0-67g88','2103'],
  ['qemh5k5-19c33br','1032'],
  ['qdtzfbu-1elx34i','2130'],
  ['qgk1dbd-1eueoq7','1203'],
  ['qbw19cm-1fwurg','0321'],
  ['qu0rqhl-1pae4j7','0213'],
  ['q1cc8a2j-1q29m0f','3021'],
  ['q1h3ro7w-inke6o','1230'],
  ['q1kzla31-1yilqb','0231'],
  ['qsl41ir-oi2yc1','0312'],
  ['q7mxo6o-jmfh1g','2031'],
  ['qzyam9b-11ceg49','2103'],
  ['q1xf03uw-627sbw','3012'],
  ['q15ug66s-1rfkqaa','1320'],
  ['q1o5v1az-vvcbqx','3021'],
  ['qh08yhe-79ciuy','3102'],
  ['q1fsx06p-17ekxhv','3021'],
  ['q13xdjzy-5ivoqo','3102'],
  ['q19493aj-adtzuz','2031'],
  ['q3vbzpq-a2472m','1230'],
  ['qtb88dv-894fmz','1302'],
  ['qfn0zp-1snb4ef','1023'],
  ['q1c4xizu-472fjm','3021'],
  ['q1of5t82-8vph4e','2103'],
  ['q1undqmp-ap9t8l','3210'],
  ['q1lmarjp-1nk4xkj','1302'],
  ['qb6a1vw-y5td04','2013'],
  ['qcwy9p0-bvbz4q','1203'],
  ['q1kidm79-uzgd9p','1032'],
  ['q1f0qdle-17s5khk','1023'],
  ['qn7ae8m-149hou8','3201'],
  ['q1dwpqxl-12ac8hf','0132'],
  ['q9jl26a-g6xm6w','2130'],
  ['q1jt3fyl-9a0qsp','0231'],
  ['qymta89-1sb7nlb','2301'],
  ['qo7big-30gpty','0321'],
  ['q1bk4xwl-1h5s7yf','2130'],
  ['q81j6p-ysnqr7','0321'],
  ['qisxfa5-1yfwhbj','0213'],
  ['q1yjqywp-t86tv3','2103'],
  ['qahml5c-1f3t9bi','0132'],
  ['q1uva8vo-1c5fi5e','3201'],
  ['q6hy9df-bspo61','0321'],
  ['q1iveavc-dklcna','1023'],
  ['q14yp84o-1314dw8','1032'],
  ['q9x9rbs-14jpohu','0312'],
  ['q1tom256-1ococcm','2103'],
  ['q1gqcws7-one3np','3201'],
  ['q1gskz8e-7e85q6','1023'],
  ['q12in6yv-10wpe5l','1032'],
  ['q1ruz822-1r070pu','1032'],
  ['qkeqqr3-1klu6dt','3210'],
  ['q1sp4eq2-r2kb4g','3210'],
  ['q1529r88-1yg4vj4','3201'],
  ['q75huas-1qbjzyq','2103'],
  ['q1qsedh-fsi843','1203'],
  ['qs1jqzm-1y846pa','0321'],
  ['q18bs3ns-1xr1rrk','2130'],
  ['qia0ic8-1qzatfs','1032'],
  ['q3hap20-1p9i7xq','2103'],
  ['qusuk2n-x7ua3','1023'],
  ['q1g0306k-i2sg9m','3021'],
  ['q159lm5h-1wr2unx','0231'],
  ['q14gvwe1-128jhmz','3102'],
  ['q1u9wzvw-180874g','0132'],
  ['qxfyi3q-pohwhw','2013'],
  ['q62mu8i-vmuxvs','3012'],
  ['q1eficxa-belsje','0132'],
  ['q1arcv2c-19fn1xg','1023'],
  ['q1igo7v4-1v6f6om','0132'],
  ['q7wsw8z-14ifz31','2013'],
  ['q1a9qn68-1a6wwvi','0132'],
  ['qhjty0a-h3e4ge','2013'],
  ['q32brvf-1t0r9hz','0132'],
  ['q78ppic-q3p7n8','0132'],
  ['qkkxfbq-1oztlf8','2013'],
  ['q1pjrnzt-144cz6r','2013'],
  ['q19snttw-1kj0ily','0132'],
  ['q1157b2f-1csyy87','2013'],
  ['qrv4xk5-1g0gdgd','0132'],
  ['q12qt71x-rrgfch','2013'],
  ['q6x7tu6-1m7e4pa','0213'],
  ['qpias1t-v4jj6d','1023'],
  ['q1vf5byo-1hwcis8','3012'],
  ['q1jbuit0-98caiu','1023'],
  ['q16eghz-14i4fp','0213'],
  ['q1tjypi0-1ee1u2e','2013'],
  ['qhv9oj8-19yk38g','0132'],
  ['q1xrbmsg-1srm6dw','2013'],
  ['qrri94v-25u3f1','0213'],
  ['q1jfesfp-cinemx','1023'],
  ['q8r0vrx-l9oqnf','3012'],
  ['qr2zj3x-grd7vn','0132'],
  ['qtrrs48-19tl6dw','2013'],
  ['q18rvtem-1mnedus','0213'],
  ['q1f2rzpg-1k0jj0u','2013'],
  ['q18yiwh8-8iwn3s','1023'],
  ['q1msl0k-z74yb0','0213'],
  ['qdjmpc0-93xxz0','0213'],
  ['qe9ihzy-z52e9a','0132'],
  ['qtiknbx-1vighnf','2013'],
  ['q1gwkms2-1ql5qgu','0213'],
  ['q10jnol9-1ay5c5x','0132'],
  ['q29rldx-1dhgfpd','0213'],
  ['qm0317p-zqyj8j','2013'],
  ['q1dsz118-lobh3g','0213'],
  ['q1rigydz-1hem4ld','0132'],
  ['qfvao8g-wlacfk','0132'],
  ['q2u3w3-16odhl','0132'],
  ['qfga473-77yj17','0132'],
  ['q14w5pfp-1tf5k6t','0213'],
  ['q1yy93s7-1f2hlt5','1230'],
  ['qg39yie-bm2a8i','3012'],
  ['qc2cmwf-1pf4vhh','1023'],
  ['q1454odt-vc39vp','1023'],
  ['q1n2pkqh-1evfitr','0312'],
  ['q9kih47-86dg4l','0213'],
  ['q1d3g319-1w6970b','2013'],
  ['qpvpt53-n7tckz','1023'],
  ['q1yh44j9-1wo3k2z','0312'],
  ['qey4shl-18354et','2013'],
  ['q107yaf5-1jpj94j','3012'],
  ['qannmdk-sqebsu','1023'],
  ['qebr3un-czcegr','1023'],
  ['q1gojudc-9xcg6k','0213'],
  ['qmn1cbn-1cbov23','0132'],
  ['qt7z3ow-nff7l6','0312'],
  ['q1t48okl-b3p1t9','0312'],
  ['qr9scan-5bt0nx','2013'],
  ['q1f50y7d-8f6w23','0312'],
  ['q9b9om5-xsded3','3012'],
  ['q1t1bhv4-yneebe','0312'],
  ['q19vxgj7-1wz7p5v','3012'],
  ['qw4m5oi-yujnl2','2013'],
  ['q10dcjym-so7ek0','0132'],
  ['qak4h2l-19dj26t','2013'],
  ['q1789ht-dvbmmv','0132'],
  ['q1y7hq0i-moryei','2013'],
  ['qwu9r3o-1uoxqjw','1032'],
  ['q8mjise-4747k8','0213'],
  ['qd7jb0p-dhte3h','3012'],
  ['qe8n5oq-1b4edze','0132'],
  ['q1jp9l5j-18sh50r','0213'],
  ['q14l5xe7-smrwsj','3021'],
  ['qj8vmwn-15elok5','0132'],
  ['q88w6f3-wf0lzz','1023'],
  ['q1rvsti1-fa11pj','2013'],
  ['q18vaxqn-pk84y5','3012'],
  ['qab6p4s-1eirbd8','2013'],
  ['qo0zqhf-79nd8n','0132'],
  ['q14i02g-1rmr7gy','0312'],
  ['q1xafl47-1lgtknn','3012'],
  ['q3bkokv-nnaozx','3012'],
  ['q1kx3fef-1p0dq2r','2013'],
  ['q1s62663-1uc3r2t','0132'],
  ['qgn8i61-1ylvd8t','1023'],
  ['qypjvsd-1o4jh9j','3012'],
  ['q7cgpbu-1mia3sg','3012'],
  ['qxe2jn1-1thkjx7','3012'],
  ['q9froe2-1pt9qam','3012'],
  ['qxv493k-1raaevk','3012'],
  ['q55pegg-14grepq','3012'],
  ['q7goz7j-16e6lbv','3012'],
  ['q1bfzui9-1yu64oh','1023'],
  ['q2idfyq-1gnh2q','3012'],
  ['q1vvfio7-19i5id3','1023'],
  ['q1c4oopw-qq1w2w','0132'],
  ['q1ejdnwp-hs78sr','3012'],
  ['qqk2l14-oponiq','0132'],
  ['q14w5tnl-es024h','3120'],
  ['q1nkd9kq-1w2lhcs','1032'],
  ['q1rm9z09-1ictut','0132'],
  ['q3w8w7u-11hqrp2','0132'],
  ['q1mvpdzt-10pyo51','0231'],
  ['qxsl4lp-1k4ca6x','1230'],
  ['q16l35w8-nn7x1q','2013'],
  ['q19kvest-10skf7b','0312'],
  ['q1t8j2pl-17iphk5','0312'],
  ['q107j854-1mmrlu','0312'],
  ['q1khkpc0-1qa7126','0231'],
  ['q15v7apg-sy1u4c','0132'],
  ['qpobs3l-s2dao5','0213'],
]);
function identify(item) {
  const sorted=item.o.slice().sort();
  const id=itemID(item);
  item.id=revisedIDs.get(id)||id;
  const ranks=priorRanks.get(item.id)||'0123';
  item.choices=item.o.map(text=>'c'+ranks[sorted.indexOf(text)]);
  if(new Set(item.choices).size!==4) throw Error('Invalid choices '+item.id);
}

// Runtime positions are disposable. Persist identities in bank order and
// choice IDs in displayed order, just like the original picks and flags.
function encodeRun(r, slots) {
  return {
    format:3, revision:10, ids:r.ids.map(i=>slots[i].id), order:r.order, flags:r.flags,
    picks:r.picks.map((p,i)=>p===null?null:slots[r.ids[r.order[i]]].choices[p]),
    pos:r.pos, endAt:r.endAt
  };
}
const batchThreeCredit = {
  "qc2cmwf-1pf4vhh": [
    "c0",
    "c1",
    "c3",
    "c2"
  ],
  "qh2cost-1ul0whf": [
    "c2",
    "c0",
    "c3",
    "c1"
  ],
  "q1espme7-9uyt7b": [
    "c2"
  ]
};
const batchFourCredit = {
  "qtb88dv-894fmz": [
    "c3"
  ],
  "q1529r88-1yg4vj4": [
    "c0"
  ],
  "q1qsedh-fsi843": [
    "c2"
  ],
  "q18bs3ns-1xr1rrk": [
    "c0"
  ]
};
const batchFiveCredit = {
  "qii3n7x-1n423tb": [
    "c3",
    "c1",
    "c2",
    "c0"
  ],
  "q1xkkp50-9qdpgu": [
    "c1",
    "c3",
    "c0"
  ],
  "q1rhix45-1lg6v9x": [
    "c0",
    "c3",
    "c1"
  ],
  "q1r1xw0c-1yq58ok": [
    "c1",
    "c0",
    "c3"
  ]
};
const batchSixCredit = {
  "q1m5ehvo-pimk50": [
    "c3",
    "c1"
  ],
  "q14pzvc3-sa5s0z": [
    "c1"
  ]
};
const batchSevenCredit = {
  "q1e7ky7h-6uzn5h": [
    "c3"
  ],
  "q1cgbayh-krnokp": [
    "c2",
    "c3"
  ],
  "q10il552-1dozdu6": [
    "c2"
  ],
  "qwk4w05-1vcmq97": [
    "c3",
    "c0"
  ],
  "qs5gbjc-x0hkfo": [
    "c2"
  ],
  "q1xdd0gz-y05mkb": [
    "c0"
  ],
  "q1xq5iql-qkmxg7": [
    "c0",
    "c3",
    "c1"
  ],
  "qmwwiiy-192q2xo": [
    "c2",
    "c3",
    "c0"
  ],
  "ql19q5e-14s58ya": [
    "c1"
  ],
  "qruicq6-7l0nj6": [
    "c0"
  ],
  "qvpn7b4-a5plvs": [
    "c2"
  ],
  "q1kejocp-vu4ovp": [
    "c3"
  ],
  "q1bunpmy-1gcvsbo": [
    "c3"
  ],
  "qmqvp8v-z1lutz": [
    "c0"
  ],
  "q1h15nq1-1x0yy5v": [
    "c2",
    "c0",
    "c1"
  ],
  "qbnbeor-yecatd": [
    "c0"
  ],
  "qe6gx89-qebpjj": [
    "c0",
    "c3",
    "c2",
    "c1"
  ]
};
const batchEightCredit = {
  "q7ryh23-p20jqj": [
    "c1",
    "c3",
    "c0",
    "c2"
  ],
  "q10s9tz3-1yklu97": [
    "c1",
    "c3",
    "c0",
    "c2"
  ],
  "qtz4szj-7630ff": [
    "c1",
    "c3",
    "c0",
    "c2"
  ]
};
const previousKeys = {
  "q4mh5vz-7avbzf": [
    "c1",
    "c3"
  ],
  "q8bcqcg-sg9fvq": [
    "c3"
  ],
  "q1qhqbgq-cbmpd0": [
    "c1",
    "c0"
  ],
  "qsgmk8g-1flf0xc": [
    "c1",
    "c0"
  ],
  "q4au9dr-vukgn9": [
    "c3",
    "c1",
    "c0"
  ],
  "qx859rs-1g53vd0": [
    "c2",
    "c3"
  ],
  "qbsvh3p-11ngzwb": [
    "c0"
  ],
  "q1kbjk0w-18n5u04": [
    "c2"
  ],
  "qnhywtg-1trhfqm": [
    "c2"
  ],
  "q1w0n4hu-1j3lh5i": [
    "c2"
  ],
  "qr4iw3h-1o0ul59": [
    "c2"
  ],
  "q1faapn5-25p305": [
    "c2"
  ]
};
function decodeRun(record, slots, index) {
  if (!record || typeof record!=='object') return null;
  const {ids,order,picks,flags,pos,endAt,format,bankVersion}=record;
  if (![ids,order,picks,flags].every(a=>Array.isArray(a)&&a.length===180) ||
      !Number.isInteger(pos)||pos<0||pos>=180||!Number.isSafeInteger(endAt)||endAt<=0 ||
      !flags.every(x=>typeof x==='boolean') || new Set(order).size!==180 ||
      !order.every(i=>Number.isInteger(i)&&i>=0&&i<180)) return null;
  const legacy=format===undefined;
  if(legacy ? ![undefined,'2.6.0','2.6.1','2.6.2'].includes(bankVersion) : format!==3) return null;
  if (legacy && !ids.every(i=>Number.isInteger(i)&&i>=0&&i<legacySlots.length)) return null;
  const codes=legacy?ids.map(i=>legacySlots[i].split(':')):null;
  const resolved=ids.map((id,i)=>index.get(legacy?codes[i][0]:id));
  if (new Set(resolved).size!==180 || resolved.includes(undefined)) return null;
  const split={};
  for(const i of resolved) {
    const subject=slots[i].subject;
    split[subject]=(split[subject]||0)+1;
  }
  if(split.English!==60||split.Mathematics!==40||split.Physics!==40||split.Chemistry!==40)return null;
  const answers=[];
  for(let i=0;i<180;i++) {
    const p=picks[i], j=order[i], item=slots[resolved[j]];
    if(p===null){answers.push(null);continue;}
    if(legacy && (!Number.isInteger(p)||p<0||p>3)) return null;
    if((legacy || record.revision===undefined || [1,2,3,4].includes(record.revision)) &&
       batchThreeCredit[item.id]?.includes(legacy?'c'+codes[j][1][p]:p)){
      answers.push(item.a);continue;
    }
    if((legacy || record.revision===undefined || [1,2,3,4,5].includes(record.revision)) &&
       batchFourCredit[item.id]?.includes(legacy?'c'+codes[j][1][p]:p)){
      answers.push(item.a);continue;
    }
    if((legacy || record.revision===undefined || [1,2,3,4,5,6].includes(record.revision)) &&
       batchFiveCredit[item.id]?.includes(legacy?'c'+codes[j][1][p]:p)){
      answers.push(item.a);continue;
    }
    if((legacy || record.revision===undefined || [1,2,3,4,5,6,7].includes(record.revision)) &&
       batchSixCredit[item.id]?.includes(legacy?'c'+codes[j][1][p]:p)){
      answers.push(item.a);continue;
    }
    if((legacy || record.revision===undefined || [1,2,3,4,5,6,7,8].includes(record.revision)) &&
       batchSevenCredit[item.id]?.includes(legacy?'c'+codes[j][1][p]:p)){
      answers.push(item.a);continue;
    }
    if((legacy || record.revision===undefined || [1,2,3,4,5,6,7,8,9].includes(record.revision)) &&
       batchEightCredit[item.id]?.includes(legacy?'c'+codes[j][1][p]:p)){
      answers.push(item.a);continue;
    }
    // Preserve historical credit for valid modes and ambiguous science prompts.
    if((legacy || record.revision===undefined || [1,2,3].includes(record.revision)) &&
       previousKeys[item.id]?.includes(legacy?'c'+codes[j][1][p]:p)){
      answers.push(item.a);continue;
    }
    // The old Integration prompt had three equivalent correct options.
    if(legacy && bankVersion!=='2.6.2' && ids[j]===1412 && [0,2].includes(p)){
      answers.push(item.a);continue;
    }
    if(legacy && ids[j]===5724 && p===2){
      answers.push(item.a);continue; // 6√18 was equivalent to 18√2 in 2.6.x
    }
    // Prior cloze gap 4 accepted both 'much' and 'most' in ordinary usage.
    if(item.id==='q13sfy5l-n8x7k9' && (legacy?p===3:record.revision===undefined&&p==='c3')){
      answers.push(item.a);continue;
    }
    // "Withheld" is also correctly spelt in pre-revision-2 papers.
    if(item.id==='q5d23qa-8fbd5w' && (legacy?p===1:(record.revision===undefined||record.revision===1)&&p==='c1')){
      answers.push(item.a);continue;
    }
    // Older gas-use prompts admitted more than one real application.
    const code=legacy?'c'+codes[j][1][p]:p;
    if((legacy||record.revision===undefined||[1,2].includes(record.revision)) &&
       ((item.id==='q9bootx-z9qt5' && code==='c3') ||
        (item.id==='q1oahvvj-16y3l47' && code==='c1') ||
        (item.id==='q3smgqv-3q8i93' && item.choices.includes(code)))){
      answers.push(item.a);continue;
    }
    const choice=item.choices.indexOf(legacy?'c'+codes[j][1][p]:p);
    if(choice<0) return null;
    answers.push(choice);
  }
  return {bankVersion:'2.8.0',ids:resolved,order,picks:answers,flags,pos,endAt};
}
