/* =========================================================
   NITNOY CONTENT (v2)
   Item = [thai, romanisation, english, french, note?]
   Rules:
   - one space per word in BOTH thai and romanisation (tiles line up)
   - item id = thai without spaces, so each entry must be unique
   - romanisation: à low, â falling, á high, ǎ rising, no mark = mid
   - written from a man's point of view (ผม / ครับ); the app swaps
     to ฉัน / ค่ะ / คะ when the learner picks "woman"
   ========================================================= */
const TOPICS = [
{ id:'hello', emoji:'🙏', name:'Hello & thanks', th:'ทักทาย', sub:'The words you will say 50 times a day', lessons:[
  { name:'First words', items:[
    ['สวัสดี','sà-wàt-dii','hello / goodbye','bonjour / au revoir','Works at any time of day, for hello and for bye.'],
    ['ครับ','khráp','polite word (men)','mot de politesse (homme)','Men end sentences with khráp, women with khâ. It makes anything polite.'],
    ['ขอบคุณ','khàwp-khun','thank you','merci'],
    ['ใช่','châi','yes / that is right','oui / c\'est ça'],
    ['ไม่','mâi','no / not','non / ne pas','Put it before a word to negate it: mâi phèt = not spicy.'],
    ['ขอโทษ','khǎw-thôot','sorry / excuse me','pardon / excusez-moi']
  ]},
  { name:'How are you?', items:[
    ['สบายดี ไหม','sà-baai-dii mǎi','How are you?','Ça va ?','Literally "well, yes-no?".'],
    ['สบายดี','sà-baai-dii','I am fine','ça va bien'],
    ['ไม่ เป็น ไร','mâi pen rai','no problem / you are welcome','pas de souci / de rien','The most Thai sentence there is. Also means "never mind".'],
    ['ดี','dii','good','bien / bon'],
    ['มาก','mâak','very / a lot','très / beaucoup','Goes after the word: dii mâak = very good.'],
    ['ไหม','mǎi','question word (yes or no?)','mot interrogatif (oui ou non ?)','Put it at the end to turn a sentence into a question.']
  ]},
  { name:'Be polite', items:[
    ['สวัสดี ครับ','sà-wàt-dii khráp','Hello (polite)','Bonjour (poli)'],
    ['ขอบคุณ มาก ครับ','khàwp-khun mâak khráp','Thank you very much','Merci beaucoup'],
    ['สบายดี ไหม ครับ','sà-baai-dii mǎi khráp','How are you? (polite)','Comment ça va ? (poli)'],
    ['สบายดี ครับ ขอบคุณ','sà-baai-dii khráp khàwp-khun','I am fine, thank you','Ça va bien, merci'],
    ['ไม่ เป็น ไร ครับ','mâi pen rai khráp','No problem','Pas de souci'],
    ['ขอโทษ ครับ','khǎw-thôot khráp','Excuse me / sorry (polite)','Excusez-moi / pardon']
  ]},
  { name:'Yes, no, OK', items:[
    ['ได้','dâai','can / OK / sure','possible / d\'accord','The all-purpose yes: dâai = sure, can do.'],
    ['ไม่ ได้','mâi dâai','cannot / not possible','pas possible'],
    ['โอเค','oo-khee','OK','OK'],
    ['ไม่ ใช่','mâi châi','no, that is not it','non, ce n\'est pas ça'],
    ['ใช่ ไหม','châi mǎi','right? / isn\'t it?','c\'est ça ? / n\'est-ce pas ?'],
    ['ก็ได้','gâw-dâai','fine / OK then','bon, d\'accord','A soft yes, when you accept without being excited.']
  ]},
  { name:'Goodbye', items:[
    ['โชคดี','chôok-dii','good luck','bonne chance','Often said instead of goodbye.'],
    ['แล้ว เจอ กัน','láew joe gan','see you later','à plus tard'],
    ['พรุ่งนี้ เจอ กัน','phrûng-níi joe gan','see you tomorrow','à demain'],
    ['ไป ก่อน นะ','pai gàwn ná','I am off / I go first','j\'y vais','What friends say when they leave.'],
    ['ฝันดี','fǎn-dii','sweet dreams','fais de beaux rêves'],
    ['ดูแล ตัวเอง ด้วย นะ','duu-lae tua-eeng dûay ná','take care of yourself','prends soin de toi']
  ]}
], talk:{ title:'Meeting a neighbour', scene:'You pass your neighbour on the stairs.', lines:[
  {who:'you', th:'สวัสดี ครับ', ro:'sà-wàt-dii khráp', en:'Hello.'},
  {who:'app', th:'สวัสดี ค่ะ สบายดี ไหม คะ', ro:'sà-wàt-dii khâ, sà-baai-dii mǎi khá', en:'Hello! How are you?'},
  {who:'you', th:'สบายดี ครับ ขอบคุณ', ro:'sà-baai-dii khráp, khàwp-khun', en:'I am fine, thank you.'},
  {who:'app', th:'โชคดี นะ คะ', ro:'chôok-dii ná khá', en:'Good luck, see you.'},
  {who:'you', th:'ขอบคุณ ครับ แล้ว เจอ กัน', ro:'khàwp-khun khráp, láew joe gan', en:'Thank you. See you later!'}
]}},

{ id:'me', emoji:'🙋', name:'About me', th:'เกี่ยวกับผม', sub:'Name, country, Chiang Mai, age, job', lessons:[
  { name:'Me and you', items:[
    ['ผม','phǒm','I / me (men)','je / moi (homme)','Men say phǒm. Women say chǎn.'],
    ['คุณ','khun','you','vous / tu','Also put before a name to be polite: khun Kevin.'],
    ['ชื่อ','chʉ̂ʉ','name / to be called','nom / s\'appeler'],
    ['อะไร','à-rai','what','quoi','Goes at the end: chʉ̂ʉ à-rai = what name?'],
    ['เป็น','pen','to be','être'],
    ['คน','khon','person / people','personne / gens']
  ]},
  { name:'My name is Kevin', items:[
    ['ผม ชื่อ เควิน','phǒm chʉ̂ʉ Kevin','My name is Kevin','Je m\'appelle Kevin'],
    ['คุณ ชื่อ อะไร ครับ','khun chʉ̂ʉ à-rai khráp','What is your name?','Comment vous appelez-vous ?'],
    ['ยินดี ที่ ได้ รู้จัก ครับ','yin-dii thîi dâai rúu-jàk khráp','Nice to meet you','Enchanté'],
    ['เช่นกัน ครับ','chên-gan khráp','Likewise / me too','Moi de même'],
    ['ชื่อเล่น','chʉ̂ʉ-lên','nickname','surnom','Every Thai has a short nickname. People will ask for yours.'],
    ['เรียก ผม ว่า เควิน','rîak phǒm wâa Kevin','Call me Kevin','Appelle-moi Kevin']
  ]},
  { name:'Where I am from', items:[
    ['มา จาก','maa jàak','to come from','venir de'],
    ['ฝรั่งเศส','fà-ràng-sèet','France / French','France / français'],
    ['ประเทศ','prà-thêet','country','pays'],
    ['ผม มา จาก ฝรั่งเศส','phǒm maa jàak fà-ràng-sèet','I come from France','Je viens de France'],
    ['ผม เป็น คน ฝรั่งเศส','phǒm pen khon fà-ràng-sèet','I am French','Je suis français'],
    ['คุณ มา จาก ไหน ครับ','khun maa jàak nǎi khráp','Where are you from?','Vous venez d\'où ?']
  ]},
  { name:'I live in Chiang Mai', items:[
    ['อยู่','yùu','to live / to be at','habiter / être à'],
    ['ที่','thîi','at / in (a place)','à / dans (un lieu)'],
    ['เชียงใหม่','chiang-mài','Chiang Mai','Chiang Mai','Means "new city".'],
    ['ที่นี่','thîi-nîi','here','ici'],
    ['ผม อยู่ ที่ เชียงใหม่','phǒm yùu thîi chiang-mài','I live in Chiang Mai','J\'habite à Chiang Mai'],
    ['ผม อยู่ ที่นี่','phǒm yùu thîi-nîi','I live here','J\'habite ici']
  ]},
  { name:'Age and work', items:[
    ['อายุ','aa-yú','age','âge'],
    ['ปี','pii','year','an / année'],
    ['ผม อายุ สามสิบสอง ปี','phǒm aa-yú sǎam-sìp-sǎwng pii','I am 32 years old','J\'ai 32 ans','sǎam-sìp-sǎwng = 3-10-2 = 32.'],
    ['ทำงาน','tham-ngaan','to work','travailler'],
    ['ผม ทำงาน ออนไลน์','phǒm tham-ngaan awn-laai','I work online','Je travaille en ligne'],
    ['ผม ทำ เว็บไซต์','phǒm tham wép-sái','I make websites','Je fais des sites web']
  ]},
  { name:'My Thai', items:[
    ['พูด','phûut','to speak','parler'],
    ['ภาษาไทย','phaa-sǎa-thai','Thai language','la langue thaïe'],
    ['นิดหน่อย','nít-nàwy','a little','un petit peu','Nitnoy. The name of this app.'],
    ['เรียน','rian','to study / to learn','étudier / apprendre'],
    ['ผม พูด ภาษาไทย นิดหน่อย ครับ','phǒm phûut phaa-sǎa-thai nít-nàwy khráp','I speak a little Thai','Je parle un peu thaï'],
    ['ผม เรียน ภาษาไทย','phǒm rian phaa-sǎa-thai','I am learning Thai','J\'apprends le thaï']
  ]}
], talk:{ title:'At a café', scene:'The person at the next table starts talking to you.', lines:[
  {who:'app', th:'สวัสดี ค่ะ คุณ ชื่อ อะไร คะ', ro:'sà-wàt-dii khâ, khun chʉ̂ʉ à-rai khá', en:'Hello! What is your name?'},
  {who:'you', th:'ผม ชื่อ เควิน ครับ', ro:'phǒm chʉ̂ʉ Kevin khráp', en:'My name is Kevin.'},
  {who:'app', th:'มา จาก ไหน คะ', ro:'maa jàak nǎi khá', en:'Where are you from?'},
  {who:'you', th:'ผม มา จาก ฝรั่งเศส ครับ ผม อยู่ ที่ เชียงใหม่', ro:'phǒm maa jàak fà-ràng-sèet khráp, phǒm yùu thîi chiang-mài', en:'I come from France. I live in Chiang Mai.'},
  {who:'app', th:'ยินดี ที่ ได้ รู้จัก ค่ะ', ro:'yin-dii thîi dâai rúu-jàk khâ', en:'Nice to meet you.'},
  {who:'you', th:'เช่นกัน ครับ', ro:'chên-gan khráp', en:'Likewise.'}
]}},

{ id:'numbers', emoji:'🔢', name:'Numbers', th:'ตัวเลข', sub:'Prices, ages, how many', lessons:[
  { name:'0 to 5', items:[
    ['ศูนย์','sǔun','0','0'],['หนึ่ง','nʉ̀ng','1','1'],['สอง','sǎwng','2','2'],['สาม','sǎam','3','3'],['สี่','sìi','4','4'],['ห้า','hâa','5','5','555 reads hâa-hâa-hâa: that is how Thais type "hahaha".']
  ]},
  { name:'6 to 11', items:[
    ['หก','hòk','6','6'],['เจ็ด','jèt','7','7'],['แปด','pàet','8','8'],['เก้า','gâo','9','9'],['สิบ','sìp','10','10'],
    ['สิบเอ็ด','sìp-èt','11','11','11, 21, 31 end in èt, not nʉ̀ng.']
  ]},
  { name:'12 to 32', items:[
    ['สิบสอง','sìp-sǎwng','12','12','Ten + two.'],
    ['สิบห้า','sìp-hâa','15','15'],
    ['ยี่สิบ','yîi-sìp','20','20','20 is yîi-sìp, not sǎwng-sìp.'],
    ['ยี่สิบเอ็ด','yîi-sìp-èt','21','21'],
    ['สามสิบ','sǎam-sìp','30','30','From 30 on it is regular: three-ten.'],
    ['สามสิบสอง','sǎam-sìp-sǎwng','32','32','Your age: 3-10-2.']
  ]},
  { name:'40 to 90', items:[
    ['สี่สิบ','sìi-sìp','40','40'],['ห้าสิบ','hâa-sìp','50','50'],['หกสิบ','hòk-sìp','60','60'],
    ['เจ็ดสิบ','jèt-sìp','70','70'],['แปดสิบ','pàet-sìp','80','80'],['เก้าสิบ','gâo-sìp','90','90']
  ]},
  { name:'Hundreds and thousands', items:[
    ['ร้อย','ráwy','100','100','nʉ̀ng ráwy or just ráwy.'],
    ['สองร้อย','sǎwng-ráwy','200','200'],
    ['ร้อยห้าสิบ','ráwy-hâa-sìp','150','150'],
    ['พัน','phan','1,000','1 000'],
    ['สองพัน','sǎwng-phan','2,000','2 000'],
    ['หมื่น','mʉ̀ʉn','10,000','10 000','Thai has its own word for ten thousand.']
  ]},
  { name:'How many?', items:[
    ['กี่','gìi','how many','combien de'],
    ['อัน','an','piece / thing','pièce / chose','The counting word for small objects.'],
    ['สอง อัน ครับ','sǎwng an khráp','Two of them, please','Deux, s\'il vous plaît'],
    ['กี่ คน ครับ','gìi khon khráp','How many people?','Combien de personnes ?'],
    ['ครึ่ง','khrʉ̂ng','half','demi / moitié'],
    ['เบอร์ โทร','boe thoo','phone number','numéro de téléphone']
  ]},
  { name:'Money', items:[
    ['บาท','bàat','baht','baht'],
    ['เงิน','ngoen','money','argent'],
    ['ยี่สิบ บาท','yîi-sìp bàat','20 baht','20 bahts'],
    ['ร้อย บาท','ráwy bàat','100 baht','100 bahts'],
    ['ห้าร้อย บาท','hâa-ráwy bàat','500 baht','500 bahts'],
    ['พัน บาท','phan bàat','1,000 baht','1 000 bahts']
  ]}
], talk:{ title:'Two people, please', scene:'At a restaurant door, then a question about you.', lines:[
  {who:'app', th:'กี่ คน คะ', ro:'gìi khon khá', en:'How many people?'},
  {who:'you', th:'สอง คน ครับ', ro:'sǎwng khon khráp', en:'Two people.'},
  {who:'app', th:'อายุ เท่าไหร่ คะ', ro:'aa-yú thâo-rài khá', en:'How old are you?'},
  {who:'you', th:'สามสิบสอง ปี ครับ', ro:'sǎam-sìp-sǎwng pii khráp', en:'32 years old.'},
  {who:'app', th:'ขอ เบอร์ โทร หน่อย ค่ะ', ro:'khǎw boe thoo nàwy khâ', en:'Your phone number, please.'},
  {who:'you', th:'ได้ ครับ', ro:'dâai khráp', en:'Sure.'}
]}},

{ id:'food', emoji:'🍜', name:'Food & drink', th:'อาหาร', sub:'Order, say it is good, pay', lessons:[
  { name:'On the table', items:[
    ['น้ำ','nám','water','eau'],['ข้าว','khâao','rice / a meal','riz / repas'],['กาแฟ','gaa-fae','coffee','café'],
    ['ไก่','gài','chicken','poulet'],['หมู','mǔu','pork','porc'],['ไข่','khài','egg','œuf']
  ]},
  { name:'Ordering', items:[
    ['ขอ','khǎw','may I have / please','je voudrais / s\'il vous plaît','Start any order with khǎw.'],
    ['เอา','ao','to take / to want','prendre / vouloir'],
    ['อันนี้','an-níi','this one','celui-ci','Point and say it. Solves most menus.'],
    ['ขอ น้ำ ครับ','khǎw nám khráp','Water, please','De l\'eau, s\'il vous plaît'],
    ['เอา อันนี้ ครับ','ao an-níi khráp','I will take this one','Je prends celui-ci'],
    ['ขอ เมนู หน่อย ครับ','khǎw mee-nuu nàwy khráp','The menu, please','La carte, s\'il vous plaît']
  ]},
  { name:'Tastes', items:[
    ['อร่อย','à-ràwy','delicious','délicieux'],['เผ็ด','phèt','spicy','épicé'],['หวาน','wǎan','sweet','sucré'],
    ['ไม่ เผ็ด ครับ','mâi phèt khráp','Not spicy, please','Pas épicé, s\'il vous plaît'],
    ['เผ็ด นิดหน่อย ครับ','phèt nít-nàwy khráp','A little spicy','Un peu épicé'],
    ['อร่อย มาก ครับ','à-ràwy mâak khráp','Very delicious!','Très bon !']
  ]},
  { name:'Thai dishes', items:[
    ['ผัดไทย','phàt-thai','pad thai','pad thaï'],
    ['ข้าวผัด','khâao-phàt','fried rice','riz sauté'],
    ['ส้มตำ','sôm-tam','papaya salad','salade de papaye','Ask for "mâi phèt" the first time.'],
    ['ข้าวซอย','khâao-sawy','khao soi','khao soi','The curry noodle soup of Chiang Mai.'],
    ['ข้าวเหนียว','khâao-nǐao','sticky rice','riz gluant'],
    ['ผัดกะเพรา','phàt-gà-phrao','basil stir-fry','sauté au basilic','The everyday Thai lunch.']
  ]},
  { name:'Drinks', items:[
    ['เบียร์','bia','beer','bière'],['น้ำแข็ง','nám-khǎeng','ice','glaçons'],['ชา','chaa','tea','thé'],
    ['ชาเย็น','chaa-yen','Thai iced tea','thé glacé thaï'],
    ['น้ำเปล่า','nám-plàao','plain water','eau plate'],
    ['ไม่ หวาน ครับ','mâi wǎan khráp','Not sweet, please','Pas sucré, s\'il vous plaît','Thai drinks are very sweet by default.']
  ]},
  { name:'Hungry, full, the bill', items:[
    ['หิว','hǐu','hungry','avoir faim'],['อิ่ม','ìm','full (after eating)','rassasié'],
    ['ผม หิว ครับ','phǒm hǐu khráp','I am hungry','J\'ai faim'],
    ['อิ่ม แล้ว ครับ','ìm láew khráp','I am full','Je n\'ai plus faim'],
    ['เช็คบิล ครับ','chék-bin khráp','The bill, please','L\'addition, s\'il vous plaît','From English "check bill".'],
    ['เก็บ ตังค์ ด้วย ครับ','gèp tang dûay khráp','Can I pay, please? (casual)','Je peux payer ? (familier)','What you say at a street food stall.']
  ]},
  { name:'My way', items:[
    ['กิน','gin','to eat','manger'],['ดื่ม','dʉ̀ʉm','to drink','boire'],['ใส่','sài','to put in / to add','mettre / ajouter'],
    ['ไม่ ใส่ น้ำแข็ง ครับ','mâi sài nám-khǎeng khráp','No ice, please','Sans glaçons, s\'il vous plaît'],
    ['กิน ที่นี่ ครับ','gin thîi-nîi khráp','To eat here','Sur place'],
    ['เอา กลับบ้าน ครับ','ao glàp-bâan khráp','Take-away, please','À emporter']
  ]}
], talk:{ title:'At a restaurant', scene:'Lunch at a small place near the market.', lines:[
  {who:'app', th:'สวัสดี ค่ะ รับ อะไร ดี คะ', ro:'sà-wàt-dii khâ, ráp à-rai dii khá', en:'Hello, what would you like?'},
  {who:'you', th:'ขอ ข้าวซอย ไก่ ครับ ไม่ เผ็ด ครับ', ro:'khǎw khâao-sawy gài khráp, mâi phèt khráp', en:'Chicken khao soi, please. Not spicy.'},
  {who:'app', th:'ดื่ม อะไร คะ', ro:'dʉ̀ʉm à-rai khá', en:'What do you drink?'},
  {who:'you', th:'ขอ น้ำเปล่า ครับ', ro:'khǎw nám-plàao khráp', en:'Plain water, please.'},
  {who:'app', th:'อร่อย ไหม คะ', ro:'à-ràwy mǎi khá', en:'Is it good?'},
  {who:'you', th:'อร่อย มาก ครับ เช็คบิล ครับ', ro:'à-ràwy mâak khráp, chék-bin khráp', en:'Very good. The bill, please.'}
]}},

{ id:'shop', emoji:'🛍️', name:'Shopping', th:'ซื้อของ', sub:'How much, too expensive, a little discount', lessons:[
  { name:'Prices', items:[
    ['เท่าไหร่','thâo-rài','how much','combien'],['แพง','phaeng','expensive','cher'],['ถูก','thùuk','cheap','pas cher'],
    ['อันนี้ เท่าไหร่ ครับ','an-níi thâo-rài khráp','How much is this one?','C\'est combien celui-ci ?'],
    ['แพง มาก ครับ','phaeng mâak khráp','That is very expensive','C\'est très cher'],
    ['แพง ไป','phaeng pai','too expensive','trop cher']
  ]},
  { name:'A little discount', items:[
    ['ลด','lót','to lower the price','baisser le prix'],
    ['หน่อย','nàwy','a little (softener)','un peu (adoucit la demande)','Add it to a request to make it gentle.'],
    ['มี','mii','to have','avoir'],
    ['ลด หน่อย ได้ ไหม ครับ','lót nàwy dâai mǎi khráp','Can you lower it a little?','Vous pouvez baisser un peu ?'],
    ['มี ไหม ครับ','mii mǎi khráp','Do you have it?','Vous en avez ?'],
    ['ไม่ เอา ครับ ขอบคุณ','mâi ao khráp khàwp-khun','No thanks, I do not want it','Non merci, je n\'en veux pas']
  ]},
  { name:'Sizes and colours', items:[
    ['ใหญ่','yài','big','grand'],['เล็ก','lék','small','petit'],['สี','sǐi','colour','couleur'],
    ['สีดำ','sǐi-dam','black','noir'],['สีขาว','sǐi-khǎao','white','blanc'],
    ['มี สี อื่น ไหม ครับ','mii sǐi ʉ̀ʉn mǎi khráp','Do you have another colour?','Vous avez une autre couleur ?']
  ]},
  { name:'Paying', items:[
    ['ซื้อ','sʉ́ʉ','to buy','acheter'],['จ่าย','jàai','to pay','payer'],['เงินสด','ngoen-sòt','cash','espèces'],
    ['สแกน ได้ ไหม ครับ','sà-gaen dâai mǎi khráp','Can I pay by QR scan?','Je peux payer par QR code ?','Almost every shop and stall takes QR payment.'],
    ['ถุง','thǔng','bag','sac'],
    ['ไม่ เอา ถุง ครับ','mâi ao thǔng khráp','No bag, thanks','Pas de sac, merci']
  ]},
  { name:'Shops', items:[
    ['ร้าน','ráan','shop','magasin'],['เปิด','pòet','open / to turn on','ouvert / allumer'],['ปิด','pìt','closed / to turn off','fermé / éteindre'],
    ['เซเว่น','see-wên','7-Eleven','7-Eleven','There is one on every corner. Everyone just says "seven".'],
    ['ลอง ได้ ไหม ครับ','lawng dâai mǎi khráp','Can I try it?','Je peux essayer ?'],
    ['ร้าน ปิด แล้ว','ráan pìt láew','The shop is closed already','Le magasin est déjà fermé']
  ]}
], talk:{ title:'At the night market', scene:'A shirt you like, a price you do not.', lines:[
  {who:'you', th:'อันนี้ เท่าไหร่ ครับ', ro:'an-níi thâo-rài khráp', en:'How much is this one?'},
  {who:'app', th:'สองร้อย บาท ค่ะ', ro:'sǎwng-ráwy bàat khâ', en:'200 baht.'},
  {who:'you', th:'แพง มาก ครับ ลด หน่อย ได้ ไหม ครับ', ro:'phaeng mâak khráp, lót nàwy dâai mǎi khráp', en:'Very expensive. Can you lower it a little?'},
  {who:'app', th:'ได้ ค่ะ ร้อยห้าสิบ บาท', ro:'dâai khâ, ráwy-hâa-sìp bàat', en:'OK. 150 baht.'},
  {who:'you', th:'เอา อันนี้ ครับ สแกน ได้ ไหม ครับ', ro:'ao an-níi khráp, sà-gaen dâai mǎi khráp', en:'I will take it. Can I scan to pay?'},
  {who:'app', th:'ได้ ค่ะ ขอบคุณ ค่ะ', ro:'dâai khâ, khàwp-khun khâ', en:'Sure. Thank you.'}
]}},

{ id:'go', emoji:'🛺', name:'Getting around', th:'เดินทาง', sub:'Taxis, directions, the toilet', lessons:[
  { name:'Places', items:[
    ['ไป','pai','to go','aller'],['ที่ไหน','thîi-nǎi','where','où'],
    ['ห้องน้ำ','hâwng-nám','toilet','toilettes','Literally "water room".'],
    ['ตลาด','tà-làat','market','marché'],['โรงแรม','roong-raem','hotel','hôtel'],['สนามบิน','sà-nǎam-bin','airport','aéroport']
  ]},
  { name:'Left and right', items:[
    ['ซ้าย','sáai','left','gauche'],['ขวา','khwǎa','right','droite'],['ตรง ไป','trong pai','straight ahead','tout droit'],['เลี้ยว','líao','to turn','tourner'],
    ['เลี้ยว ซ้าย ครับ','líao sáai khráp','Turn left, please','Tournez à gauche'],
    ['เลี้ยว ขวา ครับ','líao khwǎa khráp','Turn right, please','Tournez à droite']
  ]},
  { name:'Near, far, stop', items:[
    ['จอด','jàwt','to stop / to park','s\'arrêter / se garer'],['ตรงนี้','trong-níi','right here','juste ici'],
    ['ใกล้','glâi','near','près','Falling tone. The famous trap: glai, said flat, means far.'],
    ['ไกล','glai','far','loin','Mid tone. Say it flat.'],
    ['จอด ตรงนี้ ครับ','jàwt trong-níi khráp','Stop right here, please','Arrêtez-vous ici'],
    ['ไกล ไหม ครับ','glai mǎi khráp','Is it far?','C\'est loin ?']
  ]},
  { name:'Taxi and red truck', items:[
    ['รถ','rót','car / vehicle','voiture / véhicule'],
    ['รถแดง','rót-daeng','red truck (shared taxi)','camion rouge (taxi partagé)','The red songthaews of Chiang Mai. Wave, say where, agree a price.'],
    ['แกร็บ','gráep','Grab (taxi app)','Grab (appli de taxi)'],
    ['ไป ตลาด ครับ','pai tà-làat khráp','To the market, please','Au marché, s\'il vous plaît'],
    ['ไป สนามบิน เท่าไหร่ ครับ','pai sà-nǎam-bin thâo-rài khráp','How much to the airport?','Combien pour l\'aéroport ?'],
    ['ห้องน้ำ อยู่ ที่ไหน ครับ','hâwng-nám yùu thîi-nǎi khráp','Where is the toilet?','Où sont les toilettes ?']
  ]},
  { name:'Motorbike', items:[
    ['มอเตอร์ไซค์','maw-toe-sai','motorbike','moto / scooter'],['เช่า','châo','to rent','louer'],
    ['หมวกกันน็อค','mùak-gan-náwk','helmet','casque'],['น้ำมัน','nám-man','petrol','essence'],
    ['รถติด','rót-tìt','traffic jam','embouteillage'],
    ['ผม อยาก เช่า มอเตอร์ไซค์','phǒm yàak châo maw-toe-sai','I want to rent a motorbike','Je veux louer un scooter']
  ]},
  { name:'Around town', items:[
    ['วัด','wát','temple','temple'],['ถนน','thà-nǒn','road','route / rue'],
    ['ซอย','sawy','lane / side street','ruelle','Thai addresses use the soi number.'],
    ['เมืองเก่า','mʉang-gào','old city','vieille ville','The square inside the moat in Chiang Mai.'],
    ['ไป ยังไง ครับ','pai yang-ngai khráp','How do I get there?','Comment on y va ?'],
    ['ผม หลงทาง','phǒm lǒng-thaang','I am lost','Je suis perdu']
  ]}
], talk:{ title:'In a red truck', scene:'A songthaew driver leans out of the window.', lines:[
  {who:'app', th:'ไป ไหน คะ', ro:'pai nǎi khá', en:'Where to?'},
  {who:'you', th:'ไป ตลาด ครับ เท่าไหร่ ครับ', ro:'pai tà-làat khráp, thâo-rài khráp', en:'To the market. How much?'},
  {who:'app', th:'หกสิบ บาท ค่ะ', ro:'hòk-sìp bàat khâ', en:'60 baht.'},
  {who:'you', th:'ได้ ครับ', ro:'dâai khráp', en:'OK.'},
  {who:'you', th:'เลี้ยว ขวา ครับ จอด ตรงนี้ ครับ ขอบคุณ ครับ', ro:'líao khwǎa khráp, jàwt trong-níi khráp, khàwp-khun khráp', en:'Turn right. Stop here, please. Thank you.'}
]}},

{ id:'nice', emoji:'💛', name:'Compliments', th:'คำชม', sub:'Be nice, be liked', lessons:[
  { name:'Nice words', items:[
    ['สวย','sǔay','beautiful','belle / beau','Rising tone. Said flat, it means unlucky.'],
    ['น่ารัก','nâa-rák','cute / lovely','mignon(ne)'],['หล่อ','làw','handsome','beau (homme)'],
    ['เก่ง','gèng','good at it / skilled','doué / fort','What people say when you try to speak Thai.'],
    ['ใจดี','jai-dii','kind','gentil','Literally "good heart".'],
    ['ตลก','tà-lòk','funny','drôle']
  ]},
  { name:'Say something nice', items:[
    ['นะ','ná','friendly ending word','petit mot amical en fin de phrase','Makes a sentence warm: gèng mâak ná.'],
    ['คุณ สวย มาก ครับ','khun sǔay mâak khráp','You are very beautiful','Tu es très belle'],
    ['คุณ น่ารัก มาก ครับ','khun nâa-rák mâak khráp','You are very cute','Tu es très mignonne'],
    ['คุณ เก่ง มาก นะ','khun gèng mâak ná','You are really good at it!','Tu es vraiment doué(e) !'],
    ['คุณ ใจดี มาก ครับ','khun jai-dii mâak khráp','You are very kind','Vous êtes très gentil(le)'],
    ['ยิ้ม สวย','yím sǔay','beautiful smile','joli sourire']
  ]},
  { name:'I like it', items:[
    ['ชอบ','châwp','to like','aimer bien'],['รัก','rák','to love','aimer (d\'amour)'],['สนุก','sà-nùk','fun','amusant'],
    ['ผม ชอบ เชียงใหม่ มาก','phǒm châwp chiang-mài mâak','I like Chiang Mai a lot','J\'aime beaucoup Chiang Mai'],
    ['สนุก มาก ครับ','sà-nùk mâak khráp','It is a lot of fun','C\'est très amusant'],
    ['ผม ไม่ ชอบ','phǒm mâi châwp','I do not like it','Je n\'aime pas']
  ]},
  { name:'Thailand', items:[
    ['เมืองไทย','mʉang-thai','Thailand','la Thaïlande'],['อาหารไทย','aa-hǎan-thai','Thai food','la cuisine thaïe'],['คนไทย','khon-thai','Thai people','les Thaïlandais'],
    ['ผม ชอบ อาหารไทย ครับ','phǒm châwp aa-hǎan-thai khráp','I like Thai food','J\'aime la cuisine thaïe'],
    ['คนไทย ใจดี มาก','khon-thai jai-dii mâak','Thai people are very kind','Les Thaïlandais sont très gentils'],
    ['จริง เหรอ','jing rǒe','Really?','Ah bon ? Vraiment ?']
  ]},
  { name:'The weather', items:[
    ['ร้อน','ráwn','hot','chaud'],['หนาว','nǎao','cold','froid'],['ฝน ตก','fǒn tòk','it is raining','il pleut'],
    ['วันนี้ ร้อน มาก ครับ','wan-níi ráwn mâak khráp','It is very hot today','Il fait très chaud aujourd\'hui'],
    ['อากาศ ดี','aa-gàat dii','nice weather','il fait beau'],
    ['ด้วย','dûay','too / also','aussi']
  ]}
], talk:{ title:'Small talk at a bar', scene:'A friendly chat on a hot evening.', lines:[
  {who:'app', th:'ชอบ เมืองไทย ไหม คะ', ro:'châwp mʉang-thai mǎi khá', en:'Do you like Thailand?'},
  {who:'you', th:'ชอบ มาก ครับ อาหารไทย อร่อย มาก', ro:'châwp mâak khráp, aa-hǎan-thai à-ràwy mâak', en:'I like it a lot. Thai food is very good.'},
  {who:'app', th:'พูด ไทย เก่ง นะ คะ', ro:'phûut thai gèng ná khá', en:'You speak Thai well!'},
  {who:'you', th:'นิดหน่อย ครับ คุณ สวย มาก นะ ครับ', ro:'nít-nàwy khráp, khun sǔay mâak ná khráp', en:'Just a little. You are very beautiful.'},
  {who:'app', th:'ขอบคุณ ค่ะ', ro:'khàwp-khun khâ', en:'Thank you.'}
]}},

{ id:'help', emoji:'🆘', name:'Understand & get help', th:'ช่วยด้วย', sub:'When you are lost, and when it matters', lessons:[
  { name:'I do not understand', items:[
    ['เข้าใจ','khâo-jai','to understand','comprendre'],
    ['ไม่ เข้าใจ','mâi khâo-jai','do not understand','ne pas comprendre'],
    ['ช้าๆ','cháa-cháa','slowly','lentement'],
    ['อีก ครั้ง','ìik khráng','again / once more','encore une fois'],
    ['ผม ไม่ เข้าใจ ครับ','phǒm mâi khâo-jai khráp','I do not understand','Je ne comprends pas'],
    ['พูด ช้าๆ หน่อย ครับ','phûut cháa-cháa nàwy khráp','Please speak slowly','Parlez lentement, s\'il vous plaît']
  ]},
  { name:'Languages', items:[
    ['ภาษาอังกฤษ','phaa-sǎa-ang-grìt','English language','l\'anglais'],
    ['เขียน','khǐan','to write','écrire'],
    ['พูด ภาษาอังกฤษ ได้ ไหม ครับ','phûut phaa-sǎa-ang-grìt dâai mǎi khráp','Can you speak English?','Vous parlez anglais ?'],
    ['พูด อีก ครั้ง ได้ ไหม ครับ','phûut ìik khráng dâai mǎi khráp','Can you say that again?','Vous pouvez répéter ?'],
    ['แปล ว่า อะไร ครับ','plae wâa à-rai khráp','What does it mean?','Ça veut dire quoi ?'],
    ['อันนี้ เรียก ว่า อะไร ครับ','an-níi rîak wâa à-rai khráp','What is this called?','Ça s\'appelle comment ?','The best sentence for learning new words every day.']
  ]},
  { name:'Emergency', items:[
    ['ช่วย ด้วย','chûay dûay','help!','au secours !'],['หมอ','mǎw','doctor','médecin'],
    ['โรงพยาบาล','roong-phá-yaa-baan','hospital','hôpital'],['ตำรวจ','tam-rùat','police','police'],
    ['ช่วย ด้วย ครับ','chûay dûay khráp','Help, please!','À l\'aide, s\'il vous plaît !'],
    ['ไป โรงพยาบาล ครับ','pai roong-phá-yaa-baan khráp','To the hospital, please','À l\'hôpital, s\'il vous plaît']
  ]},
  { name:'A problem', items:[
    ['มี ปัญหา','mii pan-hǎa','there is a problem','il y a un problème'],
    ['หาย','hǎai','lost / gone','perdu / disparu'],
    ['โทรศัพท์','thoo-rá-sàp','phone','téléphone'],
    ['กระเป๋า','grà-pǎo','bag / wallet','sac / portefeuille'],
    ['โทรศัพท์ ผม หาย','thoo-rá-sàp phǒm hǎai','My phone is lost','J\'ai perdu mon téléphone'],
    ['ช่วย ผม หน่อย ได้ ไหม ครับ','chûay phǒm nàwy dâai mǎi khráp','Can you help me?','Vous pouvez m\'aider ?']
  ]},
  { name:'I do not know', items:[
    ['รู้','rúu','to know','savoir'],
    ['ไม่ รู้','mâi rúu','I do not know','je ne sais pas'],
    ['ไม่ แน่ใจ','mâi nâe-jai','not sure','pas sûr'],
    ['ลืม','lʉʉm','to forget','oublier'],
    ['ผม ลืม','phǒm lʉʉm','I forgot','J\'ai oublié'],
    ['รอ แป๊บ นึง','raw páep nʉng','wait a moment','attends une seconde']
  ]}
], talk:{ title:'Too fast', scene:'Someone asks you a long question, fast.', lines:[
  {who:'app', th:'คุณ มา เชียงใหม่ นาน แค่ไหน แล้ว คะ', ro:'khun maa chiang-mài naan khâe-nǎi láew khá', en:'How long have you been in Chiang Mai?'},
  {who:'you', th:'ขอโทษ ครับ ผม ไม่ เข้าใจ พูด ช้าๆ หน่อย ครับ', ro:'khǎw-thôot khráp, phǒm mâi khâo-jai, phûut cháa-cháa nàwy khráp', en:'Sorry, I do not understand. Please speak slowly.'},
  {who:'app', th:'อยู่ เชียงใหม่ นาน ไหม คะ', ro:'yùu chiang-mài naan mǎi khá', en:'(slowly) In Chiang Mai long?'},
  {who:'you', th:'ผม พูด ภาษาไทย นิดหน่อย ครับ พูด ภาษาอังกฤษ ได้ ไหม ครับ', ro:'phǒm phûut phaa-sǎa-thai nít-nàwy khráp, phûut phaa-sǎa-ang-grìt dâai mǎi khráp', en:'I speak a little Thai. Can you speak English?'},
  {who:'app', th:'ได้ ค่ะ นิดหน่อย', ro:'dâai khâ, nít-nàwy', en:'Yes, a little.'},
  {who:'you', th:'ขอบคุณ มาก ครับ', ro:'khàwp-khun mâak khráp', en:'Thank you very much.'}
]}},

{ id:'time', emoji:'⏰', name:'Time & days', th:'เวลา', sub:'Today, tomorrow, what time', lessons:[
  { name:'Today and tomorrow', items:[
    ['วันนี้','wan-níi','today','aujourd\'hui'],['พรุ่งนี้','phrûng-níi','tomorrow','demain'],['เมื่อวาน','mʉ̂a-waan','yesterday','hier'],
    ['ตอนนี้','tawn-níi','now','maintenant'],['วัน','wan','day','jour'],['คืนนี้','khʉʉn-níi','tonight','ce soir']
  ]},
  { name:'Morning to night', items:[
    ['เช้า','cháao','morning','matin'],['บ่าย','bàai','afternoon','après-midi'],
    ['เย็น','yen','evening / cool','soir / frais','One word for "evening" and "cool". Chaa-yen is cool tea.'],
    ['กลางคืน','glaang-khʉʉn','night','nuit'],
    ['ตอนเช้า','tawn-cháao','in the morning','le matin'],['ตอนเย็น','tawn-yen','in the evening','le soir']
  ]},
  { name:'What time?', items:[
    ['โมง','moong','o\'clock','heure (sur l\'horloge)'],['นาที','naa-thii','minute','minute'],['ชั่วโมง','chûa-moong','hour','heure (durée)'],
    ['กี่ โมง','gìi moong','what time','quelle heure'],
    ['ตอนนี้ กี่ โมง ครับ','tawn-níi gìi moong khráp','What time is it now?','Il est quelle heure ?'],
    ['ห้า นาที','hâa naa-thii','five minutes','cinq minutes']
  ]},
  { name:'Weekend', items:[
    ['วันศุกร์','wan-sùk','Friday','vendredi'],['วันเสาร์','wan-sǎo','Saturday','samedi'],['วันอาทิตย์','wan-aa-thít','Sunday','dimanche'],
    ['วันจันทร์','wan-jan','Monday','lundi'],
    ['อาทิตย์','aa-thít','week','semaine','Same word as in Sunday.'],
    ['เดือน','dʉan','month','mois']
  ]},
  { name:'Weekdays', items:[
    ['วันอังคาร','wan-ang-khaan','Tuesday','mardi'],['วันพุธ','wan-phút','Wednesday','mercredi'],['วันพฤหัส','wan-phá-rʉ́-hàt','Thursday','jeudi'],
    ['อาทิตย์ หน้า','aa-thít nâa','next week','la semaine prochaine'],
    ['อาทิตย์ ที่แล้ว','aa-thít thîi-láew','last week','la semaine dernière'],
    ['ทุก วัน','thúk wan','every day','tous les jours']
  ]},
  { name:'When?', items:[
    ['เมื่อไหร่','mʉ̂a-rài','when','quand'],
    ['แล้ว','láew','already','déjà','After a verb it means the thing is done: gin láew = I have eaten.'],
    ['ยัง','yang','not yet / still','pas encore / encore'],
    ['เร็ว','reo','fast / early','vite / tôt'],['ช้า','cháa','slow / late','lent / en retard'],
    ['เดี๋ยว','dǐao','in a moment','dans un instant']
  ]},
  { name:'Making plans', items:[
    ['ว่าง','wâang','free (not busy)','libre / disponible'],
    ['พรุ่งนี้ ว่าง ไหม ครับ','phrûng-níi wâang mǎi khráp','Are you free tomorrow?','Tu es libre demain ?'],
    ['เจอ กัน กี่ โมง ครับ','joe gan gìi moong khráp','What time do we meet?','On se retrouve à quelle heure ?'],
    ['ขอโทษ ที่ มา สาย','khǎw-thôot thîi maa sǎai','Sorry I am late','Désolé pour le retard'],
    ['เดี๋ยว มา','dǐao maa','I will be right back','Je reviens tout de suite'],
    ['ผม เรียน ภาษาไทย ทุก วัน','phǒm rian phaa-sǎa-thai thúk wan','I study Thai every day','J\'étudie le thaï tous les jours']
  ]}
], talk:{ title:'Making a plan', scene:'A friend messages you about tomorrow.', lines:[
  {who:'app', th:'พรุ่งนี้ ว่าง ไหม คะ', ro:'phrûng-níi wâang mǎi khá', en:'Are you free tomorrow?'},
  {who:'you', th:'ว่าง ครับ เจอ กัน กี่ โมง ครับ', ro:'wâang khráp, joe gan gìi moong khráp', en:'I am free. What time do we meet?'},
  {who:'app', th:'ตอนเย็น หก โมง ดี ไหม คะ', ro:'tawn-yen hòk moong dii mǎi khá', en:'In the evening, six o\'clock, OK?'},
  {who:'you', th:'ได้ ครับ พรุ่งนี้ เจอ กัน', ro:'dâai khráp, phrûng-níi joe gan', en:'Sure. See you tomorrow.'}
]}},

{ id:'do', emoji:'🏃', name:'Everyday verbs', th:'ทำอะไร', sub:'Go, come, want, must, can', lessons:[
  { name:'Six verbs', items:[
    ['ทำ','tham','to do / to make','faire'],['มา','maa','to come','venir'],['กลับ','glàp','to go back','rentrer / revenir'],
    ['ดู','duu','to look / to watch','regarder'],['ฟัง','fang','to listen','écouter'],['นอน','nawn','to sleep','dormir']
  ]},
  { name:'Want, must, will', items:[
    ['อยาก','yàak','to want to','vouloir / avoir envie de'],['ต้อง','tâwng','must / have to','devoir'],
    ['จะ','jà','will','(marque du futur)','Put it before a verb for the future: jà pai = will go.'],
    ['ผม อยาก ไป','phǒm yàak pai','I want to go','Je veux y aller'],
    ['ผม ต้อง ไป แล้ว','phǒm tâwng pai láew','I have to go now','Je dois y aller'],
    ['ผม จะ กลับ พรุ่งนี้','phǒm jà glàp phrûng-níi','I will come back tomorrow','Je reviens demain']
  ]},
  { name:'My day', items:[
    ['ตื่น','tʉ̀ʉn','to wake up','se réveiller'],['อาบน้ำ','àap-nám','to shower','se doucher'],
    ['ออกกำลังกาย','àwk-gam-lang-gaai','to exercise','faire du sport'],
    ['เดิน','doen','to walk','marcher'],['ขับ','khàp','to drive / to ride','conduire'],
    ['เที่ยว','thîao','to go out / to travel for fun','sortir / voyager','pai thîao = go out, have fun, travel.']
  ]},
  { name:'What are you doing?', items:[
    ['ทำ อะไร อยู่','tham à-rai yùu','What are you doing?','Tu fais quoi ?','The classic chat opener.'],
    ['กิน ข้าว หรือ ยัง','gin khâao rʉ̌ʉ yang','Have you eaten yet?','Tu as déjà mangé ?','A Thai way to say "how are you". It shows you care.'],
    ['กิน แล้ว','gin láew','I have eaten','J\'ai déjà mangé'],
    ['ยัง เลย','yang loei','not yet','pas encore'],
    ['ไป ไหน มา','pai nǎi maa','Where have you been?','Tu étais où ?'],
    ['ไป เที่ยว กัน','pai thîao gan','Let us go out','On sort ?']
  ]},
  { name:'I can', items:[
    ['ช่วย','chûay','to help','aider'],['ให้','hâi','to give','donner'],
    ['ผม กำลัง กิน ข้าว','phǒm gam-lang gin khâao','I am eating','Je suis en train de manger','gam-lang before a verb = right now, like "-ing".'],
    ['กิน เผ็ด ได้','gin phèt dâai','I can eat spicy','Je peux manger épicé','dâai after the verb = can.'],
    ['กิน เผ็ด ไม่ ได้','gin phèt mâi dâai','I cannot eat spicy','Je ne peux pas manger épicé'],
    ['ขับ มอเตอร์ไซค์ ได้','khàp maw-toe-sai dâai','I can ride a motorbike','Je sais conduire un scooter']
  ]}
], talk:{ title:'Chatting on LINE', scene:'A friend checks in on you in the evening.', lines:[
  {who:'app', th:'ทำ อะไร อยู่ คะ', ro:'tham à-rai yùu khá', en:'What are you doing?'},
  {who:'you', th:'ผม กำลัง กิน ข้าว ครับ', ro:'phǒm gam-lang gin khâao khráp', en:'I am eating.'},
  {who:'app', th:'อร่อย ไหม คะ', ro:'à-ràwy mǎi khá', en:'Is it good?'},
  {who:'you', th:'อร่อย มาก ครับ คุณ กิน ข้าว หรือ ยัง ครับ', ro:'à-ràwy mâak khráp, khun gin khâao rʉ̌ʉ yang khráp', en:'Very good. Have you eaten yet?'},
  {who:'app', th:'กิน แล้ว ค่ะ', ro:'gin láew khâ', en:'I have eaten.'},
  {who:'you', th:'พรุ่งนี้ ไป เที่ยว กัน ไหม ครับ', ro:'phrûng-níi pai thîao gan mǎi khráp', en:'Shall we go out tomorrow?'}
]}},

{ id:'ask', emoji:'❓', name:'Questions', th:'คำถาม', sub:'Who, why, how, which', lessons:[
  { name:'Question words', items:[
    ['ใคร','khrai','who','qui'],['ทำไม','tham-mai','why','pourquoi'],['ยังไง','yang-ngai','how','comment'],
    ['ไหน','nǎi','where / which','où / lequel'],['เพราะ','phráw','because','parce que'],['หรือ','rʉ̌ʉ','or','ou']
  ]},
  { name:'What is this?', items:[
    ['นี่ อะไร ครับ','nîi à-rai khráp','What is this?','C\'est quoi ça ?'],
    ['อันไหน','an-nǎi','which one','lequel'],
    ['ของ ใคร','khǎwng khrai','whose','à qui'],
    ['ทำไม ล่ะ','tham-mai lâ','Why is that?','Pourquoi donc ?'],
    ['ได้ ไหม ครับ','dâai mǎi khráp','Can I? / Is it OK?','Je peux ? / C\'est possible ?'],
    ['อะไร นะ','à-rai ná','Pardon? What was that?','Pardon ? Comment ?']
  ]},
  { name:'Shall we?', items:[
    ['เอา ไหม','ao mǎi','Do you want it?','Tu en veux ?'],
    ['ไป ไหม','pai mǎi','Want to go?','On y va ?'],
    ['ไป ด้วย กัน ไหม','pai dûay gan mǎi','Shall we go together?','On y va ensemble ?'],
    ['ดี ไหม','dii mǎi','Is it good? / Shall we?','C\'est bien ? / Ça te va ?'],
    ['แล้ว คุณ ล่ะ','láew khun lâ','And you?','Et toi ?'],
    ['ใช่ หรือ เปล่า','châi rʉ̌ʉ plàao','Is that right or not?','C\'est ça ou pas ?']
  ]}
], talk:{ title:'At the fruit stall', scene:'You point at a fruit you have never seen.', lines:[
  {who:'you', th:'นี่ อะไร ครับ', ro:'nîi à-rai khráp', en:'What is this?'},
  {who:'app', th:'มังคุด ค่ะ อร่อย มาก เอา ไหม คะ', ro:'mang-khút khâ, à-ràwy mâak, ao mǎi khá', en:'Mangosteen. Very tasty. Do you want some?'},
  {who:'you', th:'เท่าไหร่ ครับ', ro:'thâo-rài khráp', en:'How much?'},
  {who:'app', th:'ห้าสิบ บาท ค่ะ', ro:'hâa-sìp bàat khâ', en:'50 baht.'},
  {who:'you', th:'เอา ครับ ขอบคุณ ครับ', ro:'ao khráp, khàwp-khun khráp', en:'I will take it. Thank you.'}
]}},

{ id:'feel', emoji:'😊', name:'Feelings', th:'ความรู้สึก', sub:'Tired, happy, bored, wow', lessons:[
  { name:'How I feel', items:[
    ['ดีใจ','dii-jai','glad / happy','content'],['เสียใจ','sǐa-jai','sad / sorry','triste / désolé'],['เหนื่อย','nʉ̀ay','tired','fatigué'],
    ['ง่วง','ngûang','sleepy','avoir sommeil'],['เบื่อ','bʉ̀a','bored / fed up','s\'ennuyer / en avoir marre'],['สบาย','sà-baai','comfortable / relaxed','à l\'aise / détendu']
  ]},
  { name:'Tell someone', items:[
    ['ผม เหนื่อย มาก','phǒm nʉ̀ay mâak','I am very tired','Je suis très fatigué'],
    ['ผม ง่วง แล้ว','phǒm ngûang láew','I am sleepy now','J\'ai sommeil'],
    ['ไม่ สบาย','mâi sà-baai','unwell / sick','malade'],
    ['คิดถึง','khít-thʉ̌ng','to miss (someone)','manquer (quelqu\'un)'],
    ['ผม คิดถึง คุณ','phǒm khít-thʉ̌ng khun','I miss you','Tu me manques'],
    ['เป็น อะไร ไหม','pen à-rai mǎi','Are you OK? What is wrong?','Ça va ? Qu\'est-ce qu\'il y a ?']
  ]},
  { name:'Heart words', items:[
    ['ใจเย็น','jai-yen','calm / patient','calme / patient','"Cool heart". The quality Thais admire most.'],
    ['ใจร้อน','jai-ráwn','impatient / hot-headed','impatient / sanguin','"Hot heart".'],
    ['ตกใจ','tòk-jai','startled / shocked','surpris / choqué'],
    ['สนใจ','sǒn-jai','interested','intéressé'],
    ['ไม่ ต้อง ห่วง','mâi tâwng hùang','do not worry','ne t\'inquiète pas'],
    ['สู้ๆ','sûu-sûu','you can do it!','courage ! tu peux le faire !','Literally "fight fight". Said to cheer someone on.']
  ]},
  { name:'Reactions', items:[
    ['สุดยอด','sùt-yâwt','awesome','génial'],['เยี่ยม','yîam','excellent','excellent'],
    ['ดี มาก','dii mâak','very good','très bien'],['ไม่ ดี','mâi dii','not good','pas bien'],
    ['แย่ แล้ว','yâe láew','Oh no!','Oh non !'],
    ['น่าเสียดาย','nâa-sǐa-daai','what a pity','quel dommage']
  ]}
], talk:{ title:'A long day', scene:'A friend sees you yawning.', lines:[
  {who:'app', th:'เป็น อะไร ไหม คะ', ro:'pen à-rai mǎi khá', en:'Are you OK?'},
  {who:'you', th:'ผม เหนื่อย มาก ครับ', ro:'phǒm nʉ̀ay mâak khráp', en:'I am very tired.'},
  {who:'app', th:'ทำงาน เยอะ เหรอ คะ', ro:'tham-ngaan yóe rǒe khá', en:'A lot of work?'},
  {who:'you', th:'ใช่ ครับ ผม ง่วง แล้ว', ro:'châi khráp, phǒm ngûang láew', en:'Yes. I am sleepy now.'},
  {who:'app', th:'สู้ๆ นะ คะ ฝันดี ค่ะ', ro:'sûu-sûu ná khá, fǎn-dii khâ', en:'Hang in there! Sweet dreams.'},
  {who:'you', th:'ขอบคุณ ครับ ฝันดี ครับ', ro:'khàwp-khun khráp, fǎn-dii khráp', en:'Thank you. Sweet dreams.'}
]}},

{ id:'people', emoji:'👨‍👩‍👧', name:'People & family', th:'ครอบครัว', sub:'Friends, family, how to call people', lessons:[
  { name:'My people', items:[
    ['เพื่อน','phʉ̂an','friend','ami'],
    ['แฟน','faen','boyfriend / girlfriend','copain / copine','From English "fan". Used for any partner.'],
    ['พ่อ','phâw','father','père'],['แม่','mâe','mother','mère'],
    ['พี่','phîi','older brother or sister','grand frère / grande sœur','Also how you call anyone a bit older than you. Very friendly.'],
    ['น้อง','náwng','younger brother or sister','petit frère / petite sœur','Also how you call younger staff in a restaurant.']
  ]},
  { name:'He, she, we', items:[
    ['ผู้ชาย','phûu-chaai','man','homme'],['ผู้หญิง','phûu-yǐng','woman','femme'],['เด็ก','dèk','child','enfant'],
    ['ครอบครัว','khrâwp-khrua','family','famille'],
    ['เขา','khǎo','he / she / they','il / elle / ils'],
    ['เรา','rao','we / us','nous / on']
  ]},
  { name:'Introducing', items:[
    ['นี่ เพื่อน ผม','nîi phʉ̂an phǒm','This is my friend','Voici mon ami'],
    ['มี แฟน หรือ ยัง','mii faen rʉ̌ʉ yang','Do you have a partner yet?','Tu as quelqu\'un ?','People ask this very early. It is not rude here.'],
    ['ผม โสด','phǒm sòot','I am single','Je suis célibataire'],
    ['ครอบครัว ผม อยู่ ที่ ฝรั่งเศส','khrâwp-khrua phǒm yùu thîi fà-ràng-sèet','My family lives in France','Ma famille habite en France'],
    ['พี่ ครับ','phîi khráp','Excuse me (to someone older)','Excusez-moi (à quelqu\'un de plus âgé)'],
    ['น้อง ครับ','náwng khráp','Excuse me (to someone younger)','Excusez-moi (à quelqu\'un de plus jeune)']
  ]},
  { name:'Around me', items:[
    ['ฝรั่ง','fà-ràng','westerner','occidental','You will hear it about you. It is not rude. It also means guava.'],
    ['คนต่างชาติ','khon-tàang-châat','foreigner','étranger'],
    ['เจ้าของ','jâo-khǎwng','owner','propriétaire'],
    ['เพื่อนบ้าน','phʉ̂an-bâan','neighbour','voisin'],
    ['ทุกคน','thúk-khon','everyone','tout le monde'],
    ['คนเดียว','khon-diao','alone / one person','seul / une personne']
  ]}
], talk:{ title:'Meeting friends of friends', scene:'Your friend introduces you at dinner.', lines:[
  {who:'app', th:'นี่ เพื่อน ฉัน ค่ะ', ro:'nîi phʉ̂an chǎn khâ', en:'This is my friend.'},
  {who:'you', th:'สวัสดี ครับ ผม ชื่อ เควิน ครับ', ro:'sà-wàt-dii khráp, phǒm chʉ̂ʉ Kevin khráp', en:'Hello, my name is Kevin.'},
  {who:'app', th:'มา คนเดียว เหรอ คะ', ro:'maa khon-diao rǒe khá', en:'Did you come alone?'},
  {who:'you', th:'ใช่ ครับ ครอบครัว ผม อยู่ ที่ ฝรั่งเศส', ro:'châi khráp, khrâwp-khrua phǒm yùu thîi fà-ràng-sèet', en:'Yes. My family lives in France.'},
  {who:'app', th:'มี แฟน หรือ ยัง คะ', ro:'mii faen rʉ̌ʉ yang khá', en:'Do you have a partner yet?'},
  {who:'you', th:'ยัง ครับ ผม โสด', ro:'yang khráp, phǒm sòot', en:'Not yet. I am single.'}
]}},

{ id:'date', emoji:'💘', name:'Going out & flirting', th:'จีบ', sub:'Invite, compliment, cheers', lessons:[
  { name:'Asking someone out', items:[
    ['ไลน์','laai','LINE (chat app)','LINE (appli de chat)','Everyone in Thailand uses LINE, not WhatsApp.'],
    ['คืนนี้ ว่าง ไหม ครับ','khʉʉn-níi wâang mǎi khráp','Are you free tonight?','Tu es libre ce soir ?'],
    ['ขอ ไลน์ หน่อย ได้ ไหม ครับ','khǎw laai nàwy dâai mǎi khráp','Can I have your LINE?','Je peux avoir ton LINE ?'],
    ['ไป กิน ข้าว กัน ไหม','pai gin khâao gan mǎi','Shall we go eat together?','On va manger ensemble ?'],
    ['ไป ดื่ม กัน ไหม','pai dʉ̀ʉm gan mǎi','Shall we go for a drink?','On va boire un verre ?'],
    ['ผม เลี้ยง เอง','phǒm líang eeng','It is on me','C\'est moi qui invite']
  ]},
  { name:'Sweet things', items:[
    ['ผม ชอบ คุณ','phǒm châwp khun','I like you','Tu me plais'],
    ['ผม รัก คุณ','phǒm rák khun','I love you','Je t\'aime'],
    ['คุณ ยิ้ม สวย มาก','khun yím sǔay mâak','You have a beautiful smile','Tu as un très beau sourire'],
    ['คิดถึง นะ','khít-thʉ̌ng ná','Miss you','Tu me manques'],
    ['ฝันดี นะ ครับ','fǎn-dii ná khráp','Sweet dreams','Fais de beaux rêves'],
    ['อยาก เจอ คุณ อีก','yàak joe khun ìik','I want to see you again','J\'ai envie de te revoir']
  ]},
  { name:'A night out', items:[
    ['ชน แก้ว','chon gâeo','cheers!','santé !','Literally "bump glasses".'],
    ['เมา','mao','drunk','ivre'],['เต้น','tên','to dance','danser'],['เพลง','phleeng','song / music','chanson / musique'],
    ['อีก แก้ว','ìik gâeo','one more glass','encore un verre'],
    ['ผม เมา แล้ว','phǒm mao láew','I am drunk already','Je suis déjà bourré']
  ]},
  { name:'Couple words', items:[
    ['ที่รัก','thîi-rák','darling','chéri(e)'],['กอด','gàwt','to hug','faire un câlin'],['จุ๊บ','júp','a kiss (cute)','un bisou'],
    ['หึง','hʉ̌ng','jealous','jaloux'],['แต่งงาน','tàeng-ngaan','to get married','se marier'],
    ['จีบ','jìip','to flirt with','draguer']
  ]}
], talk:{ title:'Asking for her LINE', scene:'You had a nice chat at a coffee shop.', lines:[
  {who:'you', th:'คุณ ยิ้ม สวย มาก ครับ', ro:'khun yím sǔay mâak khráp', en:'You have a beautiful smile.'},
  {who:'app', th:'ขอบคุณ ค่ะ ปากหวาน นะ คะ', ro:'khàwp-khun khâ, pàak-wǎan ná khá', en:'Thank you. You are a sweet talker!'},
  {who:'you', th:'ขอ ไลน์ หน่อย ได้ ไหม ครับ', ro:'khǎw laai nàwy dâai mǎi khráp', en:'Can I have your LINE?'},
  {who:'app', th:'ได้ ค่ะ', ro:'dâai khâ', en:'Sure.'},
  {who:'you', th:'คืนนี้ ว่าง ไหม ครับ ไป กิน ข้าว กัน ไหม', ro:'khʉʉn-níi wâang mǎi khráp, pai gin khâao gan mǎi', en:'Are you free tonight? Shall we go eat?'},
  {who:'app', th:'ก็ได้ ค่ะ', ro:'gâw-dâai khâ', en:'OK then.'}
]}},

{ id:'slang', emoji:'😎', name:'Real spoken Thai', th:'ภาษาพูด', sub:'Little words that make you sound local', lessons:[
  { name:'Little words', items:[
    ['เลย','loei','really / at all / right away','vraiment / du tout / tout de suite','Adds punch: à-ràwy mâak loei = SO good.'],
    ['สิ','sì','go on! (urging word)','vas-y ! (mot d\'insistance)','gin sì = go on, eat!'],
    ['อ๋อ','ǎw','oh, I see','ah, d\'accord'],
    ['เหรอ','rǒe','oh really?','ah bon ?'],
    ['เนอะ','nóe','right? / isn\'t it?','hein ? / n\'est-ce pas ?','ráwn nóe = hot, isn\'t it?'],
    ['จ้า','jâa','friendly yes / hi','oui / coucou (amical)']
  ]},
  { name:'Easy answers', items:[
    ['ไม่ มี ปัญหา','mâi mii pan-hǎa','no problem','pas de problème'],
    ['แน่นอน','nâe-nawn','of course','bien sûr'],
    ['สบายๆ','sà-baai-sà-baai','easy-going / relaxed','tranquille'],
    ['เฉยๆ','chǒei-chǒei','so-so / nothing special','bof / sans plus'],
    ['ก็ ดี','gâw dii','that would be good','ce serait bien'],
    ['แล้วแต่','láew-tàe','up to you','comme tu veux']
  ]},
  { name:'Short and natural', items:[
    ['อร่อย มาก เลย','à-ràwy mâak loei','SO delicious','Trop bon'],
    ['ดี มาก เลย','dii mâak loei','Really great','Vraiment super'],
    ['พอ แล้ว','phaw láew','That is enough','Ça suffit'],
    ['ไม่ เอา แล้ว','mâi ao láew','No more for me','Je n\'en veux plus'],
    ['ไป กัน เถอะ','pai gan thòe','Let us go','Allons-y'],
    ['เอา เลย','ao loei','Go for it','Vas-y, fonce']
  ]},
  { name:'Fun words', items:[
    ['ห้าห้าห้า','hâa-hâa-hâa','hahaha (typed 555)','hahaha (écrit 555)','5 is hâa, so 555 is laughter in every Thai chat.'],
    ['ขี้เกียจ','khîi-gìat','lazy','paresseux'],
    ['ชิลๆ','chin-chin','chill','tranquille / chill'],
    ['เจ๋ง','jěng','cool / awesome','cool / stylé'],
    ['ง่าย','ngâai','easy','facile'],
    ['ยาก','yâak','difficult','difficile']
  ]}
], talk:{ title:'Street food with a friend', scene:'Your friend makes you taste everything.', lines:[
  {who:'app', th:'อร่อย ไหม คะ', ro:'à-ràwy mǎi khá', en:'Is it good?'},
  {who:'you', th:'อร่อย มาก เลย ครับ', ro:'à-ràwy mâak loei khráp', en:'SO good.'},
  {who:'app', th:'เอา อีก ไหม คะ', ro:'ao ìik mǎi khá', en:'Do you want more?'},
  {who:'you', th:'พอ แล้ว ครับ อิ่ม แล้ว', ro:'phaw láew khráp, ìm láew', en:'That is enough. I am full.'},
  {who:'app', th:'ไป ไหน ต่อ ดี คะ', ro:'pai nǎi tàw dii khá', en:'Where shall we go next?'},
  {who:'you', th:'แล้วแต่ ครับ ชิลๆ', ro:'láew-tàe khráp, chin-chin', en:'Up to you. I am easy.'}
]}},

{ id:'home', emoji:'🏠', name:'Home & daily life', th:'บ้าน', sub:'Condo, rent, wifi, things that break', lessons:[
  { name:'My place', items:[
    ['บ้าน','bâan','house / home','maison'],['ห้อง','hâwng','room','chambre / pièce'],['คอนโด','khawn-doo','condo','appartement (condo)'],
    ['กลับบ้าน','glàp-bâan','to go home','rentrer à la maison'],
    ['แอร์','ae','air conditioning','climatisation'],
    ['ไฟ','fai','light / electricity','lumière / électricité']
  ]},
  { name:'Rent and repairs', items:[
    ['ค่าเช่า','khâa-châo','rent','loyer'],['ค่าไฟ','khâa-fai','electricity bill','facture d\'électricité'],
    ['กุญแจ','gun-jae','key','clé'],
    ['เสีย','sǐa','broken / out of order','en panne / cassé'],
    ['เดือน ละ เท่าไหร่ ครับ','dʉan lá thâo-rài khráp','How much per month?','C\'est combien par mois ?'],
    ['แอร์ เสีย ครับ','ae sǐa khráp','The air-con is broken','La clim est en panne']
  ]},
  { name:'Wifi and chores', items:[
    ['ไวไฟ','wai-fai','Wi-Fi','Wi-Fi'],['อินเทอร์เน็ต','in-thoe-nét','internet','internet'],
    ['ซักผ้า','sák-phâa','to do laundry','faire la lessive'],
    ['ทำความสะอาด','tham-khwaam-sà-àat','to clean','faire le ménage'],
    ['รหัส ไวไฟ อะไร ครับ','rá-hàt wai-fai à-rai khráp','What is the Wi-Fi password?','C\'est quoi le mot de passe du Wi-Fi ?'],
    ['น้ำ ไม่ ไหล','nám mâi lǎi','The water is not running','Il n\'y a pas d\'eau']
  ]},
  { name:'Things at home', items:[
    ['โต๊ะ','tó','table','table'],['เก้าอี้','gâo-îi','chair','chaise'],['เตียง','tiang','bed','lit'],
    ['ประตู','prà-tuu','door','porte'],['หน้าต่าง','nâa-tàang','window','fenêtre'],['ตู้เย็น','tûu-yen','fridge','frigo']
  ]}
], talk:{ title:'Visiting a condo', scene:'The owner shows you a room.', lines:[
  {who:'you', th:'สวัสดี ครับ ห้อง นี้ เดือน ละ เท่าไหร่ ครับ', ro:'sà-wàt-dii khráp, hâwng níi dʉan lá thâo-rài khráp', en:'Hello. How much is this room per month?'},
  {who:'app', th:'แปดพัน บาท ค่ะ', ro:'pàet-phan bàat khâ', en:'8,000 baht.'},
  {who:'you', th:'มี แอร์ ไหม ครับ', ro:'mii ae mǎi khráp', en:'Is there air-con?'},
  {who:'app', th:'มี ค่ะ มี ไวไฟ ด้วย', ro:'mii khâ, mii wai-fai dûay', en:'Yes. There is Wi-Fi too.'},
  {who:'you', th:'ดี มาก ครับ ผม ชอบ', ro:'dii mâak khráp, phǒm châwp', en:'Very good. I like it.'}
]}},

{ id:'describe', emoji:'🎨', name:'Describing things', th:'คำบรรยาย', sub:'New, old, more, less, colours', lessons:[
  { name:'Opposites', items:[
    ['ใหม่','mài','new','nouveau / neuf'],['เก่า','gào','old (things)','vieux (objets)'],
    ['สะอาด','sà-àat','clean','propre'],['สกปรก','sòk-gà-pròk','dirty','sale'],
    ['ดัง','dang','loud / famous','bruyant / célèbre'],['เงียบ','ngîap','quiet','calme / silencieux']
  ]},
  { name:'How much of it', items:[
    ['เยอะ','yóe','a lot','beaucoup'],['น้อย','náwy','few / little','peu'],
    ['พอ','phaw','enough','assez'],['เกินไป','goen-pai','too much','trop'],
    ['อีก','ìik','more / again','encore / plus'],
    ['หมด','mòt','all gone / finished','épuisé / il n\'y en a plus','mòt láew = sold out. You will hear it at food stalls.']
  ]},
  { name:'Comparing', items:[
    ['เหมือน กัน','mʉ̌an gan','the same / me too','pareil / moi aussi'],
    ['ไม่ เหมือน กัน','mâi mʉ̌an gan','not the same','pas pareil'],
    ['แบบนี้','bàep-níi','like this','comme ça'],
    ['ดี กว่า','dii gwàa','better','mieux'],
    ['ที่สุด','thîi-sùt','the most','le plus'],
    ['อร่อย ที่สุด','à-ràwy thîi-sùt','the most delicious','le meilleur (goût)']
  ]},
  { name:'Colours', items:[
    ['สีแดง','sǐi-daeng','red','rouge'],['สีเขียว','sǐi-khǐao','green','vert'],['สีฟ้า','sǐi-fáa','light blue','bleu clair'],
    ['สีเหลือง','sǐi-lʉ̌ang','yellow','jaune'],['สีชมพู','sǐi-chom-phuu','pink','rose'],['สีน้ำเงิน','sǐi-nám-ngoen','dark blue','bleu foncé']
  ]}
], talk:{ title:'Choosing a shirt', scene:'Back at the market, picking a colour.', lines:[
  {who:'app', th:'ชอบ สี อะไร คะ', ro:'châwp sǐi à-rai khá', en:'Which colour do you like?'},
  {who:'you', th:'ผม ชอบ สีฟ้า ครับ', ro:'phǒm châwp sǐi-fáa khráp', en:'I like light blue.'},
  {who:'app', th:'สีฟ้า หมด แล้ว ค่ะ มี สีดำ', ro:'sǐi-fáa mòt láew khâ, mii sǐi-dam', en:'Light blue is sold out. There is black.'},
  {who:'you', th:'สีดำ ก็ได้ ครับ อันนี้ เล็ก เกินไป', ro:'sǐi-dam gâw-dâai khráp, an-níi lék goen-pai', en:'Black is fine. This one is too small.'},
  {who:'app', th:'อันนี้ ใหญ่ กว่า ค่ะ', ro:'an-níi yài gwàa khâ', en:'This one is bigger.'},
  {who:'you', th:'ดี กว่า ครับ เอา อันนี้ ครับ', ro:'dii gwàa khráp, ao an-níi khráp', en:'Better. I will take this one.'}
]}},

{ id:'health', emoji:'🩺', name:'Body & health', th:'สุขภาพ', sub:'Pharmacy, doctor, massage', lessons:[
  { name:'Feeling sick', items:[
    ['ปวดหัว','pùat-hǔa','headache','mal à la tête'],['ปวดท้อง','pùat-tháwng','stomach ache','mal au ventre'],
    ['เป็น ไข้','pen khâi','to have a fever','avoir de la fièvre'],['เป็น หวัด','pen wàt','to have a cold','avoir un rhume'],
    ['ยา','yaa','medicine','médicament'],['ร้านขายยา','ráan-khǎai-yaa','pharmacy','pharmacie']
  ]},
  { name:'At the pharmacy', items:[
    ['เจ็บ','jèp','to hurt','faire mal'],
    ['เจ็บ ตรงนี้ ครับ','jèp trong-níi khráp','It hurts here','J\'ai mal ici'],
    ['ผม ไม่ สบาย ครับ','phǒm mâi sà-baai khráp','I am not feeling well','Je ne me sens pas bien'],
    ['ท้องเสีย','tháwng-sǐa','upset stomach / diarrhoea','diarrhée'],
    ['แพ้','pháe','allergic / to lose','allergique / perdre'],
    ['มี ยา ไหม ครับ','mii yaa mǎi khráp','Do you have medicine for it?','Vous avez un médicament ?']
  ]},
  { name:'The body', items:[
    ['หัว','hǔa','head','tête'],['มือ','mʉʉ','hand','main'],['ขา','khǎa','leg','jambe'],
    ['ตา','taa','eye','œil'],['ท้อง','tháwng','stomach / belly','ventre'],['ฟัน','fan','tooth','dent']
  ]},
  { name:'Thai massage', items:[
    ['นวด','nûat','massage','massage'],['นวดไทย','nûat-thai','Thai massage','massage thaï'],
    ['เบาๆ','bao-bao','gently / softly','doucement'],['แรงๆ','raeng-raeng','harder / strongly','plus fort'],
    ['เบาๆ หน่อย ครับ','bao-bao nàwy khráp','A bit more gently, please','Un peu plus doucement, s\'il vous plaît'],
    ['สบาย มาก ครับ','sà-baai mâak khráp','That feels very good','Ça fait beaucoup de bien']
  ]}
], talk:{ title:'At the pharmacy', scene:'You woke up with a headache.', lines:[
  {who:'you', th:'สวัสดี ครับ ผม ไม่ สบาย ครับ', ro:'sà-wàt-dii khráp, phǒm mâi sà-baai khráp', en:'Hello. I am not feeling well.'},
  {who:'app', th:'เป็น อะไร คะ', ro:'pen à-rai khá', en:'What is wrong?'},
  {who:'you', th:'ปวดหัว ครับ มี ยา ไหม ครับ', ro:'pùat-hǔa khráp, mii yaa mǎi khráp', en:'A headache. Do you have medicine?'},
  {who:'app', th:'มี ค่ะ เป็น ไข้ ไหม คะ', ro:'mii khâ, pen khâi mǎi khá', en:'Yes. Do you have a fever?'},
  {who:'you', th:'ไม่ มี ครับ เท่าไหร่ ครับ', ro:'mâi mii khráp, thâo-rài khráp', en:'No. How much is it?'},
  {who:'app', th:'สี่สิบ บาท ค่ะ', ro:'sìi-sìp bàat khâ', en:'40 baht.'}
]}}
];

