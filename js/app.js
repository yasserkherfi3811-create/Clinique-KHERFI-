const L={
fr:{app:"Carnet d’Azzedine KHERFI",home:"Accueil",mem:"Mémoires",lib:"Bibliothèque",ph:"Pharmacie",
name:"Nom",title:"Titre",place:"Lieu d’exercice",motto:"Devise / sagesse",edit:"Modifier",save:"Enregistrer",cancel:"Annuler",
born:"Né le 06/04/1964",serv:"Infirmier · 1984 – 2016 · 32 ans de service",
open:"Trente-deux années au chevet des patients : des gestes, des visages, des nuits de garde. Ici, chaque souvenir et chaque savoir de Papa trouve sa place.",
arch:"Souvenir des archives",none:"Aucune note pour l’instant.",another:"Un autre souvenir",
add:"Ajouter",search:"Rechercher…",all:"Toutes",fav:"Favoris",ann:"Annotés",date:"Date",cat:"Catégorie",text:"Texte",del:"Supprimer",close:"Fermer",
c1:"Souvenir marquant",c2:"Sagesse & expérience",c3:"Jours d’hôpital",c4:"Collègues",
f1:"Soins",f2:"Maladies chroniques",f3:"Repères cliniques",f4:"Notes générales",
field:"Note de mon expérience terrain",disc:"Espace de lecture personnelle et de partage d’expérience. Il ne remplace ni un avis médical ni une prescription.",
nm:"Note personnelle de l’infirmier",more:"Afficher plus",res:"résultats",imp:"Importer une base (JSON / CSV)",
impH:"CSV séparé par « ; » : nom;DCI;forme;dosage;classe;laboratoire — ou JSON [{n,d,f,g,c,l}].",
dci:"DCI",form:"Forme",dose:"Dosage",cls:"Classe",lab:"Laboratoire",imported:"entrées importées",
k1:"Antalgique",k2:"Antibiotique",k3:"Cardiologie",k4:"Diabète",k5:"Digestif",k6:"Respiratoire",k7:"Neuro-psy",k8:"Anti-inflammatoire",k9:"Autre",k10:"Compléments",
ref:"Repère général de la classe",
cr:{k1:"Soulagement de la douleur et de la fièvre. Respecter doses maximales et intervalles.",k2:"Traitement des infections bactériennes. Respecter durée et posologie prescrites.",k3:"Tension, rythme, prévention cardiovasculaire. Surveiller tension et fréquence.",k4:"Équilibre de la glycémie. Surveiller glycémie et risque d’hypoglycémie.",k5:"Acidité, nausées, transit. Vérifier les interactions.",k6:"Asthme, BPCO, allergies. Vérifier la technique d’inhalation.",k7:"Système nerveux, sommeil, humeur. Attention à la somnolence.",k8:"Douleur et inflammation. Prudence : estomac et reins.",k9:"Se référer à la notice et au pharmacien.",k10:"Compléments alimentaires : ils ne remplacent pas une alimentation variée. Certains interagissent avec des médicaments (ex. millepertuis, ginkgo). Demander l’avis du pharmacien."}},
ar:{app:"دفتر عزالدين خرفي",home:"الرئيسية",mem:"الذكريات",lib:"المكتبة",ph:"الصيدلية",
name:"الاسم",title:"المهنة",place:"مكان العمل",motto:"الحكمة / الشعار",edit:"تعديل",save:"حفظ",cancel:"إلغاء",
born:"مولود في 06/04/1964",serv:"ممرض · 1984 – 2016 · 32 سنة من الخدمة",
open:"اثنتان وثلاثون سنة بجانب المرضى: حركات ووجوه وليالي مناوبة. هنا تجد كل ذكرى وكل خبرة لأبي مكانها.",
arch:"ذكرى من الأرشيف",none:"لا توجد ملاحظات بعد.",another:"ذكرى أخرى",
add:"إضافة",search:"بحث…",all:"الكل",fav:"المفضلة",ann:"المُعلَّقة",date:"التاريخ",cat:"الفئة",text:"النص",del:"حذف",close:"إغلاق",
c1:"ذكرى لا تُنسى",c2:"حكمة وخبرة",c3:"أيام المستشفى",c4:"الزملاء",
f1:"العناية",f2:"الأمراض المزمنة",f3:"مؤشرات سريرية",f4:"ملاحظات عامة",
field:"ملاحظة من خبرتي الميدانية",disc:"فضاء للقراءة الشخصية وتبادل الخبرة. لا يغني عن الاستشارة الطبية ولا عن الوصفة الطبية.",
nm:"ملاحظة الممرض الشخصية",more:"عرض المزيد",res:"نتيجة",imp:"استيراد قاعدة (JSON / CSV)",
impH:"CSV بفاصلة منقوطة: الاسم;DCI;الشكل;الجرعة;الفئة;المخبر — أو JSON [{n,d,f,g,c,l}].",
dci:"المادة الفعالة",form:"الشكل",dose:"الجرعة",cls:"الفئة",lab:"المخبر",imported:"عنصر تم استيراده",
k1:"مسكّن",k2:"مضاد حيوي",k3:"القلب",k4:"السكري",k5:"الهضم",k6:"التنفس",k7:"الأعصاب والنفس",k8:"مضاد التهاب",k9:"أخرى",k10:"مكملات غذائية",
ref:"مؤشر عام للفئة",
cr:{k1:"تسكين الألم والحمى. احترم الجرعات القصوى والفواصل.",k2:"علاج العدوى البكتيرية. التزم بالمدة والجرعة الموصوفة.",k3:"الضغط والنظم والوقاية القلبية. راقب الضغط والنبض.",k4:"ضبط سكر الدم. راقب السكر وخطر نقصه.",k5:"الحموضة والغثيان والعبور. تحقق من التداخلات.",k6:"الربو والحساسية. تحقق من طريقة الاستنشاق.",k7:"الجهاز العصبي والنوم والمزاج. انتبه للنعاس.",k8:"الألم والالتهاب. حذر: المعدة والكلى.",k9:"ارجع إلى النشرة والصيدلي.",k10:"المكملات الغذائية لا تعوّض التغذية المتنوعة، وبعضها يتداخل مع الأدوية (مثل العرن المثقوب والجنكة). استشر الصيدلي."}}};
Object.assign(L.fr,{pt:"Patients",rdv:"Agenda",fac:"Caisse",more:"Plus",today:"Aujourd’hui",nbd:"Date de naissance",phone:"Téléphone",addr:"Adresse",allergies:"Allergies",hist:"Antécédents / traitements",doc:"Médecin traitant",newp:"Nouveau patient",acte:"Acte / soin",price:"Tarif",paid:"Payé",markpaid:"Encaisser",office:"Cabinet",home_visit:"Domicile",notes:"Observations",caren:"Soins & suivi",addcare:"Ajouter un soin",month:"ce mois",due:"À encaisser",rec:"Encaissé",nrdv:"RDV aujourd’hui",np:"Patients",settings:"Paramètres de la clinique",backup:"Sauvegarde",copy:"Copier la sauvegarde",restore:"Restaurer",pasteb:"Collez ici la sauvegarde",priv:"Données confidentielles, stockées uniquement sur cet appareil. Pensez à faire des sauvegardes régulières.",done:"Fait",yrs:"ans",nopt:"Ajoutez d’abord un patient.",cur:"Devise",manual:"Copiez le texte ci-dessous."});
Object.assign(L.ar,{pt:"المرضى",rdv:"المواعيد",fac:"الصندوق",more:"المزيد",today:"اليوم",nbd:"تاريخ الميلاد",phone:"الهاتف",addr:"العنوان",allergies:"الحساسية",hist:"السوابق / العلاجات",doc:"الطبيب المعالج",newp:"مريض جديد",acte:"الفحص / العلاج",price:"التعرفة",paid:"مدفوع",markpaid:"تحصيل",office:"العيادة",home_visit:"المنزل",notes:"ملاحظات",caren:"العلاجات والمتابعة",addcare:"إضافة علاج",month:"هذا الشهر",due:"مستحقات",rec:"المحصّل",nrdv:"مواعيد اليوم",np:"المرضى",settings:"إعدادات العيادة",backup:"نسخة احتياطية",copy:"نسخ النسخة الاحتياطية",restore:"استعادة",pasteb:"الصق النسخة الاحتياطية هنا",priv:"بيانات سرية مخزّنة على هذا الجهاز فقط. احرص على النسخ الاحتياطي بانتظام.",done:"تم",yrs:"سنة",nopt:"أضف مريضاً أولاً.",cur:"العملة",manual:"انسخ النص الموجود أدناه."});
Object.assign(L.fr,{vit:"Constantes",sex:"Sexe",sexm:"Homme",sexf:"Femme",grp:"Groupe sanguin",chr:"Maladies chroniques",ec:"Personne à prévenir",ecp:"Tél. personne à prévenir",vsy:"Tension (sys)",vdy:"Tension (dia)",vp:"Pouls",vt:"Temp. °C",vo:"SpO₂ %",vg:"Glycémie g/L",vw:"Poids kg",vpn:"Douleur /10",vadd:"Relever les constantes",vbad:"Valeur invalide : vérifiez les chiffres",vref:"Repères indicatifs, à valider par le professionnel. Tension : sys et dia ensemble.",vhi:"Tension élevée",vlo:"Tension basse",vtc:"Pouls rapide",vbr:"Pouls lent",vfe:"Fièvre",vhy:"Température basse",vsp:"Saturation basse",vgl:"Glycémie basse",vgh:"Glycémie élevée"});
Object.assign(L.ar,{vit:"العلامات الحيوية",sex:"الجنس",sexm:"ذكر",sexf:"أنثى",grp:"فصيلة الدم",chr:"الأمراض المزمنة",ec:"الشخص المراد إبلاغه",ecp:"هاتف الشخص المراد إبلاغه",vsy:"الضغط (الانقباضي)",vdy:"الضغط (الانبساطي)",vp:"النبض",vt:"الحرارة °م",vo:"التشبع %",vg:"سكر الدم غ/ل",vw:"الوزن كغ",vpn:"الألم /10",vadd:"تسجيل العلامات الحيوية",vbad:"قيمة غير صحيحة: تحقق من الأرقام",vref:"حدود استرشادية تُعتمد بمراجعة المختص. أدخل الضغطين معاً.",vhi:"ضغط مرتفع",vlo:"ضغط منخفض",vtc:"نبض سريع",vbr:"نبض بطيء",vfe:"حمى",vhy:"حرارة منخفضة",vsp:"تشبع منخفض",vgl:"سكر منخفض",vgh:"سكر مرتفع"});
Object.assign(L.fr,{ixc:"Vérifier interactions et allergies",ixgo:"Confirmer malgré les alertes",ixn:"Alertes indicatives, non exhaustives : à valider par le médecin ou le pharmacien.",ixok:"Aucune alerte détectée (liste non exhaustive)"});
Object.assign(L.ar,{ixc:"فحص التداخلات والحساسية",ixgo:"تأكيد رغم التنبيهات",ixn:"تنبيهات استرشادية وغير شاملة: تُعتمد بمراجعة الطبيب أو الصيدلي.",ixok:"لا توجد تنبيهات (القائمة غير شاملة)"});
Object.assign(L.fr,{ixu:"Non couvert par le contrôle automatique :"});Object.assign(L.ar,{ixu:"غير مشمول بالفحص الآلي:"});
Object.assign(L.fr,{lastbk:"Dernière sauvegarde",never:"Jamais",bkdue:"Aucune sauvegarde depuis plus de 30 jours : téléchargez une copie.",bkdl:"Télécharger la sauvegarde"});Object.assign(L.ar,{lastbk:"آخر نسخة احتياطية",never:"لم تتم بعد",bkdue:"لا توجد نسخة احتياطية منذ أكثر من 30 يوماً: حمّل نسخة الآن.",bkdl:"تحميل النسخة الاحتياطية"});
Object.assign(L.fr,{mwho:"Personnes / lieu",mbook:"Livre des souvenirs",bak:"Sauvegarder",rst:"Restaurer",rstc:"Remplacer toutes les données actuelles par cette sauvegarde ?"});
Object.assign(L.ar,{mwho:"الأشخاص / المكان",mbook:"كتاب الذكريات",bak:"نسخة احتياطية",rst:"استعادة",rstc:"استبدال كل البيانات الحالية بهذه النسخة؟"});
Object.assign(L.fr,{tbar:"Outils",tcw:"Calculs arithmétiques seulement : toute dose doit être validée par le prescripteur.",tbmi:"IMC",tinf:"Perfusion",tvol:"Volume (mL)",tdur:"Durée (h)",tdose:"Dose (mg/kg)",tb1:"insuffisance pondérale",tb2:"corpulence normale",tb3:"surpoids",tb4:"obésité"});
Object.assign(L.ar,{tbar:"أدوات",tcw:"حسابات رقمية فقط: كل جرعة يجب أن يعتمدها واصف الدواء.",tbmi:"مؤشر كتلة الجسم",tinf:"التسريب",tvol:"الحجم (مل)",tdur:"المدة (ساعة)",tdose:"الجرعة (ملغ/كغ)",tb1:"نقص الوزن",tb2:"وزن طبيعي",tb3:"زيادة الوزن",tb4:"سمنة"});
Object.assign(L.fr,{settings:"Titre de l’application",tools:"Outils de calcul",wkg:"Poids (kg)",hcm:"Taille (cm)",vol:"Volume (ml)",min:"Durée (min)",gtt:"gouttes/min (20 gtt/ml)",toolsw:"Aide-mémoire à vérifier selon le matériel et les protocoles."});
Object.assign(L.ar,{settings:"عنوان التطبيق",tools:"أدوات حسابية",wkg:"الوزن (كغ)",hcm:"الطول (سم)",vol:"الحجم (مل)",min:"المدة (دقيقة)",gtt:"قطرة/دقيقة (20 قطرة/مل)",toolsw:"للتذكير فقط، تحقق حسب العتاد والبروتوكولات."});
Object.assign(L.fr,{tl:"Mon parcours",tl1:"Naissance",tl2:"Début de carrière d’infirmier",tl3:"Départ à la retraite · 32 ans de service",addst:"Ajouter une étape",ded:"Dédicace",dedx:"Papa, merci pour trente-deux années passées à soigner avec patience et dévouement. Ce carnet est à toi : pour garder tes souvenirs, transmettre ton savoir et partager ce que tu sais faire de mieux. Avec toute mon affection.",dedp:"Dédicace (texte du cadeau)",dedf:"De la part de",enter:"Entrer",rx:"Ordonnance",rxs:"Ordonnances",rxw:"Copie de l’ordonnance du médecin prescripteur, consignée pour le suivi des soins.",prescr:"Médecin prescripteur",drug:"Médicament",posology:"Posologie",dur:"Durée",line:"Ligne",copyrx:"Copier",novoice:"Dictée vocale indisponible sur cet appareil.",mic:"Dicter",stop:"Arrêter",photo:"Ajouter une photo",full:"Mémoire de l’appareil pleine : élément non enregistré.",allergyw:"Allergie possible",year:"Année"});
Object.assign(L.ar,{tl:"مسيرتي",tl1:"الميلاد",tl2:"بداية المسيرة كممرض",tl3:"التقاعد · 32 سنة من الخدمة",addst:"إضافة محطة",ded:"الإهداء",dedx:"أبي، شكراً على اثنتين وثلاثين سنة من العطاء والرعاية بصبر وإخلاص. هذا الدفتر لك: لتحفظ ذكرياتك وتنقل خبرتك وتشارك ما تتقنه. مع كل المحبة.",dedp:"نص الإهداء",dedf:"من طرف",enter:"دخول",rx:"وصفة طبية",rxs:"الوصفات الطبية",rxw:"نسخة من وصفة الطبيب الواصف، تُدوَّن لمتابعة العلاج.",prescr:"الطبيب الواصف",drug:"الدواء",posology:"الجرعة",dur:"المدة",line:"سطر",copyrx:"نسخ",novoice:"الإملاء الصوتي غير متاح على هذا الجهاز.",mic:"إملاء",stop:"إيقاف",photo:"إضافة صورة",full:"ذاكرة الجهاز ممتلئة: لم يُحفظ العنصر.",allergyw:"حساسية محتملة",year:"السنة"});
const KEY="kherfi_v1",CKEY="kherfi_cat";
const D={lang:"fr",size:1,
profile:{name:"Azzedine KHERFI",title:"Infirmier",place:"",motto:"Soigner, c’est d’abord écouter."},
mems:[],fiches:[
{id:1,c:"f1",t:"Prise de la tension artérielle",x:"Patient au repos 5 minutes, bras à hauteur du cœur, brassard adapté. Deux mesures espacées d’une minute."},
{id:2,c:"f2",t:"Surveillance du diabète",x:"Glycémie capillaire, soins des pieds, repérage des signes d’hypoglycémie (sueurs, tremblements, malaise)."},
{id:3,c:"f3",t:"Constantes à relever",x:"Pouls, tension, température, fréquence respiratoire, saturation, douleur."},
{id:4,c:"f4",t:"Hygiène des mains",x:"Le geste le plus simple et le plus protecteur, avant et après chaque soin."}],
favF:[],noteF:{},favM:[],noteM:{},clinic:{name:"Carnet d’Azzedine KHERFI"},pts:[],rdv:[],care:[],vit:[],rx:[],tl:[],ded:{x:"",f:""}};
let S;try{S=Object.assign({},D,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){S=D}
if(/^Clinique /.test(S.clinic.name))S.clinic.name=D.clinic.name;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast(t("full"))}};
const t=k=>L[S.lang][k]??k,$=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");

