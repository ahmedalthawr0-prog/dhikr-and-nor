/* منطق التطبيق كاملًا. التعليمات في AGENTS.md و docs/ARCHITECTURE.md */
const Q="قرآن كريم",ST={m:"تُقرأ أذكار الصباح بعد الفجر، ويجزئ بقدر الاستطاعة.",e:"تُقرأ أذكار المساء بعد العصر، ويجزئ بقدر الاستطاعة."};
const C=[
{f:"آية الكرسي",n:1,s:"البقرة ٢٥٥ · "+Q,t:"اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ"},
{f:"سورة الإخلاص",n:3,s:Q+" · أبو داود والترمذي",t:"قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ"},
{f:"سورة الفلق",n:3,s:Q+" · أبو داود والترمذي",t:"قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ"},
{f:"سورة الناس",n:3,s:Q+" · أبو داود والترمذي",t:"قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ"},
{n:1,s:"صحيح مسلم",
m:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
e:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ"},
{n:1,s:"الترمذي · حسّنه الألباني",
m:"اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
e:"اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ"},
{f:"سيد الاستغفار",n:1,s:"صحيح البخاري",t:"اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ"},
{n:3,s:"أبو داود · حسّنه الألباني",t:"اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ"},
{n:3,s:"أبو داود · حسّنه الألباني",t:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ"},
{n:3,s:"أبو داود والترمذي · صحّحه الألباني",t:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ"},
{n:3,s:"أبو داود والترمذي · حسّنه الألباني",t:"رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا"},
{n:1,s:"الحاكم · حسّنه الألباني",t:"يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ"},
{n:1,s:"أحمد · صحّحه الألباني",
m:"أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
e:"أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ"},
{only:"e",n:1,s:"صحيح مسلم · ذكر المساء؛ لم يثبت عدد الثلاث من هذا التخريج",t:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ"},
{n:100,s:"صحيح مسلم",t:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ"},
{only:"m",n:100,s:"صحيح مسلم · المئة في مجموع اليوم لا لكل فترة؛ وقتها اختياري",t:"أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ"}
];
const G=[
{g:"عند الاستيقاظ",i:[{n:1,s:"صحيح البخاري",t:"الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ"}]},
{g:"عند النوم",i:[{n:1,s:"صحيح البخاري",t:"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا"},{n:3,s:"أبو داود والترمذي",t:"اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ"}]},
{g:"بعد السلام من الصلاة",i:[{n:3,s:"صحيح مسلم",t:"أَسْتَغْفِرُ اللَّهَ"},{n:1,s:"صحيح مسلم",t:"اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ"},{n:33,s:"صحيح مسلم",t:"سُبْحَانَ اللَّهِ"},{n:33,s:"صحيح مسلم",t:"الْحَمْدُ لِلَّهِ"},{n:33,s:"صحيح مسلم",t:"اللَّهُ أَكْبَرُ"},{f:"تمام المائة",n:1,s:"صحيح مسلم",t:"لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ"}]},
{g:"عند الخروج من المنزل",i:[{n:1,s:"أبو داود والترمذي",t:"بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ"}]},
{g:"عند الكرب",i:[{n:1,s:"البخاري ومسلم",t:"لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ"}]},
{g:"الطهارة والمسجد",i:[{f:"دخول الخلاء",n:1,s:"البخاري ومسلم",t:"بِسْمِ اللَّهِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ"},{f:"الخروج من الخلاء",n:1,s:"أبو داود والترمذي",t:"غُفْرَانَكَ"},{f:"بعد الوضوء",n:1,s:"صحيح مسلم",t:"أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ"},{f:"دخول المسجد",n:1,s:"صحيح مسلم",t:"اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ"},{f:"الخروج من المسجد",n:1,s:"صحيح مسلم",t:"اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ"},{f:"بعد الأذان",n:1,s:"صحيح البخاري",t:"اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ"}]},{g:"أذكار الصلاة",i:[{f:"الركوع",n:3,s:"صحيح مسلم",t:"سُبْحَانَ رَبِّيَ الْعَظِيمِ"},{f:"الرفع من الركوع",n:1,s:"صحيح البخاري",t:"سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ، رَبَّنَا وَلَكَ الْحَمْدُ"},{f:"السجود",n:3,s:"صحيح مسلم",t:"سُبْحَانَ رَبِّيَ الْأَعْلَى"},{f:"بين السجدتين",n:1,s:"أبو داود والنسائي",t:"رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي"},{f:"الصلاة الإبراهيمية",n:1,s:"متفق عليه (بألفاظ متقاربة)",t:"اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ"}]},{g:"الطعام والسفر",i:[{f:"قبل الطعام",n:1,s:"أبو داود والترمذي",t:"بِسْمِ اللَّهِ"},{f:"بعد الطعام",n:1,s:"أبو داود والترمذي · حسّنه الألباني",t:"الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ"},{f:"عند الإفطار",n:1,s:"أبو داود · حسّنه الألباني",t:"ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ"},{f:"دعاء الركوب والسفر",n:1,s:"صحيح مسلم",t:"سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ. اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى"}]},{g:"الهمّ والمصيبة والغضب والمرض",i:[{f:"دعاء الهمّ والحزن والدَّيْن",n:1,s:"صحيح البخاري",t:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ"},{f:"دعاء ذي النون",n:1,s:"الأنبياء ٨٧ · "+Q,t:"لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ"},{f:"عند المصيبة",n:1,s:"صحيح مسلم",t:"إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا"},{f:"عند الغضب",n:1,s:"البخاري ومسلم",t:"أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ"},{f:"رقية المريض (ضع يدك على موضع الألم)",n:7,s:"صحيح مسلم",t:"أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ"}]},{g:"أدعية قرآنية جامعة",i:[{n:1,s:"البقرة ٢٠١ · "+Q,t:"رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ"},{n:1,s:"الأعراف ٢٣ · "+Q,t:"رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ"},{n:1,s:"طه ٢٥–٢٦ · "+Q,t:"رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي"},{n:1,s:"طه ١١٤ · "+Q,t:"رَبِّ زِدْنِي عِلْمًا"},{n:1,s:"الإسراء ٢٤ · "+Q,t:"رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا"},{n:1,s:"الفرقان ٧٤ · "+Q,t:"رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا"},{n:1,s:"نوح ٢٨ · "+Q,t:"رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَنْ دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ"}]},{g:"أدعية نبوية جامعة",i:[{n:1,s:"الترمذي · صحّحه الألباني",t:"يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ"},{n:1,s:"صحيح مسلم",t:"اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى"},{n:1,s:"صحيح مسلم",t:"اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي، وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي، وَاجْعَلِ الْحَيَاةَ زِيَادَةً لِي فِي كُلِّ خَيْرٍ، وَاجْعَلِ الْمَوْتَ رَاحَةً لِي مِنْ كُلِّ شَرٍّ"},{n:1,s:"أبو داود والنسائي · صحّحه الألباني",t:"اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ"},{f:"دعاء ليلة القدر",n:1,s:"الترمذي · صحّحه الألباني",t:"اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي"}]},{g:"أحبّ الذكر وأثقله",i:[{f:"الباقيات الصالحات",n:10,s:"صحيح مسلم (أحب الكلام إلى الله)",t:"سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ"},{f:"كلمتان خفيفتان على اللسان",n:10,s:"البخاري ومسلم",t:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ"},{f:"الاستغفار",n:3,s:"أبو داود والترمذي · صحّحه الألباني",t:"أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ"}]},{g:"ذكر مطلق (العدد اختياري)",i:[{f:"كنز من كنوز الجنة",n:100,s:"متفق عليه",t:"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ"}]}
];
const TABS=[["m","☀️ الصباح"],["e","🌙 المساء"],["o","✨ أخرى"]];
const ar=n=>Number(n).toLocaleString('ar-EG');TABS.length=0;TABS.push(['m','الصباح'],['e','المساء'],['o','أذكار'],['t','المسبحة'],['s','الإعدادات']);const TH={z:{n:'زمردي',l:['#0f6b57','#d9efe8','#f6f3ec','#fffdf8'],d:['#4fc3a3','#1f3a32','#0f1714','#17221e']},b:{n:'أزرق',l:['#1f5fa8','#dce9f7','#f2f5f9','#ffffff'],d:['#6fb1ee','#1d3248','#0e141b','#16202b']},p:{n:'بنفسجي',l:['#6d3fa0','#ece1f6','#f6f2f9','#ffffff'],d:['#b995e3','#2e2340','#130f1a','#1c1626']},g:{n:'عنبري',l:['#a8680f','#f5e6c8','#faf5ea','#fffcf4'],d:['#e5b04d','#3b2f17','#16120a','#211b0f']},r:{n:'وردي',l:['#b83a64','#f8dde6','#fbf3f6','#ffffff'],d:['#ee86a8','#402030','#180f13','#22161b']},s:{n:'فحمي',l:['#3d4a52','#e3e8eb','#f1f3f4','#ffffff'],d:['#9db2bd','#26323a','#0e1113','#171c20']}};const FN={a:['أميري','Amiri'],n:['نسخ','Noto Naskh Arabic'],y:['النظام','system-ui,-apple-system,sans-serif']};const SD={th:'z',md:'auto',fs:1,fn:'a',vib:true,src:true,cardStyle:'original',stepMode:true,showVirtues:false,showSources:true,meanings:'auto',meaningLanguage109:'auto'};let S={...SD};try{Object.assign(S,JSON.parse(DhikrStore.getItem('adhkar-set')||'{}'))}catch(e){}if(S.cardStyle==='classic'||S.cardStyle==='glass')S.cardStyle='original';try{const flag='dhikr-original-card-default-1.3.9';if(DhikrStore.getItem(flag)!=='1'){S.cardStyle='original';DhikrStore.setItem('adhkar-set',JSON.stringify(S));DhikrStore.setItem(flag,'1')}}catch(_){S.cardStyle='original'}const sv=()=>{try{DhikrStore.setItem('adhkar-set',JSON.stringify(S))}catch(e){}};if(!S.separateSources112){S.showSources=S.virtueDefault101?S.showVirtues!==false:true;S.showVirtues=false;S.separateSources112=true;sv()}SD.separateSources112=true;if(!S.stepVisibilityDefault17||!S.stableReading175){S.stableReading175=true;S.stepVisibilityDefault17=true;sv()}if(!S.stepHideAll103){S.stepHideAll103=true;S.stepMode=true;sv()}const autoNightAtTime=()=>{const h=new Date().getHours();return h>=17||h<6};function ap(){document.documentElement.dataset.cardStyle=['original','royal'].includes(S.cardStyle)?S.cardStyle:'original';const R=document.documentElement,mq=matchMedia('(prefers-color-scheme: dark)').matches,dk=S.md==='dark'||S.md==='oled'||(S.md==='auto'&&autoNightAtTime())||(S.md==='system'&&mq),t=TH[S.th]||TH.z,c=dk?t.d:t.l,o=S.md==='oled',v={'--acc':c[0],'--acc2':c[1],'--bg':o?'#000':c[2],'--card':o?'#0b0b0b':c[3],'--ink':dk?'#eae6da':'#1d2b26','--mut':dk?'#c5d4cb':'#53645b','--ok':dk?'#e0b552':'#b8892b','--bd':typeof CSS!=='undefined'&&CSS.supports&&CSS.supports('color','color-mix(in srgb, red, blue)')?'color-mix(in srgb,'+c[0]+' 22%,transparent)':dk?'#40534a':'#d9dfd9','--fs':S.fs};for(const k in v)R.style.setProperty(k,v[k]);R.dataset.theme=dk?'dark':'light';R.dataset.appliedMode=S.md;R.style.colorScheme=dk?'dark':'light';R.style.setProperty('--dhikr-font',FN[S.fn][1]+',serif');document.body.style.fontFamily=FN[S.fn][1]+',serif'}ap();try{const colorMQ=matchMedia('(prefers-color-scheme: dark)');if(colorMQ.addEventListener)colorMQ.addEventListener('change',ap);else if(colorMQ.addListener)colorMQ.addListener(ap)}catch(e){}{const h=new Date().getHours();document.getElementById('gr').textContent=h<12?'صباح الخير':h<17?'نهارك سعيد':'مساء الخير'}
C.splice(7,0,{n:1,s:'أبو داود والترمذي · صحيح',t:'اللَّهُمَّ عَالِمَ الغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطانِ وَشَرَكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءاً، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ'},{only:'m',n:3,s:'صحيح مسلم · وردت ثلاث مرات صباحًا',t:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ'},{only:'m',n:1,s:'ابن ماجه · حسّنه الألباني',t:'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا'});G.find(g=>g.g==='بعد السلام من الصلاة').i.push({...C[0],f:'آية الكرسي دبر كل صلاة',s:'النسائي · صحّحه الألباني'},...[1,2,3].map(i=>({...C[i],n:1,s:'أبو داود والترمذي والنسائي · صحيح'})));G.splice(G.length-1,0,{g:'أذكار النوم كاملة',i:[{...C[0],s:'البخاري · لا يزال عليه حافظ من الله'},...[1,2,3].map(i=>({...C[i],s:'البخاري · يُقرأ بعد النفث في الكفين ويمسح جسده'})),{f:'خواتيم سورة البقرة',n:1,s:'متفق عليه · كفتاه',t:'آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ۝ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ'},{f:'تسبيح النوم',n:33,s:'متفق عليه',t:'سُبْحَانَ اللَّهِ'},{n:33,s:'متفق عليه',t:'الْحَمْدُ لِلَّهِ'},{n:34,s:'متفق عليه',t:'اللَّهُ أَكْبَرُ'}]},{g:'دعاء الاستخارة',i:[{n:1,s:'صحيح البخاري · وتُسمّي حاجتك عند قوله: هذا الأمر',t:'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ، اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي، فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي، فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ، وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ'}]},{g:'مناسبات يومية',i:[{f:'عيادة المريض',n:1,s:'صحيح البخاري',t:'لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ'},{f:'عند العطاس',n:1,s:'صحيح البخاري',t:'الْحَمْدُ لِلَّهِ'},{f:'الرد على العاطس',n:1,s:'صحيح البخاري',t:'يَرْحَمُكَ اللَّهُ ← يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ'},{f:'للمتزوّج',n:1,s:'أبو داود والترمذي · صحيح',t:'بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ'},{f:'عند نزول المطر',n:1,s:'صحيح البخاري',t:'اللَّهُمَّ صَيِّبًا نَافِعًا'},{f:'كفارة المجلس',n:1,s:'أبو داود والترمذي · صحيح',t:'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ'}]});
const clr=()=>{document.getElementById('pt').textContent='';document.getElementById('pb').style.width='0'};function viewS(){clr();const ch=(g,k,l)=>`<button class='ch ${S[g]===k?'on':''}' data-s='${g}:${k}'>${l}</button>`,tg=(k,l)=>`<div class='tg' data-s='${k}:t'><span>${l}</span><i class='${S[k]?'on':''}'></i></div>`,sw=Object.keys(TH).map(k=>`<button class='sw ${S.th===k?'on':''}' data-s='th:${k}' style='background:${TH[k].l[0]}' aria-label='${TH[k].n}'></button>`).join('');document.getElementById('ls').innerHTML=`<h2>المظهر</h2><div class='g'><div class='row'>الوضع</div><div class='chs'>${ch('md','light','فاتح')+ch('md','dark','ليلي')+ch('md','oled','أسود')+ch('md','auto','تلقائي حسب الوقت')+ch('md','system','حسب الهاتف')}</div><p class='nt2' id='autoModeHint'>${S.md==='auto'?'تلقائي: نهارًا فاتح، وليلًا داكن.':S.md==='system'?'يستخدم الوضع المختار في الهاتف.':'يبقى المظهر الذي تختاره.'}</p><div class='row'>مظهر بطاقات الأذكار</div><div class='chs card-style-options'>${ch('cardStyle','original','أساسي')+ch('cardStyle','royal','زمردي ملكي')}</div><p class='nt'>ينطبق على جميع بطاقات الأذكار.</p><div class='c card-style-preview' aria-label='معاينة مظهر البطاقة'><div class='f'>معاينة التصميم</div><p class='t'>سُبْحَانَ اللَّهِ</p><div class='r'><span class='b'>٠/٣٣</span></div><div class='bar'><i style='width:0%'></i></div></div><div class='row'>اللون</div><div class='sws'>${sw}</div><div class='row'>الخط</div><div class='chs'>${Object.keys(FN).map(k=>ch('fn',k,FN[k][0])).join('')}</div><div class='row'>حجم النص</div><input type='range' id='fs' min='.8' max='1.5' step='.05' value='${S.fs}'><p class='t'>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p></div><h2>عام</h2><div class='g'>${tg('vib','الاهتزاز عند العدّ')+tg('src','إظهار المصدر ودرجة الحديث')}</div><h2>البيانات</h2><div class='g'><div class='chs' style='margin-top:12px'><button class='ch' data-s='x:day'>إعادة عدّادات أذكار اليوم إلى الصفر</button><button class='ch' data-s='x:all'>استعادة الإعدادات</button></div></div><h2>المصادر والتدقيق</h2><div class='g nt2'><br>الإصدار ١.٠.٢٤</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const[k,v]=b.dataset.s.split(':');if(k==='x'){if(v==='day'){if(!confirm(DhikrLocale.t('إعادة عدّادات الأذكار الحالية إلى الصفر؟ سيبقى سجل الإنجاز والمسبحة محفوظًا.')))return;st.c={};save()}else {if(!confirm(DhikrLocale.t('استعادة الإعدادات الافتراضية؟')))return;S={...SD}}}else if(v==='t')S[k]=!S[k];else {S[k]=v;if(k==='meaningLanguage109')S.meanings='on'}sv();ap();const y=scrollY;render();scrollTo(0,y)});document.addEventListener('input',e=>{if(e.target.id==='fs'){S.fs=+e.target.value;sv();ap()}});
// Ordered by the same stable keys as the counters (including hidden legacy slots).
const periodRefs=[
 'q2:255','q112:1','q113:1','q114:1','m2723a','d5068','b6306','t3529','m2726a','d5073',
 'd5090','d5090','t3389','m408','i925','d5088','h88','h90','m2709a','b6369',
 'a716','m2721a','m2720','q2:201','b4205','b3370','d5074','ahmad8719','q21:87','m2692','m2702a'
];
const categoryRefs=[
 ['b6312'],
 ['m591','m591','m597a','m597a','m597a','m597a','q2:255','q112:1','q113:1','q114:1'],
 ['d5095'],['b6346'],['b142','d30','m234b','m713a','m713a','b614'],
 ['d775','m772','b794','b795','b799','m772','m487a','d874','b831','b3370','m588a'],
 ['b5376','t3458','d2357','m1342'],['b6369','q21:87','m918b','b3282','m2202'],
 ['q2:201','q7:23','q20:25','q20:114','q17:24','q25:74','q71:28'],
 ['t2140','m2721a','m2720','d1522','t3513'],['m2137a','b7563','t3577'],
 ['q2:255','q112:1','q113:1','q114:1','q2:285','b6312','b6313','b6320','d5045','b5361','b5361','b5361','d3893'],
 ['b1166'],['b5656','b6224','b6224','d2130','b1032','t3433','d4023','t3431','m899a','m975','t3563','d3106','t3443','t2035'],['b4205']
];
const refBooks={m:['muslim','مسلم'],b:['bukhari','البخاري'],t:['tirmidhi','الترمذي'],d:['abudawud','أبو داود'],i:['ibnmajah','ابن ماجه'],h:['hisn','حصن المسلم'],a:['adab','الأدب المفرد']};
// PDF page anchors in the publisher's editions. Arabic pages verified from the 1436 scan;
 // the other anchors reuse the previously checked published translation records.
const hisnArabicPages122=Object.freeze({"34":33,"35":33,"37":33,"39":34,"44":36,"46":36,"57":42,"58":42,"59":42,"65":46,"66":46,"67":47,"68":47,"90":65,"91":65,"100":70,"104":73,"105":73,"106":74,"108":75,"117":80,"132":87,"144":92,"150":95,"163":102,"169":105,"170":105,"172":106,"173":106,"178":108,"181":110,"182":110,"188":113,"190":113,"192":115,"194":115,"200":118,"233":134,"260":148});
const hisnTranslatedPages122=Object.freeze({"96":{"en":90,"nl":59},"66":{"en":60,"nl":39},"250":{"en":185,"nl":122},"212":{"nl":107},"13":{"en":24,"nl":17},"90":{"en":87,"nl":57},"77":{"en":75,"nl":48},"138":{"en":118},"193":{"nl":99},"243":{"en":181,"nl":120},"97":{"en":90,"nl":59},"113":{"en":103,"nl":68},"146":{"en":122,"nl":81},"154":{"en":127,"nl":84},"52":{"nl":33},"106":{"en":98,"nl":64},"165":{"en":136,"nl":89},"98":{"en":91,"nl":59},"111":{"en":102,"nl":67},"59":{"en":54,"nl":36},"79":{"en":76,"nl":50},"203":{"en":156,"nl":102},"84":{"en":81,"nl":53},"167":{"nl":90},"95":{"en":90,"nl":58},"21":{"en":30,"nl":21},"74":{"en":68,"nl":44},"60":{"en":55,"nl":36},"121":{"en":109,"nl":72},"55":{"en":52,"nl":35},"57":{"nl":35},"19":{"nl":19},"20":{"en":30,"nl":21},"151":{"en":125,"nl":82},"27":{"nl":24},"78":{"nl":50,"en":76},"174":{"en":140,"nl":92},"103":{"en":97,"nl":64},"107":{"nl":65},"53":{"nl":34},"172":{"en":139,"nl":91},"82":{"en":80,"nl":52},"85":{"en":82,"nl":54},"104":{"en":97,"nl":64},"81":{"en":79,"nl":52},"1":{"en":13,"nl":11},"194":{"en":151,"nl":99},"5":{"en":21,"nl":15},"181":{"en":144,"nl":94},"190":{"en":149,"nl":97},"105":{"en":97,"nl":64},"102":{"en":96,"nl":63},"12":{"en":24,"nl":17},"86":{"en":83,"nl":54},"10":{"en":23,"nl":16},"16":{"en":25,"nl":18},"198":{"en":153,"nl":101},"176":{"en":141,"nl":92},"39":{"en":43,"nl":29},"48":{"en":47,"nl":32},"87":{"en":84,"nl":54},"265":{"nl":130},"91":{"en":87,"nl":57},"256":{"en":188},"35":{"en":41},"43":{"nl":31},"94":{"en":89,"nl":58},"207":{"nl":104},"41":{"en":44,"nl":30},"33":{"en":41,"nl":28},"34":{"en":41,"nl":28},"196":{"en":152,"nl":100},"28":{"nl":24},"11":{"en":23,"nl":17},"264":{"en":193,"nl":130},"67":{"en":60},"92":{"nl":57},"260":{"en":190,"nl":128},"2":{"en":14},"217":{"nl":109},"147":{"en":123,"nl":81},"173":{"en":139,"nl":91},"88":{"en":84,"nl":55},"189":{"en":148,"nl":97}});
const hisnArabicPdf122='https://d1.islamhouse.com/data/ar/ih_books/single_01/ar_Hisn_Almuslim1436.pdf';
const riyadPages122=Object.freeze({1452:402,1473:409,1496:414});
const riyadPdf122='https://d1.islamhouse.com/data/ar/ih_books/single_01/ar_Riyad_usSaliheen.pdf';
const hadithTakhrij122=Object.freeze({"3095":"البخاري 735 · مسلم 390","3103":"البخاري 1377 · مسلم 588","3104":"مسلم 598 · البخاري 744","5483":"البخاري 6398 · مسلم 2719","5490":"الترمذي 3391","5542":"البخاري 5750 · مسلم 2191","5878":"مسلم 2722","65913":"البخاري 6324"});
function hisnPage122(entry){
  const page=hisnArabicPages122[entry];if(page)return{url:hisnArabicPdf122+'#page='+page,lang:'ar',page};
  const pages=hisnTranslatedPages122[entry];if(!pages)return null;
  const lang=DhikrLocale.lang==='nl'&&pages.nl?'nl':pages.en?'en':'nl';
  return {url:DhikrMeanings.metadata.hisn[lang].download+'#page='+pages[lang],lang,page:pages[lang]};
}
function hisnPageLabel122(entry,p){return DhikrLocale.locale('حصن المسلم '+entry+' · صفحة '+p.page+' ('+(p.lang==='ar'?'عربي':p.lang==='en'?'إنجليزي':'هولندي')+')','Hisn al-Muslim '+entry+' · '+p.lang.toUpperCase()+' PDF p. '+p.page,'Hisn al-Muslim '+entry+' · '+p.lang.toUpperCase()+' PDF p. '+p.page);}
function sourceLink175(code){
 if(code==='ahmad8719')return '<a class="source175" target="_blank" rel="noopener noreferrer" href="https://github.com/OpenITI/OpenArabic_mARkdownRAW/blob/033cdce22e1327ae4ec30e869a36a8893ff3c4e3/data/Shamela_0021800#L463-L468">أحمد ٨٧١٩ · نص الرواية ↗</a>';
 if(code.startsWith('enc'))return '<a class="source175" target="_blank" rel="noopener noreferrer" href="https://hadeethenc.com/ar/browse/hadith/'+code.slice(3)+'">'+(hadithTakhrij122[code.slice(3)]||'HadeethEnc · '+code.slice(3))+' ↗</a>';
 const number=code.slice(1),book=refBooks[code[0]],q=code[0]==='q';
 const url=q?'https://quran.com/'+number.replace(':','/'):'https://sunnah.com/'+book[0]+':'+number;
 const label=q?'المصحف '+number:book[1]+' '+(code==='m2716a'?'2716':number);
 return '<a class="source175" target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+' ↗</a>';
}

// Arabic publisher provenance stays available even when translated meanings are disabled.
// A related wording is not an authentication of the app's particular count, time or virtue.
function publisherMarkup111(text,ref=''){

  const r=DhikrMeanings.arabicEvidence(text),e=escapeUserText,md=DhikrMeanings.metadata;
  const link=(url,label)=>'<a class="publisher-link111" href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(label)+'</a>';
  let links='';
  if(r?.kind==='quran'){
    links=link('https://quranenc.com/en/browse/english_rwwad/'+r.sura+'/'+r.verses[0][0],'Source: QuranEnc.com · '+r.sura+':'+r.verses[0][0]+(r.verses.length>1?'–'+r.verses[r.verses.length-1][0]:''));
  }else if(r?.kind==='hadith'){
    links=link(r.link,'Source: HadeethEnc.com · '+r.id+(hadithTakhrij122[r.id]?' · '+DhikrLocale.locale('تخريج المصدر: ','Source references: ','Bronverwijzingen: ')+hadithTakhrij122[r.id]:''));
  }else if(r?.kind==='hisn'){
    links=r.entries.map(entry=>{const target=hisnPage122(entry);return target?link(target.url,hisnPageLabel122(entry,target)):''}).join(' ')+(r.entries.length?' ':'')+link(md.hisn.ar.page,'حصن المسلم · Source: IslamHouse.com · '+r.entries.join('، '));
  }else if(r?.kind==='bookdoc'){
    const b=md.virtueBooks[r.book],page=r.book==='riyad'?riyadPages122[r.entry]:null;links=(page?link(riyadPdf122+'#page='+page,b.name+' '+r.entry+' · PDF '+page+(r.entry===1473?' · مسلم 2725':''))+' ':'')+link(b.page,b.name+' · Source: IslamHouse.com · '+r.entry);
  }else if(r?.kind==='bookpdf'){
    const b=md.arabicBooks[r.book];links=link(b.download+'#page='+r.pages[0],b.name+' · PDF '+r.pages.join('–'))+' '+link(b.page,'Source: IslamHouse.com');
  }
  if(r?.proof)links+=' '+link('https://hadeethenc.com/ar/browse/hadith/'+r.proof,'Source: HadeethEnc.com · '+r.proof);
  const scoped=r?.quoteScope==='excerpt'?DhikrLocale.locale('مقتطف من دعاء أطول','Excerpt from a longer supplication','Fragment van een langere smeekbede'):r?.relation==='footnote'?DhikrLocale.locale('صيغة المساء وفق الحاشية','Evening wording per footnote','Avondtekst volgens voetnoot'):r?.relation==='selection'?DhikrLocale.locale('لفظ مختار من الرواية','Selected wording from narration','Gekozen formulering uit de overlevering'):r?.relation==='dialogue'?DhikrLocale.locale('قولان متتابعان في المصدر','Two successive phrases in the source','Twee opeenvolgende uitspraken in de bron'):'';
  if(r?.kind==='quran'){
    const first=r.verses[0][0],last=r.verses[r.verses.length-1][0];
    ref='q'+r.sura+':'+first+(last===first?'':'-'+last);
  }
  const direct=r?.sourceAligned?'':[...new Set(ref.split(' ').filter(Boolean))].map(sourceLink175).join(' ');
  if(!links&&!direct)return '';
  const L=DhikrLocale.locale;
  const title=r?.relation==='related'?L('مرجع بلفظ مختلف','Related wording','Andere formulering'):L('الدليل','Evidence','Onderbouwing');
  const quote=r?.kind==='hadith'||r?.kind==='bookdoc'?r.text:r?.kind==='hisn'?r.text.join(' '):'';
  const context=quote&&quote.length<1500&&nz(quote)!==nz(text)?'<p class="proof124" dir="rtl" lang="ar">'+e(quote)+'</p>':'';
  return '<details class="evidence124" data-no-translate'+(S.showVirtues?'':' hidden')+'><summary>'+e(title)+'</summary>'+context+'<aside class="publisher111" data-relation="'+e(r?.relation||'')+'" data-no-translate>'+
  (r?.relation==='related'?'<span class="source-related-dot112" role="img" aria-label="'+e(DhikrLocale.locale('مرجع بلفظ مختلف','Different source wording'))+'"></span>':'')+links+(scoped?' <small class="source-scope114">'+e(scoped)+'</small>':'')+direct+'</aside></details>';
}

// Meanings are independent of the benefits/source setting and never replace the Arabic.
function meaningsVisible(){return S.meanings==='on'||(S.meanings!=='off'&&DhikrLocale.lang!=='ar')}
function meaningLanguage109(){return S.meaningLanguage109==='nl'||S.meaningLanguage109==='en'?S.meaningLanguage109:DhikrLocale.lang==='nl'?'nl':'en'}
function meaningMarkup(text,ref=''){
  const publisher=publisherMarkup111(text,ref);
  if(!meaningsVisible())return publisher;
  const lang=meaningLanguage109(), nl=lang==='nl', r=DhikrMeanings.record(text,lang), md=DhikrMeanings.metadata, e=escapeUserText;
  const link=(url,label)=>'<a href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(label)+'</a>';
  const para=(s)=>'<p class="published-text109">'+e(s)+'</p>';
  const arpara=s=>'<p class="official-ar109" lang="ar" dir="rtl">'+e(s)+'</p>';
  const details=(title,body)=>'<details><summary>'+e(title)+'</summary>'+body+'</details>';
  let title='',body='',credit='';
  if(!r){
    const ar=DhikrMeanings.arabicReference(text);
    const msg=nl?'Nog geen gecontroleerde, overeenkomende gepubliceerde vertaling beschikbaar.':'A matching published translation has not yet been verified.';
    return publisher+'<div class="dhikr-meaning meaning-unavailable109" lang="'+lang+'" dir="ltr" data-no-translate><p>'+msg+'</p>'+(ar?details(nl?'Arabische bron':'Arabic source',arpara(ar.arabic)+arpara(ar.grade+' · '+ar.ref)+(ar.variant?'<small>'+(nl?'Een andere overgeleverde formulering.':'A related narration with different wording.')+'</small>':'')+'<div class="official-credit109">'+link(ar.link,'Source: HadeethEnc.com')+'</div>'):'')+'</div>';
  }
  if(r.kind==='quran'){
    title=r.full?(nl?'Gepubliceerde vertaling van de Koran':'Published translation of the Quran'):(nl?'Volledig bronvers — de aanroeping hierboven is een gedeelte daarvan':'Full source verse — the supplication above is an excerpt');
    body=r.verses.map(v=>'<div class="official-verse109"><small>'+r.sura+':'+v[0]+'</small>'+(!r.full?arpara(v[1]):details(nl?'Arabische brontekst':'Arabic source text',arpara(v[1])))+para(v[2])+(v[3]?details(nl?'Voetnoten':'Footnotes',para(v[3])):'')+'</div>').join('');
    const meta=md.quran[lang];
    credit=link(meta.page,meta.name)+' · '+e(meta.version)+' · Source: QuranEnc.com';
  } else if(r.kind==='hisn'){
    const different=r.relation==='variant'||r.relation==='context';
    title=different?(nl?'Verwante gepubliceerde passage — andere formulering of uitgebreidere tekst':'Related published passage — different wording or fuller context'):(nl?'Gepubliceerde vertaling':'Published translation');
    body=para(r.text)+(different?'<small>'+(nl?'Deze tekst is niet de letterlijke vertaling van de bovenstaande kaart.':'This is not a verbatim translation of the card above.')+'</small>':'');
    const meta=md.hisn[lang];
    credit=link(meta.page,meta.name)+' · Source: IslamHouse.com · '+link(meta.download+'#page='+r.pages[0],(nl?'PDF-pagina ':'PDF page ')+r.pages[0])+ ' · '+link(md.hisn.ar.page,nl?'Arabische uitgave':'Arabic edition');
  } else {
    title=r.variant?(nl?'Verwante hadith met een andere formulering — geen letterlijke vertaling':'Related hadith with different wording — not a verbatim translation'):r.direct?(nl?'Gepubliceerde vertaling (hadithtitel)':'Published translation (hadith title)'):(nl?'Volledige verwante hadith — geen afzonderlijke vertaling van deze dhikr':'Related complete hadith — not a standalone translation of this dhikr');
    body=(r.direct?para(r.title):'')+details(nl?'Lees de volledige hadith':'Read the full hadith',arpara(r.arabic)+para(r.text)+'<p class="source-grade109">'+e(r.grade)+' '+e(r.ref)+'</p>')+
    '<small>'+(nl?'De beoordeling geldt voor de overlevering, niet automatisch voor een specifiek aantal of tijdstip.':'The grade applies to the narration, not automatically to a particular count or occasion.')+'</small>';
    credit=link(r.link,'Source: HadeethEnc.com');
  }
  return publisher+'<div class="dhikr-meaning" lang="'+lang+'" dir="ltr" data-no-translate><strong>'+e(title)+'</strong>'+body+'<div class="official-credit109">'+credit+'</div></div>';
}

function virtueLine(id){
  if(!S.showVirtues||id==='thanks'||id==='food')return '';
  const r=DhikrMeanings.virtue(id);if(!r)return '';
  const e=escapeUserText,L=DhikrLocale.locale;
  const captions={
    fourSingle:['من الكلمات الأربع','One of the four phrases','Een van de vier uitspraken'],
    safety:['ثلاثًا صباحًا وثلاثًا مساءً','Three times each morning and evening','Driemaal in de ochtend en driemaal in de avond'],
    morning:['مائة صباحًا ومائة مساءً','100 each morning and evening','100 in de ochtend en 100 in de avond'],
    witness:['من حديث التشهّد في الصلاة','From the hadith on tashahhud in prayer','Uit de hadith over de tashahhud in het gebed'],
    kursiSleep:['عند النوم','At bedtime','Voor het slapen'],
    evening:['عند المساء · رياض الصالحين ١٤٥٢','In the evening · Riyad as-Salihin 1452','In de avond · Riyad as-Salihin 1452'],
    treasure:['فضل الحوقلة','Virtue of the hawqala','Verdienste van de hawqala']
  };
  const title=captions[id]?L(...captions[id]):id==='kursi'?L('فضل عام للآية','General virtue of the verse','Algemene verdienste van het vers'):r.general?L('فضل عام','General virtue','Algemene verdienste'):L('فضل الذكر','Virtue of this dhikr','Verdienste van deze dhikr');
  const credit=r.kind==='hadith'?'Source: HadeethEnc.com · '+r.id:(r.kind==='hisn'?'حصن المسلم':DhikrMeanings.metadata.virtueBooks[r.book].name)+' · Source: IslamHouse.com · '+r.entry;
  const label=L('فتح مصدر الفضل','Open the source for this virtue','Bron van deze verdienste openen')+' — '+credit;
  return '<div class="virtue174" data-no-translate><div class="virtue-heading118"><strong>'+e(title)+'</strong>'+
    '<a class="virtue-source112" href="'+e(r.kind==='hisn'?(hisnPage122(r.entry)?.url||r.link):r.book==='riyad'&&riyadPages122[r.entry]?riyadPdf122+'#page='+riyadPages122[r.entry]:r.link)+'" title="'+e(label)+'" aria-label="'+e(label)+'" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">↗</span></a></div>'+
    '<p class="published-virtue112" lang="ar" dir="rtl">'+e(r.text)+'</p>'+
    (id==='four'?'<p class="published-virtue112" lang="ar" dir="rtl">'+e(DhikrMeanings.virtue('sunrise').text)+'</p>':'')+
    (r.context?'<p class="published-virtue112" lang="ar" dir="rtl">'+e(r.context)+'</p>':'')+'</div>';
}
function groupEvidence124(){
  if(!S.showVirtues)return;
  const L=DhikrLocale.locale;
  for(const box of document.querySelectorAll('.evidence124:not([data-ready])')){
    box.dataset.ready='1';
    const card=box.parentElement, virtue=card.querySelector(':scope > .virtue174');
    const links=box.querySelector('.publisher111');
    if(/^o1-[789]$/.test(card.dataset.k||'')){
      const quote=document.createElement('p');
      quote.className='proof124';quote.dir='rtl';quote.lang='ar';quote.textContent="عن عقبة بن عامر قال: أمرني رسول الله صلى الله عليه وسلم أن أقرأ بالمعوِّذات دبر كل صلاة.";
      links.before(quote);
      for(const id of ['65103','6082']){
        const a=document.createElement('a');
        a.href='https://hadeethenc.com/ar/browse/hadith/'+id;a.target='_blank';a.rel='noopener noreferrer';
        a.textContent=(id==='65103'?L('بعد الصلاة','After prayer','Na het gebed'):L('الصباح والمساء','Morning and evening','Ochtend en avond'))+' · HadeethEnc '+id;
        links.append(a);
      }
    }
    if(!virtue)continue;
    const heading=virtue.querySelector('.virtue-heading118'), a=heading.querySelector('a');
    a.textContent=a.getAttribute('aria-label').split(' — ').pop();
    for(const existing of links.querySelectorAll('a')){
      if(existing.href===a.href){
        if(existing.classList.contains('publisher-link111')){
          existing.classList.add('virtue-source112');
          existing.setAttribute('aria-label',a.getAttribute('aria-label'));
          existing.title=a.title;
          a.remove();
        }
      }
    }
    if(a.parentElement)links.prepend(a);
    box.querySelector('summary').replaceChildren(heading);
    if(box.querySelector('.proof124')?.textContent.includes(virtue.querySelector('p').textContent))box.querySelector('.proof124').remove();
    virtue.prepend(box);
  }
}
function cardRef112(r){
 const [group,i]=r.k.slice(1).split('-');
 const ref=r.k[0]==='o'?categoryRefs[group]?.[i]:periodRefs[group];
 return (ref||'')+(r.k[0]==='o'&&r.x.f==='تفويض الأمر'?' m2710a':'');
}
function cardInfo175(r){return virtueLine(cardVirtue(r))}
function savedRef112(item){
 for(const period of ['m','e']){
   const i=C.findIndex(x=>x.only!=='legacy-hidden'&&(x[period]||x.t)===item.t);
   if(i>=0)return periodRefs[i]||'';
 }
 for(const [g,group] of G.entries()){
   const i=group.i.findIndex(x=>x.t===item.t);
   if(i>=0)return categoryRefs[g]?.[i]||'';
 }
 return '';
}

function cardVirtue({x,k}){
  if(!S.showVirtues)return '';
  const n=x.n, f=x.f||'', period=k[0];
  const t=nz(x.t||'').replace(/[^ء-ي]/g,'');
  const starts=s=>t.startsWith(nz(s).replace(/[^ء-ي]/g,''));
  if(period==='m'||period==='e'){
    if(n===10&&f==='التهليل')return 'tenPeriod';
    if(f==='آية الكرسي')return 'kursi';
    if(n===3&&['سورة الإخلاص','سورة الفلق','سورة الناس'].includes(f))return 'surahs';
    if(n===1&&f==='سيد الاستغفار')return 'sayyid';
    if(n===3&&starts('بسم الله الذي لا يضر'))return 'safety';
    if(period==='m'&&n===3&&starts('سبحان الله وبحمده عدد خلقه'))return 'weight';
    if(period==='e'&&n===3&&starts('أعوذ بكلمات الله التامات'))return 'eveningThree';
    if(n===100&&t==='سبحاناللهوبحمده')return 'morning';
    if(f==='الصلاة على النبي ﷺ'||f==='الصلاة الإبراهيمية')return 'salat';
    if(f==='دعاء ذي النون')return 'yunus';
    return '';
  }
  if(period!=='o')return '';
  if(f==='بعد الطعام'&&DhikrMeanings.arabicEvidence(x.t)?.id==='5431')return 'meal';
  if(f==='قبل الجماع'&&starts('بسم الله اللهم جنبنا الشيطان'))return 'family';
  
  const section=G[Number(k.slice(1).split('-')[0])]?.g;
  if(section==='بعد السلام من الصلاة'){
    if(f.startsWith('آية الكرسي'))return 'kursi';
    if((n===33&&['سبحانالله','الحمدلله','اللهاكبر'].includes(t))||(n===1&&f==='تمام المائة'))return 'prayer';
  }
  if(section==='مختارات من أذكار النوم'){
    if(f==='آية الكرسي')return 'kursiSleep';
    if(f==='خواتيم سورة البقرة')return 'last';
    if(f==='تفويض الأمر')return 'trust';
    if((n===33&&['سبحانالله','الحمدلله'].includes(t))||(n===34&&t==='اللهاكبر'))return 'sleep';
  }
  if(f==='للمريض'&&n===7&&starts('أسأل الله العظيم رب العرش'))return 'visit';
  return new Map([['بعد الوضوء','wudu'],['بعد الأذان','adhan'],['بعد الرفع من الركوع','praise'],['التشهد','witness'],['الصلاة الإبراهيمية','salat'],['دعاء ذي النون','yunus'],['عند المصيبة','loss'],['عند الغضب','anger'],['كلمتان خفيفتان على اللسان','pair'],['الكلمات الأربع','four'],['كنز من كنوز الجنة','treasure']]).get(f);
}
const ZL=['سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','لا حول ولا قوة إلا بالله','اللهم صلِّ وسلِّم على نبينا محمد','سبحان الله وبحمده، سبحان الله العظيم','سبحان الله والحمد لله ولا إله إلا الله والله أكبر ولا حول ولا قوة إلا بالله',
  'سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير','أستغفر الله وأتوب إليه','سبحان الله وبحمده'];
const zModes=['عدّاد مفتوح','بعد الصلاة المكتوبة','في اليوم'];
const zMode=i=>i<8?0:i<11?1:2;
const zVirtues=['fourSingle','hamd','fourSingle','fourSingle','treasure','salat','pair','','prayer','prayer','prayer','tahlil','','daily'];
const zDay=()=>new Date().toDateString();
const TZ={i:0,n:0,l:ZL[0],counts:Array(ZL.length).fill(0),day:zDay()};
function setTasbih(i){
  TZ.i=i;TZ.l=ZL[i];TZ.n=TZ.counts[i];
}
function checkTasbihDay(){
  if(TZ.day===zDay())return;
  TZ.day=zDay();TZ.counts.fill(0,11);setTasbih(TZ.i);
}
function zv(){
  TZ.counts[TZ.i]=TZ.n;
  try{DhikrStore.setItem('adhkar-tz',JSON.stringify(TZ))}catch(_){}
}
try{
  const prev=JSON.parse(DhikrStore.getItem('adhkar-tz')||'{}');
  const valid=n=>Number.isSafeInteger(n)&&n>=0;
  if(Array.isArray(prev.counts)&&valid(prev.i)&&prev.i<ZL.length){
    TZ.counts=ZL.map((_,i)=>valid(prev.counts[i])?prev.counts[i]:0);
    TZ.day=prev.day;setTasbih(prev.i);checkTasbihDay();
  }else if(prev.l){
    const i=ZL.indexOf(prev.l);
    if(i>=0&&i<8){
      TZ.counts[i]=valid(prev.n)?prev.n:0;
      setTasbih(i);
    }
    TZ.legacy={l:prev.l,n:prev.n,k:prev.k};
  }
}catch(_){}
const tasbihNumber104=new Intl.NumberFormat(DhikrLocale.locale('ar-EG','en'));
function updateTasbih103(button=document.getElementById('bg')){
  if(!button)return;
  const limit=[0,33,100][zMode(TZ.i)],finished=!!limit&&TZ.n>=limit;
  const count=button.querySelector('b'),status=button.querySelector('small');
  const number=tasbihNumber104.format(TZ.n);
  if(count.textContent!==number)count.textContent=number;
  // The secondary label only changes at completion or when a new dhikr is selected.
  const label=limit?DhikrLocale.locale('من '+tasbihNumber104.format(limit)+(finished?' · اكتمل':''),'of '+limit+(finished?' · Complete':'')):DhikrLocale.t('بلا حد');
  if(status.textContent!==label)status.textContent=label;
  const progress=limit?Math.min(100,TZ.n/limit*100)+'%':'0%';
  if(button.style.getPropertyValue('--p')!==progress)button.style.setProperty('--p',progress);
  // An open counter has no target: this angle is decorative motion only.
  if(!limit){
    const spin=(TZ.n*18)+'deg';
    if(button.style.getPropertyValue('--spin105')!==spin)button.style.setProperty('--spin105',spin);
  }
  if(button.classList.contains('z-complete103')!==finished)button.classList.toggle('z-complete103',finished);
}
function countTasbih104(button){
  checkTasbihDay();
  const limit=[0,33,100][zMode(TZ.i)];
  if(limit&&TZ.n>=limit)return;
  TZ.n++;
  // Update the same number immediately; keep the picker, layout and focus untouched.
  updateTasbih103(button);
  bump('t');zv();
  try{if(S.vib&&navigator.vibrate)navigator.vibrate(TZ.n===limit?45:8)}catch(_){}
}
function viewT(){
  clr();checkTasbihDay();
  const mode=zMode(TZ.i);
  const choices=zModes.map((label,m)=>`<details class="zgroup" ${mode===m?'open':''}><summary>${label}${m===1?' · ٣٣ لكل ذكر':m===2?' · ١٠٠ لكل ذكر':''}</summary><div class="chs">${ZL.map((word,i)=>zMode(i)===m?`<button class="ch ${i===TZ.i?'on':''}" aria-pressed="${i===TZ.i}" data-z="l:${i}">${DhikrMeanings.published(word)}</button>`:'').join('')}</div></details>`).join('');
  document.getElementById('ls').innerHTML=`<div class="tz z-simple103">
    <details class="g z-picker103"><summary>اختيار الذكر <span aria-hidden="true">⌄</span></summary>${choices}</details>
    <div class="z-current103"><strong>${zModes[mode]}</strong><div class="t">${DhikrMeanings.published(TZ.l)}</div></div>
    <button class="big" id="bg" type="button" style="--p:0%;--spin105:0deg" data-counter-mode="${mode===0?'open':'fixed'}" data-counter-live="true" data-no-translate aria-label="${DhikrLocale.locale('عداد المسبحة','Tasbih counter')}"><b aria-live="polite" aria-atomic="true"></b><small></small></button>
    <div class="chs z-actions103"><button class="ch" data-z="r:0">تصفير</button>${mode===1?'<button class="ch" data-z="next:0">صلاة جديدة</button>':''}</div>
    ${meaningMarkup(TZ.l,TZ.i===12?'enc4809':TZ.i===7?'m2137a':'')}
    ${mode===1?'<p class="nt2">بعد التسبيح والتحميد والتكبير، أتمّ المئة مرة واحدة بقول «'+DhikrMeanings.published(ZL[11])+'».</p>':''}
    ${virtueLine(zVirtues[TZ.i])}
  </div>`;
  const counter=document.getElementById('bg');
  updateTasbih103(counter);
  // A native click works for touch, mouse and keyboard without synthetic pointer events.
  counter.addEventListener('click',event=>{event.stopPropagation();countTasbih104(counter)});
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-z]');if(!b)return;
  checkTasbihDay();
  const [k,v]=b.dataset.z.split(':');
  if(k==='l'&&Number(v)!==TZ.i){
    if(!Number.isInteger(+v)||+v<0||+v>=ZL.length)return;

    setTasbih(Number(v));
  }
  if(k==='next'){
    modal('<div class="g confirm-modal171" role="dialog" aria-modal="true"><h2>بدء صلاة جديدة؟</h2><p>ستُصفّر العدّادات الثلاثة بعد الصلاة فقط.</p><div class="chs"><button class="ch on" data-tasbih-reset171="prayer">تأكيد</button><button class="ch" data-act="cls">إلغاء</button></div></div>');return;
  }
if(k==='r'){
  if(TZ.n>0){
    modal('<div class="g confirm-modal171" role="dialog" aria-modal="true" aria-label="تصفير المسبحة"><h2>تصفير العداد؟</h2><p>ستفقد عدد الدورة الحالية إذا أكّدت.</p><div class="chs"><button class="ch on" type="button" data-tasbih-reset171="1">تصفير</button><button class="ch" type="button" data-act="cls">إلغاء</button></div></div>');
    return;
  }TZ.n=0;
}zv();viewT()});
let tab='h';
let st={d:"",c:{}};
const today=()=>new Date().toDateString();
try{const r=JSON.parse(DhikrStore.getItem("adhkar-v1")||"null");if(r&&r.d===today())st=r}catch(e){}
if(!st.d)st.d=today();
const save=()=>{try{DhikrStore.setItem("adhkar-v1",JSON.stringify(st))}catch(e){}};
function entries(){
 if(tab==="o"){let o=[];G.forEach((g,gi)=>{o.push({h:g.g});g.i.forEach((x,i)=>o.push({x,k:"o"+gi+"-"+i}))});return o}
 return C.map((x,i)=>({x,k:tab+i})).filter(r=>!r.x.only||r.x.only===tab);
}
function render(){
 document.getElementById("nv").innerHTML=TABS.map(t=>`<button class="${t[0]===tab?"on":""}" data-t="${t[0]}">${t[1]}</button>`).join("");
 if(tab==='s')return viewS();if(tab==='t')return viewT();const es=entries();let done=0,tot=0,h="";
 es.forEach(r=>{
  if(r.h){h+=`<h2>${r.h}</h2>`;return}
  const x=r.x,c=Math.min(st.c[r.k]||0,x.n),d=c>=x.n;tot++;if(d)done++;
  h+=`<div class="c ${d?"done":""}" data-k="${r.k}" data-n="${x.n}"><div class="f">${x.f||""}</div><p class="t">${DhikrMeanings.published(x[r.k[0]]||x[tab]||x.t)}</p>${meaningMarkup(x[r.k[0]]||x[tab]||x.t,cardRef112(r))}${cardInfo175(r)}${x.note?`<p class="dhikr-source-note">${escapeUserText(x.note)}</p>`:""}<div class="r"><span class="s"><button class='ic' data-sh='${r.k}'>مشاركة</button><button class='ic' data-cp='${r.k}'>نسخ</button></span><span class="b">${d?"✓ ":""}${ar(c)}/${ar(x.n)}</span></div><div class="bar"><i style="width:${c/x.n*100}%"></i></div></div>`;
 });
 if(tab==='m'||tab==='e')h+=`<p class="nt">${ST[tab]}</p>`;
 document.getElementById("ls").innerHTML=h;
 document.getElementById("pb").style.width=(tot?done/tot*100:0)+"%";
 document.getElementById("pt").textContent=ar(done)+" من "+ar(tot);
}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-t]");if(b){clearQuery175();tab=b.dataset.t;if(tab==='o')OC=null;pushAppRoute17();render();scrollTo(0,0);return}
 if(e.target.id==="rs"){if(!confirm(DhikrLocale.t("هل تريد إعادة عدادات هذا القسم إلى الصفر؟")))return;entries().forEach(r=>{if(r.k)delete st.c[r.k]});save();render();return}
 const c=e.target.closest(".c");if(!c||e.target.closest("a,.dhikr-meaning,.evidence124,.publisher111,[data-sh],[data-cp],button:not(.dhikr-count-action),[data-act],[data-go]"))return;
 const k=c.dataset.k,n=+c.dataset.n,v=st.c[k]||0;
 if(v<n){st.c[k]=v+1;save();bump('c');try{S.vib&&navigator.vibrate&&navigator.vibrate(v+1>=n?40:12)}catch(_){}
  const value=v+1,done=value>=n;c.classList.toggle('done',done);const count=c.querySelector('.b');if(count)count.textContent=(done?'✓ ':'')+ar(value)+'/'+ar(n);const bar=c.querySelector('.bar i');if(bar)bar.style.width=(value/n*100)+'%';const cards=[...document.querySelectorAll('#ls .c')],progressCards=cards;const finished=progressCards.filter(card=>card.classList.contains('done')).length;const pb=document.getElementById('pb'),pt=document.getElementById('pt');if(pb)pb.style.width=(progressCards.length?finished/progressCards.length*100:0)+'%';if(pt)pt.textContent=ar(finished)+' من '+ar(progressCards.length);if(done){c.classList.add('dhikr-celebrate');setTimeout(()=>c.classList.remove('dhikr-celebrate'),600)}if((tab==='m'||tab==='e')&&goalRequiredEntries(tab).length>0&&goalRequiredEntries(tab).every(r=>(st.c[r.k]||0)>=r.x.n)){mark(tab);if(!document.querySelector('#ls .fin'))document.getElementById('ls').insertAdjacentHTML('beforeend',"<div class='fin'>أحسنت، أتممت أذكارك<br>تقبّل الله منك</div>")}}
});
// Local Umm al-Qura calendar data (ICU, years 1400–1500 AH inclusive).
// One digit per month: 0 = 29 days, 1 = 30 days. The table is independent of browser Intl/era labels.
// Gregorian day 3611 = 1979-11-21 (1 Muharram 1400); day 39402 = 2077-11-17 (1 Muharram 1501).
const hijriLengths123=
  '101001010101110100100101111010010010111011001001011011010100101011101001100101101011010010101011101010010011110101001001'+
  '110110100100110110110010101010111001010010111010101001011011010100101011101010010101101100101010101101010101010101011100'+
  '010010111101001000111101100100011101101010010101101101001010101101011010010101101101001010110110100100111011010010011011'+
  '011001010101011010101001011101010100101101101010010101101100101010101101010101010101101100101001101110010010101110101001'+
  '010111010100101011011010010101011010101010101011010110010101011101001001011101100100101110101010010110110101001010110110'+
  '101001010110111001001101101100100101101101010010101101101010010110101101001010101110100100101111010010010111011001001011'+
  '011010100101011010101100101011010110010101011101010010011101101001001101110100010110110110010101010110101010010110110101'+
  '001011011010100101011011010010101101010110010101011011001010011011100100101011101010010011110101001010110110100101010110'+
  '101010101010101101010100101111010010010111011001001011101010100101101101010010101101101010010101101101001010101110100101'+
  '010110110010100110110101010011010110101010010111010101000111011010010011011101001001101101010101010101101010101001101011'+
  '010100101011';
const hijriStart123=3611,hijriFirstYear123=1400,hijriMs123=86400000;
const hijriStarts123=[hijriStart123];for(const len of hijriLengths123)hijriStarts123.push(hijriStarts123[hijriStarts123.length-1]+29+Number(len));
const hijriEnd123=hijriStarts123[hijriStarts123.length-1];
const hijriCivilEpoch123=Date.UTC(622,6,19)/hijriMs123;
function hijriCivilMonth123(year,month){return hijriCivilEpoch123+354*(year-1)+Math.floor((3+11*year)/30)+Math.ceil(29.5*(month-1))}
const hijriBeforeShift123=hijriStart123-hijriCivilMonth123(1400,1),hijriAfterShift123=hijriEnd123-hijriCivilMonth123(1501,1);
function hijriMonthStart123(year,month){
  const i=(year-hijriFirstYear123)*12+month-1;
  if(i>=0&&i<hijriStarts123.length)return hijriStarts123[i];
  return hijriCivilMonth123(year,month)+(i<0?hijriBeforeShift123:hijriAfterShift123);
}
function hijriOrdinal123(date){return Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/hijriMs123)}
function hijriDateFromOrdinal123(day){const utc=new Date(day*hijriMs123);return new Date(utc.getUTCFullYear(),utc.getUTCMonth(),utc.getUTCDate(),12)}
function hijriPartsFor(d){
  const day=hijriOrdinal123(d);
  if(!Number.isFinite(day))throw Error('Invalid calendar date');
  if(day>=hijriStart123&&day<hijriEnd123){
    let lo=0,hi=hijriLengths123.length;
    while(lo+1<hi){const mid=Math.floor((lo+hi)/2);if(hijriStarts123[mid]<=day)lo=mid;else hi=mid}
    return {year:hijriFirstYear123+Math.floor(lo/12),month:lo%12+1,day:day-hijriStarts123[lo]+1,calendar:'islamic-umalqura'};
  }
  // Continuous calculated calendar outside the local table's supported dates.
  const shift=day<hijriStart123?hijriBeforeShift123:hijriAfterShift123;
  const elapsed=day-shift-hijriCivilEpoch123;
  const year=Math.floor((30*elapsed+10646)/10631);
  let month=1;while(month<12&&hijriCivilMonth123(year,month+1)+shift<=day)month++;
  return {year,month,day:day-hijriCivilMonth123(year,month)-shift+1,calendar:'islamic-civil'};
}
const hijriNames122={ar:['محرّم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوّال','ذو القعدة','ذو الحجة'],en:['Muharram','Safar','Rabi al-Awwal','Rabi al-Thani','Jumada al-Ula','Jumada al-Thani','Rajab','Shaban','Ramadan','Shawwal','Dhu al-Qidah','Dhu al-Hijjah']};
const gregorianNames123={ar:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],en:['January','February','March','April','May','June','July','August','September','October','November','December'],nl:['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december']};
const calendarWeekdays123={ar:['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],nl:['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag']};
function hijriNumber122(n){return DhikrLocale.lang==='ar'?String(n).replace(/[0-9]/g,x=>'٠١٢٣٤٥٦٧٨٩'[Number(x)]):String(n)}
function hijriName122(p){return hijriNames122[DhikrLocale.lang==='ar'?'ar':'en'][p.month-1]}
function hijriTitle122(p){return hijriName122(p)+' '+hijriNumber122(p.year)+DhikrLocale.locale(' هـ',' AH',' AH')}
function hijriDateLabel123(date){const p=hijriPartsFor(date);return hijriNumber122(p.day)+' '+hijriTitle122(p)}
function gregorianDateLabel123(date){
  const lang=DhikrLocale.lang,weekday=calendarWeekdays123[lang][date.getDay()],month=gregorianNames123[lang][date.getMonth()],day=hijriNumber122(date.getDate()),year=hijriNumber122(date.getFullYear());
  return lang==='en'?weekday+', '+month+' '+day+', '+year:weekday+(lang==='ar'?'، ':' ')+day+' '+month+' '+year;
}
function updateHijriHeader123(){
  const header=document.getElementById('dt');if(!header)return;
  const date=new Date();header.setAttribute('data-no-translate','');
  header.textContent=calendarWeekdays123[DhikrLocale.lang][date.getDay()]+DhikrLocale.locale('، ',', ',', ')+hijriDateLabel123(date);
}
updateHijriHeader123();

const RU=[[8,0,1],[10,1,1],[10,2,1],[11,0,10],[11,1,10],[11,2,3],[9,0,1],[15,0,10],[6,4,1]];C.push(...RU.map(([a,b,n])=>({...G[a].i[b],n})));C.push({f:'العفو والعافية والحفظ',n:1,t:'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي، وَعَنْ يَمِينِي وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي'},{f:'شكر النعمة',n:1,m:'اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ',e:'اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ'},{f:'التهليل',n:10,t:'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ'},{f:'الصلاة على النبي ﷺ',n:10,t:'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ'});
function validReminderTime122(value,fallback){return typeof value==='string'&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)?value:fallback}
const reminderDefaults122={t1:'06:00',t2:'17:00',t3:'20:00'};
Object.assign(SD,reminderDefaults122,{rm:false});S={...SD,...S};
for(const key of Object.keys(reminderDefaults122))S[key]=validReminderTime122(S[key],reminderDefaults122[key]);
const DK='adhkar-days';let DY=[];try{DY=JSON.parse(DhikrStore.getItem(DK)||'[]')}catch(e){}function goalDays(){return DY}function goalRequiredEntries(period){return C.map((x,i)=>({x,k:period+i})).filter(r=>(!r.x.only||r.x.only===period))}const fd=x=>[x.getFullYear(),String(x.getMonth()+1).padStart(2,'0'),String(x.getDate()).padStart(2,'0')].join('-');function recordDailyOpen(){const day=fd(new Date());if(!DY.includes(day)){DY=[...new Set([...DY,day])].sort().slice(-400);try{DhikrStore.setItem(DK,JSON.stringify(DY))}catch(_){}}}function streak(){const s=new Set(goalDays());let n=0,d=new Date();if(!s.has(fd(d)))d.setDate(d.getDate()-1);while(s.has(fd(d))){n++;d.setDate(d.getDate()-1)}return n}
const skE=document.createElement('div');skE.className='d';skE.id='sk';document.getElementById('gr').after(skE);
const _r=render;render=function(){_r();if(tab==='m'||tab==='e'){const es=goalRequiredEntries(tab);const complete=es.length>0&&es.every(r=>(st.c[r.k]||0)>=r.x.n);if(complete){mark(tab);document.getElementById('ls').insertAdjacentHTML('afterbegin',`<div class='fin'>أحسنت، أتممت أذكارك<br>تقبّل الله منك</div>`)}}const n=streak();skE.textContent=n?'أيام الحماس: '+ar(n):'ابدأ أيام الحماس بفتح التطبيق اليوم'};
const _vS=viewS;viewS=function(){_vS();const L=document.getElementById('ls'),q=document.querySelector(`[data-s='src:t']`);if(q)q.remove();const hs=L.querySelectorAll('h2');hs[hs.length-1].textContent='عن التطبيق';document.querySelector('.nt2').innerHTML='ذكر ونور: أذكار الصباح والمساء والنوم والصلاة وغيرها، مع مسبحة وتنبيه يومي.<br>الإصدار ١.٠.٢٤';L.insertAdjacentHTML('afterbegin',`<h2>التنبيه اليومي</h2><div class='g'><div class='tg' data-s='rm:t'><span>تفعيل التنبيه</span><i class='${S.rm?'on':''}'></i></div><div class='row'>وقت أذكار الصباح</div><input type='time' id='t1' value='${escapeUserText(validReminderTime122(S.t1,'06:00'))}'><div class='row'>وقت أذكار المساء</div><input type='time' id='t2' value='${escapeUserText(validReminderTime122(S.t2,'17:00'))}'><p class='nt2'>${RMS||'تظهر التنبيهات عند فتح الموقع وقت التذكير فقط. لا توجد تنبيهات مجدولة في الخلفية بعد إغلاقه؛ ذلك يحتاج إلى خدمة إشعارات مستقلة غير مفعّلة هنا.'}</p></div>`)};
document.addEventListener('click',e=>{const b=e.target.closest(`[data-s='rm:t']`);if(!b)return;e.stopImmediatePropagation();if(S.rm){S.rm=false;RMS='';sv();render();return}if(typeof Notification==='undefined'){RMS='متصفحك لا يدعم الإشعارات.';render();return}Notification.requestPermission().then(p=>{S.rm=p==='granted';RMS=S.rm?'تم منح إذن الإشعارات. ستصل في وقتها عندما يكون الموقع مفتوحًا؛ لا توجد إشعارات خلفية وهو مغلق.':'لم يتم السماح بالإشعارات. يمكنك تفعيلها من إعدادات الموقع في المتصفح ثم المحاولة مجددًا.';sv();render()}).catch(()=>{RMS='تعذّر طلب الإذن.';render()})},true);document.addEventListener('change',e=>{if(e.target.id==='t1'||e.target.id==='t2'){S[e.target.id]=validReminderTime122(e.target.value,reminderDefaults122[e.target.id]);sv()}});
function toast(t,tb){document.querySelectorAll('.toast').forEach(x=>x.remove());const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.setAttribute('aria-live','polite');d.textContent=t;d.onclick=()=>{if(tb){tab=tb;render()}d.remove()};document.body.appendChild(d);setTimeout(()=>{if(d.isConnected)d.remove()},3500)}
async function checkDhikrReminders(){if(!S.rm||document.hidden||!('Notification' in window)||Notification.permission!=='granted')return;const d=new Date(),hm=d.getHours()*60+d.getMinutes();for(const [id,time,body] of [['m',S.t1,'حان وقت أذكار الصباح'],['e',S.t2,'حان وقت أذكار المساء'],['w',W.length?(validReminderTime122(S.t3,'20:00')):'','حان وقت وردك الخاص']]){if(!validReminderTime122(time,''))continue;const [h,m]=time.split(':').map(Number),delta=hm-h*60-m;if(delta<0||delta>2)continue;const key=fd(d)+'-'+id;let sent={};try{sent=JSON.parse(DhikrStore.getItem('adhkar-reminders')||'{}')}catch(_){}if(sent[id]===key)continue;if(await showDhikrNotification(body,'dhikr-'+key)){sent[id]=key;try{DhikrStore.setItem('adhkar-reminders',JSON.stringify(sent))}catch(_){}}}}
let reminderBusy=false;async function runReminders(){if(reminderBusy)return;reminderBusy=true;try{await checkDhikrReminders()}catch(_){/* Notifications may be disabled or temporarily unavailable. */}finally{reminderBusy=false}}setInterval(runReminders,60000);addEventListener('focus',runReminders);setTimeout(runReminders,0);document.addEventListener('visibilitychange',()=>{if(!document.hidden)runReminders()});
const mk=s=>({m:s,e:s.replace('morning','evening').replace(/day/g,'night')});const EN=['Allah! There is no god but He, the Ever-Living, the Self-Sustaining. Neither drowsiness nor sleep overtakes Him. To Him belongs whatever is in the heavens and whatever is on the earth. Who is there that can intercede with Him except by His permission? He knows what is before them and what is behind them, and they encompass nothing of His knowledge except what He wills. His Throne extends over the heavens and the earth, and preserving them does not weary Him. And He is the Most High, the Most Great. (Quran 2:255)','Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, nor is there anyone equal to Him. (Quran 112)','Say: I seek refuge in the Lord of daybreak, from the evil of what He has created, from the evil of darkness when it settles, from the evil of those who blow on knots, and from the evil of an envier when he envies. (Quran 113)','Say: I seek refuge in the Lord of mankind, the King of mankind, the God of mankind, from the evil of the sneaking whisperer, who whispers in the hearts of mankind, from among jinn and mankind. (Quran 114)',mk('We have reached the morning and the dominion belongs to Allah, and all praise is for Allah. There is no god but Allah alone, with no partner. His is the dominion and His is the praise, and He is over all things capable. My Lord, I ask You for the good of this day and the good of what follows it, and I seek refuge in You from the evil of this day and the evil of what follows it. My Lord, I seek refuge in You from laziness and the misery of old age. My Lord, I seek refuge in You from punishment in the Fire and punishment in the grave.'),{m:'O Allah, by You we reach the morning, and by You we reach the evening; by You we live and by You we die, and to You is the resurrection.',e:'O Allah, by You we reach the evening, and by You we reach the morning; by You we live and by You we die, and to You is the final return.'},'O Allah, You are my Lord; there is no god but You. You created me and I am Your servant, and I keep Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favor upon me, and I acknowledge my sin, so forgive me, for none forgives sins except You.','O Allah, Knower of the unseen and the witnessed, Originator of the heavens and the earth, Lord and Sovereign of everything: I bear witness that there is no god but You. I seek refuge in You from the evil of my own self, from the evil of Satan and his polytheism, and from bringing evil upon myself or dragging it to another Muslim.','Glory be to Allah and praise be to Him: as many as His creatures, as much as pleases Him, as heavy as His Throne, and as much as the ink of His words.','O Allah, I ask You for beneficial knowledge, good provision, and accepted deeds.','O Allah, grant me well-being in my body. O Allah, grant me well-being in my hearing. O Allah, grant me well-being in my sight. There is no god but You.','O Allah, I seek refuge in You from disbelief and poverty, and I seek refuge in You from the punishment of the grave. There is no god but You.','In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing.','I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad (peace be upon him) as my Prophet.','O Ever-Living, O Self-Sustaining, in Your mercy I seek relief. Set right all my affairs, and do not leave me to myself even for the blink of an eye.',mk('We have reached the morning upon the natural faith of Islam, the word of sincerity, the religion of our Prophet Muhammad (peace be upon him), and the creed of our father Abraham, upright and submitting to Allah, and he was not of the polytheists.'),'I seek refuge in the perfect words of Allah from the evil of what He has created.','Glory be to Allah and praise be to Him.','I seek forgiveness from Allah and repent to Him.','O Allah, I seek refuge in You from worry and grief, from weakness and laziness, from miserliness and cowardice, from being overwhelmed by debt and overpowered by men.','O Allah, I ask You for guidance, piety, chastity, and self-sufficiency.','O Allah, set right for me my religion, which is the safeguard of my affairs; set right for me my worldly life, in which is my livelihood; set right for me my Hereafter, to which is my return; make life an increase for me in every good, and make death a rest for me from every evil.','Glory be to Allah, praise be to Allah, there is no god but Allah, and Allah is the Greatest.','Glory be to Allah and praise be to Him; glory be to Allah, the Almighty.','I seek forgiveness from Allah the Almighty, there is no god but He, the Ever-Living, the Self-Sustaining, and I repent to Him.','Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire. (Quran 2:201)','There is no might and no power except with Allah.','O Allah, send prayers upon Muhammad and the family of Muhammad, as You sent prayers upon Abraham and the family of Abraham; You are Praiseworthy and Glorious. O Allah, bless Muhammad and the family of Muhammad, as You blessed Abraham and the family of Abraham; You are Praiseworthy and Glorious.','O Allah, I ask You for pardon and well-being in this world and the Hereafter. O Allah, I ask You for pardon and well-being in my religion, my worldly affairs, my family, and my wealth. O Allah, conceal my faults and calm my fears. O Allah, protect me from before me and behind me, from my right and my left, and from above me; and I seek refuge in Your greatness from being swallowed by the earth from beneath me.',mk('O Allah, whatever blessing has come to me this morning, or to any of Your creation, is from You alone, with no partner. All praise and thanks are Yours.'),'There is no god but Allah alone, with no partner. His is the dominion and His is the praise, and He is over all things capable.','O Allah, send prayers and peace upon our Prophet Muhammad.'];C.forEach((x,i)=>{x.en=EN[i]});
const _vS2=viewS;viewS=function(){_vS2();const t=document.querySelector(`[data-s='vib:t']`);if(t)t.insertAdjacentHTML('afterend',`<div class='tg' data-s='en:t'><span>الترجمة الإنجليزية (English)</span><i class='${S.en?'on':''}'></i></div>`)};
const _r2=render;render=function(){_r2();if(tab==='m'||tab==='e')hero()};

function hero(){const m=tab==='m',sp=c=>[[40,50,5],[285,40,6],[60,160,4],[270,150,5],[250,92,3],[78,96,3]].map(([x,y,r])=>`<path d='M0 ${-r*2}L${r*.5} ${-r*.5} ${r*2} 0 ${r*.5} ${r*.5} 0 ${r*2} ${-r*.5} ${r*.5} ${-r*2} 0 ${-r*.5} ${-r*.5}z' transform='translate(${x} ${y})' fill='${c}' opacity='.9'/>`).join(''),
tx=(y,z,f,k)=>`<text x='160' y='${y}' text-anchor='middle' font-size='${z}' font-weight='700' fill='${f}' stroke='${k}' stroke-width='3' paint-order='stroke'>`,
sun=`<defs><radialGradient id='sg'><stop offset='0' stop-color='#fffbe0'/><stop offset='.45' stop-color='#ffd34e'/><stop offset='.85' stop-color='#ff9a1f'/><stop offset='1' stop-color='#e8610a'/></radialGradient><radialGradient id='sgl'><stop offset='0' stop-color='#ffd34e' stop-opacity='.7'/><stop offset='.55' stop-color='#ff9a1f' stop-opacity='.2'/><stop offset='1' stop-color='#ff9a1f' stop-opacity='0'/></radialGradient><filter id='bl'><feGaussianBlur stdDeviation='2.5'/></filter><filter id='tx' x='0' y='0' width='1' height='1'><feTurbulence type='fractalNoise' baseFrequency='.045' numOctaves='4' seed='3'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 .5 0 0 0 0 .05 0 0 0 1.5 -.5'/></filter><clipPath id='cs'><circle cx='160' cy='100' r='62'/></clipPath></defs><circle cx='160' cy='100' r='84' fill='url(#sgl)' opacity='.45'/><g filter='url(#bl)' stroke='#ffd34e' stroke-linecap='round' opacity='.3'>${[...Array(24)].map((_,i)=>`<line x1='160' y1='${i%2?32:26}' x2='160' y2='38' stroke-width='${i%2?3:5}' transform='rotate(${i*15} 160 100)'/>`).join('')}</g><circle cx='160' cy='100' r='62' fill='url(#sg)'/><rect x='98' y='38' width='124' height='124' filter='url(#tx)' clip-path='url(#cs)' opacity='.5'/><ellipse cx='140' cy='76' rx='22' ry='12' fill='#fff' opacity='.3' filter='url(#bl)'/>${tx(96,26,'#5a2300','#fff3c4')}أذكار</text>${tx(130,32,'#5a2300','#fff3c4')}الصباح</text>`,
moon=`<defs><radialGradient id='mg' cx='.36' cy='.3' r='.85'><stop offset='0' stop-color='#fff'/><stop offset='.55' stop-color='#dfe5f7'/><stop offset='1' stop-color='#7f8bbd'/></radialGradient><radialGradient id='mgl'><stop offset='0' stop-color='#b9c7ff' stop-opacity='.6'/><stop offset='.55' stop-color='#7d8cff' stop-opacity='.17'/><stop offset='1' stop-color='#7d8cff' stop-opacity='0'/></radialGradient><radialGradient id='msh' cx='.34' cy='.3' r='.8'><stop offset='.5' stop-color='#0b1240' stop-opacity='0'/><stop offset='1' stop-color='#0b1240' stop-opacity='.55'/></radialGradient><filter id='bl'><feGaussianBlur stdDeviation='3'/></filter><filter id='mt' x='0' y='0' width='1' height='1'><feTurbulence type='fractalNoise' baseFrequency='.035 .05' numOctaves='5' seed='8'/><feColorMatrix values='0 0 0 0 .3 0 0 0 0 .36 0 0 0 0 .55 0 0 0 1.7 -.7'/></filter><clipPath id='cm'><circle cx='160' cy='100' r='62'/></clipPath></defs>${sp('#dfe6ff')}<path d='M262 28L226 50' stroke='#fff' stroke-width='2' stroke-linecap='round' opacity='.7'/><circle cx='160' cy='100' r='112' fill='url(#mgl)'/><circle cx='160' cy='100' r='62' fill='url(#mg)'/><rect x='98' y='38' width='124' height='124' filter='url(#mt)' clip-path='url(#cm)' opacity='.6'/><g clip-path='url(#cm)'><circle cx='128' cy='74' r='10' fill='#8d9ad8' opacity='.35'/><circle cx='196' cy='128' r='13' fill='#8d9ad8' opacity='.3'/><circle cx='194' cy='68' r='6' fill='#8d9ad8' opacity='.3'/></g><circle cx='160' cy='100' r='62' fill='url(#msh)'/><ellipse cx='95' cy='152' rx='60' ry='9' fill='#c9d4ff' opacity='.28' filter='url(#bl)'/><ellipse cx='235' cy='58' rx='50' ry='7' fill='#c9d4ff' opacity='.25' filter='url(#bl)'/>${tx(96,26,'#1c2460','#eef2ff')}أذكار</text>${tx(130,32,'#1c2460','#eef2ff')}المساء</text>`;
document.getElementById('ls').insertAdjacentHTML('afterbegin',`<div class='fin' style='padding:8px 10px;color:${m?'#6b3200':'#e6ebff'};background:${m?'linear-gradient(180deg,rgba(255,196,110,.45),rgba(255,255,255,.08))':'linear-gradient(180deg,rgba(14,20,70,.82),rgba(60,70,150,.3))'}'><svg viewBox='0 0 320 200' class='hero' role='img'>${m?sun:moon}</svg><div class='cap' style='color:inherit;opacity:.85'>${m?'من الفجر إلى الضحى':'من العصر إلى الغروب'}</div></div>`)}
document.body.insertAdjacentHTML('afterbegin',`<div id='bgi'></div>`);const isNightNow=()=>autoNightAtTime();const setImg=()=>{const c=document.documentElement.classList,mode=S.bg||'a',night=mode==='n'||(mode==='a'&&isNightNow());c.toggle('nt',night);c.toggle('tm',!night);document.documentElement.dataset.appliedBackground=night?'night':'day';const status=document.getElementById('autoBackgroundHint');if(status)status.textContent=(mode==='a'?'الخلفية التلقائية الآن: '+(night?'ليلية':'نهارية')+'. ':'الخلفية المختارة الآن: '+(night?'ليلية':'نهارية')+'. ')+'التبديل التلقائي يكون عند 06:00 و17:00 حسب ساعة جهازك.';if(S.md==='auto'&&document.documentElement.dataset.theme!==(isNightNow()?'dark':'light'))ap()};setImg();setInterval(setImg,60000);const _vS3=viewS;viewS=function(){_vS3();const a=document.querySelector(`[data-s='md:light']`),c=(k,l)=>`<button class='ch ${(S.bg||'a')===k?'on':''}' data-s='bg:${k}'>${l}</button>`;if(a)a.closest('.g').insertAdjacentHTML('afterbegin',`<div class='row'>الخلفية</div><div class='chs'>${c('a','تلقائي (نهارًا وليلًا)')+c('d','خلفية النهار')+c('n','خلفية الليل')}</div><p class='nt2'><span id='autoBackgroundHint'>الخلفية التلقائية تتغير حسب الساعة المحلية: 06:00 نهارًا و17:00 ليلًا.</span> يعمل دون إنترنت ولا يعتمد على الموقع الجغرافي.</p>`)};const _r3=render;render=function(){_r3();setImg()};try{const bgMQ=matchMedia('(prefers-color-scheme: dark)');if(bgMQ.addEventListener)bgMQ.addEventListener('change',setImg);else if(bgMQ.addListener)bgMQ.addListener(setImg)}catch(e){}
{const hz=G[8].i[0].t,ix=C.findIndex(x=>x.t===hz);C.splice(ix+1,0,{f:'التوحيد والاستغفار',n:1,t:'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لاَ أَعْلَمُ',en:'O Allah, we seek refuge in You from knowingly associating anything with You, and we seek Your forgiveness for what we do not know.'});const L=C.filter(x=>x.n===100);L.forEach(x=>C.splice(C.indexOf(x),1));C.push(...L)}
const A=(f,t,n=1)=>({f,n,t});
G[6].i=[A('دعاء الاستفتاح','سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ'),G[6].i[0],A('في الركوع والسجود','سُبْحَانَكَ اللَّهُمَّ رَبَّنَا وَبِحَمْدِكَ، اللَّهُمَّ اغْفِرْ لِي'),G[6].i[1],A('بعد الرفع من الركوع','رَبَّنَا وَلَكَ الْحَمْدُ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ'),G[6].i[2],A('في الركوع والسجود','سُبُّوحٌ قُدُّوسٌ رَبُّ الْمَلَائِكَةِ وَالرُّوحِ'),G[6].i[3],A('التشهد','التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ'),G[6].i[4],A('الاستعاذة قبل السلام','اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَمِنْ عَذَابِ جَهَنَّمَ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ')];
G[12].i.push(A('عند الفزع في النوم','أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ غَضَبِهِ وَعِقَابِهِ، وَشَرِّ عِبَادِهِ، وَمِنْ هَمَزَاتِ الشَّياطِينِ وَأَنْ يَحْضُرُونِ'));
G[14].i.push(A('عند لبس الثوب','الْحَمْدُ للَّهِ الَّذِي كَسَانِي هَذَا الثَّوْبَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلاَ قُوَّةٍ'),A('عند رؤية الهلال','اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْأَمْنِ وَالْإِيمَانِ، وَالسَّلَامَةِ وَالْإِسْلَامِ، رَبِّي وَرَبُّكَ اللَّهُ'),A('عند رؤية مبتلى','الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي مِمَّا ابْتَلَاكَ بِهِ، وَفَضَّلَنِي عَلَى كَثِيرٍ مِمَّنْ خَلَقَ تَفْضِيلًا'),A('عند هبوب الريح','اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا فِيهَا وَخَيْرَ مَا أُرْسِلَتْ بِهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا فِيهَا وَشَرِّ مَا أُرْسِلَتْ بِهِ'),A('عند زيارة القبور','السَّلاَمُ عَلَيْكُمْ أَهْلَ الدِّيَارِ، مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لاَحِقُونَ، أَسْاَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ'),A('لقضاء الدَّين','اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ'),A('للمريض','أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ',7),A('لمن أراد السفر','أَسْتَوْدِعُ اللَّهَ دِينَكَ وَأَمَانَتَكَ وَخَوَاتِيمَ عَمَلِكَ'),A('لمن أحسن إليك','جَزَاكَ اللَّهُ خَيْرًا'));
function clearQuery175(){QS='';const input=document.getElementById('qs');if(input)input.value=''}
let QS='';const nz=t=>String(t||'').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase(),cg=()=>C.map((x,i)=>({x:{...x,t:x.t||x.m,en:typeof x.en==='object'?x.en.m:x.en},k:'c'+i})),_en=entries;
entries=function(){if(tab==='o'&&QS.trim())return [];return _en()};
function searchCategories106(query){
  const q=nz(query).trim().replace(/\s+/g,' ');if(!q)return [];
  const matches=(...parts)=>nz(parts.filter(Boolean).join(' ')).replace(/\s+/g,' ').includes(q);
  const titleMatches=title=>matches(title,DhikrLocale.english(title),DhikrLocale.dutch(title));
  const cardMatches=(item,period)=>{const word=(period&&item[period])||item.t||'';return matches(item.f,DhikrLocale.english(item.f||''),DhikrLocale.dutch(item.f||''),word,DhikrMeanings.published(word),DhikrMeanings.search(word))};
  const results=[];
  for(const [key,title] of [['m','أذكار الصباح'],['e','أذكار المساء']]){
    const items=C.filter(x=>!x.only||x.only===key);
    if(titleMatches(title)||items.some(x=>cardMatches(x,key)))results.push({key,title,total:items.length});
  }
  G.forEach((g,gi)=>{if(titleMatches(g.g)||g.i.some(x=>cardMatches(x)))results.push({key:'o',index:gi,title:g.g,total:g.i.length})});
  return results;
}
function searchCategoryMarkup106(query){
  const results=searchCategories106(query);
  if(!results.length)return '<p class="nt search-empty106" role="status">لا توجد أقسام مطابقة</p>';
  return '<p class="search-caption106" role="status">'+DhikrLocale.locale('الأقسام المطابقة: '+ar(results.length),'Matching sections: '+results.length)+'</p><div class="tiles ot search-category106">'+
    results.map(result=>'<button type="button" class="tile" '+(result.key==='o'?'data-act="oc:'+result.index+'"':'data-go="'+result.key+'"')+' data-search-category106="true" style="--k:'+(result.index??0)+'"><span>'+escapeUserText(result.title)+'</span><small>'+DhikrLocale.locale(ar(result.total)+' '+pl(result.total),result.total+(result.total===1?' dhikr':' adhkar'))+'</small></button>').join('')+'</div>';
}
document.getElementById('ls').insertAdjacentHTML('beforebegin',`<div id='sbw' hidden><input id='qs' type='search' placeholder='ابحث عن ذكر... مثال: النوم، الكرب، السفر' autocomplete='off'></div>`);
document.addEventListener('input',e=>{if(e.target.id==='qs'){QS=e.target.value;if(tab==='o'&&QS.trim()&&OC!==null){OC=null;pushAppRoute17()}render()}});
const _r4=render;render=function(){_r4();document.getElementById('sbw').hidden=tab!=='o'};

let RMS='';try{if(S.rm&&(!('Notification' in window)||Notification.permission!=='granted')){S.rm=false;sv()}}catch(e){}
async function showDhikrNotification(body,tag){if(!('Notification' in window)||Notification.permission!=='granted')return false;const options={body:DhikrLocale.t(body),icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag};try{const reg=await navigator.serviceWorker?.getRegistration();if(reg?.active){await reg.showNotification(DhikrLocale.t('ذكر ونور'),options);return true}}catch(e){}try{new Notification(DhikrLocale.t('ذكر ونور'),options);return true}catch(e){return false}}
const _ap=ap;ap=function(){_ap();if(S.md==='sepia'){const R=document.documentElement.style;R.setProperty('--bg','#f1e6cf');R.setProperty('--card','#f8efdb');R.setProperty('--ink','#3d3123');R.setProperty('--mut','#7c6b53');R.setProperty('--acc2','#e8d9b8');R.setProperty('--ok','#a8741a');R.colorScheme='light'}};
const _vS4=viewS;viewS=function(){_vS4();const a=document.querySelector(`[data-s='md:light']`);if(a)a.insertAdjacentHTML('afterend',`<button class='ch ${S.md==='sepia'?'on':''}' data-s='md:sepia'>سيبيا (مريحة للعين)</button>`)};
const bt=new Map();C.forEach(x=>{if(x.t&&x.en)bt.set(x.t,x.en)});
const GE=[
['All praise is for Allah who gave us life after causing us to die, and to Him is the resurrection.'],
['In Your name, O Allah, I die and I live.','O Allah, protect me from Your punishment on the Day You resurrect Your servants.'],
['I seek forgiveness from Allah.','O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of Majesty and Honor.','Glory be to Allah.','All praise is for Allah.','Allah is the Greatest.','There is no god but Allah alone, with no partner. His is the dominion and His is the praise, and He is over all things capable.'],
['In the name of Allah, I place my trust in Allah; there is no might and no power except with Allah.'],
['There is no god but Allah, the Mighty, the Forbearing. There is no god but Allah, Lord of the Mighty Throne. There is no god but Allah, Lord of the heavens, Lord of the earth, and Lord of the Noble Throne.'],
['In the name of Allah. O Allah, I seek refuge in You from the male and female evil spirits.','I seek Your forgiveness.','I bear witness that there is no god but Allah alone, with no partner, and I bear witness that Muhammad is His servant and Messenger.','O Allah, open for me the doors of Your mercy.','O Allah, I ask You of Your bounty.','O Allah, Lord of this perfect call and the prayer to be established, grant Muhammad the intercession and the virtue, and raise him to the praised station that You have promised him.'],
['Glory and praise be to You, O Allah; blessed is Your name, exalted is Your majesty, and there is no god but You.','Glory be to my Lord, the Almighty.','Glory and praise be to You, O Allah our Lord; O Allah, forgive me.','Allah hears the one who praises Him. Our Lord, to You belongs all praise.','Our Lord, to You belongs all praise, abundant, good, and blessed praise.','Glory be to my Lord, the Most High.','Most Glorious, Most Holy, Lord of the angels and the Spirit.','My Lord, forgive me; my Lord, forgive me.','All greetings, prayers, and good words are for Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is no god but Allah, and I bear witness that Muhammad is His servant and Messenger.',null,'O Allah, I seek refuge in You from the punishment of Hell, from the punishment of the grave, from the trials of life and death, and from the evil of the trial of the False Messiah.'],
['In the name of Allah.','All praise is for Allah who fed me this and provided it for me without any strength or power from me.','The thirst is gone, the veins are moistened, and the reward is confirmed, if Allah wills.','Glory be to Him who has subjected this to us, and we could never have done it ourselves; and to our Lord we shall surely return. O Allah, we ask You on this journey of ours for righteousness and piety, and for deeds that please You.'],
[null,'There is no god but You, glory be to You! Indeed, I have been among the wrongdoers. (Quran 21:87)','Indeed we belong to Allah, and indeed to Him we shall return. O Allah, reward me in my affliction and replace it for me with something better.','I seek refuge in Allah from Satan, the accursed.','I seek refuge in Allah and in His power from the evil of what I feel and fear.'],
[null,'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers. (Quran 7:23)','My Lord, expand for me my chest and ease for me my task. (Quran 20:25-26)','My Lord, increase me in knowledge. (Quran 20:114)','My Lord, have mercy upon them as they brought me up when I was small. (Quran 17:24)','Our Lord, grant us from among our spouses and offspring comfort to our eyes and make us a leader for the righteous. (Quran 25:74)','My Lord, forgive me and my parents and whoever enters my house as a believer, and the believing men and believing women. (Quran 71:28)'],
['O Turner of hearts, make my heart firm upon Your religion.',null,null,'O Allah, help me to remember You, to thank You, and to worship You well.','O Allah, You are Pardoning and love to pardon, so pardon me.'],
[],
[null,null,null,null,'The Messenger believes in what was revealed to him from his Lord, and so do the believers. All of them believe in Allah, His angels, His books, and His messengers. We make no distinction between any of His messengers. And they say: We hear and we obey. Your forgiveness, our Lord, and to You is the final destination. Allah does not burden a soul beyond its capacity. It will have what it has earned, and it will bear what it has earned. Our Lord, do not hold us accountable if we forget or make a mistake. Our Lord, do not lay upon us a burden like that which You laid upon those before us. Our Lord, do not burden us with that which we have no ability to bear. Pardon us, forgive us, and have mercy upon us. You are our Protector, so give us victory over the disbelieving people. (Quran 2:285-286)','Glory be to Allah.','All praise is for Allah.','Allah is the Greatest.','I seek refuge in the perfect words of Allah from His anger and punishment, from the evil of His servants, and from the whisperings of the devils and from their presence.'],
['O Allah, I seek Your guidance by virtue of Your knowledge, and I seek ability by virtue of Your power, and I ask You of Your great bounty. You have power and I have none; You know and I do not; and You are the Knower of the unseen. O Allah, if You know that this matter is good for me in my religion, my livelihood, and the outcome of my affairs, then ordain it for me, make it easy for me, and bless it for me. And if You know that this matter is bad for me in my religion, my livelihood, and the outcome of my affairs, then turn it away from me and turn me away from it, and ordain for me the good wherever it may be, and make me pleased with it.'],
['No harm; it is a purification, if Allah wills.','All praise is for Allah.','May Allah guide you and set your affairs right.','May Allah bless you, shower His blessings upon you, and bring you together in goodness.','O Allah, make it a beneficial rain.','Glory and praise be to You, O Allah. I bear witness that there is no god but You. I seek Your forgiveness and repent to You.','All praise is for Allah who clothed me with this and provided it for me without any strength or power from me.','O Allah, bring it over us with security and faith, safety and Islam. My Lord and your Lord is Allah.','All praise is for Allah who spared me from what He afflicted you with and favored me over many of those He created.','O Allah, I ask You for its good, the good of what it contains, and the good of what it was sent with; and I seek refuge in You from its evil, the evil of what it contains, and the evil of what it was sent with.','Peace be upon you, people of these abodes, among the believers and Muslims. We shall, Allah willing, join you. We ask Allah for well-being for us and for you.','O Allah, suffice me with what You have made lawful against what You have made unlawful, and enrich me by Your favor above all others.','I ask Allah the Almighty, Lord of the Mighty Throne, to cure you.','I entrust to Allah your religion, your trust, and the final outcome of your deeds.','May Allah reward you with goodness.'],
['There is no might and no power except with Allah.']];
G.forEach((g,gi)=>g.i.forEach((x,i)=>{x.en=(GE[gi]||[])[i]||bt.get(x.t)||x.en}));
const VN=new Map([[C[0].t,['٢٥٥','البقرة']],[G[9].i[0].t,['٢٠١','البقرة']],[G[9].i[1].t,['٢٣','الأعراف']],[G[9].i[2].t,['٢٥-٢٦','طه']],[G[9].i[3].t,['١١٤','طه']],[G[9].i[4].t,['٢٤','الإسراء']],[G[9].i[5].t,['٧٤','الفرقان']],[G[9].i[6].t,['٢٨','نوح']],[G[8].i[1].t,['٨٧','الأنبياء']]]);
[...C,...G.flatMap(g=>g.i)].forEach(x=>{if(!x.t)return;const o=x.t;if(VN.has(o)){const[v,sn]=VN.get(o);x.t=o+' ﴿'+v+'﴾';x.f=x.f||'سورة '+sn}else if(o.includes('۝')){const a0=(x.f||'').includes('البقرة')?285:1;x.t=o.split(' ۝ ').map((q,i)=>q+' ﴿'+ar(a0+i)+'﴾').join(' ')}});
const SK2='adhkar-stats';let SG={r:0,t:0,d:{}};try{Object.assign(SG,JSON.parse(DhikrStore.getItem(SK2)||'{}'))}catch(e){}
const sd=()=>{const k=fd(new Date());return SG.d[k]||(SG.d[k]={r:0,t:0,m:0,e:0})},ss=()=>{try{DhikrStore.setItem(SK2,JSON.stringify(SG))}catch(e){}};
function bump(x){const d=sd();if(x==='c'){SG.r++;d.r++}else{SG.t++;d.t++}ss()}
function mark(x){sd()[x]=1;ss();const day=fd(new Date());if(!DY.includes(day)){DY=[...new Set([...DY,day])].sort().slice(-400);try{DhikrStore.setItem(DK,JSON.stringify(DY))}catch(_){}}}


TABS.splice(4,0,['p','إنجازي']);const _r5=render;render=function(){_r5();if(tab==='p')viewP()};ap();

const $=id=>document.getElementById(id);if(S.fd===undefined)S.fd=true;
const NC=['أعظم آية في القرآن، فيها توحيد الله وعظمته وسعة علمه وملكه. من قرأها عند النوم لا يزال عليه من الله حافظ حتى يصبح.','تعدل ثلث القرآن لما فيها من توحيد الله. وقراءتها مع المعوذتين ثلاثًا صباحًا ومساءً تكفيك من كل شيء.','استعاذة بالله من شر المخلوقات ومن الظلام والسحر والحسد.','استعاذة بالله من وسوسة الشيطان من الجن والإنس.','إقرار بأن الملك كله لله، وسؤال لخير هذا اليوم والاستعاذة من شره ومن الكسل وعذاب الآخرة.','إقرار بأن الحياة والموت والبعث كلها بيد الله وحده.','أفضل صيغ الاستغفار؛ من قاله موقنًا به فمات من يومه أو ليلته دخل الجنة.','استعاذة من شر النفس والشيطان وشركه، ومن أن يجرّ المرء السوء لنفسه أو لمسلم.','كلمات جامعة تسبّح الله بعدد خلقه ورضاه وثقل عرشه وسعة كلماته، وأجرها عظيم.','دعاء بصباح مبارك: علم ينفع، ورزق طيب، وعمل مقبول.','طلب العافية في البدن والسمع والبصر، وهي من أجلّ النعم.','استعاذة من الكفر والفقر المذلّ ومن عذاب القبر.','من قالها ثلاثًا لم تصبه فجأة بلاء بإذن الله.','من قالها ثلاثًا كان حقًا على الله أن يرضيه يوم القيامة.','استغاثة بالله بأسمائه الحسنى لإصلاح الشأن كله وألا يُوكل العبد إلى نفسه.','تجديد للعهد على التوحيد ودين الإسلام وملة إبراهيم.','من قالها ثلاثًا حين يمسي لم يضره شيء تلك الليلة بإذن الله.','استعاذة من ثمانية أمور: الهم والحزن والعجز والكسل والبخل والجبن وغلبة الدين وقهر الرجال.','علّمه النبي ﷺ لأبي بكر ليدفع الشرك الخفي، وفيه استغفار مما لا يعلمه العبد.','من جوامع الدعاء: الهداية والتقوى والعفة والغنى عن الناس.','دعاء جامع لإصلاح الدين والدنيا والآخرة وجعل الحياة زيادة في كل خير.','أحب الكلام إلى الله، وهي الباقيات الصالحات.','كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن.','من قاله غُفر له وإن كان قد فرّ من الزحف.','من أكثر أدعية النبي ﷺ، جمع خير الدنيا والآخرة.','كنز من كنوز الجنة، فيها تفويض الأمر لله والتبرؤ من الحول والقوة.','أفضل صيغ الصلاة على النبي ﷺ؛ ومن صلى عليه مرة صلى الله عليه بها عشرًا.','دعاء كان النبي ﷺ لا يدعه صباحًا ومساءً، فيه سؤال العافية والستر والحفظ من كل جهة.','من قالها صباحًا فقد أدّى شكر يومه، ومن قالها مساءً فقد أدّى شكر ليلته.','من أعظم كلمات التوحيد، وأفضل ما قاله النبيون.','امتثال لأمر الله بالصلاة على نبيه ﷺ، وسبب لرفع الدرجات.','من قالها مئة مرة حُطّت خطاياه وإن كانت مثل زبد البحر.','كان النبي ﷺ يستغفر الله في اليوم أكثر من سبعين مرة.'];
C.forEach((x,i)=>{x.nb=NC[i]});const nm=new Map();C.forEach(x=>{if(x.t&&x.nb)nm.set(x.t,x.nb)});
const NG={'0:0':'شكر لله على نعمة اليقظة؛ فالنوم وفاة صغرى والاستيقاظ بعث صغير.','1:0':'يختم العبد يومه باسم ربه؛ فالنوم موتة صغرى.','1:1':'دعاء بالنجاة من عذاب يوم البعث، وكان النبي ﷺ يقوله عند النوم.','3:0':'من قالها قيل له: هُديت وكُفيت ووُقيت، وتنحّى عنه الشيطان.','4:0':'دعاء الكرب؛ فيه تعظيم الله وتوحيده، وكان النبي ﷺ يقوله عند الكرب.','7:0':'التسمية تجلب البركة في الطعام وتمنع مشاركة الشيطان فيه.','7:1':'من قالها بعد الطعام غُفر له ما تقدّم من ذنبه.','8:1':'دعوة ذي النون؛ ما دعا بها مسلم في شيء إلا استجاب الله له.','13:0':'تُصلّى ركعتان من غير الفريضة ثم يُدعى بها، ويسمّي صاحبها حاجته، ثم يفوّض الأمر لله.'};
G.forEach((g,gi)=>g.i.forEach((x,i)=>{x.nb=NG[gi+':'+i]||nm.get(x.t)||x.nb}));
const _vS5=viewS;viewS=function(){_vS5();const a=document.querySelector(`[data-s='en:t']`);if(a)a.insertAdjacentHTML('afterend',`<div class='tg' data-s='fd:t'><span>إظهار الفوائد تحت كل ذكر</span><i class='${S.fd?'on':''}'></i></div>`)};
function byKey(k){const c=k[0];if(c==='m'||c==='e'){const x=C[+k.slice(1)];return x&&{...x,t:x[c]||x.t,en:typeof x.en==='object'?x.en[c]:x.en}}if(c==='o'){const[a,b]=k.slice(1).split('-');return G[a]&&G[a].i[b]}if(c==='w')return W[+k.slice(1)]}
function modal(h){let m=$('md');if(!m){document.body.insertAdjacentHTML('beforeend',`<div id='md'></div>`);m=$('md')}m.innerHTML=h;m.style.display='flex'}
const mclose=()=>{const m=$('md');if(m)m.style.display='none'};
let LC=null,LT='';
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function publishedItem117(item){return item.f==='ذكري'?item.t:DhikrMeanings.published(item.t)}
async function shareCard(k){const item=byKey(k);if(!item)return;const x={...item,t:publishedItem117(item)};modal(`<div class='mp'><p class='nt'>جارٍ إنشاء البطاقة…</p></div>`);try{await document.fonts.load('700 40px Amiri')}catch(e){}
const W0=1080,H0=1350,cv=document.createElement('canvas');cv.width=W0;cv.height=H0;const g=cv.getContext('2d'),night=document.documentElement.classList.contains('nt'),u=(getComputedStyle(document.documentElement).getPropertyValue('--himg').match(/url\(["']?([^"')]+)["']?\)/)||[])[1];
let im=null;if(u)im=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const bg=()=>{if(im){const z=Math.max(W0/im.width,H0/im.height),w=im.width*z,h=im.height*z;g.drawImage(im,(W0-w)*.6,0,w,h)}else{g.fillStyle=night?'#0e1530':'#e8923a';g.fillRect(0,0,W0,H0)}};
bg();g.fillStyle='rgba(8,12,28,.3)';g.fillRect(0,0,W0,H0);const px=70,py=190,pw=940,ph=900;
g.save();rr(g,px,py,pw,ph,50);g.clip();try{g.filter='blur(26px)'}catch(e){}bg();g.restore();g.filter='none';rr(g,px,py,pw,ph,50);g.fillStyle='rgba(10,16,40,.42)';g.fill();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=3;g.stroke();
g.direction='rtl';g.textAlign='center';g.fillStyle='#ffd77a';g.font='700 42px Amiri,serif';g.fillText(x.f||'',W0/2,py+85);
const ws=x.t.split(' ');let fs=60,ln=[];for(;fs>=22;fs-=2){g.font=`700 ${fs}px Amiri,serif`;ln=[];let l='';for(const w of ws){const t=l?l+' '+w:w;if(g.measureText(t).width>pw-120&&l){ln.push(l);l=w}else l=t}ln.push(l);if(ln.length*fs*1.9<=ph-190)break}
g.fillStyle='#fff';const y0=py+120+(ph-190-ln.length*fs*1.9)/2;ln.forEach((l,i)=>g.fillText(l,W0/2,y0+(i+.85)*fs*1.9));
g.font='700 46px Amiri,serif';g.fillStyle='#fff';g.fillText('ذكر ونور',W0/2,1230);LC=cv;LT=x.t;
modal(`<div class='mp'><img src='${cv.toDataURL('image/jpeg',.92)}' style='width:100%;border-radius:16px'><div class='chs' style='margin-top:12px;justify-content:center'><button class='ch on' data-act='shr'>مشاركة</button><button class='ch' data-act='cls'>إغلاق</button></div><p class='nt'>أو اضغط مطولًا على الصورة لحفظها</p></div>`)}
let MEM=new Set(),MS={};try{MEM=new Set(JSON.parse(DhikrStore.getItem('adhkar-mem')||'[]'))}catch(e){}
const memHid=(x,L)=>{const ws=publishedItem117(x).split(' ');return ws.map((_,i)=>[(i*7919+13)%97+i/1000,i]).sort((a,b)=>a[0]-b[0]).slice(0,Math.round(ws.length*[0,.3,.6,.85,1][L])).map(a=>a[1])};
function memOpen(k,L,rv){const x=byKey(k);if(!x)return;MS={k,L,rv};const ws=publishedItem117(x).split(' '),hd=new Set(memHid(x,L).filter(i=>!rv.includes(i)));
modal(`<div class='mp'><div class='f'>وضع الحفظ — المستوى ${ar(L+1)} من ٥ ${MEM.has(k)?'· محفوظ':''}</div><p class='t' style='line-height:2.3'>${ws.map((w,i)=>hd.has(i)?`<u class='hw' data-act='rv:${i}'>${'ـ'.repeat(Math.min(w.length,7))}</u>`:w).join(' ')}</p><div class='chs' style='justify-content:center'><button class='ch' data-act='hint'>تلميح</button><button class='ch' data-act='all'>أظهر الكل</button>${L<4?`<button class='ch on' data-act='nx'>مستوى أصعب</button>`:`<button class='ch on' data-act='done'>أتقنتُ الحفظ</button>`}<button class='ch' data-act='cls'>إغلاق</button></div><p class='nt'>اقرأ بصوت مسموع، واضغط على الكلمة المخفية لتظهر.</p></div>`)}
let W=[],WE=false,WA=false,WL=[];try{W=JSON.parse(DhikrStore.getItem('adhkar-wird')||'[]')}catch(e){}const sw=()=>{try{DhikrStore.setItem('adhkar-wird',JSON.stringify(W))}catch(e){}};
const LIB=()=>{const m=new Map();[...C.map(x=>({f:x.f,t:x.t||x.m,en:typeof x.en==='object'?x.en.m:x.en,n:x.n,nb:x.nb})),...G.flatMap(g=>g.i)].forEach(x=>{if(x.t&&!m.has(x.t))m.set(x.t,{f:x.f,t:x.t,en:x.en,n:x.n,nb:x.nb})});return[...m.values()]};
function wres(){const q=nz(($('wq')||{}).value||'');WL=LIB().filter(x=>nz((x.f||'')+' '+x.t+' '+DhikrLocale.english(x.f||'')+' '+DhikrLocale.dutch(x.f||'')+' '+DhikrMeanings.search(x.t)).includes(q)).slice(0,10);const r=$('wres');if(r)r.innerHTML=WL.map((x,i)=>`<button type='button' class='tg' data-act='wpick:${i}' aria-label='إضافة ${escapeUserText((x.f||publishedItem117(x)))} إلى وردي'><span ${x.f?'':'data-dhikr-text'}>${escapeUserText((x.f||publishedItem117(x)))}</span><b>+</b></button>`).join('')}
function viewW(){clr();let d=0,h=`<div class='g' style='padding:12px'><div class='chs'><button class='ch ${WA?'on':''}' data-act='wadd'>+ إضافة ذكر</button><button class='ch ${WE?'on':''}' data-act='wedit'>${WE?'تم':'تعديل وترتيب'}</button></div><div class='row'>وقت تذكير وردي (إشعار)</div><input type='time' id='t3' value='${escapeUserText(validReminderTime122(S.t3,'20:00'))}'></div>`;
if(WA)h+=`<div class='g' style='padding:12px;margin-top:10px'><input id='wq' type='search' class='ti' placeholder='ابحث في الأذكار لإضافتها…' autocomplete='off'><div id='wres'></div><div class='row'>أو اكتب ذكرك الخاص</div><textarea id='wtx' class='ti' rows='3' placeholder='نص الذكر'></textarea><input id='wnn' type='number' min='1' value='1' class='ti' style='width:100px'><div class='chs'><button class='ch on' data-act='wown'>إضافة</button></div></div>`;
if(!W.length)h+=`<p class='nt'>وردك فارغ. اضغط «إضافة ذكر» لتبني ورد يومك.</p>`;
W.forEach((w,i)=>{const c=Math.min(st.c['w'+i]||0,w.n),dn=c>=w.n;if(dn)d++;
if(WE)h+=`<div class='g' style='margin:10px 0;padding:10px 14px'><div data-no-translate>${escapeUserText((w.f||publishedItem117(w)))}</div><div class='chs' style='margin-top:8px;align-items:center'><button class='ch' data-act='wn:${i}:-1' aria-label='تقليل عدد تكرارات الذكر'>−</button><b>${ar(w.n)}</b><button class='ch' data-act='wn:${i}:1' aria-label='زيادة عدد تكرارات الذكر'>+</button><button class='ch' data-act='wu:${i}' aria-label='نقل الذكر إلى الأعلى'>▲</button><button class='ch' data-act='wd:${i}' aria-label='نقل الذكر إلى الأسفل'>▼</button><button class='ch' data-act='wx:${i}' aria-label='حذف الذكر من وردي'>حذف</button></div></div>`;
else h+=`<div class='c ${dn?'done':''}' data-k='w${i}' data-n='${w.n}'><div class='f' data-no-translate>${escapeUserText(w.f||'')}</div><p class='t'>${escapeUserText(publishedItem117(w))}</p>${meaningMarkup(w.t,savedRef112(w))}<div class='r'><span class='s'><button class='ic' data-sh='w${i}'>مشاركة</button><button class='ic' data-cp='w${i}'>نسخ</button></span><span class='b'>${dn?'✓ ':''}${ar(c)}/${ar(w.n)}</span></div><div class='bar'><i style='width:${c/w.n*100}%'></i></div></div>`});
$('ls').innerHTML=h;$('pt').textContent=W.length?ar(d)+' من '+ar(W.length):'';$('pb').style.width=W.length?d/W.length*100+'%':'0';if(WA)wres()}
document.addEventListener('click',e=>{const t=e.target;if(t.id==='md'){mclose();return}const b=t.closest('[data-act],[data-sh],[data-cp],[data-go]');if(!b)return;e.stopImmediatePropagation();e.preventDefault();
if(b.dataset.sh){shareCard(b.dataset.sh);return}if(b.dataset.cp){cpy(b.dataset.cp);return}if(b.dataset.go){clearQuery175();tab=b.dataset.go;if(tab==='o')OC=null;pushAppRoute17();render();scrollTo(0,0);return}
const[a,p,q]=b.dataset.act.split(':'),i=+p,x=MS.k&&byKey(MS.k);
if(a==='oc'){clearQuery175();OC=i;pushAppRoute17();render();scrollTo(0,0)}else if(a==='oback'){OC=null;pushAppRoute17();render();scrollTo(0,0)}else if(a==='cls')mclose();else if(a==='shr'&&LC)LC.toBlob(bl=>{const f=new File([bl],'adhkar.jpg',{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else if(navigator.share)navigator.share({text:LT}).catch(()=>{})},'image/jpeg',.92);
else if(a==='rv'){MS.rv.push(i);memOpen(MS.k,MS.L,MS.rv)}
else if(a==='hint'){const h=memHid(x,MS.L).filter(j=>!MS.rv.includes(j));if(h.length)MS.rv.push(Math.min(...h));memOpen(MS.k,MS.L,MS.rv)}
else if(a==='all')memOpen(MS.k,MS.L,memHid(x,MS.L));
else if(a==='nx')memOpen(MS.k,MS.L+1,[]);
else if(a==='done'){MEM.add(MS.k);try{DhikrStore.setItem('adhkar-mem',JSON.stringify([...MEM]))}catch(_){}mclose();render()}
else{if(a==='wadd')WA=!WA;else if(a==='wedit')WE=!WE;else if(a==='wn')W[i].n=Math.max(1,W[i].n+ +q);else if(a==='wu'&&i>0)[W[i-1],W[i]]=[W[i],W[i-1]];else if(a==='wd'&&i<W.length-1)[W[i+1],W[i]]=[W[i],W[i+1]];else if(a==='wx'){
  if(!W[i])return;
  modal('<div class="g confirm-modal171" role="dialog" aria-modal="true" aria-label="تأكيد حذف ذكر من وردي"><h2>حذف هذا الذكر؟</h2><p>'+escapeUserText((W[i].f||publishedItem117(W[i])))+'</p><div class="chs"><button type="button" class="ch on" data-act="wremove:'+i+'">تأكيد الحذف</button><button type="button" class="ch" data-act="cls">إلغاء</button></div></div>');
  return;
}else if(a==='wremove'){
  if(!Number.isInteger(i)||i<0||i>=W.length)return;
  W.splice(i,1);
  for(let j=i;j<=W.length;j++){
    const from=st.c['w'+(j+1)];
    if(from===undefined)delete st.c['w'+j];else st.c['w'+j]=from;
  }
  save();mclose();
}
else if(a==='wpick'){W.push({...WL[i]});WA=false}else if(a==='wown'){const v=$('wtx').value.trim();if(!v){toast('اكتب نص الذكر قبل إضافته.');$('wtx').focus();return}W.push({f:'ذكري',t:v,n:Math.max(1,+$('wnn').value||1)});WA=false}sw();render()}},true);
document.addEventListener('input',e=>{if(e.target.id==='wq')wres()});document.addEventListener('change',e=>{if(e.target.id==='t3'){S.t3=validReminderTime122(e.target.value,reminderDefaults122.t3);sv()}});

TABS.splice(3,0,['w','وردي']);const _r6=render;render=function(){_r6();if(tab==='w')viewW()};

{const BAD=['طلب العافية في البدن','استعاذة من الكفر والفقر','من قالها ثلاثًا كان حقًا على الله','من قالها صباحًا فقد أدّى شكر يومه','امتثال لأمر الله بالصلاة على نبيه'];for(let i=C.length-1;i>=0;i--)if(C[i].nb&&BAD.some(b=>C[i].nb.startsWith(b)))C.splice(i,1);
const jw=C.find(x=>x.nb&&x.nb.startsWith('كلمات جامعة'));if(jw)jw.only='m';G[14].i=G[14].i.filter(x=>x.f!=='عند رؤية الهلال');
const FX=[['علّمه النبي ﷺ لأبي بكر ليدفع الشرك الخفي، وفيه استغفار مما لا يعلمه العبد.','علّمه النبي ﷺ لأصحابه ليدفع الشرك الخفي الذي هو أخفى من دبيب النمل، وفيه استغفار مما لا يعلمه العبد.'],['أحب الكلام إلى الله، وهي الباقيات الصالحات.','أحب الكلام إلى الله تعالى.'],['من أعظم كلمات التوحيد، وأفضل ما قاله النبيون.','من قالها عشر مرات كان كمن أعتق أربعة أنفس من ولد إسماعيل.'],['من قالها ثلاثًا حين يمسي لم يضره شيء تلك الليلة بإذن الله.','من قالها ثلاثًا حين يمسي لم تضرّه حُمّة (سمّ) تلك الليلة بإذن الله.'],['دعاء بصباح مبارك: علم ينفع، ورزق طيب، وعمل مقبول.','كان النبي ﷺ يقوله بعد صلاة الفجر: علم ينفع، ورزق طيب، وعمل مقبول.']];
[...C,...G.flatMap(g=>g.i)].forEach(x=>{FX.forEach(([o,n])=>{if(x.nb===o)x.nb=n})});
const N1=(f,t,en,nb)=>({f,t,en,nb,n:1});
C.push(N1('مصرِّف القلوب','اللَّهُمَّ مُصَرِّفَ الْقُلُوبِ صَرِّفْ قُلُوبَنَا عَلَى طَاعَتِكَ','O Allah, Turner of hearts, turn our hearts to Your obedience.','من دعاء النبي ﷺ، يسأل فيه العبد ربه أن يوجّه قلبه إلى طاعته.'),
N1('المغفرة الشاملة','اللَّهُمَّ اغْفِرْ لِي خَطِيئَتِي وَجَهْلِي، وَإِسْرَافِي فِي أَمْرِي، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، اللَّهُمَّ اغْفِرْ لِي جِدِّي وَهَزْلِي، وَخَطَئِي وَعَمْدِي، وَكُلُّ ذَلِكَ عِنْدِي، اللَّهُمَّ اغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ، وَأَنْتَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ','O Allah, forgive me my mistakes, my ignorance, my excess in my affairs, and what You know better than I. O Allah, forgive me what I did in earnest and in jest, my errors and my deliberate acts, and all of that is within me. O Allah, forgive me what I have sent ahead and what I have left behind, what I concealed and what I declared, and what You know better than I. You are the Advancer and the Delayer, and You are over all things capable.','دعاء جامع للمغفرة من كل أنواع الذنوب، كان النبي ﷺ يدعو به.'),
N1('ظلمتُ نفسي','اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا، وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي، إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ','O Allah, I have wronged myself greatly, and none forgives sins except You. So grant me forgiveness from Yourself and have mercy on me. Indeed, You are the Forgiving, the Merciful.','علّمه النبي ﷺ لأبي بكر رضي الله عنه ليدعو به في صلاته.'),
N1('الاستعاذة من الشر','اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ مَا عَمِلْتُ، وَمِنْ شَرِّ مَا لَمْ أَعْمَلْ','O Allah, I seek refuge in You from the evil of what I have done and from the evil of what I have not done.','استعاذة من شر الأعمال التي عملها العبد ومن شر ما لم يعمله.'),
N1('دوام النعمة','اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ','O Allah, I seek refuge in You from the loss of Your blessing, the change of Your protection, the suddenness of Your punishment, and all of Your displeasure.','استعاذة بالله من زوال النعم وتبدّل العافية ومن كل ما يُسخط الله.'),
N1('سورة آل عمران','حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ ﴿١٧٣﴾','Allah is sufficient for us, and He is the best Disposer of affairs. (Quran 3:173)','قالها إبراهيم ﷺ حين أُلقي في النار، وقالها النبي ﷺ حين قيل له إن الناس قد جمعوا لكم.'),
{...G[8].i[1],n:1},{...G[9].i[1],n:1},{...G[9].i[2],n:1},{...G[9].i[3],n:1});
const L2=C.filter(x=>x.n===100);L2.forEach(x=>C.splice(C.indexOf(x),1));C.push(...L2)}
function cpy(k){const x=byKey(k);if(!x)return;const t=publishedItem117(x)+'\n— ذكر ونور',ok=()=>toast('تم نسخ الذكر'),fb=()=>{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){}a.remove()};try{navigator.clipboard.writeText(t).then(ok,fb)}catch(e){fb()}}
document.querySelector('.pg').insertAdjacentHTML('beforeend',`<button id='rst' class='rsb'>إعادة العدّ</button>`);
let resetTimer175=null,resetSection175='';
function cancelReset175(){
 clearTimeout(resetTimer175);resetTimer175=null;resetSection175='';
 document.getElementById('rst').textContent='إعادة العدّ';
}
document.addEventListener('click',e=>{
 if(e.target.id!=='rst')return;
 e.stopImmediatePropagation();
 if(!resetTimer175||resetSection175!==tab){
   cancelReset175();resetSection175=tab;e.target.textContent='اضغط للتأكيد';
   resetTimer175=setTimeout(cancelReset175,8000);return;
 }
 cancelReset175();
 entries().forEach(r=>{if(r.k)delete st.c[r.k]});
 if(tab==='w')W.forEach((_,i)=>delete st.c['w'+i]);
 save();render();
},true);
const greet=()=>{const h=new Date().getHours();return h<12?'صباح الخير':h<18?'نهارك سعيد':'مساء الخير'};
const cntT=t=>{let a=0,d=0;C.forEach((x,i)=>{if((x.only&&x.only!==t))return;a++;if((st.c[t+i]||0)>=x.n)d++});return[d,a]};
const act=d=>(SG.d[fd(d)]?.r||0)+(SG.d[fd(d)]?.t||0),full=d=>goalDays().includes(fd(d)),nextMs=s=>[3,7,14,30,60,100,365].find(m=>m>s)||s+30;
function weekStrip(){const now=new Date(),today=(now.getDay()+1)%7,start=new Date(now);start.setDate(now.getDate()-today);return `<div class='wkr' dir='rtl'>${[...Array(7)].map((_,i)=>{const d=new Date(start);d.setDate(start.getDate()+i);const f=i<=today&&full(d),a=i<=today&&act(d)>0;return `<div data-date='${fd(d)}' class='${f?'dn':a?'pt':''} ${i===today?'td':''}'${i===today?" aria-current='date'":""}><i>${f?'✓':''}</i><span>${d.toLocaleDateString('ar',{weekday:'short'})}</span></div>`}).join('')}</div>`}
function heat(){const n=new Date(),y=n.getFullYear(),m=n.getMonth(),f0=(new Date(y,m,1).getDay()+1)%7,dim=new Date(y,m+1,0).getDate();let c='';for(let i=0;i<f0;i++)c+='<b></b>';for(let d=1;d<=dim;d++){const dt=new Date(y,m,d),r=act(dt),l=r>=30?4:r>=10?3:r>=3?2:r>0?1:0;c+=`<b class='q${l} ${full(dt)?'fl':''} ${d===n.getDate()?'tdy':''}'>${ar(d)}</b>`}return `<div class='hm2'>${['س','ح','ن','ث','ر','خ','ج'].map(x=>`<u>${x}</u>`).join('')}${c}</div>`}
const strk=()=>{const ds=[...new Set(goalDays())].sort();let best=0,run=0,pv=null;ds.forEach(d=>{const t=new Date(d);run=pv&&Math.round((t-pv)/864e5)===1?run+1:1;best=Math.max(best,run);pv=t});return[ds,best]};
function viewH(){clr();const s0=streak(),hr=new Date().getHours(),mo=hr>=3&&hr<17,t=mo?'m':'e',[d,a]=cntT(t),DL=[8,9,19,20,21,22].flatMap(gi=>G[gi].i.map((x,i)=>({x,k:'o'+gi+'-'+i}))).filter(r=>r.x.t.length<170&&r.x.f!=='دعاء ليلة القدر'),dd=DL[Math.floor(Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())/864e5)%DL.length];
$('ls').innerHTML=`<div class='g hs'><div style='display:flex;align-items:center;gap:14px'><b class='stn'>${ar(s0)}</b><div><b style='font-size:21px'>أيام الحماس</b><div class='mut'>${s0?'أيام متتالية':'ابدأ سلسلتك اليوم'}</div><div class='mut'>الهدف القادم: ${ar(nextMs(s0))}</div></div></div><div class='pg2' style='margin:12px 0 2px'><i style='width:${Math.min(100,s0/nextMs(s0)*100)}%'></i></div>${weekStrip()}</div><div class='g' data-go='${t}' style='cursor:pointer;margin-top:12px;padding:14px'><div class='row' style='margin:0'>${mo?'حان وقت أذكار الصباح':'حان وقت أذكار المساء'}</div><div class='pg2' style='margin:10px 0'><i style='width:${a?d/a*100:0}%'></i></div><div class='mut'>${ar(d)} من ${ar(a)} · اضغط للبدء</div></div><div class='tiles'>${[['m','أذكار الصباح'],['e','أذكار المساء'],['o','الأذكار'],['w','وردي'],['t','المسبحة'],['p','إنجازي']].map(([k,l])=>`<div class='tile' data-go='${k}'>${l}</div>`).join('')}</div><h2>دعاء للتذكير اليومي</h2><div class='g' style='padding:14px'><div class='f'>${dd.x.f||''}</div><p class='t'>${DhikrMeanings.published(dd.x.t)}</p>${meaningMarkup(dd.x.t)}${cardInfo175(dd)}<div class='r'><span class='s'><button class='ic' data-sh='${dd.k}'>مشاركة</button><button class='ic' data-cp='${dd.k}'>نسخ</button></span></div></div>`}
function viewP(){clr();const s0=streak(),[ds,best]=strk(),td=sd(),mk=fd(new Date()).slice(0,7),pr=(l,t)=>{const[d,a]=cntT(t);return`<div class='row'>${l}: ${ar(d)} من ${ar(a)}</div><div class='pg2'><i style='width:${a?d/a*100:0}%'></i></div>`},bd=[['أول يوم',ds.length>=1],['٣ أيام متتالية',best>=3],['أسبوع من الثبات',best>=7],['شهر من الثبات',best>=30],['١٠٠ تكرار',SG.r+SG.t>=100],['١٠٠٠ تكرار',SG.r+SG.t>=1000],['١٠٠٠ تسبيحة',SG.t>=1000]],tl=(n,l)=>`<div class='bx'><b>${ar(n)}</b><span>${l}</span></div>`;
$('ls').innerHTML=`<div class='g hs'><div style='display:flex;align-items:center;gap:14px'><b class='stn'>${ar(s0)}</b><div><b style='font-size:21px'>أيام الحماس</b><div class='mut'>أطول سلسلة: ${ar(best)}</div><div class='mut'>الهدف القادم: ${ar(nextMs(s0))}</div></div></div><div class='pg2' style='margin:12px 0 2px'><i style='width:${Math.min(100,s0/nextMs(s0)*100)}%'></i></div>${weekStrip()}</div><div class='g stt' style='margin-top:12px'>${tl(ds.length,'أيام الالتزام')+tl(ds.filter(d=>d.startsWith(mk)).length,'أيام هذا الشهر')+tl((td.r||0)+(td.t||0),'تكرارات اليوم')+tl(SG.r+SG.t,'مجموع التكرارات')+tl(SG.t,'تسبيحات')+tl(best,'أطول سلسلة')}</div><h2>تقدّم اليوم</h2><div class='g'>${pr('أذكار الصباح','m')}${pr('أذكار المساء','e')}</div><h2>هذا الشهر</h2><div class='g'>${heat()}</div><h2>الأوسمة</h2><div class='g'><div class='chs' style='padding-top:12px'>${bd.map(([l,o])=>`<span class='ch ${o?'on':''}' style='opacity:${o?1:.45}'>${l}</span>`).join('')}</div></div>`}
TABS.length=0;TABS.push(['h','الرئيسية'],['m','الصباح'],['e','المساء'],['o','أذكار'],['s','الإعدادات']);
const TT={h:'ذكر ونور',m:'أذكار الصباح',e:'أذكار المساء',o:'الأذكار',w:'وردي',t:'المسبحة',p:'إنجازي',s:'الإعدادات'};
const _r7=render;render=function(){_r7();document.querySelector('header').classList.toggle('hm',tab==='h');$('gr').textContent=TT[tab]||'';if(tab==='h')$('sk').textContent=greet();$('rst').style.display=['m','e','w'].includes(tab)?'':'none';if(tab==='h')viewH()};

S.en=false;
{const rs=[{f:'شكر النعمة',n:1,m:'اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ',e:'اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ'},{n:3,t:'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ'},{n:3,t:'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ'},{n:3,t:'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا'},{f:'الصلاة على النبي ﷺ',n:10,t:'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ'}];C.splice(9,0,...rs);C.forEach(x=>{x.en=undefined});G.flatMap(g=>g.i).forEach(x=>{x.en=undefined});
const L3=C.filter(x=>x.n===100);L3.forEach(x=>C.splice(C.indexOf(x),1));C.push(...L3)}
const _vS6=viewS;viewS=function(){_vS6();const q=document.querySelector(`[data-s='en:t']`);if(q)q.remove();};
const _vS8=viewS;viewS=function(){_vS8();const q=document.querySelector(`[data-s='fd:t']`);if(q)q.remove()};

{const DR=['مصرِّف القلوب','المغفرة الشاملة','ظلمتُ نفسي','الاستعاذة من الشر','دوام النعمة','سورة آل عمران','سورة الأنبياء','سورة الأعراف','سورة طه','كلمتان خفيفتان على اللسان','الباقيات الصالحات','الاستغفار'].map(nz);for(let i=C.length-1;i>=0;i--)if(C[i].f&&DR.includes(nz(C[i].f)))C.splice(i,1)}
let OC=null;
const pl=n=>n===1?'ذكر':n===2?'ذكران':n<=10?'أذكار':'ذكرًا';
const _en2=entries;entries=function(){if(tab==='o'&&!QS.trim()){if(OC===null)return[];return G[OC].i.map((x,i)=>({x,k:'o'+OC+'-'+i}))}return _en2()};
const _r8=render;render=function(){_r8();if(tab!=='o')return;const L=$('ls');if(QS.trim()){L.innerHTML=searchCategoryMarkup106(QS);return}if(OC===null)L.innerHTML=`<div class='tiles ot'>${G.map((g,i)=>`<div class='tile' data-act='oc:${i}' style='--k:${i}'>${g.g}<small>${ar(g.i.length)} ${pl(g.i.length)}</small></div>`).join('')}</div>`;else L.insertAdjacentHTML('afterbegin',`<div class='ob'><button class='ch' data-act='oback'>‹ الأقسام</button><b>${G[OC].g}</b></div>`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b&&b.dataset.t==='o'&&tab==='o')OC=null},true);
{const o0=G[1].i[0],o1=G[1].i[1],g=G[12].i,k=Math.max(g.findIndex(x=>x.f==='خواتيم سورة البقرة'),4);
g.splice(k+1,0,{...o0},{f:'تفويض الأمر',n:1,t:'اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ'},{f:'عند وضع الجنب',n:1,t:'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ'},{...o1})}
G.splice(1,1);
// Append only. Existing category positions also identify saved progress.
// Each record keeps its original source alongside the text.
const additionalGroups177=[["الصلاة وقيام الليل",[["دعاء استفتاح آخر","اللهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اللهُمَّ نَقِّنِي مِنْ خَطَايَايَ كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، اللهُمَّ اغْسِلْنِي مِنْ خَطَايَايَ بِالثَّلْجِ وَالْمَاءِ وَالْبَرَدِ","b744"],
  ["دعاء في الصلاة","اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ، وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ","b834"],
  ["التعوّذ في الصلاة","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَمِنْ عَذَابِ النَّارِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ","b1377"],
  ["بعد السلام من الصلاة","لاَ إِلَهَ إِلاَّ اللَّهُ، وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمْدُ، وَهْوَ عَلَى كُلِّ شَىْءٍ قَدِيرٌ، اللَّهُمَّ لاَ مَانِعَ لِمَا أَعْطَيْتَ، وَلاَ مُعْطِيَ لِمَا مَنَعْتَ، وَلاَ يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ","b6330"],
  ["الاستعاذة دبر الصلاة","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبُخْلِ، وَأَعوذُ بِكَ مِنَ الْجُبْنِ، وَأَعُوذُ بِكَ مِنْ أَنْ أُرَدَّ إِلَى أَرْذَلِ الْعُمُرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الدُّنْيَا وَعَذَابِ الْقَبْرِ","b6370"],
  ["دعاء النور في الليل","اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي بَصَرِي نُورًا، وَفِي سَمْعِي نُورًا، وَعَنْ يَمِينِي نُورًا، وَعَنْ يَسَارِي نُورًا، وَفَوْقِي نُورًا، وَتَحْتِي نُورًا، وَأَمَامِي نُورًا، وَخَلْفِي نُورًا، وَاجْعَلْ لِي نُورًا","b6316"],
  ["عند الاستيقاظ ليلًا","لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَريكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، سُبْحَانَ اللَّهِ، وَالْحَمْدُ للَّهِ، وَلاَ إِلَهَ إِلاَّ اللَّهُ، وَاللَّهُ أَكبَرُ، وَلاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ الْعَلِيِّ الْعَظِيمِ، رَبِّ اغْفرْ لِي","b1154"]]],
  ["النوم والسفر والمطر",[["عند أخذ المضجع","اللَّهُمَّ خَلَقْتَ نَفْسِي وَأَنْتَ تَوَفَّاهَا لَكَ مَمَاتُهَا وَمَحْيَاهَا إِنْ أَحْيَيْتَهَا فَاحْفَظْهَا وَإِنْ أَمَتَّهَا فَاغْفِرْ لَهَا اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ","m2712"],
  ["عند النوم وطلب قضاء الدَّين","اللَّهُمَّ رَبَّ السَّمَاوَاتِ وَرَبَّ الأَرْضِ وَرَبَّ الْعَرْشِ الْعَظِيمِ رَبَّنَا وَرَبَّ كُلِّ شَىْءٍ فَالِقَ الْحَبِّ وَالنَّوَى وَمُنْزِلَ التَّوْرَاةِ وَالإِنْجِيلِ وَالْفُرْقَانِ أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَىْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ اللَّهُمَّ أَنْتَ الأَوَّلُ فَلَيْسَ قَبْلَكَ شَىْءٌ وَأَنْتَ الآخِرُ فَلَيْسَ بَعْدَكَ شَىْءٌ وَأَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَىْءٌ وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَىْءٌ اقْضِ عَنَّا الدَّيْنَ وَأَغْنِنَا مِنَ الْفَقْرِ","m2713a"],
  ["عند الرجوع من سفر على مرتفع بعد التكبير ثلاثًا","لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَىْءٍ قَدِيرٌ، آيِبُونَ تَائِبُونَ عَابِدُونَ سَاجِدُونَ لِرَبِّنَا حَامِدُونَ، صَدَقَ اللَّهُ وَعْدَهُ وَنَصَرَ عَبْدَهُ وَهَزَمَ الأَحْزَابَ وَحْدَهُ","b1797"],
  ["بعد نزول المطر","مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ.","b1038"],
  ["عند الخوف من ضرر المطر","اللَّهُمَّ حَوَالَيْنَا وَلاَ عَلَيْنَا","b6342"],
  ["عند رفع المائدة","الْحَمْدُ لِلَّهِ حَمْداً كَثِيراً طَيِّباً مُبَارَكاً فِيهِ، غَيْرَ مَكْفِيٍّ وَلاَ مُوَدَّعٍ، وَلاَ مُسْتَغْنَىً عَنْهُ رَبَّنَا","b5458"]]],
  ["الأهل والمرض",[["تعويذ الصغار","أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لاَمَّةٍ","b3371"],
  ["الدعاء بالبركة لمن تحب","اللَّهُمَّ أَكْثِرْ مَالَهُ وَوَلَدَهُ، وَبَارِكْ لَهُ فِيمَا أَعْطَيْتَهُ","b6334"],
  ["رقية المريض مع المسح باليد اليمنى","أَذْهِبِ الْبَاسَ، رَبَّ النَّاسِ، وَاشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا","b5743"],
  ["عند اشتداد الضرّ وخشية تمنّي الموت","اللَّهُمَّ أَحْيِنِي مَا كَانَتِ الْحَيَاةُ خَيْرًا لِي، وَتَوَفَّنِي إِذَا كَانَتِ الْوَفَاةُ خَيْرًا لِي","b5671"],
  ["من دعاء النبي ﷺ عند الوفاة","اللَّهُمَّ الرَّفِيقَ الأَعْلَى","b6348"]]],
  ["الاستعاذة وتزكية النفس",[["تزكية النفس والعلم النافع","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ وَالْجُبْنِ وَالْبُخْلِ وَالْهَرَمِ وَعَذَابِ الْقَبْرِ اللَّهُمَّ آتِ نَفْسِي تَقْوَاهَا وَزَكِّهَا أَنْتَ خَيْرُ مَنْ زَكَّاهَا أَنْتَ وَلِيُّهَا وَمَوْلاَهَا اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لاَ يَنْفَعُ وَمِنْ قَلْبٍ لاَ يَخْشَعُ وَمِنْ نَفْسٍ لاَ تَشْبَعُ وَمِنْ دَعْوَةٍ لاَ يُسْتَجَابُ لَهَا","m2722"],
  ["الاستعاذة من شرّ الأعمال","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ مَا عَمِلْتُ وَمِنْ شَرِّ مَا لَمْ أَعْمَلْ","m2716a"],
  ["التوكّل والاستعاذة من الضلال","اللَّهُمَّ لَكَ أَسْلَمْتُ وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ وَإِلَيْكَ أَنَبْتُ وَبِكَ خَاصَمْتُ اللَّهُمَّ إِنِّي أَعُوذُ بِعِزَّتِكَ لاَ إِلَهَ إِلاَّ أَنْتَ أَنْ تُضِلَّنِي أَنْتَ الْحَىُّ الَّذِي لاَ يَمُوتُ وَالْجِنُّ وَالإِنْسُ يَمُوتُونَ","m2717"],
  ["طلب المغفرة","رَبِّ اغْفِرْ لِي خَطِيئَتِي وَجَهْلِي، وَإِسْرَافِي فِي أَمْرِي كُلِّهِ، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، اللَّهُمَّ اغْفِرْ لِي خَطَايَايَ، وَعَمْدِي وَجَهْلِي وَهَزْلِي، وَكُلُّ ذَلِكَ عِنْدِي، اللَّهُمَّ اغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، أَنْتَ المُقَدِّمُ وَأَنْتَ المُؤَخِّرُ، وَأَنْتَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ","m2719a"],
  ["الهدى والسداد","اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالسَّدَادَ","m2725b"],
  ["العجز وفتنة المحيا والممات","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ، وَالْكَسَلِ، وَالْجُبْنِ، وَالْهَرَمِ، وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ","b6367"],
  ["الاستعاذة وغسل الخطايا","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكَسَلِ وَالْهَرَمِ، وَالْمَأْثَمِ وَالْمَغْرَمِ، وَمِنْ فِتْنَةِ الْقَبْرِ وَعَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ النَّارِ وَعَذَابِ النَّارِ، وَمِنْ شَرِّ فِتْنَةِ الْغِنَى، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْفَقْرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ، اللَّهُمَّ اغْسِلْ عَنِّي خَطَايَاىَ بِمَاءِ الثَّلْجِ وَالْبَرَدِ، وَنَقِّ قَلْبِي مِنَ الْخَطَايَا، كَمَا نَقَّيْتَ الثَّوْبَ الأَبْيَضَ مِنَ الدَّنَسِ، وَبَاعِدْ بَيْنِي وَبَيْنَ خَطَايَاىَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ","b6368"],
  ["الاستعاذة من الكسل والجبن","اللهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ وَالْجُبْنِ وَالْبُخْلِ وَالْهَرَمِ وَعَذَابِ الْقَبْرِ","b6371"],
  ["الاستعاذة من الفتن","اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ فِتْنَةِ النَّارِ وَمِنْ عَذَابِ النَّارِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْقَبْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْغِنَى، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْفَقْرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ","b6376"]]],
  ["الثبات والهداية",[["ثبات القلب","رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ ٱلْوَهَّابُ","q3:8"],
  ["الإيمان والاتباع","رَبَّنَآ ءَامَنَّا بِمَآ أَنزَلْتَ وَٱتَّبَعْنَا ٱلرَّسُولَ فَٱكْتُبْنَا مَعَ ٱلشَّٰهِدِينَ","q3:53"],
  ["المغفرة والثبات","رَبَّنَا ٱغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِىٓ أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَٱنصُرْنَا عَلَى ٱلْقَوْمِ ٱلْكَٰفِرِينَ","q3:147"],
  ["الصبر والثبات","رَبَّنَآ أَفْرِغْ عَلَيْنَا صَبْرًۭا وَثَبِّتْ أَقْدَامَنَا وَٱنصُرْنَا عَلَى ٱلْقَوْمِ ٱلْكَٰفِرِينَ","q2:250"],
  ["الرحمة والرشد","رَبَّنَآ ءَاتِنَا مِن لَّدُنكَ رَحْمَةًۭ وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًۭا","q18:10"],
  ["الحكمة وصحبة الصالحين","رَبِّ هَبْ لِى حُكْمًۭا وَأَلْحِقْنِى بِٱلصَّٰلِحِينَ ۝ وَٱجْعَل لِّى لِسَانَ صِدْقٍۢ فِى ٱلْءَاخِرِينَ ۝ وَٱجْعَلْنِى مِن وَرَثَةِ جَنَّةِ ٱلنَّعِيمِ","q26:83"],
  ["التوكّل والإنابة","رَّبَّنَا عَلَيْكَ تَوَكَّلْنَا وَإِلَيْكَ أَنَبْنَا وَإِلَيْكَ ٱلْمَصِيرُ","q60:4"],
  ["تمام النور","رَبَّنَآ أَتْمِمْ لَنَا نُورَنَا وَٱغْفِرْ لَنَآ ۖ إِنَّكَ عَلَىٰ كُلِّ شَىْءٍۢ قَدِيرٌۭ","q66:8"]]],
  ["الرحمة والمغفرة",[["قبول العمل","رَبَّنَا تَقَبَّلْ مِنَّآ ۖ إِنَّكَ أَنتَ ٱلسَّمِيعُ ٱلْعَلِيمُ","q2:127"],
  ["التوبة والإسلام","رَبَّنَا وَٱجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِن ذُرِّيَّتِنَآ أُمَّةًۭ مُّسْلِمَةًۭ لَّكَ وَأَرِنَا مَنَاسِكَنَا وَتُبْ عَلَيْنَآ ۖ إِنَّكَ أَنتَ ٱلتَّوَّابُ ٱلرَّحِيمُ","q2:128"],
  ["المغفرة والوقاية","رَبَّنَآ إِنَّنَآ ءَامَنَّا فَٱغْفِرْ لَنَا ذُنُوبَنَا وَقِنَا عَذَابَ ٱلنَّارِ","q3:16"],
  ["دعاء أولي الألباب","رَّبَّنَآ إِنَّنَا سَمِعْنَا مُنَادِيًۭا يُنَادِى لِلْإِيمَٰنِ أَنْ ءَامِنُوا۟ بِرَبِّكُمْ فَـَٔامَنَّا ۚ رَبَّنَا فَٱغْفِرْ لَنَا ذُنُوبَنَا وَكَفِّرْ عَنَّا سَيِّـَٔاتِنَا وَتَوَفَّنَا مَعَ ٱلْأَبْرَارِ ۝ رَبَّنَا وَءَاتِنَا مَا وَعَدتَّنَا عَلَىٰ رُسُلِكَ وَلَا تُخْزِنَا يَوْمَ ٱلْقِيَٰمَةِ ۗ إِنَّكَ لَا تُخْلِفُ ٱلْمِيعَادَ","q3:193"],
  ["المغفرة والرحمة","رَبَّنَآ ءَامَنَّا فَٱغْفِرْ لَنَا وَٱرْحَمْنَا وَأَنتَ خَيْرُ ٱلرَّٰحِمِينَ","q23:109"],
  ["سؤال الرحمة","رَّبِّ ٱغْفِرْ وَٱرْحَمْ وَأَنتَ خَيْرُ ٱلرَّٰحِمِينَ","q23:118"],
  ["الوقاية من النار","رَبَّنَا ٱصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ ۖ إِنَّ عَذَابَهَا كَانَ غَرَامًا","q25:65"],
  ["الدعاء للمؤمنين","رَبَّنَا ٱغْفِرْ لَنَا وَلِإِخْوَٰنِنَا ٱلَّذِينَ سَبَقُونَا بِٱلْإِيمَٰنِ وَلَا تَجْعَلْ فِى قُلُوبِنَا غِلًّۭا لِّلَّذِينَ ءَامَنُوا۟ رَبَّنَآ إِنَّكَ رَءُوفٌۭ رَّحِيمٌ","q59:10"],
  ["العفو والوقاية من الفتنة","رَبَّنَا لَا تَجْعَلْنَا فِتْنَةًۭ لِّلَّذِينَ كَفَرُوا۟ وَٱغْفِرْ لَنَا رَبَّنَآ ۖ إِنَّكَ أَنتَ ٱلْعَزِيزُ ٱلْحَكِيمُ","q60:5"]]],
  ["الأهل والذرية والشكر",[["الذرية الطيبة","رَبِّ هَبْ لِى مِن لَّدُنكَ ذُرِّيَّةًۭ طَيِّبَةً ۖ إِنَّكَ سَمِيعُ ٱلدُّعَآءِ","q3:38"],
  ["إقامة الصلاة","رَبِّ ٱجْعَلْنِى مُقِيمَ ٱلصَّلَوٰةِ وَمِن ذُرِّيَّتِى ۚ رَبَّنَا وَتَقَبَّلْ دُعَآءِ","q14:40"],
  ["للوالدين والمؤمنين","رَبَّنَا ٱغْفِرْ لِى وَلِوَٰلِدَىَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ ٱلْحِسَابُ","q14:41"],
  ["دعاء زكريا","رَبِّ لَا تَذَرْنِى فَرْدًۭا وَأَنتَ خَيْرُ ٱلْوَٰرِثِينَ","q21:89"],
  ["شكر النعمة","رَبِّ أَوْزِعْنِىٓ أَنْ أَشْكُرَ نِعْمَتَكَ ٱلَّتِىٓ أَنْعَمْتَ عَلَىَّ وَعَلَىٰ وَٰلِدَىَّ وَأَنْ أَعْمَلَ صَٰلِحًۭا تَرْضَىٰهُ وَأَدْخِلْنِى بِرَحْمَتِكَ فِى عِبَادِكَ ٱلصَّٰلِحِينَ","q27:19"],
  ["طلب الولد الصالح","رَبِّ هَبْ لِى مِنَ ٱلصَّٰلِحِينَ","q37:100"],
  ["صلاح الذرية","رَبِّ أَوْزِعْنِىٓ أَنْ أَشْكُرَ نِعْمَتَكَ ٱلَّتِىٓ أَنْعَمْتَ عَلَىَّ وَعَلَىٰ وَٰلِدَىَّ وَأَنْ أَعْمَلَ صَٰلِحًۭا تَرْضَىٰهُ وَأَصْلِحْ لِى فِى ذُرِّيَّتِىٓ ۖ إِنِّى تُبْتُ إِلَيْكَ وَإِنِّى مِنَ ٱلْمُسْلِمِينَ","q46:15"]]],
  ["الفرج والنجاة",[["النجاة من الظلم","رَبَّنَا لَا تَجْعَلْنَا مَعَ ٱلْقَوْمِ ٱلظَّٰلِمِينَ","q7:47"],
  ["الفصل بالحق","رَبَّنَا ٱفْتَحْ بَيْنَنَا وَبَيْنَ قَوْمِنَا بِٱلْحَقِّ وَأَنتَ خَيْرُ ٱلْفَٰتِحِينَ","q7:89"],
  ["النجاة برحمة الله","عَلَى ٱللَّهِ تَوَكَّلۡنَا رَبَّنَا لَا تَجۡعَلۡنَا فِتۡنَةٗ لِّلۡقَوۡمِ ٱلظَّٰلِمِينَ ﴿٨٥﴾ وَنَجِّنَا بِرَحۡمَتِكَ مِنَ ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ ﴿٨٦﴾","q10:85-86"],
  ["دعاء أيوب","أَنِّى مَسَّنِىَ ٱلضُّرُّ وَأَنتَ أَرْحَمُ ٱلرَّٰحِمِينَ","q21:83"],
  ["المنزل المبارك","رَّبِّ أَنزِلْنِى مُنزَلًۭا مُّبَارَكًۭا وَأَنتَ خَيْرُ ٱلْمُنزِلِينَ","q23:29"],
  ["الاستعاذة من الشياطين","رَّبِّ أَعُوذُ بِكَ مِنْ هَمَزَٰتِ ٱلشَّيَٰطِينِ ۝ وَأَعُوذُ بِكَ رَبِّ أَن يَحْضُرُونِ","q23:97"],
  ["النجاة من الظالمين","رَبِّ نَجِّنِى مِنَ ٱلْقَوْمِ ٱلظَّٰلِمِينَ","q28:21"],
  ["الافتقار إلى الله","رَبِّ إِنِّى لِمَآ أَنزَلْتَ إِلَىَّ مِنْ خَيْرٍۢ فَقِيرٌۭ","q28:24"]]]];
for(const [g,items] of additionalGroups177){
  G.push({g,i:items.map(([f,t])=>({f,t,n:1}))});
  categoryRefs.push(items.map(([, ,ref])=>ref));
}

const _vS9=viewS;viewS=function(){_vS9();const e=[...document.querySelectorAll('.nt2')].find(x=>x.textContent.includes('الإصدار'));if(e)e.insertAdjacentHTML('beforeend',`<br><a href='privacy.html'>سياسة الخصوصية</a> · <a href='terms.html'>شروط الاستخدام</a>`)};
render();

function escapeUserText(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const backupKeys=['adhkar-days','adhkar-days100','adhkar-mem','adhkar-set','adhkar-stats','adhkar-tz','adhkar-v1','adhkar-wird','adhkar-favorites-v1','adhkar-reminders','adhkar-visit-days-legacy','adhkar-completion-migrated-171'];
const settings13=viewS;viewS=function(){settings13();let nickname='';try{nickname=DhikrStore.getItem('dhikr-local-name')||''}catch(_){}document.getElementById('ls').insertAdjacentHTML('beforeend',`<h2>بياناتي الخاصة</h2><div class="g"><p>اسم اختياري لهذا الجهاز فقط، دون بريد إلكتروني أو حساب على الإنترنت. لا يمكن استعادة البيانات على جهاز آخر بالاسم، ولا منع تكرار الأسماء بين الأجهزة.</p><label for="localName13">اسم المستخدم المحلي</label><input id="localName13" type="text" maxlength="30" autocomplete="nickname" placeholder="اكتب اسمًا اختياريًا" value="${escapeUserText(nickname)}"><div class="chs"><button class="ch" id="saveName13">حفظ الاسم</button><button class="ch" id="test13">اختبار الإشعار</button></div><p class="mut">تبقى بياناتك محفوظة في هذا المتصفح. حذف بيانات الموقع يحذف تقدمك. لا توجد كلمة مرور لأن التخزين المحلي ليس حسابًا آمنًا.</p><details><summary>النسخ الاحتياطي (اختياري)</summary><div class="chs"><button class="ch" id="backup13">تصدير بياناتي</button><button class="ch" id="restore13">استعادة نسخة</button></div></details><input hidden type="file" id="file13" accept="application/json,.json"><p id="status13" role="status"></p></div>`)};
function rollover13(){if(st.d!==today()){st={d:today(),c:{}};save();render()}ap();setImg()}
let homePeriod175=new Date().getHours()<17;
setInterval(()=>{const morning=new Date().getHours()<17;if(morning!==homePeriod175){homePeriod175=morning;if(tab==='h')render()}},30000);
setInterval(rollover13,30000);addEventListener('focus',rollover13);document.addEventListener('visibilitychange',()=>{if(!document.hidden)rollover13()});
document.addEventListener('click',async e=>{const id=e.target.id;if(id==='saveName13'){const el=document.getElementById('localName13');const name=(el?.value||'').trim();if(name.length>30){toast('الاسم طويل جدًا');return}try{if(name)DhikrStore.setItem('dhikr-local-name',name);else DhikrStore.removeItem('dhikr-local-name');toast('تم حفظ الاسم على هذا الجهاز')}catch(_){toast('تعذر حفظ الاسم')}return}if(id==='backup13'){try{const data={};for(const k of backupKeys){const v=DhikrStore.getItem(k);if(v!==null)data[k]=JSON.parse(v)}const u=URL.createObjectURL(new Blob([JSON.stringify({version:1,data})],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='dhikr-private-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}catch(_){toast('تعذر تصدير البيانات')}}if(id==='restore13')document.getElementById('file13').click();if(id==='test13'){const status=document.getElementById('status13');if(!('Notification' in window)){status.textContent='الإشعارات غير مدعومة هنا';return}try{if(Notification.permission==='default')await Notification.requestPermission();status.textContent=await showDhikrNotification('هذا إشعار تجريبي','dhikr-test')?'تم إرسال إشعار تجريبي':'تعذر الإرسال. تحقق من إذن المتصفح وإعدادات الهاتف.'}catch(_){status.textContent='تعذر إرسال الإشعار'}}});
document.addEventListener('change',async e=>{if(e.target.id!=='file13')return;try{const f=e.target.files[0];if(!f||f.size>2000000)throw Error();const b=JSON.parse(await f.text());if(b.version!==1||!b.data||typeof b.data!=='object'||/[<>]/.test(JSON.stringify(b.data)))throw Error();if(!confirm(DhikrLocale.t('استبدال بياناتك الحالية بالنسخة الاحتياطية؟')))return;for(const k of backupKeys){if(Object.prototype.hasOwnProperty.call(b.data,k))DhikrStore.setItem(k,JSON.stringify(b.data[k]))}location.reload()}catch(_){toast('تعذر استعادة النسخة؛ تحقق من الملف')}});

/* دخول محلي اختياري — لا حساب سحابي ولا نقل بيانات بين الأجهزة. */
const LOCAL_LOGIN_VERSION='1.0.24';
/* Each local account has independent data. There is no cross-device synchronization. */
function localSalt(){
  const data=new Uint8Array(16);crypto.getRandomValues(data);
  return btoa(String.fromCharCode(...data));
}
async function localPasswordHash(pass,salt){
  if(!crypto?.subtle)throw new Error('crypto unavailable');
  const bytes=Uint8Array.from(atob(salt),ch=>ch.charCodeAt(0));
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:bytes,iterations:150000,hash:'SHA-256'},key,256);
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}
const settingsWithLocalLogin=viewS;
viewS=function(){
  settingsWithLocalLogin();
  const oldInput=document.getElementById('localName13');
  const panel=oldInput?.closest('.g');
  if(!panel)return;
  const person=DhikrStore.currentProfile();
  const profiles=DhikrStore.accounts();
  let ui='';
  if(person){
    ui='<div class="profile-welcome"><strong>ملفك: '+escapeUserText(person.name)+'</strong><span>وردك ومفضّلتك وإنجازاتك خاصة بهذا الملف على جهازك.</span></div>'+
       '<div class="chs"><button class="ch on" type="button" data-local-action="logout">خروج والعودة للزائر</button>'+
       '<button class="ch" type="button" data-local-action="remove">حذف هذا الحساب المحلي</button></div>';
  }else{
    ui='<div class="profile-welcome"><strong>متابعة كزائر</strong><span>يمكنك استخدام التطبيق مباشرة. لإنجازات منفصلة على هذا الجهاز، أنشئ ملفًا اختياريًا باسم وكلمة مرور.</span></div>';
    if(profiles.length){
      ui+='<div class="local-auth-group"><h3>فتح ملفي المحفوظ</h3>'+
          '<label for="profileName14">اسم المستخدم</label><input id="profileName14" maxlength="30" autocomplete="username" placeholder="اسم المستخدم">'+
          '<label for="profilePassword14">كلمة المرور</label><div class="password-field"><input id="profilePassword14" type="password" maxlength="128" autocomplete="current-password" placeholder="كلمة المرور"><button type="button" class="password-eye" data-password-toggle="profilePassword14" aria-label="إظهار كلمة المرور" aria-pressed="false">إظهار</button></div>'+
          '<label class="local-import-option"><input id="profileRemember14" type="checkbox" checked> تذكّر دخولي على هذا الجهاز</label><button class="ch on" type="button" data-local-action="login">دخول إلى ملفي</button><p class="auth-inline-status" data-auth-message role="alert" aria-live="assertive"></p></div>';
    }
    ui+='<details class="local-auth-group" '+(profiles.length?'':'open')+'><summary>إنشاء ملف شخصي (اختياري)</summary>'+
         '<label for="profileNewName">اسم مستخدم جديد</label><input id="profileNewName" maxlength="30" autocomplete="off" placeholder="اسم مختلف عن الآخرين على هذا الجهاز">'+
         '<label for="profileNewPassword">كلمة المرور (٨ أحرف على الأقل)</label><div class="password-field"><input id="profileNewPassword" type="password" maxlength="128" autocomplete="new-password" placeholder="كلمة المرور"><button type="button" class="password-eye" data-password-toggle="profileNewPassword" aria-label="إظهار كلمة المرور" aria-pressed="false">إظهار</button></div>'+
         '<label for="profileNewConfirm">تأكيد كلمة المرور</label><div class="password-field"><input id="profileNewConfirm" type="password" maxlength="128" autocomplete="new-password" placeholder="إعادة كلمة المرور"><button type="button" class="password-eye" data-password-toggle="profileNewConfirm" aria-label="إظهار التأكيد" aria-pressed="false">إظهار</button></div><p id="passwordMatchHint" class="password-feedback" role="status" aria-live="polite"></p>'+
         '<label class="local-import-option"><input id="profileCarry" type="checkbox" checked> نقل تقدمي الحالي إلى ملفي</label>'+
         '<button class="ch on" type="button" data-local-action="create">إنشاء حسابي</button><p class="auth-inline-status" data-auth-message role="alert" aria-live="assertive"></p></details>';
  }
  panel.innerHTML=ui+
    '<p class="profile-note">حساب محلي لهذا الجهاز فقط. للمشاركة بين الأجهزة يلزم نظام مزامنة سحابي. إن كان الجهاز مشتركًا، لا تفعّل «تذكّر دخولي».</p>'+
    '<details class="profile-backup"><summary>الحفظ والاستعادة</summary><p class="nt2">لنقل التقدم إلى جهاز آخر: نزّل النسخة هنا واستعدها هناك. اسم المستخدم وكلمة المرور وحدهما لا ينقلان البيانات.</p><div class="chs"><button class="ch" id="backup13" type="button">تنزيل نسخة</button><button class="ch" id="restore13" type="button">استعادة ملف</button></div></details>'+
    '<div class="chs profile-refresh"><button class="ch" type="button" data-local-action="refresh">فحص تحديث التطبيق</button></div>'+
    '<input hidden type="file" id="file13" accept="application/json,.json">'+
    '<p class="mut">الإصدار ١.٠.٢٤</p><p id="status13" role="status"></p>';
};
document.addEventListener('click',async e=>{
  const button=e.target.closest('[data-local-action]');
  if(!button)return;
  e.preventDefault();
  const action=button.dataset.localAction;
  const status=document.getElementById('status13');
  const say=message=>{if(status)status.textContent=message;const near=button.closest('.local-auth-group')?.querySelector('[data-auth-message]');if(near)near.textContent=message};
  if(action==='refresh'){
    say('جارٍ فحص نسخة التطبيق…');
    try{
      const registration=await navigator.serviceWorker?.getRegistration();
      if(!registration){say('تعمل نسخة الويب حاليًا؛ يمكنك فتح الرابط لتحديثها.');return}
      await registration.update();
      say(registration.waiting?'تحديث جديد جاهز. أغلق التطبيق وافتحه ليظهر.':'تم فحص التحديثات؛ أنت تستخدم الإصدار ١.٠.٢٤.');
    }catch(_){say('تعذّر فحص التحديث بسبب الاتصال. جرّب لاحقًا.')}
    return;
  }
  if(action==='logout'){DhikrStore.logout();location.reload();return}
  if(action==='remove'){
    modal('<div class="g confirm-modal171" role="dialog" aria-modal="true" aria-label="حذف الحساب المحلي"><h2>تأكيد حذف الحساب المحلي</h2><p>سيُحذف هذا الملف وما بداخله من هذا المتصفح، ولا يمكن استعادته دون نسخة احتياطية.</p><div class="chs"><button type="button" class="ch on" data-local-action="confirm-remove">حذف نهائي</button><button type="button" class="ch" data-act="cls">إلغاء</button></div></div>');
    return;
  }
  if(action==='confirm-remove'){
    try{if(!DhikrStore.removeCurrent())throw Error('not-found');mclose();location.reload()}
    catch(_){say('تعذّر حذف الحساب المحلي. حاول مرة أخرى.')}
    return;
  }
  if(action!=='login'&&action!=='create')return;
  button.disabled=true;
  try{
    if(action==='login'){
      const name=(document.getElementById('profileName14')?.value||'').trim();
      const password=document.getElementById('profilePassword14')?.value||'';
      const profile=DhikrStore.findName(name);
      if(!profile||!password){say('الاسم أو كلمة المرور غير صحيح.');return}
      const hash=await localPasswordHash(password,profile.salt);
      if(hash!==profile.hash){say('الاسم أو كلمة المرور غير صحيح.');return}
      DhikrStore.login(profile.id,!!document.getElementById('profileRemember14')?.checked);
      location.reload();return;
    }
    const name=(document.getElementById('profileNewName')?.value||'').trim();
    const password=document.getElementById('profileNewPassword')?.value||'';
    const confirmPassword=document.getElementById('profileNewConfirm')?.value||'';
    const copyGuest=!!document.getElementById('profileCarry')?.checked;
    if(name.length<2||name.length>30){say('اختر اسم مستخدم من حرفين إلى ٣٠ حرفًا.');return}
    if(DhikrStore.findName(name)){say('هذا الاسم مستخدم بالفعل على هذا الجهاز. اختر اسمًا مختلفًا.');return}
    if(password.length<8){say('كلمة المرور يجب ألا تقل عن ٨ أحرف.');return}
    if(password!==confirmPassword){say('كلمتا المرور غير متطابقتين.');document.getElementById('profileNewConfirm')?.focus();return}
    say('جارٍ إنشاء الملف...');
    const salt=localSalt(),hash=await localPasswordHash(password,salt);
    const created=DhikrStore.addAccount({name,salt,hash},copyGuest);
    DhikrStore.login(created.id,true);
    location.reload();
  }catch(error){say(error?.message==='duplicate-name'?'الاسم مستخدم على هذا الجهاز، اختر اسمًا آخر.':'تعذّر حفظ الحساب. تأكد من السماح بتخزين بيانات هذا الموقع.')}
  finally{button.disabled=false}
});

/* Accessible inline password validation and optional reveal controls. */
function updateLocalPasswordFeedback(){
  const pass=document.getElementById('profileNewPassword');
  const confirm=document.getElementById('profileNewConfirm');
  const hint=document.getElementById('passwordMatchHint');
  if(!pass||!confirm||!hint)return;
  const p=pass.value,c=confirm.value;
  let message='';
  if(p&&p.length<8)message='استخدم ٨ أحرف على الأقل.';
  else if(c&&p!==c)message='كلمتا المرور غير متطابقتين.';
  else if(c&&p===c&&p.length>=8)message='✓ كلمتا المرور متطابقتان.';
  hint.textContent=message;
  hint.classList.toggle('password-error',!!message&&!message.startsWith('✓'));
  confirm.setAttribute('aria-invalid',String(!!c&&p!==c));
}
document.addEventListener('input',e=>{
  if(['profileNewPassword','profileNewConfirm'].includes(e.target?.id))updateLocalPasswordFeedback();
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Enter'||e.isComposing)return;
  const form=e.target.closest('.local-auth-group');
  if(!form||e.target.tagName!=='INPUT'||e.target.type==='checkbox')return;
  const submit=form.querySelector('[data-local-action="login"],[data-local-action="create"]');
  if(submit&&!submit.disabled){e.preventDefault();submit.click()}
});
document.addEventListener('click',e=>{
  const toggle=e.target.closest('[data-password-toggle]');
  if(!toggle)return;
  e.preventDefault();
  const field=document.getElementById(toggle.dataset.passwordToggle);
  if(!field)return;
  const visible=field.type==='password';
  field.type=visible?'text':'password';
  toggle.textContent=visible?'إخفاء':'إظهار';
  toggle.setAttribute('aria-pressed',String(visible));
  toggle.setAttribute('aria-label',(visible?'إخفاء':'إظهار')+' كلمة المرور');
  field.focus({preventScroll:true});
});
/* Keep product branding stable: release numbers remain internal to caches. */
render();

/* نسخة 1.3.5 — توثيق الهدف التلقائي من إنجازات الأيام المحفوظة فقط. */
function reconcileDhikrStreak(){
  // Preserve all valid visit dates locally, regardless of optional adhkar completion.
  const dayPattern=/^\d{4}-\d{2}-\d{2}$/;
  const normalized=[...new Set((Array.isArray(DY)?DY:[]).filter(k=>typeof k==='string'&&dayPattern.test(k)))].sort().slice(-400);
  if(JSON.stringify(normalized)!==JSON.stringify(DY)){
    DY=normalized;try{DhikrStore.setItem(DK,JSON.stringify(DY))}catch(_){}
  }
}
const viewHomeWithLogo=viewH;
viewH=function(){
  reconcileDhikrStreak();
  viewHomeWithLogo();
  const oldGoal=document.querySelector('#ls .hs');
  if(!oldGoal)return;
  const brand=document.createElement('section');
  brand.className='dhikr-brand-panel';
  brand.setAttribute('aria-label','ذكر ونور — ورد من الذكر، ونور للقلب');
  brand.innerHTML='<img class="dhikr-banner-illustration" src="assets/home-banner.svg" alt="ذكر ونور — ورد من الذكر، ونور للقلب، بلوحة زمردية وذهبية" decoding="async" fetchpriority="high">';
  oldGoal.before(brand);
};
/* تأكيد تحديث الواجهة بعد استرجاع التقدم أو فتح التطبيق. */
reconcileDhikrStreak();
render();

/* Favorites and section polish 1.4.1 — entirely local, no account required. */
const FAVORITES_KEY='adhkar-favorites-v1';
let FAV=[];
try{
  const savedFavorites=JSON.parse(DhikrStore.getItem(FAVORITES_KEY)||'[]');
  if(Array.isArray(savedFavorites))FAV=savedFavorites.filter(x=>x&&typeof x.id==='string'&&typeof x.t==='string').slice(0,150);
}catch(_){}
function saveFavorites(){
  try{DhikrStore.setItem(FAVORITES_KEY,JSON.stringify(FAV.slice(0,150)))}catch(_){}
}
function favoriteFromKey(key){
  const item=byKey(key);
  if(!item||typeof item.t!=='string'||!item.t.trim())return null;
  const title=item.f||'ذكر مختار';
  return {id:item.t.trim(),t:item.t,f:String(title),n:Math.max(1,Math.min(1000,Number(item.n)||1))};
}
function isFavorite(id){return FAV.some(x=>x.id===id)}
function refreshFavoriteButtons(){
  if(!['m','e','o','w'].includes(tab))return;
  document.querySelectorAll('#ls .c[data-k]').forEach(card=>{
    const item=favoriteFromKey(card.dataset.k);
    if(!item)return;
    const row=card.querySelector('.r');
    if(!row)return;
    let button=card.querySelector('[data-fav-toggle]');
    if(!button){
      button=document.createElement('button');
      button.type='button';button.className='fav-action';
      button.dataset.favToggle=card.dataset.k;
      row.appendChild(button);
    }
    const selected=isFavorite(item.id);
    button.textContent=selected?'♥':'♡';
    button.setAttribute('aria-pressed',String(selected));
    button.setAttribute('aria-label',selected?'إزالة من المفضلة':'إضافة إلى المفضلة');
    button.title=selected?'إزالة من المفضلة':'إضافة إلى المفضلة';
  });
}
function prettySection(name,icon,desc,kind){
  return '<section class="section-banner section-banner--'+kind+'">'+
    '<div class="section-banner-icon" aria-hidden="true">'+icon+'</div>'+
    '<div class="section-banner-copy"><strong>'+name+'</strong><span>'+desc+'</span></div></section>';
}
function viewFavorites(){
  clr();
  document.body.dataset.activeTab='f';
  document.querySelector('header')?.classList.remove('hm');
  $('gr').textContent='المفضلة';
  const subtitle=$('sk');if(subtitle)subtitle.textContent='مساحتك الخاصة للذكر';
  const reset=$('rst');if(reset)reset.style.display='none';
  const search=$('sbw');if(search)search.hidden=true;
  $('nv').innerHTML=[...TABS.slice(0,4),['f','المفضلة'],...TABS.slice(4)].map(([key,title])=>'<button class="'+(key==='f'?'on':'')+'" data-t="'+key+'">'+title+'</button>').join('');
  let body=prettySection('أذكاري المفضّلة','♥','احتفظ بما تحب قراءته، وأضفه إلى وردك متى شئت.','fav');
  body+='<div class="fav-toolbar"><span>'+ar(FAV.length)+' من الأذكار المحفوظة</span><button type="button" class="ch" data-go="o">تصفّح الأذكار</button></div>';
  if(!FAV.length){
    body+='<div class="g fav-empty"><div class="fav-empty-symbol" aria-hidden="true">♡</div><h2>المفضّلة فارغة حاليًا</h2><p>افتح أي ذكر واضغط علامة القلب لإضافته هنا. ستُحفظ المفضّلة على هذا الجهاز.</p><button class="ch on" type="button" data-go="o">تصفّح الأذكار الآن</button></div>';
  }else{
    FAV.forEach((item,index)=>{
      body+='<article class="g fav-item">'+
        '<div class="fav-item-heading"><span class="fav-gold">♥</span><strong>'+escapeUserText(item.f||'ذكر مختار')+'</strong></div>'+
        '<p class="t">'+escapeUserText(DhikrMeanings.published(item.t))+'</p>'+meaningMarkup(item.t,savedRef112(item))+
        '<div class="fav-item-footer"><span class="fav-note">'+ar(item.n)+' '+(item.n===1?'مرة':'مرات')+'</span>'+
        '<div class="chs"><button class="ch" type="button" data-fav-copy="'+index+'">نسخ</button>'+
        '<button class="ch" type="button" data-fav-ward="'+index+'">إضافة لوردي</button>'+
        '<button class="ch fav-remove" type="button" data-fav-remove="'+index+'">إزالة</button></div></div></article>';
    });
  }
  $('ls').innerHTML=body;
}
function decorateSections(){
  document.body.dataset.activeTab=tab;
  if(tab==='h'){
    const tiles=document.querySelector('#ls .tiles:not(.ot)');
    if(tiles&&!tiles.querySelector('[data-go="f"]'))tiles.insertAdjacentHTML('beforeend','<button type="button" class="tile tile-favorite" data-go="f"><span aria-hidden="true">♥</span> المفضّلة <small>'+ar(FAV.length)+' محفوظة</small></button>');
  }
  if(tab==='o'){
    const tiles=document.querySelector('#ls .tiles.ot');
    if(tiles&&OC===null&&!QS.trim()&&!tiles.querySelector('[data-go="f"]')){
      tiles.insertAdjacentHTML('afterbegin','<button type="button" class="tile tile-favorite" data-go="f"><span aria-hidden="true">♥</span> المفضّلة <small>'+ar(FAV.length)+' محفوظة</small></button>');
    }
    const list=$('ls');
    if(list&&!list.querySelector('.section-banner')){
      list.insertAdjacentHTML('afterbegin',prettySection(OC===null?'عالم الأذكار':'أذكار من كل مناسبة','✦',OC===null?'اختر قسمًا أو ابحث عن ذكر يناسب وقتك.':'اقرأ الأذكار، وأضف ما تحب إلى المفضّلة.','o'));
    }
  }
  if(tab==='w'&&!$('ls').querySelector('.section-banner')){
    $('ls').insertAdjacentHTML('afterbegin',prettySection('وردي الخاص','❋',W.length?ar(W.length)+' من الأذكار في وردك اليومي.':'اصنع وردك الخاص من الأذكار التي تختارها.','w'));
  }
  if(tab==='p'&&!$('ls').querySelector('.section-banner')){
    $('ls').insertAdjacentHTML('afterbegin',prettySection('رحلة الإنجاز','✧','كل يوم من المواظبة خطوة جميلة.','p'));
  }
  if(tab==='t'&&!$('ls').querySelector('.section-banner')){
    $('ls').insertAdjacentHTML('afterbegin',prettySection('المسبحة','◉','ذكرٌ خفيف، وعدادٌ يتابع تسبيحاتك.','t'));
  }
  refreshFavoriteButtons();
}
const renderBeforeFavorites=render;
render=function(){
  document.body.dataset.activeTab=tab;
  if(tab==='f'){viewFavorites();return}
  renderBeforeFavorites();
  decorateSections();
};
document.addEventListener('click',e=>{
  const favoriteButton=e.target.closest('[data-fav-toggle]');
  const removeButton=e.target.closest('[data-fav-remove]');
  const copyButton=e.target.closest('[data-fav-copy]');
  const wardButton=e.target.closest('[data-fav-ward]');
  if(!favoriteButton&&!removeButton&&!copyButton&&!wardButton)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(favoriteButton){
    const item=favoriteFromKey(favoriteButton.dataset.favToggle);
    if(!item)return;
    const index=FAV.findIndex(x=>x.id===item.id);
    if(index>=0)FAV.splice(index,1);
    else FAV.unshift(item);
    saveFavorites();refreshFavoriteButtons();return;
  }
  const button=removeButton||copyButton||wardButton;
  const i=Number(button.dataset.favRemove??button.dataset.favCopy??button.dataset.favWard);
  if(!Number.isInteger(i)||i<0||i>=FAV.length)return;
  const item=FAV[i];
  if(removeButton){
    FAV.splice(i,1);saveFavorites();viewFavorites();return;
  }
  if(copyButton){
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(DhikrMeanings.published(item.t)+' — ذكر ونور').then(()=>toast('تم نسخ الذكر')).catch(()=>toast('تعذّر النسخ'));}else{const field=document.createElement('textarea');field.value=item.t+' — ذكر ونور';document.body.appendChild(field);field.select();try{document.execCommand('copy');toast('تم نسخ الذكر')}catch(_){toast('تعذّر النسخ')}field.remove();}
    return;
  }
  if(wardButton){
    if(W.some(w=>w.t===item.t)){toast('هذا الذكر موجود في وردك بالفعل');return}
    W.push({f:item.f,t:item.t,n:item.n});
    sw();toast('تمت إضافة الذكر إلى وردك');return;
  }
},true);
render();

/* Offline calendar reminders 1.4.1: the phone Calendar can notify even after the website closes. */
const settingsWithCalendar=viewS;
viewS=function(){
  settingsWithCalendar();
  const timeInput=document.getElementById('t2');
  const panel=timeInput?.closest('.g');
  if(!panel||panel.querySelector('#exportCalendar16'))return;
  panel.insertAdjacentHTML('beforeend','<div class="calendar-setup"><h3>تذكير حتى عند إغلاق التطبيق</h3><p>يمكنك تنزيل مواعيد الأذكار اليومية، ثم إضافتها إلى تقويم هاتفك. بعد الاستيراد وتفعيل تنبيهات التقويم، يستطيع التقويم تذكيرك حتى عندما يكون «ذكر ونور» مغلقًا. إشعارات الموقع وحدها تعمل أثناء فتحه فقط.</p><button type="button" class="ch on" id="exportCalendar16">إضافة تذكيرات إلى تقويم الهاتف</button><p id="calendarStatus16" role="status" class="nt">اختر أوقات الصباح والمساء أعلاه أولًا. لا تُضِف الملف أكثر من مرة حتى لا تتكرر المواعيد.</p></div>');
};
function reminderCalendarDate(time){
  const match=/^([01]\d|2[0-3]):([0-5]\d)$/.exec(time||'');
  if(!match)return null;
  const d=new Date();d.setHours(Number(match[1]),Number(match[2]),0,0);
  if(d.getTime()<=Date.now())d.setDate(d.getDate()+1);
  const two=x=>String(x).padStart(2,'0');
  return String(d.getFullYear())+two(d.getMonth()+1)+two(d.getDate())+'T'+two(d.getHours())+two(d.getMinutes())+'00';
}
function reminderCalendarText(x){
  return String(x).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
}
function downloadDhikrCalendar(){
  const now=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
  const events=[['morning',validReminderTime122(S.t1,'06:00'),'أذكار الصباح'],['evening',validReminderTime122(S.t2,'17:00'),'أذكار المساء']];
  if(W.length)events.push(['wird',validReminderTime122(S.t3,'20:00'),'وردي الخاص']);
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dhikr and Nur//Daily reminders//AR','CALSCALE:GREGORIAN','METHOD:PUBLISH'];
  let count=0;
  for(const [id,time,title] of events){
    const start=reminderCalendarDate(time);
    if(!start)continue;
    const label=reminderCalendarText(title+' - ذكر ونور');
    lines.push('BEGIN:VEVENT','UID:dhikr-nur-'+id+'@ahmedalthawr0-prog.github.io','DTSTAMP:'+now,
      'DTSTART:'+start,'RRULE:FREQ=DAILY','SUMMARY:'+label,'DESCRIPTION:'+label,
      'BEGIN:VALARM','TRIGGER:-PT0M','ACTION:DISPLAY','DESCRIPTION:'+label,'END:VALARM','END:VEVENT');
    count++;
  }
  if(!count)throw new Error('Invalid reminder times');
  lines.push('END:VCALENDAR');
  const url=URL.createObjectURL(new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='dhikr-daily-reminders.ics';
  document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
  return count;
}
document.addEventListener('click',e=>{
  if(!e.target.closest('#exportCalendar16'))return;
  e.preventDefault();
  const status=document.getElementById('calendarStatus16');
  try{
    const n=downloadDhikrCalendar();
    if(status)status.textContent='تم تنزيل '+ar(n)+' من مواعيد الذكر. افتح الملف في تقويم الهاتف، وافق على إضافته، وفعّل إشعارات تطبيق التقويم. التنبيه بعد إغلاق الموقع يعتمد على التقويم.';
  }catch(_){if(status)status.textContent='تعذّر إعداد الملف. تأكد من صحة الأوقات أو أعد المحاولة.'}
},true);

/* Visual milestone roadmap without changing the saved streak calculation. */
const homeBeforeGoalSteps=viewH;
viewH=function(){
  homeBeforeGoalSteps();
  const panel=document.querySelector('#ls .hs');
  if(!panel||panel.querySelector('.goal-stages'))return;
  const completed=streak(),target=nextMs(completed);
  const stages=[3,7,14,30,60,100];
  const items=stages.map(days=>{
    const state=completed>=days?'reached':days===target?'current':'future';
    const status=completed>=days?'✓':days===target?'◉':'';
    return '<div class="goal-stage '+state+'" aria-label="هدف '+ar(days)+' يومًا '+(state==='reached'?'مكتمل':state==='current'?'حالي':'قادم')+'"><strong>'+ar(days)+'</strong><span>يوم</span><em>'+status+'</em></div>';
  }).join('');
  const hint=completed===0
    ?'يُحتسب اليوم تلقائيًا عند فتح التطبيق لأول مرة، مرة واحدة في اليوم.'
    :'أنجزت '+ar(completed)+' يومًا متتاليًا. عند بلوغ '+ar(target)+' يومًا ينتقل هدفك تلقائيًا إلى المرحلة التالية.';
  panel.insertAdjacentHTML('beforeend',
    '<div class="goal-stages"><h3>مراحل الحماس</h3><div class="goal-stage-track">'+items+
    '</div><p class="goal-stage-hint">'+hint+'</p></div>');
};
render();

/* Optional daily goal, step-through and Hijri calendar settings. */
let hijriCalendarOffset=0;
/* 1.7.2 — Navigable, keyboard-accessible Hijri calendar (Umm al-Qura when supported). */
let hijriSelectedDate171='';
const hijriOccasion171=(m,d)=>{
  const o=[];
  if(m===9){if(d===1)o.push('بداية رمضان');else o.push('شهر رمضان')}
  if(m===10&&d===1)o.push('عيد الفطر');
  if(m===12&&d===9)o.push('يوم عرفة');
  if(m===12&&d===10)o.push('عيد الأضحى');
  if(m===1&&d===10)o.push('عاشوراء');
  if(m===12&&d===13)o.push('من أيام التشريق');
  else if([13,14,15].includes(d))o.push('الأيام البيض');
  return o;
};
function whiteDaysNote103(month){
  return '<aside class="white-days-note103"><strong>الأيام البيض — كل شهر هجري</strong><p>يُستحب صيام أيام ١٣ و١٤ و١٥ من كل شهر هجري، وليس شهرًا معينًا.</p>'+
    '<a href="https://sunnah.com/tirmidhi:761" target="_blank" rel="noopener noreferrer">الترمذي ٧٦١ · حسن ↗</a>'+
    (month===9?'<p>في رمضان يكون صيام هذه الأيام ضمن صيام رمضان الواجب.</p>':'')+(month===12?'<p>تنبيه: ١٣ ذو الحجة من أيام التشريق، فلا يُصام إلا لمن لم يجد الهدي من الحجاج.</p><a href="https://sunnah.com/bukhari:1997,1998" target="_blank" rel="noopener noreferrer">البخاري ١٩٩٧–١٩٩٨ ↗</a>':'')+'</aside>';
}
function calendarDay171(ymd){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(ymd))throw Error('invalid-date');
  const [y,m,d]=ymd.split('-').map(Number);
  const date=new Date(y,m-1,d,12);
  if(date.getFullYear()!==y||date.getMonth()!==m-1||date.getDate()!==d)throw Error('invalid-date');
  return date;
}
function hijriDayDetails171(date){
  const part=hijriPartsFor(date),occasion=hijriOccasion171(part.month,part.day);
  const hijri=hijriDateLabel123(date);
  const gregorian=gregorianDateLabel123(date);
  return '<strong data-no-translate>'+escapeUserText(hijri)+'</strong><p data-no-translate>'+DhikrLocale.locale('الموافق ميلاديًا: ','Gregorian date: ','Gregoriaanse datum: ')+escapeUserText(gregorian)+'</p>'+
    (occasion.length?'<div class="hijri-occasion-detail">✦ '+occasion.join(' · ')+'</div>':'<p class="nt2">لا توجد مناسبة محددة مسجلة لهذا اليوم.</p>');
}
function hijriCalendarMarkup(offset=0){
  try{
    const todayDate=new Date(),date=new Date(todayDate.getFullYear(),todayDate.getMonth(),todayDate.getDate(),12);
    const original=hijriPartsFor(date),target=original.year*12+original.month-1+Math.max(-120,Math.min(120,Number(offset)||0));
    const year=Math.floor(target/12),month=target-year*12+1;
    const start=hijriMonthStart123(year,month),end=hijriMonthStart123(month===12?year+1:year,month===12?1:month+1);
    const first=hijriDateFromOrdinal123(start),p=hijriPartsFor(first);
    const monthLength=end-start;
    const title=hijriTitle122(p);
    const name=hijriName122(p);
    const headers=DhikrLocale.locale(calendarWeekdays123.ar,['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],['zo','ma','di','wo','do','vr','za']);
    let cells=headers.map(x=>'<span class="hijri-weekday" role="columnheader" data-no-translate>'+x+'</span>').join('');
    for(let i=0;i<first.getDay();i++)cells+='<span class="hijri-empty" aria-hidden="true"></span>';
    let d=first,firstKey=fd(first);
    const currentInMonth=p.year===original.year&&p.month===original.month;
    const currentlySelected=hijriSelectedDate171;
    let effectiveSelection=currentInMonth?fd(date):firstKey;
    if(currentlySelected){
      try{const h=hijriPartsFor(calendarDay171(currentlySelected));if(h.year===p.year&&h.month===p.month)effectiveSelection=currentlySelected}catch(_){}
    }
    for(let i=0;i<monthLength;i++){
      const part=hijriPartsFor(d);
      if(part.year!==p.year||part.month!==p.month)break;
      const isToday=fd(d)===fd(date);
      const active=fd(d)===effectiveSelection;
      const events=hijriOccasion171(part.month,part.day);
      const white=events.includes('الأيام البيض');
      const label=hijriDateLabel123(d)+(events.length?DhikrLocale.locale('، ',', ',', ')+events.map(DhikrLocale.t).join(DhikrLocale.locale('، ',', ',', ')):'');
      cells+='<button type="button" class="hijri-day'+(white?' white-day103':'')+(isToday?' is-today':'')+(active?' is-selected':'')+'" data-hijri-date="'+fd(d)+'" aria-label="'+escapeUserText(label)+'" aria-pressed="'+(active?'true':'false')+'"'+(isToday?' aria-current="date"':'')+'><b data-no-translate>'+hijriNumber122(part.day)+'</b><small data-no-translate>'+hijriNumber122(d.getDate())+DhikrLocale.locale('م',' G',' G')+'</small>'+(events.length?'<i aria-hidden="true">✦</i>':'')+'</button>';
      d=hijriDateFromOrdinal123(start+i+1);
    }
    const selected=effectiveSelection;
    const selectedDate=calendarDay171(selected);
    const years=[];
    for(let year=original.year-10;year<=original.year+10;year++)years.push('<option value="'+year+'"'+(year===p.year?' selected':'')+'>'+hijriNumber122(year)+'</option>');
    return '<div class="hijri-nav">'+
      '<button type="button" class="ch" data-hijri-step="-1" aria-label="الشهر الهجري السابق">السابق</button>'+
      '<strong data-no-translate aria-live="polite">'+hijriName122(p)+' <span class="hijri-year123">'+hijriNumber122(p.year)+DhikrLocale.locale(' هـ',' AH',' AH')+'</span></strong>'+
      '<button type="button" class="ch" data-hijri-step="1" aria-label="الشهر الهجري التالي">التالي</button></div>'+
      '<div class="hijri-jump171"><label for="hijriYear171">السنة الهجرية</label><select id="hijriYear171" aria-label="اختيار السنة الهجرية">'+years.join('')+'</select>'+
      '<button class="ch" type="button" data-hijri-today="1">اليوم</button></div>'+
      '<div class="hijri-grid" role="group" aria-label="'+DhikrLocale.locale('أيام ','Days of ','Dagen van ')+title+'">'+cells+'</div>'+
      '<div class="hijri-selected171" id="hijriSelected171" role="status" aria-live="polite">'+hijriDayDetails171(selectedDate)+'</div>'+whiteDaysNote103(p.month)+
      '<p class="nt2">'+(currentInMonth?'التاريخ الهجري اليوم موضح بإطار ذهبي.':'أنت تستعرض '+title+'، وليس الشهر الحالي. اضغط «اليوم» للعودة.')+' التواريخ الصغيرة ميلادية.</p>'+
      '<p class="nt2" data-no-translate>'+ (p.calendar==='islamic-umalqura'?DhikrLocale.locale('تقويم أم القرى — بيانات محلية تعمل دون إنترنت.','Umm al-Qura calendar — works offline.','Umm al-Qura-kalender — werkt offline.'):DhikrLocale.locale('تقويم هجري حسابي خارج نطاق بيانات أم القرى المحلية.','Calculated Hijri calendar outside the local Umm al-Qura range.','Berekende hijri-kalender buiten het lokale Umm al-Qura-bereik.'))+' '+DhikrLocale.locale('قد تختلف رؤية الهلال الرسمية في بلدك.','Official moon sightings in your country may differ.','De officiële maanwaarneming in je land kan verschillen.')+'</p>';
  }catch(_){return '<p class="nt" data-no-translate>'+DhikrLocale.locale('تعذّر قراءة تاريخ الجهاز. تحقّق من إعدادات التاريخ.','Unable to read the device date. Check your date settings.','De datum van het apparaat kon niet worden gelezen. Controleer de datuminstellingen.')+'</p>'}
}
/* 1.6.1 — keep the required adhkar visible and optionally remove completed cards. */
function addExtraSettings(){
  const list=document.getElementById('ls');
  if(!list||list.querySelector('#readingSettings161'))return;
  document.querySelector('.calendar-setup')?.remove();
  list.insertAdjacentHTML('afterbegin',
    '<h2>قراءة الأذكار</h2><div class="g" id="readingSettings161">'+
    '<div class="tg" data-s="showVirtues:t"><span>الفوائد</span><i class="'+(S.showVirtues?'on':'')+'"></i></div>'+
    '<div class="row">معاني الأذكار المنشورة</div><div class="chs" id="meaningOptions102">'+
    [['auto','حسب لغة الواجهة'],['on','إظهار دائمًا'],['off','إخفاء']].map(([value,label])=>'<button type="button" class="ch '+((S.meanings||'auto')===value?'on':'')+'" data-s="meanings:'+value+'" aria-pressed="'+((S.meanings||'auto')===value)+'">'+label+'</button>').join('')+
    '</div><div class="row">لغة الترجمة</div><div class="chs" id="meaningLanguage109">'+
    [['en','English'],['nl','Nederlands']].map(([value,label])=>'<button type="button" data-no-translate class="ch '+((meaningLanguage109())===value?'on':'')+'" data-s="meaningLanguage109:'+value+'" aria-pressed="'+((meaningLanguage109())===value)+'">'+label+'</button>').join('')+
    '</div><p class="nt2">تُقرأ الأذكار بالعربية.</p>'+
    '<details id="translationProvenance106"><summary>مصادر الترجمات المنشورة</summary><p class="nt2">نعرض الترجمة المتاحة مع مرجعها، ونبيّن اختلاف الصيغة.</p><div class="chs"><a class="ch" href="https://islamhouse.com/ar/books/2522/" target="_blank" rel="noopener noreferrer">IslamHouse.com</a><a class="ch" href="https://quranenc.com/en/home" target="_blank" rel="noopener noreferrer">QuranEnc.com</a><a class="ch" href="https://hadeethenc.com/en/home" target="_blank" rel="noopener noreferrer">HadeethEnc.com</a></div></details>'+
    '<details id="virtueHelp176"><summary>لماذا لا يظهر فضل لبعض الأذكار؟</summary><p class="nt2">عند غياب فضل موثّق، يمكنك فتح الدليل.</p></details>'+
    '<div class="row">عند إتمام الذكر في جميع الأقسام</div>'+
    '<div class="chs">'+
    '<button type="button" class="ch '+(!S.stepMode?'on':'')+'" data-step-mode="all">إبقاء المكتمل ظاهرًا</button>'+
    '<button type="button" class="ch '+(S.stepMode?'on':'')+'" data-step-mode="hide">إخفاء المكتمل</button></div>'+
    '<p class="nt2">يبقى خيار إظهار المكتمل متاحًا.</p>'+
    
    '</div>'+
    '<h2>التقويم الهجري</h2><div class="g"><details id="hijriCalendarSettings16"><summary>عرض التقويم الهجري</summary><div id="hijriCalendar16">'+hijriCalendarMarkup(hijriCalendarOffset)+'</div></details></div>'
  );

}
const viewSettingsBeforeExtra16=viewS;
viewS=function(){viewSettingsBeforeExtra16();addExtraSettings();decoratePortableData17()};
function applyStepCards(animate=false){
  if(!['m','e','o','w'].includes(tab))return;
  const list=document.getElementById('ls');if(!list)return;
  const cards=[...list.querySelectorAll('.c[data-k]')];
  const completed=cards.filter(card=>card.classList.contains('done'));
  const revealed=list.dataset.showCompleted103==='1';
  const hiding=!!S.stepMode&&!revealed;
  for(const card of cards){
    const shouldHide=hiding&&card.classList.contains('done');
    if(!shouldHide){card.hidden=false;card.classList.remove('dhikr-card-hiding');continue}
    if(card.hidden||card.dataset.hiding==='1')continue;
    if(!animate||matchMedia('(prefers-reduced-motion: reduce)').matches){card.hidden=true;continue}
    card.dataset.hiding='1';card.classList.add('dhikr-card-hiding');
    setTimeout(()=>{if(!card.isConnected)return;if(S.stepMode&&list.dataset.showCompleted103!=='1'&&card.classList.contains('done'))card.hidden=true;card.classList.remove('dhikr-card-hiding');delete card.dataset.hiding},390);
  }
  let notice=list.querySelector('.dhikr-step-notice');
  if(!S.stepMode||!completed.length){notice?.remove();return}
  if(!notice){
    notice=document.createElement('div');notice.className='dhikr-step-notice';
    notice.innerHTML='<span aria-live="polite"></span><button type="button" class="ch" data-completed103="1"></button>';
    cards[0].before(notice);
  }
  notice.querySelector('span').textContent=DhikrLocale.locale('المكتمل: '+ar(completed.length),'Completed: '+completed.length);
  const button=notice.querySelector('button');
  button.textContent=revealed?'إخفاء المكتمل':'عرض المكتمل';
  button.setAttribute('aria-pressed',String(revealed));
}
const renderBeforeStepCards16=render;
render=function(){
  delete document.getElementById("ls").dataset.showCompleted103;
  renderBeforeStepCards16();
  applyStepCards();
  if(tab==='h'){
    const goal=document.querySelector('#ls .hs');
    if(goal){
      const hint=goal.querySelector('.goal-stage-hint');
      if(hint){
        const target=nextMs(streak());
        hint.textContent='الهدف القادم: '+ar(target)+' يومًا. افتح التطبيق كل يوم لتستمر السلسلة.';
      }
    }
  }
};
document.addEventListener('click',e=>{
  const step=e.target.closest('[data-step-mode]');
  if(step){
    S.stepMode=step.dataset.stepMode==='hide';S.stepHideAll103=true;sv();render();return;
  }
  const month=e.target.closest('[data-hijri-step]');
  if(month){
    hijriCalendarOffset=Math.max(-120,Math.min(120,hijriCalendarOffset+Number(month.dataset.hijriStep)));
    const panel=document.getElementById('hijriCalendar16');
    if(panel)panel.innerHTML=hijriCalendarMarkup(hijriCalendarOffset);
    return;
  }
  const reveal=e.target.closest('[data-completed103]');
  if(reveal){const list=document.getElementById('ls');list.dataset.showCompleted103=list.dataset.showCompleted103==='1'?'0':'1';applyStepCards();return}
  if(S.stepMode&&['m','e','o','w'].includes(tab)&&e.target.closest('.c[data-k]')&&!e.target.closest('a,.dhikr-meaning,.evidence124,.publisher111,button:not(.dhikr-count-action),[data-fav-toggle]')){
    Promise.resolve().then(()=>applyStepCards(true));
  }
});
render();

/* 1.7.0 — accessible keyboard controls and real deep-link history. */
const ROUTES17={h:'home',m:'morning',e:'evening',o:'adhkar',w:'wird',t:'tasbih',p:'achievements',s:'settings',f:'favorites'};
const REVERSE_ROUTES17=Object.keys(ROUTES17).reduce((out,k)=>(out[ROUTES17[k]]=k,out),Object.create(null));
function appHash17(){
  return '#'+(tab==='o'&&Number.isInteger(OC)&&OC>=0?'adhkar/'+OC:(ROUTES17[tab]||'home'));
}
function pushAppRoute17(){
  const hash=appHash17();
  try{if(location.hash!==hash&&history.pushState)history.pushState({dhikr:true},'',hash)}catch(_){}
}
function routeFromHash17(){
  let raw='';try{raw=decodeURIComponent((location.hash||'#home').slice(1))}catch(_){raw=''}
  const [route,detail]=raw.split('/');
  const renamed=route==='wardi'?'wird':route==='athkar'?'adhkar':route;
  const key=Object.prototype.hasOwnProperty.call(REVERSE_ROUTES17,renamed)?REVERSE_ROUTES17[renamed]:null;
  if(!key){tab='h';OC=null;clearQuery175();try{history.replaceState({dhikr:true},'','#home')}catch(_){}render();if(typeof toast==='function')toast('الرابط غير معروف؛ فتحنا الرئيسية بدلًا منه.');return}
  if(route!==renamed)try{history.replaceState({dhikr:true},'',location.pathname+location.search+'#'+renamed)}catch(_){}
  tab=key;
  clearQuery175();
  OC=key==='o'&&/^\d+$/.test(detail||'')&&Number(detail)<G.length?Number(detail):null;
  render();
  scrollTo(0,0);
}
window.addEventListener('popstate',routeFromHash17);
window.addEventListener('hashchange',routeFromHash17);
const NAV_SVG17={f:'<path d="M12 21 3 12C-3 5 7 0 12 6 17 0 27 5 21 12Z"/>',
h:'<path d="m3 10 9-7 9 7v11H3z"/><path d="M9 21v-7h6v7"/>',
m:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/>',
e:'<path d="M20.9 13A9 9 0 0 1 11 3.1a9 9 0 1 0 9.9 9.9Z"/>',
o:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5Z"/><path d="M4 19.5V5.5"/><path d="M8 7h8m-8 4h6"/>',
s:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06-2 2-.06-.06a1.65 1.65 0 0 0-1.82-.33l-.08.04A1.65 1.65 0 0 0 15 20.05V21h-6v-.95a1.65 1.65 0 0 0-.83-1.43l-.08-.04a1.65 1.65 0 0 0-1.82.33l-.06.06-2-2 .06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.43-1H2v-4h1.17a1.65 1.65 0 0 0 1.43-1A1.65 1.65 0 0 0 4.27 7.2l-.06-.06 2-2 .06.06A1.65 1.65 0 0 0 8.09 5l.08-.04A1.65 1.65 0 0 0 9 3.53V3h6v.53a1.65 1.65 0 0 0 .83 1.43l.08.04a1.65 1.65 0 0 0 1.82-.33l.06-.06 2 2-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.43 1H22v4h-1.17A1.65 1.65 0 0 0 19.4 15Z"/>'
};
function enhanceScreen17(){
  const header=document.querySelector('header');
  const progress=header?.querySelector('.pg');
  if(progress)progress.hidden=!['m','e','w'].includes(tab);
  if(tab==='o'){
    const reset=document.getElementById('rst');
    if(reset)reset.style.display='none';
  }
  for(const card of document.querySelectorAll('#ls .c[data-k]')){
    // Tap anywhere on the card to record one repetition. No extra +1 or Undo buttons.
    card.tabIndex=0;
    card.setAttribute('role','button');
    const label=(card.querySelector('.f')?.textContent||card.querySelector('.t')?.textContent||'الذكر').slice(0,80).trim();
    card.setAttribute('aria-label','اضغط لعدّ الذكر: '+label);
    card.setAttribute('aria-keyshortcuts','Enter Space');
    const b=card.querySelector('.b');
    if(b){b.setAttribute('aria-live','polite');b.setAttribute('aria-atomic','true')}
  }
  for(const item of document.querySelectorAll('#ls .tile:not(button),#ls [data-act^="oc:"]:not(button),#ls [data-s].tg:not(button),#ls [data-go]:not(button)')){
    item.tabIndex=0;
    item.setAttribute('role',item.matches('[data-s]')?'switch':'link');
    if(item.matches('[data-s]'))item.setAttribute('aria-checked',String(!!item.querySelector('i.on')));
    item.setAttribute('aria-label',(item.textContent||'فتح القسم').trim().slice(0,100));
  }
  for(const nav of document.querySelectorAll('#nv [data-t]')){
    const icon=NAV_SVG17[nav.dataset.t];
    if(icon&&!nav.querySelector('.nav-svg17')){
      nav.insertAdjacentHTML('afterbegin','<svg class="nav-svg17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icon+'</svg>');
    }
    if(nav.dataset.t===tab)nav.setAttribute('aria-current','page');
  }
  const appShare=header?.querySelector('#shareApp106');if(appShare)appShare.hidden=tab!=='h';
  const old=header?.querySelector('#shareSection17');if(old)old.remove();
  if(tab!=='h'&&header){
    const button=document.createElement('button');button.type='button';button.id='shareSection17';
    button.setAttribute('aria-label','مشاركة رابط هذا القسم');button.textContent='↗ مشاركة القسم';
    header.append(button);
  }
}
document.addEventListener('keydown',e=>{
  if(e.key!=='Enter'&&e.key!==' ')return;
  const target=e.target;
  if(target?.matches('#ls .tile:not(button),#ls [data-go]:not(button),#ls [data-act^="oc:"]:not(button),#ls [data-s].tg:not(button),#ls .c[data-k]')){
    e.preventDefault();target.click();
  }
});
document.addEventListener('click',async e=>{
  if(e.target.closest('#shareSection17')){
    const url=appShareUrl106()+appHash17();
    try{
      if(navigator.share){await navigator.share({title:'ذكر ونور',url});return}
      
    }catch(error){if(error?.name==='AbortError')return}
    if(await copyLink107(url)){toast(DhikrLocale.locale('تم نسخ رابط القسم','Section link copied'));return}
    prompt(DhikrLocale.locale('انسخ رابط القسم','Copy this section link'),url);
  }
});
/* A native dialog where supported; otherwise a small accessible overlay. */
function openDialog107(dialog,mandatory=false){
  document.body.append(dialog);
  if(typeof dialog.showModal==='function')try{dialog.showModal();return}catch(_){}
  dialog.classList.add('dialog-fallback107');
  dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('open','');
  const shade=document.createElement('div');shade.className='dialog-shade107';shade.setAttribute('aria-hidden','true');
  document.body.insertBefore(shade,dialog);dialog.dhikrShade107=shade;
  if(!mandatory)shade.addEventListener('click',()=>closeDialog107(dialog));
  dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();if(!mandatory)closeDialog107(dialog)}});
  dialog.querySelector('button')?.focus();
}
function closeDialog107(dialog){
  if(dialog.dhikrShade107){dialog.dhikrShade107.remove();dialog.remove();return}
  if(typeof dialog.close==='function')try{dialog.close()}catch(_){}
  dialog.remove();
}
async function copyLink107(url,field){
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);return true}}catch(_){}
  let temporary=false;
  if(!field){field=document.createElement('textarea');field.value=url;field.setAttribute('readonly','');field.style.cssText='position:fixed;left:8px;top:8px;opacity:0.01';document.body.append(field);temporary=true}
  field.focus();field.select();
  try{field.setSelectionRange(0,field.value.length)}catch(_){}
  let copied=false;try{copied=document.execCommand('copy')}catch(_){}
  if(temporary)field.remove();
  return copied;
}
/* Share the application itself using its canonical public URL, never user progress. */
function appShareUrl106(){
  let url;try{url=new URL(document.querySelector('link[rel="canonical"]')?.href||location.href);if(!/^https?:$/.test(url.protocol))throw Error()}catch(_){url=new URL(location.href)}
  url.hash='';url.search='';url.pathname=url.pathname.replace(/\/index\.html$/i,'/');
  if(!url.pathname.endsWith('/'))url.pathname+='/';return url.href;
}
let sharingApp119=false;
async function shareApp119(){
  if(sharingApp119)return;
  sharingApp119=true;
  try{
    const url=appShareUrl106();
    if(typeof navigator.share==='function'){
      try{await navigator.share({url});return}
      catch(error){if(error?.name==='AbortError')return}
    }
    if(await copyLink107(url)){
      toast(DhikrLocale.locale('تم نسخ رابط التطبيق','App link copied','App-link gekopieerd'));
    }else{
      window.prompt(DhikrLocale.locale('انسخ رابط التطبيق','Copy the app link','Kopieer de app-link'),url);
    }
  }finally{sharingApp119=false}
}
document.addEventListener('click',event=>{if(event.target.closest('#shareApp106'))shareApp119()});
const renderBeforeAccessibility17=render;
render=function(){renderBeforeAccessibility17();enhanceScreen17()};
if(location.hash&&location.hash!=='#home')routeFromHash17();
else {try{if(!location.hash&&history.replaceState)history.replaceState({dhikr:true},'',location.pathname+location.search+'#home')}catch(_){}render()}

/* Private by default: every device stores its own progress, no signup required. */
function makeTransferFile17(){
  const data={};
  for(const key of backupKeys){
    const raw=DhikrStore.getItem(key);
    if(raw!==null)data[key]=JSON.parse(raw);
  }
  const bytes=JSON.stringify({version:1,data});
  return new File([bytes],'dhikr-wa-nur-progress.json',{type:'application/json'});
}
function decoratePortableData17(){
  const panel=document.querySelector('#ls .profile-welcome')?.parentElement;
  if(!panel||panel.querySelector('#portableData17'))return;
  const person=DhikrStore.currentProfile();
  const legacy=person?panel.querySelector('[data-local-action=logout]')?.parentElement:panel.querySelector('div.local-auth-group');
  if(legacy){
    const access=document.createElement('details');
    access.className='g local-legacy-profiles';
    access.innerHTML='<summary>الملفات المحفوظة سابقًا على الجهاز</summary>';
    if(person)access.append(panel.querySelector('.profile-welcome'));
    access.append(legacy);
    panel.after(access);
  }
  const transfer=document.createElement('section');
  transfer.id='portableData17';
  transfer.innerHTML='<h3>الحفظ والاستعادة</h3><div class="chs"><button class="ch on" id="backup13" type="button">حفظ نسخة</button><button class="ch" id="restore13" type="button">استعادة نسخة</button></div>'+
    '<input hidden type="file" id="file13" accept="application/json,.json"><p id="status13" role="status"></p><p id="transferStatus17" role="status"></p>';
  panel.replaceChildren(transfer);
}
/* 1.7.2 — Faithful editorial clarification of voluntary repetitions.
   Number targets in "ذكر مطلق" are user-interface goals, not fixed Sunnah. */
(function correctAdhkarNotes171(){
  const healthMains=C.filter(x=>x.t?.startsWith('اللَّهُمَّ عَافِنِي فِي بَدَنِي'));
  const healthParts=C.filter(x=>x.t?.startsWith('اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ'));
  const healthMain=healthMains[0],healthPart=healthParts[0];
  if(healthMain&&healthPart){
    healthMain.f='دعاء العافية والاستعاذة';
    healthMain.t=healthMain.t+'، '+healthPart.t;
    healthMain.s='أبو داود · رواية تجمع الدعاءين · درجات طرقه تحتاج مراجعة';

    // Keep indexes stable so already-saved daily counters never point at a different dhikr.
    for(const x of healthMains.slice(1))x.only='legacy-hidden';
    for(const x of healthParts)x.only='legacy-hidden';
  }
  for(const x of C){
    if(x.f==='الصلاة على النبي ﷺ'){
      x.n=1;
      x.s='مسلم ٤٠٨ · أصل الصلاة على النبي ﷺ';

    }
    if(x.t?.trim()==='لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ')x.only='legacy-hidden';
  }
  const done=G.find(x=>x.g==='بعد السلام من الصلاة');
  if(done){
    for(const x of done.i){
      if(['سُبْحَانَ اللَّهِ','الْحَمْدُ لِلَّهِ','اللَّهُ أَكْبَرُ'].includes(x.t?.trim())){
        x.n=33;

      }
      if(['سورة الإخلاص','سورة الفلق','سورة الناس'].includes(x.f)){
        x.n=1;
        x.note='كل سورة مرة بعد كل صلاة، بما فيها الفجر والمغرب. وثلاثًا في أذكار الصباح والمساء.';
      }
    }
  }
  const sleep=G.find(x=>x.g==='أذكار النوم كاملة');
  if(sleep)sleep.g='مختارات من أذكار النوم';
  const ist=G.find(x=>x.g==='دعاء الاستخارة');
  if(ist){for(const x of ist.i)x.note='تُصلّى ركعتان من غير الفريضة، ويُسمّى الأمر المقصود عند الدعاء، ثم يمضي المسلم فيما تيسّر له بعد الاستخارة، دون اشتراط حلم.';}
  const favourites=G.find(x=>x.g==='أحبّ الذكر وأثقله');
  if(favourites)for(const x of favourites.i){
    x.note='العدد '+ar(x.n)+' هنا هدف تحفيزي اختياري للمتابعة، وليس عددًا مسنونًا ثابتًا لهذه الصيغة.';
    x.s=(x.s||'')+' · عدد العرض اختياري';
  }
  const unrestricted=G.find(x=>x.g.includes('ذكر مطلق'));
  if(unrestricted)for(const x of unrestricted.i){
    if(x.t?.includes('حَوْلَ وَلَا قُوَّةَ')){
      x.n=100;
      x.note='لا حول ولا قوة إلا بالله ذكر ثابت صحيح؛ أما تحديد عشر صباحًا ومساءً أو مئة هنا فليس عددًا ثابتًا في هذه البطاقة؛ المئة هدف اختياري للعداد.';
      x.s='أصل الذكر متفق عليه؛ العدد هنا هدف تحفيزي غير منسوب إلى حديث';
    }
  }
})();

G.push({"g":"أدعية وأذكار لمناسبات مختلفة","i":[{"f":"التسبيح في الركوع والسجود","n":1,"t":"سُبْحَانَ ذِي الْجَبَرُوتِ، وَالْمَلَكُوتِ، وَالْكِبْرِيَاءِ، وَالْعَظَمَةِ"},{"f":"الدعاء في السجود","n":1,"t":"اللَّهُمَّ لَكَ سَجَدْتُ وَبِكَ آمَنْتُ، وَلَكَ أَسْلَمْتُ، سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ، وَصَوَّرَهُ، وَشَقَّ سَمْعَهُ وَبَصَرَهُ، تَبَارَكَ اللَّهُ أَحْسنُ الْخَالِقينَ"},{"f":"سؤال المغفرة في السجود","n":1,"t":"اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ: دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلاَنِيَّتَهُ وَسِرَّهُ"},{"f":"بين التشهد والتسليم","n":1,"t":"اللَّهُمَّ اغْفِرْ لِي مَا قَدَّمْتُ، وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ، وَمَا أَعْلَنْتُ، وَمَا أَسْرَفْتُ، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي. أَنْتَ الْمُقَدِّمُ، وَأَنْتَ الْمُؤَخِّرُ لاَ إِلَهَ إِلاَّ أَنْتَ"},{"f":"الدعاء بالتوحيد","n":1,"t":"اللَّهُمَّ إِنِّي أَسْأَلُكَ بِأَنَّي أَشْهَدُ أَنَّكَ أَنْتَ اللَّهُ لاَ إِلَهَ إِلاَّ أَنْتَ الْأَحَدُ الصَّمَدُ الَّذِي لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُنْ لَهُ كُفُواً أَحَدٌ"},{"f":"التهليل بعد السلام","n":1,"t":"لَا إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ، وَلَهُ الْحَمدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ، وَلاَ نَعْبُدُ إِلاَّ إِيَّاهُ, لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ وَلَهُ الثَّنَاءُ الْحَسَنُ، لَا إِلَهَ إِلاَّ اللَّهُ مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الكَافِرُونَ"},{"f":"في آخر الوتر","n":1,"t":"اللَّهُمَّ إِنِّي أَعُوذُ بِرِضَاكَ مِنْ سَخَطِكَ، وَبِمُعَافَاتِكَ مِنْ عُقُوبَتِكَ، وَأَعُــــوذُ بِكَ مِنْكَ، لاَ أُحْصِي ثَنَاءً عَلَيْكَ، أَنْتَ كَمَا أَثْنَيْتَ عَلَى نَفْسِكَ"},{"f":"الحمد عند النوم","n":1,"t":"الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا، وَآوَانَا، فَكَمْ مِمَّنْ لاَ كَافِيَ لَهُ وَلاَ مُؤْوِيَ"},{"f":"طلب الكفاية من الأذى","n":1,"t":"اللَّهُمَّ اكْفِنِيهِمْ بِمَا شِئْتَ"},{"f":"عند وقوع ما يكره المرء","n":1,"t":"قَدَرُ اللَّهُ وَمَا شَاءَ فَعَلَ"},{"f":"سؤال الرفيق الأعلى","n":1,"t":"اللَّهُمَّ اغْفِرْ لِي، وَارْحَمْنِي، وَأَلْحِقْنِي بِالرَّفِيقِ الْأَعْلَى"},{"f":"عند وضع الميت في القبر","n":1,"t":"بِسْمِ اللَّهِ وَعَلَى سُنَّةِ رَسُولِ اللَّهِ"},{"f":"طلب الغيث النافع","n":1,"t":"اللَّهُمَّ اسْقِنَا غَيْثاً مُغِيثاً مَرِيئاً مَرِيعاً، نَافِعاً غَيْرَ ضَارٍّ، عَاجِلاً غَيْرَ آجِلٍ"},{"f":"الاستسقاء","n":1,"t":"اللَّهُمَّ أَغِثْنَا، اللَّهُمَّ أَغِثْنَا، اللَّهُمَّ أَغِثْنَا"},{"f":"الدعاء لأهل الطعام","n":1,"t":"اللَّهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُم، وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ"},{"f":"قبل الجماع","n":1,"t":"بِسْمِ اللَّهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا"},{"f":"لمن قال إني أحبك في الله","n":1,"t":"أَحَبَّكَ الَّذِي أَحْبَبْتَنِي لَهُ"},{"f":"التلبية في النسك","n":1,"t":"لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ، وَالنِّعْمَةَ، لَكَ وَالْمُلْكَ، لاَ شَرِيكَ لَكَ"}]});

// Final indices after the historical migrations. Keep saved counter keys stable.
(function applySourceReview120(){
  const item=key=>{if(key.startsWith('p'))return C[Number(key.slice(1))];const [g,i]=key.split('-');return G[g].i[i]};
  // Rely on each verified publisher record instead of attaching a second, different wording.
  for(const i of [5,7,9,10,12,19,26])periodRefs[i]='';
  periodRefs[30]='enc4809';
  for(const key of ['1-1','4-0','5-0','5-3','7-0','7-3','11-7','11-8','11-12','13-9','15-0','15-2','15-4','15-5','15-6','16-1','16-2','16-5','17-2','18-3','18-5','18-7']){
    const [g,i]=key.split('-');categoryRefs[g][i]='';
  }
  categoryRefs[11][5]='enc65913';
  item('13-13').note='دعاء شكر جائز. اختلف أهل الحديث في ثبوت الفضل المذكور في رواية الترمذي ٢٠٣٥؛ لذلك لم يُعرض فضل خاص.';
  item('18-7').f='الاستعاذة من العجز والكسل (مقتطف)';
  item('18-7').note='مطلع حديث تزكية النفس والعلم النافع (مسلم ٢٧٢٢)، وهو موجود كاملًا في هذا القسم.';
  C[18].n=3;
  // Old annotations were used by migration code, never as display evidence.
  for(const x of [...C,...G.flatMap(g=>g.i)]){delete x.nb;delete x.s}
  G[16].g='النوم والسفر والمطر والطعام';
  item('p13').note="ذكر أو دعاء عام، أُدرج هنا للتذكير دون تخصيصه بهذا الوقت أو العدد.";
  item('p19').note="ذكر أو دعاء عام، أُدرج هنا للتذكير دون تخصيصه بهذا الوقت أو العدد.";
  item('p20').note="ذكر أو دعاء عام، أُدرج هنا للتذكير دون تخصيصه بهذا الوقت أو العدد.";
  item('p21').note="ذكر أو دعاء عام، أُدرج هنا للتذكير دون تخصيصه بهذا الوقت أو العدد.";
  item('p22').note="ذكر أو دعاء عام، أُدرج هنا للتذكير دون تخصيصه بهذا الوقت أو العدد.";
  item('p23').note="ذكر أو دعاء عام، أُدرج هنا للتذكير دون تخصيصه بهذا الوقت أو العدد.";
  item('p25').note="ذكر أو دعاء عام، أُدرج هنا للتذكير دون تخصيصه بهذا الوقت أو العدد.";
  item('p28').note="ذكر أو دعاء عام، أُدرج هنا للتذكير دون تخصيصه بهذا الوقت أو العدد.";
  item('p14').note="بعد السلام من صلاة الفجر، كما في حصن المسلم ٧٣.";
  item('p30').note="المائة في مجموع اليوم، ويمكن إكمالها في أي وقت. حصن المسلم ٩٦.";
  item('p29').note="مائة في الصباح ومائة في المساء، ولكل وقت عدّاد مستقل.";
  item('p10').note="يجمع حصن المسلم ٨٢ الدعاءين. تُحسب ضغطة بعد قراءة كليهما.";
  item('p18').note="الثلاث في المساء كما في حصن المسلم ٩٧. نص الفضل وحده لا يحدّد عددًا.";
  item('p12').note="ورد التكرار ثلاثًا في حصن المسلم ٨٧، وفي ثبوت الرواية خلاف.";
  item('1-6').note="ذكرها حصن المسلم ٧١ عقب الصلاة. فضل الآية العام لا يثبت ثوابًا خاصًا بهذا الوقت.";
  item('1-7').note="كل سورة مرة بعد كل صلاة، بما فيها الفجر والمغرب. وثلاثًا في أذكار الصباح والمساء.";
  item('1-8').note="كل سورة مرة بعد كل صلاة، بما فيها الفجر والمغرب. وثلاثًا في أذكار الصباح والمساء.";
  item('1-9').note="كل سورة مرة بعد كل صلاة، بما فيها الفجر والمغرب. وثلاثًا في أذكار الصباح والمساء.";
  item('4-0').note="البسملة بين معقوفين في حصن المسلم ١٠، وهي زيادة على لفظ الاستعاذة.";
  item('5-1').note="الثلاث هنا للمتابعة فقط. رواية مسلم ٧٧٢ تذكر التسبيح دون تحديد ثلاث.";
  item('5-5').note="الثلاث هنا للمتابعة فقط. رواية مسلم ٧٧٢ تذكر التسبيح دون تحديد ثلاث.";
  item('6-3').note="يُبدأ بالتكبير ثلاثًا. المعروض جزء من دعاء السفر، وفي المصدر تتمته وما يقال عند الرجوع.";
  item('7-4').note="ضع يدك على موضع الألم وقل «بِسْمِ اللَّهِ» ثلاثًا، ثم قل النص أعلاه سبعًا. العداد للسبع فقط.";
  item('11-8').note="الثلاث هدف اختياري للمتابعة، وفي ثبوت هذا العدد خلاف.";
  item('13-2').note="يقول السامع العبارة الأولى إذا حمد العاطس الله، ويردّ العاطس بالثانية.";
  item('13-7').note="قلها في نفسك مراعاةً لمشاعر صاحب البلاء.";
  item('16-1').note="ورد في الرواية الاضطجاع على الجانب الأيمن قبل الدعاء.";
  item('16-2').note="التكبير ثلاثًا قبل النص، والعدّاد للنص الذي يليه.";
  item('17-0').note="ورد في تعويذ النبي ﷺ للحسن والحسين رضي الله عنهما.";
  item('17-1').note="دعا النبي ﷺ بهذا لأنس رضي الله عنه، وإليه يعود الضمير.";
  item('17-4').note="من قول النبي ﷺ عند اختياره الرفيق الأعلى في آخر حياته.";
  item('6-3').f="من دعاء السفر";
  item('7-4').f="الرقية عند الشعور بالألم";
  item('10-0').f="الكلمات الأربع";
  item('15-2').f="الاستعاذة من العذاب والفتن";
  item('15-5').f="من دعاء النور";
  item('16-4').f="إذا كثر المطر";
  item('17-1').f="دعاء النبي ﷺ لأنس";
  item('19-5').f="طلب الحكم وصحبة الصالحين";
  item('20-8').f="المغفرة والوقاية من الفتنة";
  item('16-2').f="عند الرجوع من الحج أو العمرة على مرتفع";
  for(const x of [...C,...G.flatMap(g=>g.i)]){
    const r=DhikrMeanings.arabicEvidence(x.t);
    if(r?.kind==='quran'&&r.relation==='excerpt'){
      const marker=r.verses.length===1?'من الآية':'من الآيات';
      x.note=marker+' '+r.sura+':'+r.verses[0][0]+(r.verses.length===1?'':'–'+r.verses[r.verses.length-1][0])+(x.note?' · '+x.note:'');
    }
  }
})();
/* Migration 1.7.2: previous versions counted app visits, not completed adhkar.
   Retain the old dates as private backup, then rebuild from explicit completion flags. */
function migrateCompletionDays171(){
  const flag='adhkar-completion-migrated-171';
  try{if(DhikrStore.getItem(flag)==='1')return}catch(_){}
  try{
    if(DhikrStore.getItem('adhkar-visit-days-legacy')===null)
      DhikrStore.setItem('adhkar-visit-days-legacy',JSON.stringify(DY));
    const complete=new Set();
    if(SG.d&&typeof SG.d==='object'){
      for(const [date,value] of Object.entries(SG.d)){
        if(/^\d{4}-\d{2}-\d{2}$/.test(date)&&value&&(value.m===1||value.e===1))complete.add(date);
      }
    }
    const now=fd(new Date());
    if(['m','e'].some(p=>{
      const list=goalRequiredEntries(p);
      return list.length&&list.every(r=>(st.c[r.k]||0)>=r.x.n);
    }))complete.add(now);
    DY=[...complete].sort().slice(-400);
    DhikrStore.setItem(DK,JSON.stringify(DY));
    DhikrStore.setItem(flag,'1');
  }catch(error){/* Keep local data intact if storage is unavailable. */}
}
migrateCompletionDays171();

const renderWithCollection171=render;
render=function(){
  renderWithCollection171();
  if(tab==='o'&&OC!==null){
    const header=document.querySelector('#ls .ob');
    if(header&&!document.querySelector('#ls .curated-note171')){
      header.insertAdjacentHTML('afterend','<p class="nt2 curated-note171">هذه مختارات من الأذكار، وليست حصرًا لجميع الروايات.</p>');
    }
  }
};
render();

/* 1.7.2 — Validate a backup entirely before showing any restore option. */
function parseLocalBackup171(text){
  if(typeof text!=='string'||text.length>2000000)throw Error('invalid-size');
  const source=JSON.parse(text);
  if(!source||source.version!==1||!source.data||typeof source.data!=='object'||
     Array.isArray(source.data))throw Error('bad-format');
  const allowed=new Set(backupKeys);
  const keys=Object.keys(source.data);
  if(!keys.length||keys.some(k=>!allowed.has(k)))throw Error('unrecognized-data');
  const plain=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
  const counts=obj=>plain(obj)&&Object.values(obj).every(n=>Number.isInteger(n)&&n>=0&&n<=100000000);
  for(const [key,value] of Object.entries(source.data)){
    if(key==='adhkar-days'||key==='adhkar-days100'||key==='adhkar-visit-days-legacy'){
      if(!Array.isArray(value)||value.length>2000||value.some(d=>typeof d!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(d)))throw Error('bad-days');
    }else if(key==='adhkar-v1'){
      if(!plain(value)||typeof value.d!=='string'||!counts(value.c||{}))throw Error('bad-progress');
    }else if(key==='adhkar-wird'){
      if(!Array.isArray(value)||value.length>500||value.some(x=>!plain(x)||typeof x.t!=='string'||!x.t.trim()||x.t.length>5000||!Number.isInteger(x.n)||x.n<1||x.n>1000000))throw Error('bad-wird');
    }else if(key==='adhkar-mem'){
      if(!Array.isArray(value)||value.length>10000||value.some(x=>typeof x!=='string'))throw Error('bad-mem');
    }else if(key==='adhkar-favorites-v1'){
      if(!Array.isArray(value)||value.length>2000||value.some(x=>!plain(x)||typeof x.t!=='string'))throw Error('bad-favorites');
    }else if(key==='adhkar-set'){
      if(!plain(value))throw Error('bad-settings');
      for(const field of Object.keys(reminderDefaults122))if(Object.prototype.hasOwnProperty.call(value,field))value[field]=validReminderTime122(value[field],reminderDefaults122[field]);
    }else if(key==='adhkar-completion-migrated-171'){
      if(value!==1&&value!=='1')throw Error('bad-flag');
    }else if(!plain(value))throw Error('bad-object');
  }
  return source.data;
}
function applyLocalBackup171(data){
  const before={};
  for(const key of Object.keys(data))before[key]=DhikrStore.getItem(key);
  const applied=[];
  try{
    for(const [key,value] of Object.entries(data)){
      DhikrStore.setItem(key,JSON.stringify(value));applied.push(key);
    }
  }catch(error){
    for(const key of applied){
      try{if(before[key]===null)DhikrStore.removeItem(key);else DhikrStore.setItem(key,before[key])}catch(_){}
    }
    throw error;
  }
}
let pendingBackup171=null;
document.addEventListener('change',async e=>{
  if(e.target?.id!=='file13')return;
  e.stopImmediatePropagation();
  const status=document.getElementById('transferStatus17')||document.getElementById('status13');
  try{
    const file=e.target.files?.[0];
    e.target.value='';
    if(!file||file.size<2||file.size>2000000)throw Error('invalid-file');
    pendingBackup171=parseLocalBackup171(await file.text());
    if(!Object.keys(pendingBackup171).length)throw Error('empty');
    modal('<div class="g confirm-modal171" role="dialog" aria-modal="true" aria-label="استعادة البيانات"><h2>استيراد التقدم</h2><p>تم فحص الملف. سيستبدل البيانات المطابقة داخل ملفك الحالي. هل تريد المتابعة؟</p><div class="chs"><button type="button" class="ch on" data-import-choice="apply">استعادة التقدم</button><button type="button" class="ch" data-import-choice="cancel">إلغاء</button></div></div>');
    if(status)status.textContent='الملف صالح للاستيراد. أكّد العملية من النافذة.';
  }catch(_){
    pendingBackup171=null;
    if(status)status.textContent='الملف غير صالح أو تالف؛ لم تُغيّر بياناتك.';
    toast('الملف غير صالح أو تالف؛ لم تُغيّر بياناتك.');
  }
},true);
document.addEventListener('click',e=>{
  const action=e.target.closest('[data-import-choice]');
  if(!action)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(action.dataset.importChoice==='cancel'){pendingBackup171=null;mclose();return}
  if(!pendingBackup171)return;
  try{
    applyLocalBackup171(pendingBackup171);
    pendingBackup171=null;mclose();
    toast('تمت استعادة البيانات بنجاح');
    setTimeout(()=>location.reload(),350);
  }catch(_){mclose();toast('تعذّرت الاستعادة ولم يُحذف تقدمك الحالي.')}
},true);

document.addEventListener('change',e=>{
  if(e.target?.id!=='hijriYear171')return;
  const selected=Number(e.target.value);
  const now=hijriPartsFor(new Date());
  const shown=now.year*12+now.month+hijriCalendarOffset;
  const shownMonth=((shown-1)%12+12)%12+1;
  hijriCalendarOffset=Math.max(-120,Math.min(120,(selected-now.year)*12+(shownMonth-now.month)));
  hijriSelectedDate171='';
  const panel=document.getElementById('hijriCalendar16');
  if(panel)panel.innerHTML=hijriCalendarMarkup(hijriCalendarOffset);
});
document.addEventListener('click',e=>{
  const todayButton=e.target.closest('[data-hijri-today]');
  if(todayButton){
    hijriCalendarOffset=0;hijriSelectedDate171='';
    const panel=document.getElementById('hijriCalendar16');
    if(panel)panel.innerHTML=hijriCalendarMarkup(0);
    return;
  }
  const button=e.target.closest('button[data-hijri-date]');
  if(!button)return;
  try{
    const date=calendarDay171(button.dataset.hijriDate);
    hijriSelectedDate171=fd(date);
    const panel=document.getElementById('hijriSelected171');
    if(panel)panel.innerHTML=hijriDayDetails171(date);
    document.querySelectorAll('button[data-hijri-date]').forEach(x=>{
      x.classList.toggle('is-selected',x===button);
      x.setAttribute('aria-pressed',String(x===button));
    });
  }catch(_){}
});

/* Actual popup confirmation rather than native confirm(), which is suppressed in some PWAs. */
document.addEventListener('click',e=>{
  const reset=e.target.closest('[data-tasbih-reset171]');
  if(!reset)return;
  e.preventDefault();e.stopImmediatePropagation();
  checkTasbihDay();
  if(reset.dataset.tasbihReset171==='prayer'){
    TZ.counts.fill(0,8,11);setTasbih(8);

  }else{TZ.n=0}
  zv();mclose();viewT();enhanceScreen17();
},true);
/* 1.7.2: A visit counts once locally on any ordinary opening, not on completion.
   Keep the previous streak ledger and all personal adhkar progress untouched. */
const renderBeforeVisit172=render;
render=function(){
 if(resetSection175&&tab!==resetSection175)cancelReset175();
 const fresh=!document.hidden&&!DY.includes(fd(new Date()));
 if(!document.hidden)recordDailyOpen();
 renderBeforeVisit172();
 if(fresh)showVisit175(true);
};
let welcomeShown177=false;
function showVisit175(fresh){
 if(document.hidden||DhikrLocale.needsLanguageChoice)return;
 if(document.getElementById('zn-intro')){setTimeout(()=>showVisit175(fresh),120);return}
 if(welcomeShown177&&!fresh)return;
 welcomeShown177=true;
 document.querySelector('.visit175')?.remove();
 const note=document.createElement('button');
 note.type='button';note.className='visit175';
 note.innerHTML='<span class="star177" aria-hidden="true">✦</span><span><strong>'+(fresh?'أحسنت، سُجّل يومك!':'أهلًا بعودتك!')+'</strong><small>أيام الحماس المتتالية · '+ar(streak())+'</small></span><span aria-hidden="true">×</span>';
 note.setAttribute('aria-label',note.textContent+'، اضغط للإغلاق');
 note.onclick=()=>note.remove();document.body.appendChild(note);
 setTimeout(()=>note.remove(),3800);
}
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&!DY.includes(fd(new Date())))render();
 else if(!document.hidden&&!welcomeShown177)showVisit175(false);
});

/* 1.0.6 — localized interface; Quran and dhikr text are never translated. */
const renderBeforeLocale101=render;
render=function(){
  renderBeforeLocale101();
  if(tab==='s'&&!document.getElementById('languageSettings101')){
    document.getElementById('ls').insertAdjacentHTML('afterbegin',
      '<h2>لغة الواجهة</h2><div class="g" id="languageSettings101"><div class="chs">'+
      '<button class="ch '+(DhikrLocale.lang==='ar'?'on':'')+'" type="button" lang="ar" data-ui-language="ar" aria-pressed="'+(DhikrLocale.lang==='ar')+'">العربية</button>'+
      '<button class="ch '+(DhikrLocale.lang==='en'?'on':'')+'" type="button" lang="en" data-ui-language="en" aria-pressed="'+(DhikrLocale.lang==='en')+'">English</button>'+
      '<button class="ch '+(DhikrLocale.lang==='nl'?'on':'')+'" type="button" lang="nl" data-ui-language="nl" aria-pressed="'+(DhikrLocale.lang==='nl')+'">Nederlands</button></div>'+
      '</div>');
  }
  if(tab==='s')orderSettings114();
  updateHijriHeader123();
  groupEvidence124();
  DhikrLocale.localize();
};
// Arrange existing settings as complete heading/panel groups; no setting or value is recreated.
function orderSettings114(){
  const list=document.getElementById('ls');if(!list)return;
  const order=['قراءة الأذكار','لغة الواجهة','التنبيه اليومي','المظهر','عام','التقويم الهجري','بياناتي الخاصة','البيانات','عن التطبيق','المصادر والتدقيق'];
  const groups=[];let current=null;
  for(const node of Array.from(list.children)){
    if(node.tagName==='H2'){
      const label=node.textContent.trim();
      const rank=order.findIndex(a=>label===a||label===DhikrLocale.english(a)||label===DhikrLocale.dutch(a));
      current={rank:rank<0?order.length:rank,nodes:[node]};groups.push(current);
    }else if(current)current.nodes.push(node);
  }
  if(!groups.length)return;
  groups.sort((a,b)=>a.rank-b.rank).forEach(g=>g.nodes.forEach(n=>list.append(n)));
}
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-ui-language]');
  if(!button)return;
  if(DhikrLocale.setLanguage(button.dataset.uiLanguage))location.reload();
});

document.addEventListener('visibilitychange',()=>{if(!document.hidden){updateHijriHeader123();const panel=document.getElementById('hijriCalendar16');if(panel)panel.innerHTML=hijriCalendarMarkup(hijriCalendarOffset)}});
const firstVisit177=!DY.includes(fd(new Date()));
render();
if(!firstVisit177)showVisit175(false);
function chooseLanguage103(){
  if(!DhikrLocale.needsLanguageChoice)return;
  if(document.getElementById('zn-intro')){setTimeout(chooseLanguage103,100);return}
  const dialog=document.createElement('dialog');
  dialog.id='languageChoice103';dialog.setAttribute('aria-labelledby','languageChoiceTitle103');
  dialog.innerHTML='<img src="icons/icon-192.png" alt="" width="68" height="68"><div id="languageChoiceTitle103" data-no-translate><h2 lang="ar" dir="rtl">مرحبًا بك في ذكر ونور</h2><p lang="ar" dir="rtl">اختر لغة التطبيق</p><p lang="en" dir="ltr">Welcome! Choose your language.</p><p lang="nl" dir="ltr">Welkom! Kies je taal.</p></div><div class="language-choices103" data-no-translate role="group" aria-label="Language"><button type="button" lang="ar" dir="rtl" data-first-language="ar" aria-pressed="false">🇸🇦 العربية</button><button type="button" lang="en" dir="ltr" data-first-language="en" aria-pressed="false">🇬🇧 English</button><button type="button" lang="nl" dir="ltr" data-first-language="nl" aria-pressed="false">🇳🇱 Nederlands</button></div><button type="button" id="languageStart103" disabled data-no-translate>ابدأ الآن · Get started · Aan de slag</button><p data-no-translate class="language-hint103" lang="ar" dir="rtl">يمكنك تغيير اللغة لاحقًا من الإعدادات.<span lang="en" dir="ltr">You can change your language later in Settings.</span><span lang="nl" dir="ltr">Je kunt je taal later wijzigen in Instellingen.</span></p>';
  let selected='';
  const proceed=dialog.querySelector('#languageStart103');
  dialog.addEventListener('cancel',e=>e.preventDefault());
  dialog.addEventListener('click',e=>{
    const button=e.target.closest('[data-first-language]');
    if(button){
      selected=button.dataset.firstLanguage;
      dialog.querySelectorAll('[data-first-language]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      proceed.disabled=false;proceed.textContent={ar:'ابدأ الآن',en:'Get started',nl:'Aan de slag'}[selected];proceed.lang=selected;return;
    }
    if(!e.target.closest('#languageStart103')||!selected)return;
    const changed=DhikrLocale.setLanguage(selected);
    closeDialog107(dialog);
    if(changed){location.reload();return}
    showVisit175(firstVisit177);
  });
  openDialog107(dialog,true);
}
chooseLanguage103();