/* Words that appear inside phrases or conversations but are not taught as
   their own card. Used for the word-by-word breakdown. */
const EXTRA_GLOSS = {
  'ค่ะ':['khâ','polite word (women)'], 'คะ':['khá','polite word (women, questions)'], 'ฉัน':['chǎn','I (women)'],
  'เควิน':['Kevin','Kevin'], 'จาก':['jàak','from'], 'ยินดี':['yin-dii','glad'], 'รู้จัก':['rúu-jàk','to know (someone)'],
  'เช่นกัน':['chên-gan','likewise'], 'เรียก':['rîak','to call'], 'ว่า':['wâa','that / as'],
  'ออนไลน์':['awn-laai','online'], 'เว็บไซต์':['wép-sái','website'], 'เจอ':['joe','to meet'], 'กัน':['gan','together / each other'],
  'ก่อน':['gàwn','first / before'], 'ดูแล':['duu-lae','to take care of'], 'ตัวเอง':['tua-eeng','oneself'],
  'เป็น':['pen','to be'], 'ไร':['rai','anything'], 'เบอร์':['boe','number'], 'โทร':['thoo','to phone'],
  'เมนู':['mee-nuu','menu'], 'เช็คบิล':['chék-bin','the bill'], 'เก็บ':['gèp','to collect'], 'ตังค์':['tang','money (casual)'],
  'สแกน':['sà-gaen','to scan'], 'อื่น':['ʉ̀ʉn','other'], 'ลอง':['lawng','to try'], 'ตรง':['trong','straight'],
  'หลงทาง':['lǒng-thaang','lost'], 'ยิ้ม':['yím','smile'], 'จริง':['jing','true'], 'ฝน':['fǒn','rain'], 'ตก':['tòk','to fall'],
  'อากาศ':['aa-gàat','weather'], 'ครั้ง':['khráng','time (occasion)'], 'แปล':['plae','to translate'], 'ปัญหา':['pan-hǎa','problem'],
  'แน่ใจ':['nâe-jai','sure'], 'รอ':['raw','to wait'], 'แป๊บ':['páep','a moment'], 'นึง':['nʉng','one (casual)'],
  'หน้า':['nâa','next / face'], 'ที่แล้ว':['thîi-láew','last / ago'], 'ทุก':['thúk','every'], 'สาย':['sǎai','late'],
  'กำลัง':['gam-lang','(-ing)'], 'นี่':['nîi','this'], 'ของ':['khǎwng','of / belonging to'], 'ล่ะ':['lâ','(and) then?'],
  'เปล่า':['plàao','or not'], 'ห่วง':['hùang','to worry'], 'แย่':['yâe','bad'], 'โสด':['sòot','single'],
  'เลี้ยง':['líang','to treat'], 'เอง':['eeng','myself'], 'ชน':['chon','to bump'], 'แก้ว':['gâeo','glass'],
  'เถอะ':['thòe','let us'], 'ก็':['gâw','then / also'], 'ละ':['lá','per'], 'รหัส':['rá-hàt','password / code'],
  'ไหล':['lǎi','to flow'], 'เหมือน':['mʉ̌an','same / like'], 'กว่า':['gwàa','more than'], 'ไข้':['khâi','fever'], 'หวัด':['wàt','a cold'],
  'รับ':['ráp','to take / receive'], 'ไทย':['thai','Thai'], 'นาน':['naan','long (time)'], 'แค่ไหน':['khâe-nǎi','how much'],
  'มังคุด':['mang-khút','mangosteen'], 'ปากหวาน':['pàak-wǎan','sweet talker'], 'ต่อ':['tàw','next / to continue'],
  'นี้':['níi','this'], 'แปดพัน':['pàet-phan','8,000'], 'ห้าร้อย':['hâa-ráwy','500'], 'กลับบ้าน':['glàp-bâan','to go home']
};