/* Catalogue de base : DCI courantes (classe|formes|dosages). À compléter par import. */
const BASE=`Paracétamol|1|comprimé,sirop,suppositoire,poudre|500 mg,1 g,150 mg,300 mg
Ibuprofène|8|comprimé,sirop,gel|200 mg,400 mg,100 mg/5 ml
Diclofénac|8|comprimé,gel,injectable,suppositoire|50 mg,75 mg,100 mg
Kétoprofène|8|comprimé,gel,injectable|50 mg,100 mg,200 mg
Tramadol|1|gélule,comprimé,injectable|50 mg,100 mg
Acide acétylsalicylique|1|comprimé,sachet|75 mg,100 mg,500 mg
Amoxicilline|2|gélule,comprimé,sirop,injectable|250 mg,500 mg,1 g
Amoxicilline + acide clavulanique|2|comprimé,sachet,injectable|500/62,5 mg,875/125 mg,1 g/200 mg
Azithromycine|2|comprimé,suspension|250 mg,500 mg,200 mg/5 ml
Ciprofloxacine|2|comprimé,perfusion|250 mg,500 mg,750 mg
Ceftriaxone|2|injectable|500 mg,1 g,2 g
Métronidazole|2|comprimé,suspension,perfusion|250 mg,500 mg
Gentamicine|2|injectable|80 mg,160 mg
Doxycycline|2|gélule,comprimé|100 mg,200 mg
Amlodipine|3|comprimé,gélule|5 mg,10 mg
Bisoprolol|3|comprimé|1,25 mg,2,5 mg,5 mg,10 mg
Ramipril|3|comprimé,gélule|2,5 mg,5 mg,10 mg
Périndopril|3|comprimé|2 mg,4 mg,5 mg,8 mg,10 mg
Losartan|3|comprimé|50 mg,100 mg
Valsartan|3|comprimé|40 mg,80 mg,160 mg
Furosémide|3|comprimé,injectable|20 mg,40 mg,500 mg
Atorvastatine|3|comprimé|10 mg,20 mg,40 mg,80 mg
Simvastatine|3|comprimé|10 mg,20 mg,40 mg
Clopidogrel|3|comprimé|75 mg,300 mg
Warfarine|3|comprimé|1 mg,2 mg,5 mg
Énoxaparine|3|seringue|2000 UI,4000 UI,6000 UI,8000 UI
Metformine|4|comprimé|500 mg,850 mg,1000 mg
Gliclazide|4|comprimé|30 mg,60 mg,80 mg
Glimépiride|4|comprimé|1 mg,2 mg,3 mg,4 mg
Insuline glargine|4|stylo,flacon|100 UI/ml
Insuline asparte|4|stylo,flacon|100 UI/ml
Oméprazole|5|gélule,injectable|10 mg,20 mg,40 mg
Pantoprazole|5|comprimé,injectable|20 mg,40 mg
Dompéridone|5|comprimé,suspension|10 mg,1 mg/ml
Métoclopramide|5|comprimé,injectable,gouttes|10 mg,5 mg/ml
Lopéramide|5|gélule|2 mg
Salbutamol|6|aérosol,solution nébulisation,comprimé|100 µg,2,5 mg,2 mg
Budésonide|6|aérosol,suspension nébulisation|100 µg,200 µg,0,5 mg
Montélukast|6|comprimé|4 mg,5 mg,10 mg
Cétirizine|6|comprimé,solution|10 mg,1 mg/ml
Loratadine|6|comprimé,sirop|10 mg,5 mg/5 ml
Prednisolone|8|comprimé,sirop|5 mg,20 mg
Prednisone|8|comprimé|5 mg,20 mg
Diazépam|7|comprimé,injectable|2 mg,5 mg,10 mg
Alprazolam|7|comprimé|0,25 mg,0,5 mg,1 mg
Sertraline|7|gélule,comprimé|25 mg,50 mg,100 mg
Escitalopram|7|comprimé|5 mg,10 mg,20 mg
Carbamazépine|7|comprimé|200 mg,400 mg
Lévothyroxine|9|comprimé|25 µg,50 µg,75 µg,100 µg
Acide folique|9|comprimé|5 mg
Fer (sulfate ferreux)|9|comprimé,sirop|80 mg,100 mg
Vitamine D3|9|ampoule,gouttes|100 000 UI,1000 UI
Chlorure de sodium 0,9 %|9|perfusion|250 ml,500 ml,1000 ml
Glucose 5 %|9|perfusion|250 ml,500 ml`;
const BASE2=`Codéine + paracétamol|1|comprimé:30 mg + 500 mg
Tramadol + paracétamol|1|comprimé:37,5 mg + 325 mg
Morphine|1|comprimé LP:10 mg;30 mg;60 mg#injectable:10 mg/mL
Néfopam|1|comprimé:30 mg#injectable:20 mg/2 mL
Nalbuphine|1|injectable:20 mg/2 mL
Phloroglucinol|5|comprimé:80 mg#injectable:40 mg/4 mL
Thiocolchicoside|8|comprimé:4 mg;8 mg#injectable:4 mg/2 mL
Naproxène|8|comprimé:250 mg;500 mg
Méloxicam|8|comprimé:7,5 mg;15 mg
Piroxicam|8|gélule:20 mg
Célécoxib|8|gélule:100 mg;200 mg
Acéclofénac|8|comprimé:100 mg
Étoricoxib|8|comprimé:60 mg;90 mg;120 mg
Dexaméthasone|8|comprimé:0,5 mg;4 mg#injectable:4 mg/mL
Méthylprednisolone|8|comprimé:4 mg;16 mg#poudre injectable:40 mg;500 mg
Hydrocortisone|8|comprimé:10 mg#poudre injectable:100 mg;500 mg
Bétaméthasone|8|comprimé:0,5 mg#injectable:4 mg/mL
Phénoxyméthylpénicilline|2|comprimé:1 MUI
Benzathine benzylpénicilline|2|poudre injectable:1,2 MUI;2,4 MUI
Ampicilline|2|poudre injectable:500 mg;1 g
Cloxacilline|2|gélule:500 mg#poudre injectable:500 mg;1 g
Pipéracilline + tazobactam|2|poudre injectable:4 g/0,5 g
Céfalexine|2|gélule:500 mg#comprimé:1 g
Céfadroxil|2|gélule:500 mg#comprimé:1 g#sirop:250 mg/5 mL
Céfixime|2|comprimé:200 mg;400 mg#poudre pour suspension:100 mg/5 mL
Céfuroxime|2|comprimé:250 mg;500 mg#poudre injectable:750 mg;1,5 g
Céfotaxime|2|poudre injectable:500 mg;1 g;2 g
Ceftazidime|2|poudre injectable:1 g;2 g
Céfazoline|2|poudre injectable:1 g
Imipénème + cilastatine|2|poudre injectable:500 mg/500 mg
Méropénème|2|poudre injectable:500 mg;1 g
Clarithromycine|2|comprimé:250 mg;500 mg#sirop:125 mg/5 mL
Érythromycine|2|comprimé:250 mg;500 mg#sirop:125 mg/5 mL
Spiramycine|2|comprimé:1,5 MUI;3 MUI
Spiramycine + métronidazole|2|comprimé:1,5 MUI/250 mg
Lévofloxacine|2|comprimé:250 mg;500 mg;750 mg
Ofloxacine|2|comprimé:200 mg
Norfloxacine|2|comprimé:400 mg
Moxifloxacine|2|comprimé:400 mg
Sulfaméthoxazole + triméthoprime|2|comprimé:400 mg/80 mg;800 mg/160 mg#sirop:200 mg/40 mg/5 mL
Nitrofurantoïne|2|gélule:50 mg;100 mg
Fosfomycine|2|sachet:3 g
Clindamycine|2|gélule:150 mg;300 mg#injectable:300 mg/2 mL;600 mg/4 mL
Vancomycine|2|poudre injectable:500 mg;1 g
Amikacine|2|injectable:250 mg/2 mL;500 mg/2 mL
Tinidazole|2|comprimé:500 mg
Secnidazole|2|sachet:2 g
Rifampicine|2|gélule:150 mg;300 mg
Isoniazide|2|comprimé:100 mg;300 mg
Éthambutol|2|comprimé:400 mg
Pyrazinamide|2|comprimé:500 mg
Fluconazole|9|gélule:50 mg;100 mg;150 mg;200 mg
Itraconazole|9|gélule:100 mg
Terbinafine|9|comprimé:250 mg
Nystatine|9|suspension buvable:100 000 UI/mL
Miconazole|9|gel buccal:2 %#crème:2 %
Clotrimazole|9|crème:1 %#ovule:100 mg;500 mg
Albendazole|9|comprimé:400 mg
Mébendazole|9|comprimé:100 mg;500 mg#suspension buvable:100 mg/5 mL
Ivermectine|9|comprimé:3 mg;6 mg
Praziquantel|9|comprimé:600 mg
Aciclovir|9|comprimé:200 mg;400 mg;800 mg#crème:5 %
Valaciclovir|9|comprimé:500 mg
Oseltamivir|9|gélule:30 mg;45 mg;75 mg
Hydroxychloroquine|9|comprimé:200 mg
Artéméther + luméfantrine|9|comprimé:20 mg/120 mg
Nifédipine|3|comprimé LP:20 mg;30 mg;60 mg
Nicardipine|3|gélule LP:50 mg#injectable:10 mg/10 mL
Vérapamil|3|comprimé:40 mg;80 mg;120 mg#comprimé LP:240 mg
Diltiazem|3|comprimé:60 mg#comprimé LP:90 mg;120 mg;200 mg;300 mg
Lercanidipine|3|comprimé:10 mg;20 mg
Aténolol|3|comprimé:50 mg;100 mg
Métoprolol|3|comprimé:50 mg;100 mg
Propranolol|3|comprimé:40 mg
Nébivolol|3|comprimé:5 mg
Carvédilol|3|comprimé:6,25 mg;12,5 mg;25 mg
Énalapril|3|comprimé:5 mg;10 mg;20 mg
Captopril|3|comprimé:25 mg;50 mg
Lisinopril|3|comprimé:5 mg;10 mg;20 mg
Irbésartan|3|comprimé:75 mg;150 mg;300 mg
Telmisartan|3|comprimé:40 mg;80 mg
Candésartan|3|comprimé:8 mg;16 mg;32 mg
Olmésartan|3|comprimé:10 mg;20 mg;40 mg
Hydrochlorothiazide|3|comprimé:12,5 mg;25 mg
Indapamide|3|comprimé:2,5 mg#comprimé LP:1,5 mg
Spironolactone|3|comprimé:25 mg;50 mg;75 mg;100 mg
Périndopril + indapamide|3|comprimé:4 mg/1,25 mg;8 mg/2,5 mg
Amlodipine + valsartan|3|comprimé:5 mg/80 mg;5 mg/160 mg;10 mg/160 mg
Losartan + hydrochlorothiazide|3|comprimé:50 mg/12,5 mg;100 mg/25 mg
Valsartan + hydrochlorothiazide|3|comprimé:80 mg/12,5 mg;160 mg/12,5 mg
Rosuvastatine|3|comprimé:5 mg;10 mg;20 mg;40 mg
Pravastatine|3|comprimé:10 mg;20 mg;40 mg
Fénofibrate|3|gélule:200 mg#comprimé:145 mg;160 mg
Ézétimibe|3|comprimé:10 mg
Acide acétylsalicylique (antiagrégant)|3|sachet:75 mg;100 mg;160 mg#comprimé gastro-résistant:75 mg;100 mg
Ticagrélor|3|comprimé:60 mg;90 mg
Prasugrel|3|comprimé:5 mg;10 mg
Rivaroxaban|3|comprimé:2,5 mg;10 mg;15 mg;20 mg
Apixaban|3|comprimé:2,5 mg;5 mg
Dabigatran|3|gélule:75 mg;110 mg;150 mg
Acénocoumarol|3|comprimé:1 mg;4 mg
Héparine sodique|3|injectable:5 000 UI/mL
Nadroparine|3|injectable:2 850 UI;3 800 UI;5 700 UI
Digoxine|3|comprimé:0,25 mg
Amiodarone|3|comprimé:200 mg#injectable:150 mg/3 mL
Trinitrine (nitroglycérine)|3|comprimé sublingual:0,3 mg#spray sublingual:0,4 mg/dose
Trimétazidine|3|comprimé:20 mg#comprimé LP:35 mg
Ivabradine|3|comprimé:5 mg;7,5 mg
Méthyldopa|3|comprimé:250 mg;500 mg
Adrénaline|9|injectable:1 mg/mL
Atropine|9|injectable:0,5 mg/mL;1 mg/mL
Naloxone|9|injectable:0,4 mg/mL
Flumazénil|9|injectable:0,5 mg/5 mL;1 mg/10 mL
Lidocaïne|9|injectable:1 %;2 %#gel:2 %
Bupivacaïne|9|injectable:0,25 %;0,5 %
Midazolam|7|injectable:5 mg/mL
Phénobarbital|7|comprimé:10 mg;50 mg;100 mg
Halopéridol|7|comprimé:1 mg;5 mg#solution buvable:2 mg/mL#injectable:5 mg/mL
Rispéridone|7|comprimé:1 mg;2 mg;3 mg;4 mg
Olanzapine|7|comprimé:5 mg;10 mg
Quétiapine|7|comprimé:25 mg;100 mg;200 mg;300 mg
Aripiprazole|7|comprimé:5 mg;10 mg;15 mg
Chlorpromazine|7|comprimé:25 mg;100 mg#injectable:25 mg/5 mL
Amitriptyline|7|comprimé:25 mg;50 mg
Paroxétine|7|comprimé:20 mg
Fluoxétine|7|gélule:20 mg#comprimé dispersible:20 mg
Venlafaxine|7|gélule LP:37,5 mg;75 mg;150 mg
Duloxétine|7|gélule:30 mg;60 mg
Mirtazapine|7|comprimé:15 mg;30 mg;45 mg
Bromazépam|7|comprimé:1,5 mg;3 mg;6 mg
Lorazépam|7|comprimé:1 mg;2,5 mg
Clonazépam|7|comprimé:0,5 mg;2 mg#gouttes:2,5 mg/mL
Zolpidem|7|comprimé:10 mg
Hydroxyzine|7|comprimé:25 mg#sirop:2 mg/mL#injectable:100 mg/2 mL
Valproate de sodium|7|comprimé:200 mg;500 mg
Lamotrigine|7|comprimé:25 mg;50 mg;100 mg;200 mg
Lévétiracétam|7|comprimé:250 mg;500 mg;1000 mg
Gabapentine|7|gélule:100 mg;300 mg;400 mg
Prégabaline|7|gélule:25 mg;50 mg;75 mg;150 mg;300 mg
Donépézil|7|comprimé:5 mg;10 mg
Lévodopa + bensérazide|7|gélule:100 mg/25 mg;200 mg/50 mg
Pramipexole|7|comprimé:0,18 mg;0,7 mg
Bétahistine|7|comprimé:8 mg;16 mg;24 mg
Sumatriptan|7|comprimé:50 mg;100 mg
Glibenclamide|4|comprimé:2,5 mg;5 mg
Sitagliptine|4|comprimé:25 mg;50 mg;100 mg
Vildagliptine|4|comprimé:50 mg
Sitagliptine + metformine|4|comprimé:50 mg/850 mg;50 mg/1000 mg
Vildagliptine + metformine|4|comprimé:50 mg/850 mg;50 mg/1000 mg
Pioglitazone|4|comprimé:15 mg;30 mg;45 mg
Empagliflozine|4|comprimé:10 mg;25 mg
Dapagliflozine|4|comprimé:5 mg;10 mg
Acarbose|4|comprimé:50 mg;100 mg
Insuline humaine rapide|4|injectable:100 UI/mL
Insuline humaine isophane (NPH)|4|injectable:100 UI/mL
Insuline lispro|4|injectable:100 UI/mL
Insuline détémir|4|injectable:100 UI/mL
Ésoméprazole|5|comprimé:20 mg;40 mg
Lansoprazole|5|gélule:15 mg;30 mg
Rabéprazole|5|comprimé:10 mg;20 mg
Famotidine|5|comprimé:20 mg;40 mg
Sucralfate|5|sachet:1 g
Ondansétron|5|comprimé:4 mg;8 mg#injectable:4 mg/2 mL;8 mg/4 mL
Dimenhydrinate|5|comprimé:50 mg
Hyoscine butylbromure|5|comprimé:10 mg#injectable:20 mg/mL
Trimébutine|5|comprimé:100 mg;200 mg
Mébévérine|5|gélule LP:200 mg#comprimé:135 mg
Lactulose|5|sirop:10 g/15 mL#sachet:10 g
Macrogol|5|poudre:10 g;13,8 g
Bisacodyl|5|comprimé:5 mg#suppositoire:10 mg
Racécadotril|5|gélule:100 mg#sachet:10 mg;30 mg
Diosmectite|5|sachet:3 g
Mésalazine|5|comprimé:500 mg;1 g
Ipratropium|6|solution pour nébulisation:0,25 mg/mL#aérosol:20 µg/dose
Salmétérol + fluticasone|6|inhalateur:25 µg/125 µg;50 µg/250 µg;50 µg/500 µg
Formotérol + budésonide|6|inhalateur:160 µg/4,5 µg;320 µg/9 µg
Fluticasone|6|spray nasal:50 µg/dose#inhalateur:125 µg/dose
Béclométasone|6|aérosol:100 µg/dose;250 µg/dose#spray nasal:50 µg/dose
Tiotropium|6|gélule pour inhalation:18 µg
Terbutaline|6|comprimé:2,5 mg#injectable:0,5 mg/mL
Théophylline|6|comprimé LP:100 mg;200 mg;300 mg
Acétylcystéine|6|sachet:200 mg;600 mg#comprimé effervescent:200 mg;600 mg
Carbocistéine|6|sirop:5 %#gélule:375 mg
Ambroxol|6|comprimé:30 mg#sirop:15 mg/5 mL;30 mg/5 mL
Bromhexine|6|comprimé:8 mg#sirop:4 mg/5 mL
Dextrométhorphane|6|sirop:15 mg/5 mL
Desloratadine|6|comprimé:5 mg#sirop:0,5 mg/mL
Lévocétirizine|6|comprimé:5 mg
Fexofénadine|6|comprimé:120 mg;180 mg
Xylométazoline|6|spray nasal:0,05 %;0,1 %
Prométhazine|6|comprimé:25 mg
Carbimazole|9|comprimé:5 mg;20 mg
Alendronate|9|comprimé:10 mg;70 mg
Calcium + vitamine D3|9|comprimé:500 mg/400 UI;1000 mg/880 UI
Cyanocobalamine (vitamine B12)|9|injectable:1 mg/mL
Vitamine C|9|comprimé effervescent:500 mg;1000 mg
Allopurinol|9|comprimé:100 mg;300 mg
Fébuxostat|9|comprimé:80 mg;120 mg
Colchicine|9|comprimé:1 mg
Finastéride|9|comprimé:1 mg;5 mg
Tamsulosine|9|gélule LP:0,4 mg
Sildénafil|9|comprimé:25 mg;50 mg;100 mg
Tadalafil|9|comprimé:5 mg;10 mg;20 mg
Oxybutynine|9|comprimé:5 mg
Solifénacine|9|comprimé:5 mg;10 mg
Misoprostol|9|comprimé:200 µg
Lévonorgestrel|9|comprimé:1,5 mg
Éthinylestradiol + lévonorgestrel|9|comprimé:30 µg/150 µg
Estradiol|9|comprimé:1 mg;2 mg
Progestérone|9|capsule:100 mg;200 mg
Dydrogestérone|9|comprimé:10 mg
Oxytocine|9|injectable:5 UI/mL;10 UI/mL
Acide tranexamique|9|comprimé:500 mg#injectable:500 mg/5 mL;1 g/10 mL
Méthotrexate|9|comprimé:2,5 mg
Azathioprine|9|comprimé:50 mg
Chlorhexidine|9|solution:0,05 %;0,5 %;2 %
Povidone iodée|9|solution dermique:10 %
Glucose 10 %|9|solution pour perfusion:250 mL;500 mL
Ringer lactate|9|solution pour perfusion:250 mL;500 mL
Paracétamol|1|solution pour perfusion:1 g/100 mL
Vitamine D3|10|gouttes:10 000 UI/mL#ampoule buvable:100 000 UI#comprimé:1 000 UI;2 000 UI
Vitamine B1 (thiamine)|10|comprimé:100 mg;250 mg
Vitamine B6 (pyridoxine)|10|comprimé:250 mg
Vitamines B1 + B6 + B12|10|comprimé:100 mg/200 mg/0,2 mg
Vitamine E (tocophérol)|10|capsule:100 mg;400 mg
Vitamine K1 (phytoménadione)|10|ampoule buvable ou injectable:2 mg/0,2 mL;10 mg/mL
Multivitamines et minéraux|10|comprimé:formule adulte
Magnésium|10|comprimé:100 mg;150 mg;300 mg
Calcium|10|comprimé:500 mg;1000 mg
Zinc|10|comprimé:10 mg;15 mg;25 mg
Sélénium|10|comprimé:50 µg;100 µg;200 µg
Fer (bisglycinate)|10|gélule:14 mg;28 mg
Oméga-3 (EPA + DHA)|10|capsule:500 mg;1000 mg
Huile de foie de morue|10|capsule:500 mg;1000 mg
Coenzyme Q10|10|capsule:30 mg;100 mg;200 mg
Acide alpha-lipoïque|10|capsule:300 mg;600 mg
Biotine (vitamine B8)|10|comprimé:5 mg;10 mg
Collagène|10|poudre:5 g;10 g#capsule:500 mg
Glucosamine|10|comprimé:750 mg#sachet:1500 mg
Chondroïtine|10|gélule:400 mg;800 mg
Probiotiques (lactobacilles et bifidobactéries)|10|gélule:1 milliard UFC;5 milliards UFC;10 milliards UFC#sachet:1 milliard UFC;5 milliards UFC
Saccharomyces boulardii|10|gélule:200 mg#sachet:200 mg
Mélatonine|10|comprimé:1 mg;2 mg;3 mg
Ginkgo biloba|10|comprimé:40 mg;60 mg;120 mg
Millepertuis (Hypericum)|10|comprimé:300 mg#gélule:300 mg
Ginseng|10|gélule:200 mg;400 mg
Curcuma (curcumine)|10|gélule:300 mg;500 mg
Gingembre|10|gélule:250 mg;500 mg
Spiruline|10|comprimé:500 mg#gélule:500 mg
Moringa|10|gélule:400 mg;500 mg
Nigelle (Nigella sativa)|10|capsule:500 mg;1000 mg
Ail (extrait)|10|gélule:300 mg;500 mg
Fenugrec|10|gélule:500 mg;625 mg
Chardon-marie (silymarine)|10|gélule:150 mg;200 mg
Canneberge (cranberry)|10|gélule:36 mg PAC
Lutéine|10|capsule:10 mg
L-carnitine|10|comprimé:500 mg;1 g
Créatine|10|poudre:3 g;5 g
Protéines de lactosérum (whey)|10|poudre:25 g;30 g
Acides aminés ramifiés (BCAA)|10|capsule:500 mg;1000 mg
Glutamine|10|poudre:5 g`;
let CAT=[];
function build(){CAT=[];let id=0;
for(const r of BASE.split("\n")){const[d,c,fs,gs]=r.split("|");for(const f of fs.split(","))for(const g of gs.split(","))
CAT.push({i:id++,n:d,d,f,g,c:"k"+c,l:""})}
for(const r of BASE2.split("\n")){const[d,c,fg]=r.split("|");for(const p of fg.split("#")){const[f,gs]=p.split(":");for(const g of gs.split(";"))CAT.push({i:id++,n:d,d,f:f.trim(),g:g.trim(),c:"k"+c,l:""})}}
let ex=[];try{ex=JSON.parse(localStorage.getItem(CKEY)||"[]")}catch(e){}
for(const e of ex)CAT.push({i:id++,n:e.n,d:e.d||"",f:e.f||"",g:e.g||"",c:e.c||"k9",l:e.l||""});
CAT.forEach(m=>m.k=norm(m.n+" "+m.d+" "+m.l))}
build();

/* Navigation & chrome */
const ic=p=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const TABS=[["home",ic('<path d="M3 11l9-8 9 8M5 10v10h14V10"/>')],["pt",ic('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6M16 4.5a3.5 3.5 0 010 7M18 14c2.5.5 3.5 2.7 3.5 6"/>')],["rdv",ic('<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>')],["rx",ic('<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/>')],["ph",ic('<rect x="2.5" y="8.5" width="19" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9 7.5l7 9"/>')],["mem",ic('<path d="M4 5a2 2 0 012-2h6v18H6a2 2 0 01-2-2zM12 3h6a2 2 0 012 2v14a2 2 0 01-2 2h-6"/>')],["lib",ic('<path d="M4 4h4v16H4zM10 4h4v16h-4zM16.5 5.5l3.5 1-3.5 13.5-3.5-1z"/>')],["tl",ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')],["tools",ic('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/>')],["save",ic('<path d="M12 4v10M8 10l4 4 4-4M5 19h14"/>')]];
let tab="home";
const LOGO="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0iYmciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMwZjcyODAiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzA4M2Q0YyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzA0MWMyYiIvPjwvbGluZWFyR3JhZGllbnQ+CjxyYWRpYWxHcmFkaWVudCBpZD0iZ2wiIGN4PSIuMyIgY3k9Ii4yIiByPSIuNyI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZmZmZmIiBzdG9wLW9wYWNpdHk9Ii4yMiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmZmZmZiIgc3RvcC1vcGFjaXR5PSIwIi8+PC9yYWRpYWxHcmFkaWVudD4KPGxpbmVhckdyYWRpZW50IGlkPSJnZCIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2UzYjI1YSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2IzN2EyMiIvPjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIGZpbGw9InVybCgjYmcpIi8+PHJlY3Qgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIGZpbGw9InVybCgjZ2wpIi8+CjxlbGxpcHNlIGN4PSIyNTYiIGN5PSI0MDIiIHJ4PSIxNTAiIHJ5PSIxNCIgZmlsbD0iIzAwMCIgb3BhY2l0eT0iLjIyIi8+CjxwYXRoIGQ9Ik0yNTYgMjIyQzIxOCAxOTYgMTY2IDE5MiAxMTIgMjA4VjM3OEMxNjYgMzYyIDIxOCAzNjYgMjU2IDM5MloiIGZpbGw9IiNlOWUyZDIiLz4KPHBhdGggZD0iTTI1NiAyMjJDMjk0IDE5NiAzNDYgMTkyIDQwMCAyMDhWMzc4QzM0NiAzNjIgMjk0IDM2NiAyNTYgMzkyWiIgZmlsbD0iI2ZiZjdlZSIvPgo8cGF0aCBkPSJNMjU2IDIyMlYzOTIiIHN0cm9rZT0iI2M5YmZhOCIgc3Ryb2tlLXdpZHRoPSI0Ii8+CjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZhOGY5NyIgc3Ryb2tlLXdpZHRoPSI5IiBzdHJva2UtbGluZWNhcD0icm91bmQiPjxwYXRoIGQ9Ik0xNDggMjQ2UTE5OCAyMzggMjMyIDI1MiIvPjxwYXRoIGQ9Ik0xNDggMjc2UTE5OCAyNjggMjMyIDI4MiIvPjxwYXRoIGQ9Ik0xNDggMzA2UTE5OCAyOTggMjMyIDMxMiIvPjwvZz4KPHBhdGggZD0iTTI4NCAzMDRIMzEyTDMyOCAyNzBMMzQ4IDMzOEwzNjQgMzA0SDM3NiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2dkKSIgc3Ryb2tlLXdpZHRoPSIxMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CjxjaXJjbGUgY3g9IjI1NiIgY3k9IjE0OCIgcj0iNjQiIGZpbGw9InVybCgjZ2QpIi8+CjxjaXJjbGUgY3g9IjI1NiIgY3k9IjE0OCIgcj0iNjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4zNSIgc3Ryb2tlLXdpZHRoPSIzIi8+CjxwYXRoIGQ9Ik0yNDAgMTE0aDMydjI2aDI2djMyaC0yNnYyNmgtMzJ2LTI2aC0yNnYtMzJoMjZ6IiBmaWxsPSIjZmZmIi8+Cjwvc3ZnPgo=";
function chrome(){const r=document.documentElement;r.lang=S.lang;r.dir=S.lang=="ar"?"rtl":"ltr";r.style.fontSize=[16,18,21,24][S.size]+"px";
$("ttl").innerHTML=`<img src="${LOGO}" alt="" style="width:2rem;height:2rem;border-radius:9px;vertical-align:middle;margin-inline-end:.45rem">`+esc(S.clinic.name);$("bl").textContent=S.lang=="fr"?"العربية":"Français";
$("nav").innerHTML=TABS.map(([k,i])=>`<button class="${tab==k?"on":""}" onclick="go('${k}')"><span>${i}</span>${k=="tools"?t("tbar"):k=="rx"?t("rxs"):k=="save"?t("backup"):t(k)}${k=="save"&&bkDue()?" ●":""}</button>`).join("")}
const VIEWS=["home","pt","rdv","save","mem","lib","ph","tl","rx","tools"];
function go(k){navOpen(0);tab=k;if(k=="tools")rTools();if(k=="save")rSave();VIEWS.forEach(x=>$("v-"+x).classList.toggle("hid",x!=k));chrome();scrollTo(0,0)}
$("bl").onclick=()=>{S.lang=S.lang=="fr"?"ar":"fr";save();renderAll()};
$("s0").onclick=()=>{S.size=Math.max(0,S.size-1);save();chrome()};
$("s1").onclick=()=>{S.size=Math.min(3,S.size+1);save();chrome()};
function modal(h){$("modal").innerHTML=h?`<div class="mod" onclick="if(event.target==this)modal()"><div>${h}</div></div>`:""}
const catOpts=(p,sel)=>[1,2,3,4].map(i=>`<option value="${p}${i}" ${sel==p+i?"selected":""}>${t(p+i)}</option>`).join("");

/* Accueil */
function rHome0(){const p=S.profile;const m=S.mems.length?S.mems[Math.floor(Math.random()*S.mems.length)]:null;
$("v-home").innerHTML=`<div class="card hero"><div class="av">${p.img?`<img src="${p.img}" alt="">`:EMB}</div><span class="badge">1984 – 2016</span>
<h2>${esc(p.name)}</h2><div>${esc(p.title)}${p.place?" · "+esc(p.place):""}</div>
<div class="mu">${t("born")} · ${t("serv")}</div>
${p.motto?`<p class="note"><i>« ${esc(p.motto)} »</i></p>`:""}
<button onclick="editProfile()">✏️ ${t("edit")}</button></div>
<div class="card"><p>${t("open")}</p></div>
<div class="card"><h3>🗂️ ${t("arch")}</h3>${m?`<b>${esc(m.t)}</b> <span class="mu">${esc(m.d)} · ${t(m.c)}</span><p>${esc(m.x)}</p><button onclick="rHome()">${t("another")}</button>`:`<p class="mu">${t("none")}</p>`}</div>`}
function editProfile(){const p=S.profile;modal(`<h2>${t("edit")}</h2>
<label class="btn" style="display:block;margin:.3rem 0">📷 ${t("photo")}<input type="file" accept="image/*" hidden onchange="pick(this,320,d=>{PI=d})"></label>
${["name","title","place","motto"].map(k=>`<label>${t(k)}<input id="p_${k}" value="${esc(p[k])}"></label>`).join("")}
<div class="row"><button class="p" onclick="saveProfile()">${t("save")}</button><button onclick="modal()">${t("cancel")}</button></div>`)}
function saveProfile(){["name","title","place","motto"].forEach(k=>S.profile[k]=$("p_"+k).value);if(PI)S.profile.img=PI;PI="";save();modal();rHome()}

/* Mémoires */
let mq="",mc="";
let myr="",PHS=[];
const mIm=m=>m.ims||(m.im?[m.im]:[]);
function rMem(){const ys=[...new Set(S.mems.map(m=>(m.d||"").slice(0,4)).filter(Boolean))].sort().reverse();
$("v-mem").innerHTML=`<h2>📖 ${t("mem")} <span class="mu">(${S.mems.length})</span></h2>
<button class="p" style="width:100%" onclick="addMem()">＋ ${t("add")}</button>
<input id="mq" placeholder="${t("search")}" value="${esc(mq)}" oninput="mq=this.value;lMem()">
<div class="chips"><button class="${mc||myr?"":"on"}" onclick="mc='';myr='';rMem()">${t("all")}</button><button class="${mc=="fav"?"on":""}" onclick="mc='fav';rMem()">⭐ ${t("fav")}</button>${[1,2,3,4].map(i=>`<button class="${mc=="c"+i?"on":""}" onclick="mc='c${i}';rMem()">${t("c"+i)}</button>`).join("")}</div>
${ys.length>1?`<div class="chips">${ys.map(y=>`<button class="${myr==y?"on":""}" onclick="myr=myr=='${y}'?'':'${y}';rMem()">${y}</button>`).join("")}</div>`:""}
<div id="lm"></div><div class="row" style="margin-top:.8rem"><button onclick="memBook()">📖 ${t("mbook")}</button><button onclick="backup()">💾 ${t("bak")}</button><label class="btn" style="text-align:center">📂 ${t("rst")}<input type="file" accept=".json" hidden onchange="restore(this.files[0])"></label></div>`;lMem()}
function lMem(){const q=norm(mq);const a=S.mems.filter(m=>(!mc||(mc=="fav"?m.fv:m.c==mc))&&(!myr||(m.d||"").startsWith(myr))&&norm(m.t+" "+m.x+" "+(m.w||"")).includes(q)).sort((a,b)=>(b.d||"").localeCompare(a.d||""));
$("lm").innerHTML=a.length?a.map(m=>`<div class="card"><div class="row" style="align-items:start"><h3 style="flex:1">${esc(m.t)}</h3><button style="flex:none" onclick="favMem(${m.id})">${m.fv?"⭐":"☆"}</button></div><div class="mu">${esc(m.d)} · ${t(m.c)}${m.w?" · "+esc(m.w):""}</div>${mIm(m).length?`<div class="row">${mIm(m).map(i=>`<img class="pic" src="${i}" style="flex:1 1 45%;min-width:8rem" alt="">`).join("")}</div>`:""}<p>${esc(m.x).replace(/\n/g,"<br>")}</p><div class="row"><button onclick="addMem(${m.id})">✏️ ${t("edit")}</button><button onclick="delMem(${m.id})">🗑️ ${t("del")}</button></div></div>`).join(""):`<p class="mu">${t("none")}</p>`}
function addMem(id){const m=S.mems.find(x=>x.id==id)||{};PHS=[...mIm(m)];modal(`<h2>${id?t("edit"):t("add")}</h2><input id="m_t" placeholder="${t("title")}" value="${esc(m.t)}"><input id="m_d" type="date" value="${m.d||new Date().toISOString().slice(0,10)}">
<select id="m_c">${catOpts("c")}</select><input id="m_w" placeholder="${t("mwho")}" value="${esc(m.w)}"><textarea id="m_x" placeholder="${t("text")}">${esc(m.x)}</textarea><div class="row"><button onclick="dictate('m_x',this)">🎤 ${t("mic")}</button><label class="btn" style="text-align:center">📷 ${t("photo")}<input type="file" accept="image/*" multiple hidden onchange="addPh(this)"></label></div><div id="m_pv" class="row"></div>
<div class="row"><button class="p" onclick="saveMem(${id||0})">${t("save")}</button><button onclick="modal()">${t("cancel")}</button></div>`);if(m.c)$("m_c").value=m.c;phv()}
function phv(){$("m_pv").innerHTML=PHS.map((d,i)=>`<div style="position:relative;flex:1 1 30%"><img class="pic" src="${d}" alt=""><button style="position:absolute;top:2px;inset-inline-end:2px;min-height:2rem;padding:0 .5rem" onclick="PHS.splice(${i},1);phv()">✕</button></div>`).join("")}
function addPh(inp){[...inp.files].slice(0,Math.max(0,4-PHS.length)).forEach(f=>pick({files:[f]},800,d=>{PHS.push(d);phv()}))}
function saveMem(id){const t_=$("m_t").value.trim();if(!t_)return;const o={t:t_,d:$("m_d").value,c:$("m_c").value,w:$("m_w").value,x:$("m_x").value,ims:[...PHS],im:""};if(id)Object.assign(S.mems.find(x=>x.id==id),o);else S.mems.push({id:Date.now(),...o});PHS=[];save();modal();rMem();rHome()}
function favMem(id){const m=S.mems.find(x=>x.id==id);m.fv=!m.fv;save();lMem()}
function delMem(id){if(dq!=id){dq=id;event.target.textContent="⚠️ "+t("del")+" ?";return}S.mems=S.mems.filter(m=>m.id!=id);save();rMem();rHome()}
function memBook(){const a=[...S.mems].sort((x,y)=>(x.d||"").localeCompare(y.d||"")),ar=S.lang=="ar";
const h=`<!DOCTYPE html><html lang="${S.lang}" dir="${ar?"rtl":"ltr"}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(S.profile.name)}</title><style>body{font:16px/1.6 Georgia,serif;max-width:42rem;margin:auto;padding:1rem;color:#222}h1{text-align:center}h2{margin:0}article{break-inside:avoid;border-bottom:1px solid #ccc;padding:1rem 0}img{max-width:48%;margin:.2rem;border-radius:6px}.m{color:#777;font-size:.85em}@media print{button{display:none}}</style><h1>${esc(S.profile.name)}</h1><p style="text-align:center">${esc(S.ded.x||"")}</p><button onclick="print()">🖨️</button>${a.map(m=>`<article><h2>${esc(m.t)}</h2><div class="m">${esc(m.d)}${m.w?" · "+esc(m.w):""}</div>${mIm(m).map(i=>`<img src="${i}">`).join("")}<p>${esc(m.x).replace(/\n/g,"<br>")}</p></article>`).join("")}`;
const u=URL.createObjectURL(new Blob([h],{type:"text/html"}));if(!window.open(u,"_blank")){const l=document.createElement("a");l.href=u;l.download="souvenirs.html";l.click()}}
function backup(){S.lastBk=Date.now();save();const l=document.createElement("a");l.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"}));l.download="carnet-"+today()+".json";l.click();toast("✅");if(tab=="save")rSave();chrome()}
async function restore(f){if(!f)return;try{const d=JSON.parse(await f.text());if(!d||typeof d!="object"||!Array.isArray(d.pts)||!Array.isArray(d.mems))throw 0;if(!confirm(t("rstc")))return;localStorage.setItem(KEY,JSON.stringify(d));location.reload()}catch(e){toast(t("vbad"))}}

/* Bibliothèque */
let fq="",fc="";
function rLib(){$("v-lib").innerHTML=`<h2>📚 ${t("lib")}</h2><div class="warn">⚕️ ${t("disc")}</div>
<button class="p" style="width:100%" onclick="addFiche()">＋ ${t("add")}</button>
<input id="fq" placeholder="${t("search")}" value="${esc(fq)}" oninput="fq=this.value;lLib()">
<div class="chips"><button class="${fc?"":"on"}" onclick="fc='';rLib()">${t("all")}</button><button class="${fc=="fav"?"on":""}" onclick="fc='fav';rLib()">⭐ ${t("fav")}</button>${[1,2,3,4].map(i=>`<button class="${fc=="f"+i?"on":""}" onclick="fc='f${i}';rLib()">${t("f"+i)}</button>`).join("")}</div><div id="lf"></div>`;lLib()}
function lLib(){const q=norm(fq);const a=S.fiches.filter(f=>(!fc||(fc=="fav"?S.favF.includes(f.id):f.c==fc))&&norm(f.t+f.x+(S.noteF[f.id]||"")).includes(q));
$("lf").innerHTML=a.length?a.map(f=>`<div class="card"><div class="row" style="align-items:start"><h3 style="flex:1">${esc(f.t)}</h3><button style="flex:none" onclick="favF(${f.id})">${S.favF.includes(f.id)?"⭐":"☆"}</button></div>
<div class="mu">${t(f.c)}</div><p>${esc(f.x)}</p>
<label class="mu">${t("field")}<textarea oninput="noteF(${f.id},this.value)">${esc(S.noteF[f.id]||"")}</textarea></label></div>`).join(""):`<p class="mu">${t("none")}</p>`}
const favF=id=>{S.favF=S.favF.includes(id)?S.favF.filter(x=>x!=id):[...S.favF,id];save();lLib()};
const noteF=(id,v)=>{S.noteF[id]=v;save()};
function addFiche(){modal(`<h2>${t("add")}</h2><input id="f_t" placeholder="${t("title")}"><select id="f_c">${catOpts("f")}</select><textarea id="f_x" placeholder="${t("text")}"></textarea>
<div class="row"><button class="p" onclick="saveFiche()">${t("save")}</button><button onclick="modal()">${t("cancel")}</button></div>`)}
function saveFiche(){const v=$("f_t").value.trim();if(!v)return;S.fiches.push({id:Date.now(),t:v,c:$("f_c").value,x:$("f_x").value});save();modal();lLib()}

/* Pharmacie */
let pq="",pc="",lim=24;
function rPh(){$("v-ph").innerHTML=`<h2>💊 ${t("ph")}</h2><div class="warn">⚕️ ${t("disc")}</div>
<input id="pq" type="search" placeholder="${t("search")}" value="${esc(pq)}" oninput="pq=this.value;lim=24;lPh()">
<div class="chips"><button class="${pc?"":"on"}" onclick="pc='';lim=24;rPh()">${t("all")}</button><button class="${pc=="fav"?"on":""}" onclick="pc='fav';lim=24;rPh()">⭐ ${t("fav")}</button><button class="${pc=="ann"?"on":""}" onclick="pc='ann';lim=24;rPh()">📝 ${t("ann")}</button>
${[1,2,3,4,5,6,7,8,9,10].map(i=>`<button class="${pc=="k"+i?"on":""}" onclick="pc='k${i}';lim=24;rPh()">${t("k"+i)}</button>`).join("")}</div>
<div id="rxbar"></div><div class="mu" id="pn"></div><div class="card" id="lp" style="padding:.3rem 1rem"></div>
<div class="card"><h3>📥 ${t("imp")}</h3><p class="mu">${t("impH")}</p><input type="file" accept=".json,.csv,.txt" onchange="imp(this.files[0])"><div id="im" class="mu"></div></div>`;lPh()}
function lPh(){rxBar();const q=norm(pq).trim(),gm=new Map();
CAT.filter(m=>(!pc||(pc=="fav"?S.favM.includes(m.i):pc=="ann"?!!S.noteM[m.i]:m.c==pc))&&(!q||m.k.includes(q))).forEach(m=>{const k=m.d||m.n;if(!gm.has(k))gm.set(k,{m,fs:new Set(),fv:0,nt:0});const o=gm.get(k);o.fs.add(m.f);o.fv|=S.favM.includes(m.i);o.nt|=!!S.noteM[m.i]});
const gl=[...gm.values()];$("pn").textContent=gl.length.toLocaleString(S.lang=="ar"?"ar":"fr")+" "+t("res");
$("lp").innerHTML=gl.slice(0,lim).map(({m,fs,fv,nt})=>`<div class="item" onclick="medOpen(${m.i})"><div><b>${esc(m.n)}</b><div class="mu">${esc([...fs].filter(Boolean).join(", "))} · ${t(m.c)}</div></div><span>${fv?"⭐":""}${nt?"📝":""}</span></div>`).join("")+(gl.length>lim?`<button style="width:100%;margin:.5rem 0" onclick="lim+=24;lPh()">${t("more")}</button>`:"")||`<p class="mu">${t("none")}</p>`}
function rxAddSel(i){const m=CAT[i],f=$("md_f").value,g=$("md_g").value,x=CAT.find(y=>(y.d||y.n)==(m.d||m.n)&&y.f==f&&y.g==g)||m;rxAdd(x.i)}
function medOpen(i){const m=CAT[i],sm=CAT.filter(x=>(x.d||x.n)==(m.d||m.n)),fs=[...new Set(sm.map(x=>x.f))].filter(Boolean),gs=[...new Set(sm.map(x=>x.g))].filter(Boolean);modal(`<h2>${esc(m.n)}</h2>
<p><b>${t("dci")} :</b> ${esc(m.d)}<br><b>${t("form")} :</b> ${esc(fs.join(", "))}<br><b>${t("dose")} :</b> ${esc(gs.join(", "))}<br><b>${t("cls")} :</b> ${t(m.c)}${m.l?`<br><b>${t("lab")} :</b> ${esc(m.l)}`:""}</p>
<div class="note"><b>${t("ref")}</b><br>${L[S.lang].cr[m.c]||L[S.lang].cr.k9}</div><div class="warn">⚕️ ${t("disc")}</div>
<label>${t("nm")}<textarea oninput="S.noteM[${i}]=this.value;save()">${esc(S.noteM[i]||"")}</textarea></label>
<div class="row"><select id="md_f">${fs.map(x=>`<option>${esc(x)}</option>`).join("")}</select><select id="md_g">${gs.map(x=>`<option>${esc(x)}</option>`).join("")}</select></div><div class="row"><button onclick="favM(${i})">${S.favM.includes(i)?"⭐":"☆"} ${t("fav")}</button><button class="p" onclick="rxAddSel(${i})">℞ ＋ ${t("addrx")}</button></div><button style="width:100%;margin-top:.5rem" onclick="modal();lPh()">${t("close")}</button>`)}
function favM(i){S.favM=S.favM.includes(i)?S.favM.filter(x=>x!=i):[...S.favM,i];save();medOpen(i)}
async function imp(f){if(!f)return;const s=await f.text();let rows=[];
try{if(s.trim()[0]=="[")rows=JSON.parse(s);else rows=s.split(/\r?\n/).filter(Boolean).map(l=>{const c=l.split(";");return{n:c[0],d:c[1],f:c[2],g:c[3],c:c[4],l:c[5]}})}catch(e){$("im").textContent="Erreur / خطأ";return}
const map={};for(let i=1;i<=10;i++){map[norm(L.fr["k"+i])]="k"+i;map[norm(L.ar["k"+i])]="k"+i}
rows=rows.filter(r=>r&&r.n).map(r=>({...r,c:/^k([1-9]|10)$/.test(r.c)?r.c:(map[norm(r.c||"")]||"k9")}));
let old=[];try{old=JSON.parse(localStorage.getItem(CKEY)||"[]")}catch(e){}
try{localStorage.setItem(CKEY,JSON.stringify(old.concat(rows)))}catch(e){$("im").textContent="Mémoire pleine : import limité à cette session."}
build();$("im").textContent=rows.length.toLocaleString()+" "+t("imported");lPh()}

/* Clinique : patients, agenda, caisse */
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const sum=a=>a.reduce((s,c)=>s+(+c.pr||0),0),cur=n=>n.toLocaleString(S.lang=="ar"?"ar":"fr")+" "+S.clinic.cur;
const age=b=>b?Math.floor((Date.now()-new Date(b))/31557600000)+" "+t("yrs"):"";
function rHome(){rHome0();const td=today(),r=S.rdv.filter(x=>x.d==td&&!x.ok);
$("v-home").insertAdjacentHTML("afterbegin",`<div class="g"><div class="st" onclick="go('rdv')">📅<b>${r.length}</b>${t("nrdv")}</div><div class="st" onclick="go('pt')">👥<b>${S.pts.length}</b>${t("np")}</div><div class="st" onclick="go('mem')">📖<b>${S.mems.length}</b>${t("mem")}</div><div class="st" onclick="go('ph')">💊<b>${new Set(CAT.map(m=>m.d||m.n)).size}</b>${t("ph")}</div></div><div class="row" style="margin:.7rem 0"><button class="p" onclick="addMem()">＋ ${t("mem")}</button><button class="p" onclick="editPt()">＋ ${t("newp")}</button></div><div class="row" style="margin-bottom:.7rem"><button class="p" onclick="go('rx')">℞ ${t("rxs")}</button><button onclick="go('tl')">🧭 ${t("tl")}</button><button onclick="welcome()">💌 ${t("ded")}</button></div>`)}
let ptq="",dq=0;
function rPt(){$("v-pt").innerHTML=`<h2>👥 ${t("pt")}</h2><button class="p" style="width:100%" onclick="editPt()">＋ ${t("newp")}</button><input type="search" placeholder="${t("search")}" value="${esc(ptq)}" oninput="ptq=this.value;lPt()"><div class="card" id="lpt" style="padding:.3rem 1rem"></div><div class="warn">🔒 ${t("priv")}</div>`;lPt()}
function lPt(){const q=norm(ptq);const a=S.pts.filter(p=>norm(p.n+(p.ph||"")).includes(q)).sort((a,b)=>a.n.localeCompare(b.n));
$("lpt").innerHTML=a.length?a.map(p=>`<div class="item" onclick="ptOpen(${p.id})"><div><b>${esc(p.n)}</b><div class="mu">${age(p.b)} ${esc(p.ph)}</div></div>${p.al?"<span class='red'>⚠️</span>":""}</div>`).join(""):`<p class="mu">${t("none")}</p>`}
function editPt(id){const p=S.pts.find(x=>x.id==id)||{};modal(`<h2>${p.id?t("edit"):t("newp")}</h2><input id="e_n" placeholder="${t("name")}" value="${esc(p.n)}"><label class="mu">${t("nbd")}<input id="e_b" type="date" value="${p.b||""}"></label><input id="e_ph" type="tel" placeholder="${t("phone")}" value="${esc(p.ph)}"><input id="e_ad" placeholder="${t("addr")}" value="${esc(p.ad)}"><input id="e_al" placeholder="${t("allergies")}" value="${esc(p.al)}"><input id="e_dr" placeholder="${t("doc")}" value="${esc(p.dr)}"><div class="row"><select id="e_s"><option value="">${t("sex")}</option><option value="M" ${p.s=="M"?"selected":""}>${t("sexm")}</option><option value="F" ${p.s=="F"?"selected":""}>${t("sexf")}</option></select><select id="e_g"><option value="">${t("grp")}</option>${["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(g=>`<option ${p.g==g?"selected":""}>${g}</option>`).join("")}</select></div><input id="e_cr" placeholder="${t("chr")}" value="${esc(p.cr)}"><div class="row"><input id="e_ec" placeholder="${t("ec")}" value="${esc(p.ec)}"><input id="e_ecp" type="tel" placeholder="${t("ecp")}" value="${esc(p.ecp)}"></div><textarea id="e_hx" placeholder="${t("hist")}">${esc(p.hx)}</textarea><div class="row"><button class="p" onclick="savePt(${p.id||0})">${t("save")}</button><button onclick="modal()">${t("cancel")}</button></div>`)}
function savePt(id){const n=$("e_n").value.trim();if(!n)return;const o={n,b:$("e_b").value,ph:$("e_ph").value,ad:$("e_ad").value,al:$("e_al").value,dr:$("e_dr").value,hx:$("e_hx").value,s:$("e_s").value,g:$("e_g").value,cr:$("e_cr").value,ec:$("e_ec").value,ecp:$("e_ecp").value};
if(id)Object.assign(S.pts.find(x=>x.id==id),o);else S.pts.push({id:Date.now(),...o});save();modal();rPt();rHome()}
function ptOpen(id){const p=S.pts.find(x=>x.id==id),cs=S.care.filter(c=>c.pid==id).sort((a,b)=>b.d.localeCompare(a.d));
modal(`<h2>${esc(p.n)}</h2><div class="mu">${age(p.b)} ${esc(p.ph)} ${esc(p.ad)}</div>
${p.al?`<p class="red"><b>⚠️ ${t("allergies")} :</b> ${esc(p.al)}</p>`:""}${p.hx?`<p><b>${t("hist")} :</b> ${esc(p.hx)}</p>`:""}${p.dr?`<p class="mu">${t("doc")} : ${esc(p.dr)}</p>`:""}${ptExtra(p)}
<div class="row"><button onclick="editPt(${id})">✏️ ${t("edit")}</button><button onclick="editRdv(${id})">📅 ${t("rdv")}</button></div>
${rxHtml(id)}${vitHtml(id)}<h3 style="margin-top:1rem">${t("caren")}</h3>
${cs.map(c=>`<div class="item" style="cursor:default"><div><b>${esc(c.a)}</b> <span class="mu">${c.d}</span><div class="mu">${esc(c.x)}</div></div></div>`).join("")||`<p class="mu">${t("none")}</p>`}
<div class="card"><h3>＋ ${t("addcare")}</h3><input id="c_a" placeholder="${t("acte")}"><input id="c_d" type="date" value="${today()}"><textarea id="c_x" placeholder="${t("notes")}"></textarea><button onclick="dictate('c_x',this)">🎤 ${t("mic")}</button><button class="p" style="width:100%" onclick="saveCare(${id})">${t("save")}</button></div>
<div class="row"><button onclick="delPt(${id})">🗑️ ${t("del")}</button><button class="p" onclick="modal();rPt()">${t("close")}</button></div>`)}

function ptExtra(p){const a=[p.s?t(p.s=="M"?"sexm":"sexf"):"",p.g?"🩸 "+p.g:""].filter(Boolean).join(" · "),e=p.ec||p.ecp?`<p class="mu">${t("ec")} : ${esc(p.ec)} ${p.ecp?`<a href="tel:${esc(p.ecp)}">${esc(p.ecp)}</a>`:""}</p>`:"";return (a?`<p class="mu">${a}</p>`:"")+(p.cr?`<p><b>${t("chr")} :</b> ${esc(p.cr)}</p>`:"")+e}
const VR={sy:[50,300],dy:[30,200],p:[20,250],t:[30,45],o:[50,100],g:[.1,6],w:[1,300],dl:[0,10]};
const vn=id=>{const v=$(id).value.replace(",",".").trim();return v===""?null:+v};
function vitFl(v){const f=[];if(v.sy!=null&&(v.sy>=140||v.dy>=90))f.push([v.sy>=180||v.dy>=110,"vhi"]);if(v.sy!=null&&(v.sy<90||v.dy<60))f.push([v.sy<80,"vlo"]);if(v.p>100)f.push([v.p>130,"vtc"]);if(v.p<50)f.push([v.p<40,"vbr"]);if(v.t>=38)f.push([v.t>=39.5,"vfe"]);if(v.t<35.5)f.push([1,"vhy"]);if(v.o<94)f.push([v.o<90,"vsp"]);if(v.g<.7)f.push([v.g<.5,"vgl"]);if(v.g>1.8)f.push([v.g>3,"vgh"]);return f.map(([u,k])=>`<span style="color:${u?"#b3261e":"var(--ac)"};font-weight:600">⚠️ ${t(k)}</span>`).join("<br>")}
function spark(a){if(a.length<2)return"";const mn=Math.min(...a),mx=Math.max(...a),r=mx-mn||1;return `<svg viewBox="-2 -2 104 30" style="width:100%;height:2.2rem;color:var(--pr)"><polyline points="${a.map((v,i)=>(i*100/(a.length-1)).toFixed(1)+","+(26-(v-mn)*24/r).toFixed(1)).join(" ")}" fill="none" stroke="currentColor" stroke-width="2"/></svg>`}
function vitLine(v){return [v.sy!=null?`${t("vsy")} ${v.sy}/${v.dy??"?"}`:"",v.p!=null?`${t("vp")} ${v.p}`:"",v.t!=null?`${v.t}°C`:"",v.o!=null?`SpO₂ ${v.o}%`:"",v.g!=null?`${t("vg")} ${v.g} g/L`:"",v.w!=null?`${v.w} kg`:"",v.dl!=null?`${t("vpn")} ${v.dl}/10`:""].filter(Boolean).join(" · ")}
function vitHtml(id){const a=S.vit.filter(v=>v.pid==id).sort((x,y)=>(y.d+y.h).localeCompare(x.d+x.h)),l=a[0],ch=k=>a.slice(0,8).reverse().map(v=>v[k]).filter(x=>x!=null);
const inp=(i,k)=>`<input id="v_${i}" inputmode="decimal" placeholder="${t(k)}">`;
return `<h3 style="margin-top:1rem">🩺 ${t("vit")}</h3>`+(l?`<div class="card"><b>${l.d} ${l.h||""}</b><div>${vitLine(l)}</div>${vitFl(l)}${spark(ch("sy"))}<div class="mu">${t("vsy")}</div>${ch("g").length>1?spark(ch("g"))+`<div class="mu">${t("vg")}</div>`:""}</div>`+a.slice(0,5).map(v=>`<div class="item" style="cursor:default"><div><span class="mu">${v.d} ${v.h||""}</span><div>${vitLine(v)}</div></div><button onclick="delVit(${v.id},${id})">🗑️</button></div>`).join(""):`<p class="mu">${t("none")}</p>`)+`<div class="card"><h3>＋ ${t("vadd")}</h3><div class="row"><input id="v_d" type="date" value="${today()}"><input id="v_h" type="time" value="${new Date().toTimeString().slice(0,5)}"></div><div class="row">${inp("sy","vsy")}${inp("dy","vdy")}${inp("p","vp")}</div><div class="row">${inp("t","vt")}${inp("o","vo")}${inp("g","vg")}</div><div class="row">${inp("w","vw")}${inp("dl","vpn")}</div><div class="mu">${t("vref")}</div><button class="p" style="width:100%" onclick="saveVit(${id})">${t("save")}</button></div>`}
function saveVit(id){const v={id:Date.now(),pid:id,d:$("v_d").value||today(),h:$("v_h").value};for(const k of Object.keys(VR))v[k]=vn("v_"+k);if(Object.keys(VR).every(k=>v[k]==null))return;if(Object.keys(VR).some(k=>v[k]!=null&&(isNaN(v[k])||v[k]<VR[k][0]||v[k]>VR[k][1]))||(v.sy!=null&&v.dy!=null&&v.sy<=v.dy)||(v.sy!=null)!=(v.dy!=null)){toast(t("vbad"));return}S.vit.push(v);save();ptOpen(id)}
function delVit(id,pid){if(dq!=id){dq=id;event.target.textContent="⚠️ "+t("del")+" ?";return}S.vit=S.vit.filter(v=>v.id!=id);save();ptOpen(pid)}
function saveCare(id){const a=$("c_a").value.trim();if(!a)return;S.care.push({id:Date.now(),pid:id,a,d:$("c_d").value,x:$("c_x").value});save();ptOpen(id);rHome()}
function delPt(id){if(dq!=id){dq=id;event.target.textContent="⚠️ "+t("del")+" ?";return}S.pts=S.pts.filter(p=>p.id!=id);S.care=S.care.filter(c=>c.pid!=id);S.vit=S.vit.filter(c=>c.pid!=id);S.rx=S.rx.filter(r=>r.pid!=id);S.rdv=S.rdv.filter(r=>r.pid!=id);save();modal();rPt();rRdv();rHome()}
function editRdv(pid){if(!S.pts.length){modal(`<p>${t("nopt")}</p><button class="p" onclick="modal();editPt()">${t("newp")}</button>`);return}
modal(`<h2>${t("rdv")}</h2><select id="r_p">${S.pts.map(p=>`<option value="${p.id}" ${p.id==pid?"selected":""}>${esc(p.n)}</option>`).join("")}</select><div class="row"><input id="r_d" type="date" value="${today()}"><input id="r_t" type="time" value="09:00"></div><input id="r_a" placeholder="${t("acte")}"><select id="r_l"><option value="o">${t("office")}</option><option value="h">${t("home_visit")}</option></select><div class="row"><button class="p" onclick="saveRdv()">${t("save")}</button><button onclick="modal()">${t("cancel")}</button></div>`)}
function saveRdv(){S.rdv.push({id:Date.now(),pid:+$("r_p").value,d:$("r_d").value,t:$("r_t").value,a:$("r_a").value,l:$("r_l").value});save();modal();rRdv();rHome()}
function rdvDone(id){const r=S.rdv.find(x=>x.id==id);r.ok=true;save();rRdv();rHome();ptOpen(r.pid)}
function rdvDel(id){S.rdv=S.rdv.filter(r=>r.id!=id);save();rRdv();rHome()}
function rRdv(){const td=today(),a=S.rdv.filter(r=>!r.ok&&r.d>=td).sort((x,y)=>(x.d+x.t).localeCompare(y.d+y.t));
$("v-rdv").innerHTML=`<h2>📅 ${t("rdv")}</h2><button class="p" style="width:100%" onclick="editRdv()">＋ ${t("rdv")}</button>`+(a.length?a.map(r=>{const p=S.pts.find(x=>x.id==r.pid)||{n:"?"};return `<div class="card" ${r.d==td?'style="border-color:var(--pr)"':""}><b>${r.d==td?t("today")+" · ":""}${r.d} ${r.t}</b> ${r.l=="h"?"🏠":"🏥"}<div>${esc(p.n)} — ${esc(r.a)}</div><div class="row" style="margin-top:.4rem"><button onclick="rdvDone(${r.id})">✅ ${t("done")}</button><button onclick="rdvDel(${r.id})">🗑️</button></div></div>`}).join(""):`<p class="mu">${t("none")}</p>`)}

function rTools(){$("v-tools").innerHTML=`<h2>🧮 ${t("tools")}</h2><div class="warn">⚕️ ${t("tcw")}</div>
<div class="card"><h3>${t("tbmi")}</h3><div class="row"><input id="u_w" inputmode="decimal" placeholder="${t("wkg")}" oninput="tcalc()"><input id="u_h" inputmode="decimal" placeholder="${t("hcm")}" oninput="tcalc()"></div><div id="u_r1"></div></div>
<div class="card"><h3>${t("tinf")}</h3><div class="row"><input id="u_v" inputmode="decimal" placeholder="${t("tvol")}" oninput="tcalc()"><input id="u_t" inputmode="decimal" placeholder="${t("tdur")}" oninput="tcalc()"></div><select id="u_f" onchange="tcalc()"><option value="20">20 gtt/mL</option><option value="15">15 gtt/mL</option><option value="60">60 gtt/mL</option></select><div id="u_r2"></div></div>
<div class="card"><h3>${t("tdose")}</h3><div class="row"><input id="u_p" inputmode="decimal" placeholder="${t("wkg")}" oninput="tcalc()"><input id="u_d" inputmode="decimal" placeholder="mg/kg" oninput="tcalc()"><input id="u_c" inputmode="decimal" placeholder="mg/mL" oninput="tcalc()"></div><div id="u_r3"></div></div>`;tcalc()}
function tcalc(){const g=i=>{const v=$(i).value.replace(",",".");return v===""?0:+v},R=(n,d=1)=>(+n).toFixed(d).replace(/\.0+$/,""),w=g("u_w"),h=g("u_h"),v=g("u_v"),d=g("u_t"),f=g("u_f"),p=g("u_p"),m=g("u_d"),c=g("u_c");
let b="";if(w>0&&h>0){const q=w/((h/100)**2),k=q<18.5?"tb1":q<25?"tb2":q<30?"tb3":"tb4";b=`<b>IMC ${q.toFixed(1)}</b> — ${t(k)}`}$("u_r1").innerHTML=b;
$("u_r2").innerHTML=v>0&&d>0?`<b>${R(v/d)} mL/h</b> · <b>${R(v*f/(d*60),0)} gtt/min</b>`:"";
$("u_r3").innerHTML=p>0&&m>0?`<b>${R(p*m,2)} mg</b>${c>0?` = <b>${R(p*m/c,2)} mL</b>`:""}`:""}
const bkDue=()=>(S.pts.length+S.mems.length+S.rx.length>0)&&Date.now()-(S.lastBk||0)>30*864e5;
function rSave(){const c=S.clinic,lb=S.lastBk?new Date(S.lastBk).toLocaleDateString(S.lang=="ar"?"ar-DZ":"fr-FR"):t("never");let sz=0;try{sz=Math.round((localStorage.getItem(KEY)||"").length/1024)}catch(e){}
$("v-save").innerHTML=`<h2>💾 ${t("backup")}</h2><div class="card"><div class="g"><div class="st"><b>${S.pts.length}</b>${t("pt")}</div><div class="st"><b>${S.mems.length}</b>${t("mem")}</div><div class="st"><b>${S.rx.length}</b>${t("rxs")}</div></div><p class="mu">${t("lastbk")} : <b>${lb}</b> · ${sz} KB</p>${bkDue()?`<div class="warn">⚠️ ${t("bkdue")}</div>`:""}
<button class="p" style="width:100%" onclick="backup()">⬇️ ${t("bkdl")}</button><label class="btn" style="display:block;text-align:center;margin-top:.5rem">📂 ${t("rst")}<input type="file" accept=".json" hidden onchange="restore(this.files[0])"></label>
<button style="width:100%;margin-top:.5rem" onclick="bk()">📋 ${t("copy")}</button><textarea id="k_b" placeholder="${t("pasteb")}"></textarea><button onclick="rs()">${t("restore")}</button><div class="mu" id="k_m"></div></div>
<div class="card"><h3>⚙️ ${t("settings")}</h3><input id="k_n" value="${esc(c.name)}"><textarea id="k_x" placeholder="${t("dedp")}">${esc(S.ded.x)}</textarea><input id="k_f" placeholder="${t("dedf")}" value="${esc(S.ded.f)}"><button class="p" onclick="saveK()">${t("save")}</button></div>`}
function saveK(){S.clinic.name=$("k_n").value||S.clinic.name;S.ded={x:$("k_x").value,f:$("k_f").value};save();chrome();rHome()}
async function bk(){const s=JSON.stringify(S);try{await navigator.clipboard.writeText(s);$("k_m").textContent="✅"}catch(e){$("k_b").value=s;$("k_b").select();$("k_m").textContent=t("manual")}}
function rs(){try{const o=JSON.parse($("k_b").value);if(!o.clinic)throw 0;S=Object.assign({},D,o);save();renderAll();go("home")}catch(e){$("k_m").textContent="⚠️"}}
const EMB='<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"><path d="M24 9v30M9 24h30"/></svg>';
let PH="",PI="",REC=null;
function toast(m){const d=document.createElement("div");d.className="toast";d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),3500)}
function pick(inp,max,cb){const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=i.width*k;c.height=i.height*k;c.getContext("2d").drawImage(i,0,0,c.width,c.height);cb(c.toDataURL("image/jpeg",.72))};i.src=r.result};r.readAsDataURL(f)}
function dictate(id,btn){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast(t("novoice"));return}
if(REC){REC.stop();return}
REC=new SR();REC.lang=S.lang=="ar"?"ar-SA":"fr-FR";REC.continuous=true;REC.interimResults=false;btn.textContent="⏹ "+t("stop");const el=$(id);
REC.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)el.value+=(el.value&&!el.value.endsWith(" ")?" ":"")+e.results[i][0].transcript};
REC.onerror=()=>toast(t("novoice"));REC.onend=()=>{REC=null;btn.textContent="🎤 "+t("mic")};REC.start()}
function welcome(){const d=S.ded;$("modal").innerHTML=`<div class="wel"><div style="width:84px;height:84px;border-radius:50%;border:3px solid #fff6;display:flex;align-items:center;justify-content:center;overflow:hidden">${S.profile.img?`<img src="${S.profile.img}" style="width:100%;height:100%;object-fit:cover" alt="">`:EMB}</div><h1>${esc(S.profile.name)}</h1><div style="opacity:.85">${t("serv")}</div><p style="margin-top:1.2rem">${esc(d.x||t("dedx")).replace(/\n/g,"<br>")}</p>${d.f?`<p><i>— ${esc(d.f)}</i></p>`:""}<button onclick="S.wel=1;save();modal()">${t("enter")}</button></div>`}
function rTl(){const fx=[{y:1964,x:t("tl1"),f:1},{y:1984,x:t("tl2"),f:1},{y:2016,x:t("tl3"),f:1}];const a=fx.concat(S.tl.map(e=>({...e,y:+e.y}))).sort((p,q)=>p.y-q.y);
$("v-tl").innerHTML=`<h2>🧭 ${t("tl")}</h2><div class="card"><b>32 ${t("yrs")}</b> · 1984 – 2016<div style="height:8px;border-radius:9px;background:linear-gradient(90deg,var(--pr),var(--ac));margin-top:.5rem"></div></div><button class="p" style="width:100%;margin-bottom:1rem" onclick="addTl()">＋ ${t("addst")}</button><div class="tl">${a.map(e=>`<div><div class="yr">${e.y}</div><b>${esc(e.x)}</b>${e.p?`<div class="mu">${esc(e.p)}</div>`:""}${e.n?`<p>${esc(e.n)}</p>`:""}${e.f?"":`<button onclick="delTl(${e.id})">🗑️</button>`}</div>`).join("")}</div>`}
function addTl(){modal(`<h2>${t("addst")}</h2><input id="l_y" type="number" placeholder="${t("year")}" value="1990"><input id="l_x" placeholder="${t("title")}"><input id="l_p" placeholder="${t("place")}"><textarea id="l_n" placeholder="${t("text")}"></textarea><button onclick="dictate('l_n',this)">🎤 ${t("mic")}</button><div class="row"><button class="p" onclick="saveTl()">${t("save")}</button><button onclick="modal()">${t("cancel")}</button></div>`)}
function saveTl(){const x=$("l_x").value.trim(),y=+$("l_y").value;if(!x||!y)return;S.tl.push({id:Date.now(),y,x,p:$("l_p").value,n:$("l_n").value});save();modal();rTl()}
function delTl(id){if(dq!=id){dq=id;event.target.textContent="⚠️ ?";return}S.tl=S.tl.filter(e=>e.id!=id);save();rTl()}
function rxRow(m){return `<div class="rx"><input list="dl" placeholder="${t("drug")}" value="${m?esc(m.n+" "+m.g+" · "+m.f):""}"><input placeholder="${t("posology")}"><input placeholder="${t("dur")}"></div>`}
function rxHtml(pid){const p=S.pts.find(x=>x.id==pid),a=S.rx.filter(r=>r.pid==pid).sort((x,y)=>y.d.localeCompare(x.d)),tk=norm(p.al||"").split(/[\s,;\/+]+/).filter(w=>w.length>3);
return `<h3 style="margin-top:1rem">℞ ${t("rxs")}</h3>`+a.map(r=>`<div class="card" style="margin:.4rem 0"><b>${r.d}</b> <span class="mu">${esc(r.dr)}</span>${r.l.map(l=>`<div>• <b>${esc(l.m)}</b> ${esc(l.p)} ${l.u?"· "+esc(l.u):""} ${tk.some(w=>norm(l.m).includes(w))?`<span class="red">⚠️ ${t("allergyw")}</span>`:""}</div>`).join("")}${r.n?`<div class="mu">${esc(r.n)}</div>`:""}<button class="p" onclick="rxSend(${r.id})">📤 ${t("send")}</button></div>`).join("")+`<button style="width:100%" onclick="editRx(${pid})">＋ ${t("rx")}</button>`}
function editRx(pid){const p=S.pts.find(x=>x.id==pid)||{};modal(`<h2>℞ ${t("rx")}</h2><div class="warn">${t("rxw")}</div>${pid?"":`<select id="x_p"><option value="0">${t("other")}</option>${S.pts.map(q=>`<option value="${q.id}">${esc(q.n)}</option>`).join("")}</select><input id="x_pn" placeholder="${t("name")}"><input id="x_ph" type="tel" placeholder="${t("phone")}">`}<datalist id="dl">${[...new Set(CAT.map(m=>m.d))].slice(0,400).map(d=>`<option value="${esc(d)}">`).join("")}</datalist><input id="x_dr" placeholder="${t("prescr")}" value="${esc(p.dr)}"><input id="x_d" type="date" value="${today()}"><div id="x_l">${(RXD.length?RXD.map(i=>rxRow(CAT[i])):[rxRow()]).join("")}</div><button onclick="$('x_l').insertAdjacentHTML('beforeend',rxRow())">＋ ${t("line")}</button><textarea id="x_n" placeholder="${t("notes")}"></textarea><div id="x_al"></div><button style="width:100%;margin-bottom:.5rem" onclick="rxChk(${pid},1)">🔎 ${t("ixc")}</button><div class="row"><button class="p" onclick="saveRx(${pid})">${t("save")}</button><button onclick="${pid?`ptOpen(${pid})`:"modal()"}">${t("cancel")}</button></div>`)}