/* One tip a day on the Today screen. */
const TIPS = [
  ['Smile first','A smile and a "sà-wàt-dii khráp" opens every door here. Nobody expects perfect Thai.'],
  ['Khráp is your best friend','Not sure how to answer? "khráp" alone means yes, OK, I hear you.'],
  ['No verb endings','Thai verbs never change. "pai" is go, went, going and will go. Easy.'],
  ['Five tones','Mid, low, falling, high, rising. The marks on the letters show them: a à â á ǎ. Listen and copy the melody.'],
  ['Near and far','glâi (falling) is near. glai (flat) is far. Thais joke about it too.'],
  ['The wai','Hands together at chest level with "sà-wàt-dii khráp". Return a wai from anyone older than you.'],
  ['Mai pen rai','"mâi pen rai" is a way of life: no problem, never mind, you are welcome.'],
  ['Just point','"ao an-níi khráp" while pointing works on every menu in the country.'],
  ['Not spicy is still spicy','"mâi phèt" gets you medium. For zero chilli say "mâi sài phrík": no chilli.'],
  ['Phîi and náwng','Call older people phîi and younger ones náwng. It is warm, not formal.'],
  ['Have you eaten?','"gin khâao rʉ̌ʉ yang" is how friends say hello. Answer "gin láew khráp".'],
  ['555','5 is "hâa", so 555 is "hahaha". You will see it in every chat.'],
  ['Cool heart','Staying "jai-yen" (calm) wins every situation. Raising your voice loses it.'],
  ['Feet and heads','Do not point your feet at people and do not touch heads. Small thing, big respect.'],
  ['Question at the end','Add "mǎi" at the end to make a question: "à-ràwy mǎi?" Is it tasty?'],
  ['Drop the subject','Thais skip "I" and "you" all the time. "pai tà-làat" is enough for "I am going to the market".'],
  ['A little goes far','Two minutes a day beats one hour a week. Do one lesson, every day.'],
  ['Say it out loud','Your mouth learns Thai, not your eyes. Repeat every card aloud, even alone.'],
  ['Nicknames','Thais use short nicknames: Nok, Ploy, Bank, Beer. Ask "chʉ̂ʉ-lên à-rai khráp?"'],
  ['Shoes off','Take your shoes off before a home, a temple and many small shops. Look at the doorstep.'],
  ['QR everywhere','Even coconut sellers take QR payment. "sà-gaen dâai mǎi khráp?"'],
  ['Slow is fine','"phûut cháa-cháa nàwy khráp" (please speak slowly) is not rude. People love that you try.']
];

/* Old v1 lesson ids, mapped to the lesson that now holds most of the same words. */
const V1_MAP = {
  u1l1:'hello-1', u1l2:'hello-2', u1l3:'hello-3', u2l1:'me-1', u2l2:'me-4', u2l3:'me-2',
  u3l1:'numbers-1', u3l2:'numbers-2', u3l3:'numbers-3', u4l1:'food-1', u4l2:'food-3', u4l3:'food-2',
  u5l1:'shop-1', u5l2:'shop-2', u5l3:'shop-2', u6l1:'go-1', u6l2:'go-2', u6l3:'go-4',
  u7l1:'nice-1', u7l2:'nice-4', u7l3:'nice-2', u8l1:'help-1', u8l2:'help-3', u8l3:'help-2'
};

if (typeof module !== 'undefined') module.exports = { TOPICS, EXTRA_GLOSS, TIPS, V1_MAP };