const KW={par:"paracetamol",ibu:"ibuprofene",dic:"diclofenac",ket:"ketoprofene",tra:"tramadol",asa:"acetylsalicylique",amx:"amoxicilline",aug:"clavulanique",azi:"azithromycine",cip:"ciprofloxacine",met:"metronidazole",gen:"gentamicine",dox:"doxycycline",ami:"amlodipine",bis:"bisoprolol",ram:"ramipril",per:"perindopril",los:"losartan",val:"valsartan",fur:"furosemide",sim:"simvastatine",clo:"clopidogrel",war:"warfarine",eno:"enoxaparine",mtf:"metformine",gli:"gliclazide",glm:"glimepiride",ins:"insuline",ome:"omeprazole",dom:"domperidone",mcp:"metoclopramide",sal:"salbutamol",pre:"prednisolone",prn:"prednisone",dia:"diazepam",alp:"alprazolam",ser:"sertraline",esc:"escitalopram",car:"carbamazepine",lev:"levothyroxine",fer:"ferreux",nap:"naproxene",mel:"meloxicam",pir:"piroxicam",cel:"celecoxib",acf:"aceclofenac",eto:"etoricoxib",aci:"acenocoumarol",riv:"rivaroxaban",api:"apixaban",dab:"dabigatran",bro:"bromazepam",lor:"lorazepam",clz:"clonazepam",flx:"fluoxetine",prx:"paroxetine",ena:"enalapril",cpt:"captopril",lis:"lisinopril",irb:"irbesartan",tel:"telmisartan",can:"candesartan",olm:"olmesartan",glb:"glibenclamide",dxm:"dexamethasone",mpr:"methylprednisolone",hyd:"hydrocortisone",bet:"betamethasone",pnc:"penicilline|ampicilline|cloxacilline|piperacilline",cef:"cef[a-z]+|cephal[a-z]*",clr:"clarithromycine",ery:"erythromycine",spi:"spiramycine",lvx:"levofloxacine",ofx:"ofloxacine",nor:"norfloxacine",mox:"moxifloxacine",cot:"sulfamethoxazole",mil:"millepertuis",gin:"ginkgo",vk:"phytomenadione|vitamine k1",cal:"calcium",mag:"^magnesium|\\bmagnesium",zin:"^zinc",eth:"ethinylestradiol|levonorgestrel"};
const ixTags=l=>{const n=norm(l);return Object.keys(KW).filter(k=>new RegExp(KW[k]).test(n))};
const G={AINS:["ibu","dic","ket","asa","nap","mel","pir","cel","acf","eto"],AC:["war","eno","aci","riv","api","dab"],BZD:["dia","alp","bro","lor","clz"],ISRS:["ser","esc","flx","prx"],IEC:["ram","per","ena","cpt","lis"],ARA:["los","val","irb","tel","can","olm"],SU:["gli","glm","glb"],DIAB:["gli","glm","glb","ins","mtf"],COR:["pre","prn","dxm","mpr","hyd","bet"],DOM:["dom","mcp"]};
const IX=[
[["AC"],["AINS"],1,"Risque hémorragique majeur","خطر نزيف كبير"],
[["war","aci"],["met"],1,"INR fortement augmenté : éviter ou surveiller","ارتفاع شديد في INR: تجنب أو راقب"],
[["war","aci"],["cip","car","lvx","ofx","clr","ery"],0,"Variation de l’INR : surveiller","تغيّر في INR: راقب"],
[["war"],["eno"],0,"Double anticoagulation : surveillance","مضادا تخثر معاً: مراقبة"],
[["clo"],["AINS","AC"],0,"Risque hémorragique accru","زيادة خطر النزيف"],
[["clo"],["ome"],0,"Efficacité du clopidogrel réduite (préférer le pantoprazole)","ضعف مفعول كلوبيدوغريل (يُفضّل بانتوبرازول)"],
[["IEC"],["ARA"],1,"Double blocage du système rénine-angiotensine déconseillé","حصر مزدوج لجهاز الرينين-أنجيوتنسين غير مستحسن"],
[["IEC","ARA"],["AINS"],0,"Risque rénal (surtout avec diurétique)","خطر كلوي (خاصة مع مدر للبول)"],
[["AINS"],["fur","gen"],0,"Risque rénal / effet diurétique réduit","خطر كلوي / ضعف مفعول المدر"],
[["gen"],["fur"],0,"Toxicité rénale et auditive","سمّية كلوية وسمعية"],
[["AINS"],["COR","ISRS"],0,"Risque de saignement digestif","خطر نزيف هضمي"],
[["ISRS"],["war","aci"],0,"Risque hémorragique accru","زيادة خطر النزيف"],
[["tra"],["ISRS"],1,"Syndrome sérotoninergique / convulsions","متلازمة السيروتونين / تشنجات"],
[["tra"],["BZD"],1,"Sédation et dépression respiratoire","نعاس وتثبيط التنفس"],
[["tra"],["car"],0,"Efficacité du tramadol réduite, risque convulsif","ضعف مفعول ترامادول وخطر التشنج"],
[["cip","lvx","ofx","nor","mox"],["COR"],0,"Risque de tendinopathie","خطر التهاب الأوتار"],
[["cip"],["DIAB"],0,"Risque de variation de la glycémie","خطر اضطراب سكر الدم"],
[["cip","dox"],["fer"],0,"Chélation : espacer d’au moins 2 h","ارتباط كيميائي: باعد ساعتين على الأقل"],
[["lev"],["fer"],0,"Absorption réduite : espacer d’au moins 4 h","ضعف الامتصاص: باعد 4 ساعات على الأقل"],
[["SU"],["ins"],0,"Risque d’hypoglycémie","خطر نقص السكر"],
[["azi","cip","esc","mcp","clr","lvx","ofx","mox"],["dom"],1,"Allongement du QT : risque de trouble du rythme","إطالة QT: خطر اضطراب النظم"],
[["azi","cip"],["esc"],0,"Allongement du QT : surveiller","إطالة QT: راقب"],
[["car"],["dox"],0,"Efficacité de la doxycycline réduite","ضعف مفعول دوكسيسيكلين"],
[["sal"],["bis"],0,"Effets opposés (bêta-bloquant et bronchodilatateur)","تعارض التأثير (حاصر بيتا وموسّع قصبي)"],
[["sim"],["ami"],0,"Simvastatine limitée à 20 mg/j","حدّ سيمفاستاتين 20 ملغ/يوم"],
[["mil"],["ISRS","tra"],1,"Syndrome sérotoninergique","متلازمة السيروتونين"],
[["mil"],["AC","clo","eth"],1,"Efficacité du médicament réduite (INR instable, contraception moins sûre)","ضعف مفعول الدواء (INR غير مستقر، وموانع الحمل أقل فعالية)"],
[["gin"],["AC","AINS","clo"],0,"Risque hémorragique accru","زيادة خطر النزيف"],
[["vk"],["war","aci"],0,"Antagonise l’anticoagulant (antivitamine K)","يعاكس مضاد التخثر (مضاد فيتامين K)"],
[["cal","mag","zin"],["cip","lvx","ofx","nor","mox","dox"],0,"Chélation : espacer d’au moins 2 h","ارتباط كيميائي: باعد ساعتين على الأقل"],
[["cal","mag"],["lev"],0,"Absorption réduite : espacer d’au moins 4 h","ضعف الامتصاص: باعد 4 ساعات على الأقل"]];
const IXD=[["AINS","Deux AINS associés","مضادا التهاب لاستيروئيديان معاً"],["BZD","Deux benzodiazépines associées","بنزوديازيبينان معاً"],["SU","Deux sulfamides hypoglycémiants","دواءان من السلفونيل يوريا"],["ISRS","Deux antidépresseurs ISRS","مضادا اكتئاب ISRS معاً"],["DOM","Deux antiémétiques prokinétiques","دواءان محفّزان لحركة الهضم"],["COR","Deux corticoïdes associés","كورتيكوئيدان معاً"]];
const ixIn=(a,L)=>L.some(x=>(G[x]||[x]).some(y=>a.includes(y)));
function ixCheck(ls,al){const ar=S.lang=="ar",o=[],tg=ls.map(ixTags),nm=i=>`<b>${esc(ls[i].split(" · ")[0])}</b>`;
for(let i=0;i<ls.length;i++)for(let j=i+1;j<ls.length;j++){const a=tg[i],b=tg[j];
if(a.some(x=>b.includes(x)&&x!="ins"&&x!="cef"&&x!="pnc"))o.push([1,`${nm(i)} + ${nm(j)} : ${ar?"نفس المادة الفعالة مكرّرة":"même substance en double"}`]);
else{for(const d of IXD)if(ixIn(a,[d[0]])&&ixIn(b,[d[0]]))o.push([0,`${nm(i)} + ${nm(j)} : ${ar?d[2]:d[1]}`]);
for(const r of IX)if((ixIn(a,r[0])&&ixIn(b,r[1]))||(ixIn(b,r[0])&&ixIn(a,r[1])))o.push([r[2],`${nm(i)} + ${nm(j)} : ${ar?r[4]:r[3]}`])}}
const A=norm(al||"");if(A)[[/penicill|amoxi|augmentin|clavul|ampicill|cloxacill/,["amx","aug","pnc"],1],[/penicill|amoxi|ampicill|cloxacill/,["cef"],0],[/ains|anti.?inflam|aspirin|ibuprof|diclof|ketoprof|naprox|melox|piroxic|celecox/,["AINS"],1],[/macrolid|azithro|clarithro|erythro|spiramy/,["azi","clr","ery","spi"],1],[/quinolon|cipro|levoflox|oflox|norflox|moxiflox/,["cip","lvx","ofx","nor","mox"],1],[/sulfam|sulfa|cotrim|bactrim/,["cot"],1]].forEach(([re,L,u])=>{if(re.test(A))ls.forEach((l,i)=>{if(ixIn(tg[i],L))o.push([u,`${nm(i)} : ${ar?"حساسية مسجلة":"allergie déclarée"} (${esc(al)})${u?"":" — "+(ar?"تحسس متصالب محتمل":"réaction croisée possible")}`])})});
return o.sort((x,y)=>y[0]-x[0])}
function rxChk(pid,man){const ls=[...document.querySelectorAll("#x_l .rx")].map(r=>r.querySelector("input").value.trim()).filter(Boolean),pp=$("x_p")?+$("x_p").value:pid,p=S.pts.find(x=>x.id==pp)||{},al=ixCheck(ls,p.al),un=ls.filter(l=>!ixTags(l).length).map(l=>esc(l.split(" · ")[0])),nt=un.length?`<div class="mu">ℹ️ ${t("ixu")} ${un.join(", ")}</div>`:"";
$("x_al").innerHTML=(al.length?al.map(([u,m])=>`<div class="warn" style="border-inline-start:4px solid ${u?"#b3261e":"var(--ac)"}"><b>${u?"⛔":"⚠️"}</b> ${m}</div>`).join("")+`<div class="mu">${t("ixn")}</div>`+(man?"":`<button style="width:100%" onclick="saveRx(${pid},1)">${t("ixgo")}</button>`):(man&&!un.length?`<div class="warn">✅ ${t("ixok")}</div>`:""))+nt;return al.length>0&&!man}
function saveRx(pid,f){const l=[...document.querySelectorAll("#x_l .rx")].map(r=>{const i=r.querySelectorAll("input");return{m:i[0].value.trim(),p:i[1].value,u:i[2].value}}).filter(x=>x.m);if(!l.length)return;if(!f&&rxChk(pid))return;S.rx.push({id:Date.now(),pid:$("x_p")?+$("x_p").value:pid,pn:$("x_pn")?$("x_pn").value:"",ph:$("x_ph")?$("x_ph").value:"",dr:$("x_dr").value,d:$("x_d").value,l,n:$("x_n").value});RXD=[];save();rxSend(S.rx[S.rx.length-1].id)}
async function copyRx(id){const r=S.rx.find(x=>x.id==id),s=rxText(r);try{await navigator.clipboard.writeText(s);toast("✅")}catch(e){toast(s)}}
Object.assign(L.fr,{addrx:"Ajouter à l’ordonnance",rxadded:"Ajouté",mk:"Créer l’ordonnance",send:"Envoyer",shr:"Partager",phn:"Numéro sans indicatif (+…) : choisissez le contact dans l’application.",rxfoot:"Document établi pour le suivi des soins. À faire valider par le médecin prescripteur ; ne remplace pas un avis médical."});
Object.assign(L.ar,{addrx:"إضافة إلى الوصفة",rxadded:"تمت الإضافة",mk:"إنشاء الوصفة",send:"إرسال",shr:"مشاركة",phn:"الرقم بدون رمز الدولة (+…): اختر جهة الاتصال داخل التطبيق.",rxfoot:"وثيقة لمتابعة العلاج. يجب اعتمادها من الطبيب الواصف، ولا تغني عن الاستشارة الطبية."});
Object.assign(L.fr,{pdf:"Envoyer en PDF",pdfno:"Création du PDF impossible (connexion requise).",pdfhint:"Appuyez longuement sur l’image pour l’enregistrer ou la partager, ou utilisez le bouton ci-dessous.",dl:"Télécharger le PDF",sig:"Signature et cachet du médecin"});
Object.assign(L.ar,{pdf:"إرسال بصيغة PDF",pdfno:"تعذّر إنشاء PDF (يلزم الاتصال بالإنترنت).",pdfhint:"اضغط مطولاً على الصورة لحفظها أو مشاركتها، أو استعمل الزر أدناه.",dl:"تحميل PDF",sig:"توقيع وختم الطبيب"});
function rxDoc(r){const p=S.pts.find(x=>x.id==r.pid)||{n:r.pn||""},ar=S.lang=="ar";
return `<div dir="${ar?"rtl":"ltr"}" style="width:794px;min-height:1123px;padding:56px;background:#fff;color:#16292f;font-family:system-ui,Tahoma,sans-serif;box-sizing:border-box;position:relative"><div style="border-bottom:3px solid #0e6b73;padding-bottom:14px;display:flex;justify-content:space-between;align-items:flex-end"><div><div style="font:700 26px Georgia,serif;color:#0b3a42">${esc(S.profile.name)}</div><div style="color:#5b6f75;font-size:15px">${esc(S.profile.title)}${S.profile.place?" · "+esc(S.profile.place):""}</div></div><div style="font:700 54px Georgia,serif;color:#0e6b73;line-height:1">℞</div></div>
<div style="margin-top:26px;display:flex;justify-content:space-between;font-size:17px"><div><b>${esc(p.n)}</b>${p.b?" · "+age(p.b):""}</div><div>${r.d}</div></div>${r.dr?`<div style="color:#5b6f75;margin-top:6px;font-size:14px">${t("prescr")} : ${esc(r.dr)}</div>`:""}${p.al?`<div style="color:#b3402f;font-size:14px;margin-top:6px">⚠️ ${t("allergies")} : ${esc(p.al)}</div>`:""}
<div style="margin-top:28px">${r.l.map((l,i)=>`<div style="padding:12px 0;border-bottom:1px solid #d9e4e6;font-size:18px"><b>${i+1}. ${esc(l.m)}</b><div style="color:#5b6f75;font-size:15px;margin-top:3px">${esc(l.p)}${l.u?" · "+esc(l.u):""}</div></div>`).join("")}</div>${r.n?`<p style="margin-top:20px;font-size:15px">${esc(r.n)}</p>`:""}
<div style="margin-top:60px;text-align:end;font-size:14px;color:#5b6f75">${t("sig")}</div><div style="position:absolute;bottom:40px;left:56px;right:56px;font-size:12px;color:#5b6f75;border-top:1px solid #d9e4e6;padding-top:10px">${t("rxfoot")}</div></div>`}
async function rxPdf(id){const r=S.rx.find(x=>x.id==id);if(!window.jspdf||!window.html2canvas){toast(t("pdfno"));return}
toast("PDF…");const h=document.createElement("div");h.style.cssText="position:fixed;left:-10000px;top:0";h.innerHTML=rxDoc(r);document.body.appendChild(h);
try{const cv=await html2canvas(h.firstElementChild,{scale:2,backgroundColor:"#fff"}),img=cv.toDataURL("image/jpeg",.92),pdf=new window.jspdf.jsPDF({unit:"mm",format:"a4"}),ht=Math.min(297,cv.height*210/cv.width);
pdf.addImage(img,"JPEG",0,0,210,ht);const blob=pdf.output("blob"),p=S.pts.find(x=>x.id==r.pid),nm="Ordonnance-"+(p?p.n:r.pn||"").replace(/\s+/g,"_")+"-"+r.d+".pdf",f=new File([blob],nm,{type:"application/pdf"});
if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:nm})}catch(e){}}
else{const u=URL.createObjectURL(blob);modal(`<h2>📄 PDF</h2><p class="mu">${t("pdfhint")}</p><img class="pic" src="${img}" alt=""><a class="btn" style="display:block;text-align:center;text-decoration:none;padding-top:.7rem" href="${u}" download="${esc(nm)}" target="_blank">⬇️ ${t("dl")}</a><button class="p" style="width:100%;margin-top:.5rem" onclick="rxSend(${id})">${t("cancel")}</button>`)}}
catch(e){toast(t("pdfno"))}h.remove()}
let RXD=[];
function rxAdd(i){if(!RXD.includes(i))RXD.push(i);modal();lPh();toast("℞ "+RXD.length+" · "+t("rxadded"))}
function rxBar(){const b=$("rxbar");if(!b)return;b.innerHTML=RXD.length?`<div class="rxfab"><button class="p" style="flex:1" onclick="editRx(0)">℞ ${RXD.length} · ${t("mk")}</button><button onclick="RXD=[];rxBar()">✖</button></div>`:""}
function rxText(r){const p=S.pts.find(x=>x.id==r.pid)||{n:r.pn||""};return `℞ ${S.clinic.name}\n${p.n} — ${r.d}\n${r.dr?t("prescr")+" : "+r.dr+"\n":""}\n`+r.l.map((l,i)=>`${i+1}. ${l.m}${l.p?" — "+l.p:""}${l.u?" — "+l.u:""}`).join("\n")+(r.n?"\n\n"+r.n:"")+"\n\n"+t("rxfoot")}
function rxSend(id){const r=S.rx.find(x=>x.id==id),p=S.pts.find(x=>x.id==r.pid)||{},raw=(p.ph||r.ph||"").trim(),tx=rxText(r),e=encodeURIComponent(tx),num=raw.replace(/[^\d+]/g,""),intl=raw.startsWith("+")?num.slice(1):"";
const A=(h,l)=>`<a class="btn" style="display:block;text-align:center;text-decoration:none;padding-top:.7rem" href="${h}" target="_blank" rel="noopener">${l}</a>`;
modal(`<h2>📤 ${t("send")}</h2><pre style="white-space:pre-wrap;background:var(--bg);padding:.7rem;border-radius:12px;font:inherit;font-size:.9rem">${esc(tx)}</pre>${raw&&!intl?`<div class="mu">${t("phn")}</div>`:""}<button class="p" style="width:100%;margin-bottom:.5rem" onclick="rxPdf(${id})">📄 ${t("pdf")}</button><div class="g">${A(`https://wa.me/${intl}?text=${e}`,"💬 WhatsApp")}${A(`sms:${num}?body=${e}`,"✉️ SMS")}${A(`mailto:?subject=${encodeURIComponent("℞ "+(p.n||r.pn||""))}&body=${e}`,"📧 E-mail")}<button onclick="copyRx(${id})">📋 ${t("copyrx")}</button></div>${navigator.share?`<button style="width:100%;margin-top:.5rem" onclick="navigator.share({text:rxText(S.rx.find(x=>x.id==${id}))}).catch(()=>0)">🔗 ${t("shr")}</button>`:""}<button class="p" style="width:100%;margin-top:.5rem" onclick="modal();rRx();go('rx')">${t("close")}</button>`)}
Object.assign(L.fr,{other:"Autre / nouveau patient",rxnew:"Nouvelle ordonnance"});Object.assign(L.ar,{other:"مريض آخر / جديد",rxnew:"وصفة جديدة"});
function rxCard(r){const p=S.pts.find(x=>x.id==r.pid),tk=norm(p?p.al||"":"").split(/[\s,;\/+]+/).filter(w=>w.length>3);
return `<div class="card"><div class="row" style="align-items:start"><div style="font-family:Georgia,serif;font-size:2rem;color:var(--pr);flex:none;line-height:1">℞</div><div><b>${esc(p?p.n:r.pn)}</b><div class="mu">${r.d} · ${esc(r.dr)}</div></div></div>${r.l.map(l=>`<div style="margin-top:.3rem">• <b>${esc(l.m)}</b> ${esc(l.p)} ${l.u?"· "+esc(l.u):""} ${tk.some(w=>norm(l.m).includes(w))?`<span class="red">⚠️ ${t("allergyw")}</span>`:""}</div>`).join("")}${r.n?`<div class="mu">${esc(r.n)}</div>`:""}<div class="row" style="margin-top:.5rem"><button class="p" onclick="rxSend(${r.id})">📤 ${t("send")}</button><button onclick="delRx(${r.id})">🗑️</button></div></div>`}
function delRx(id){if(dq!=id){dq=id;event.target.textContent="⚠️ ?";return}S.rx=S.rx.filter(r=>r.id!=id);save();rRx()}
function rRx(){$("v-rx").innerHTML=`<h2>℞ ${t("rxs")}</h2><div class="warn">${t("rxw")}</div><button class="p" style="width:100%;margin-bottom:.6rem" onclick="editRx(0)">＋ ${t("rxnew")}</button>`+(S.rx.length?[...S.rx].sort((a,b)=>b.d.localeCompare(a.d)).map(rxCard).join(""):`<p class="mu">${t("none")}</p>`)}
function renderAll(){chrome();rHome();rMem();rLib();rPh();rPt();rRdv();rTl();rRx();rSave();if(tab=="tools")rTools()}
const nv=$("nav"),nh=$("nh");let ntm,nOT=0;
function navOpen(o){if(o&&!nv.classList.contains("open"))nOT=Date.now();nv.classList.toggle("open",!!o);nh.style.display=o?"none":"";clearTimeout(ntm);if(o)ntm=setTimeout(()=>navOpen(0),5000)}
nh.onclick=()=>navOpen(1);nh.onmouseenter=()=>navOpen(1);nv.addEventListener("pointermove",()=>navOpen(1));
document.addEventListener("pointerdown",e=>{if(nv.classList.contains("open")&&!nv.contains(e.target)&&Date.now()-nOT>600)navOpen(0)},true);
renderAll();go("home");if(!S.wel)welcome();
