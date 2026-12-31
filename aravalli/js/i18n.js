'use strict';

/* Hindi text, keyed by the English on the page. Have a native speaker and your lawyer review it. */
const HINDI = {
  "Skip to content": "सीधे सामग्री पर जाएँ",
  "Aravalli Land & Estates": "अरावली लैंड एंड एस्टेट्स",
  "Regions": "क्षेत्र",
  "Sariska region": "सरिस्का क्षेत्र",
  "Land": "ज़मीन",
  "Listings": "सूची",
  "Verification": "सत्यापन",
  "FAQ": "सवाल-जवाब",
  "Enquire": "पूछताछ",
  "Land close to the hills, checked before you buy": "पहाड़ियों के पास ज़मीन, ख़रीदने से पहले जाँची हुई",
  "Verified residential, farm, commercial and industrial land across Rajasthan, with extra care in the Sariska belt.": "पूरे राजस्थान में सत्यापित आवासीय, कृषि, व्यावसायिक और औद्योगिक ज़मीन, सरिस्का क्षेत्र में अतिरिक्त सावधानी के साथ।",
  "Ask about available land": "उपलब्ध ज़मीन के बारे में पूछें",
  "Our Sariska promise": "सरिस्का के लिए हमारा वादा",
  "Based in Delhi, rooted in Alwar": "दिल्ली में कार्यालय, जड़ें अलवर में",
  "Aravalli Land & Estates helps buyers from Delhi NCR, other cities and overseas find land in Rajasthan without chasing individual brokers. We source from landowners we know personally and show you only what we have checked.": "अरावली लैंड एंड एस्टेट्स दिल्ली एनसीआर, अन्य शहरों और विदेश के ख़रीदारों को अलग-अलग दलालों के पीछे भागे बिना राजस्थान में ज़मीन खोजने में मदद करता है। हम उन भू-स्वामियों से ज़मीन लेते हैं जिन्हें हम व्यक्तिगत रूप से जानते हैं, और आपको केवल वही दिखाते हैं जिसे हमने जाँचा है।",
  "We work as advisers between buyer and seller. Every fee is written down in advance, and we never promise returns, approvals or price growth.": "हम ख़रीदार और विक्रेता के बीच सलाहकार के रूप में काम करते हैं। हर शुल्क पहले से लिखित होता है, और हम मुनाफ़े, मंज़ूरी या दाम बढ़ने का कभी वादा नहीं करते।",
  "Seller’s permission first": "पहले विक्रेता की अनुमति",
  "Nothing is advertised without the owner’s written consent.": "मालिक की लिखित सहमति के बिना कुछ भी विज्ञापित नहीं होता।",
  "“Verified” means reviewed": "“सत्यापित” यानी जाँचा हुआ",
  "An advocate checks title, records and land use. A copy of a document is not enough.": "वकील स्वामित्व, अभिलेख और भू-उपयोग की जाँच करता है। केवल दस्तावेज़ की प्रति काफ़ी नहीं है।",
  "Clear fees": "स्पष्ट शुल्क",
  "Buyer and seller both know what we charge before work starts.": "काम शुरू होने से पहले ख़रीदार और विक्रेता दोनों को हमारा शुल्क पता होता है।",
  "Our promise for the Sariska region": "सरिस्का क्षेत्र के लिए हमारा वादा",
  "In the Sariska, Ajabgarh and Bhangarh belt we list land for homes, farms, quiet retreats and hospitality where permitted. We do not market mining or factories there.": "सरिस्का, अजबगढ़ और भानगढ़ क्षेत्र में हम घर, खेती, शांत रिट्रीट और जहाँ अनुमति हो वहाँ आतिथ्य के लिए ज़मीन सूचीबद्ध करते हैं। वहाँ हम खनन या कारख़ानों का प्रचार नहीं करते।",
  "What we list": "हम क्या सूचीबद्ध करते हैं",
  "What we never list here": "यहाँ हम कभी क्या सूचीबद्ध नहीं करते",
  "Land for a family home": "पारिवारिक घर के लिए ज़मीन",
  "Farm land and orchards for eligible Indian buyers": "पात्र भारतीय ख़रीदारों के लिए खेत और बाग़",
  "Nature-close plots for a weekend or retirement home": "सप्ताहांत या सेवानिवृत्ति के घर के लिए प्रकृति के पास प्लॉट",
  "Hospitality land (stays, resorts) only where approvals allow": "आतिथ्य ज़मीन (स्टे, रिज़ॉर्ट) केवल जहाँ मंज़ूरी हो",
  "Only where the permitted use is documented": "केवल जहाँ अनुमत उपयोग दस्तावेज़ों में दर्ज हो",
  "Mining or quarry land": "खनन या पत्थर खदान की ज़मीन",
  "Factories or industrial plots": "कारख़ाने या औद्योगिक प्लॉट",
  "Hotels or commercial projects within 1 km of a protected-area boundary": "संरक्षित क्षेत्र की सीमा से 1 किमी के भीतर होटल या व्यावसायिक परियोजनाएँ",
  "Forest or disputed land": "वन या विवादित ज़मीन",
  "The eco-sensitive zone around Sariska Tiger Reserve is still being settled, and restrictions apply near its boundary. Owning land does not automatically mean you can build on it. We check forest and protected-area status for every plot and tell you plainly what is and is not allowed.": "सरिस्का टाइगर रिज़र्व के आसपास का पर्यावरण-संवेदनशील क्षेत्र अभी तय हो रहा है, और इसकी सीमा के पास प्रतिबंध लागू हैं। ज़मीन का मालिक होने का मतलब यह नहीं कि आप उस पर निर्माण कर सकते हैं। हम हर प्लॉट की वन और संरक्षित क्षेत्र की स्थिति जाँचते हैं और साफ़ बताते हैं कि क्या अनुमत है और क्या नहीं।",
  "Explore land by region": "क्षेत्र के अनुसार ज़मीन देखें",
  "Each region has its own rules and its own buyers. Pick where you are looking.": "हर क्षेत्र के अपने नियम और अपने ख़रीदार हैं। चुनें कि आप कहाँ देख रहे हैं।",
  "Nature belt": "प्रकृति क्षेत्र",
  "Sariska, Ajabgarh & Bhangarh": "सरिस्का, अजबगढ़ और भानगढ़",
  "Homes, farms, retreats, and hospitality where permitted.": "घर, खेत, रिट्रीट, और जहाँ अनुमति हो वहाँ आतिथ्य।",
  "No mining or factories. Extra checks near the protected area.": "खनन या कारख़ाने नहीं। संरक्षित क्षेत्र के पास अतिरिक्त जाँच।",
  "Mixed markets": "मिश्रित बाज़ार",
  "Alwar & Tijara": "अलवर और तिजारा",
  "Residential plots, farm land and commercial land.": "आवासीय प्लॉट, कृषि भूमि और व्यावसायिक ज़मीन।",
  "Mixed use, checked plot by plot.": "मिश्रित उपयोग, हर प्लॉट की अलग जाँच।",
  "Highway corridor": "हाईवे कॉरिडोर",
  "Neemrana, Behror, Kotputli & Bhiwadi": "नीमराना, बहरोड़, कोटपूतली और भिवाड़ी",
  "Industrial, warehousing, commercial and residential land.": "औद्योगिक, गोदाम, व्यावसायिक और आवासीय ज़मीन।",
  "Zoning, power, water and authority permissions checked first.": "ज़ोनिंग, बिजली, पानी और प्राधिकरण की अनुमतियाँ पहले जाँची जाती हैं।",
  "City markets": "शहरी बाज़ार",
  "Jaipur & Ajmer": "जयपुर और अजमेर",
  "Approved residential plots and commercial property.": "स्वीकृत आवासीय प्लॉट और व्यावसायिक संपत्ति।",
  "Main region for NRI and OCI buyers.": "एनआरआई और ओसीआई ख़रीदारों के लिए मुख्य क्षेत्र।",
  "Regional markets": "क्षेत्रीय बाज़ार",
  "Bharatpur & Viratnagar": "भरतपुर और विराटनगर",
  "Farm land, plots and long-term investment parcels.": "कृषि भूमि, प्लॉट और दीर्घकालिक निवेश की ज़मीन।",
  "Selected parcels, listed as they pass verification.": "चुनी हुई ज़मीनें, सत्यापन पूरा होने पर सूचीबद्ध।",
  "Land types listed in each region": "हर क्षेत्र में सूचीबद्ध ज़मीन के प्रकार",
  "Region": "क्षेत्र",
  "Homes": "घर",
  "Farm": "खेत",
  "Hotels & resorts": "होटल और रिज़ॉर्ट",
  "Commercial": "व्यावसायिक",
  "Industrial": "औद्योगिक",
  "Yes": "हाँ",
  "Where permitted": "अनुमति होने पर",
  "Case by case": "मामले के अनुसार",
  "Not listed": "सूचीबद्ध नहीं",
  "We list “where permitted” and “case by case” land only after land use, zoning and approvals are confirmed for that plot. In the nature belt we do not list mining or factory land, and we do not list new hotels or commercial projects within 1 km of a protected-area boundary.": "“अनुमति होने पर” और “मामले के अनुसार” वाली ज़मीन हम उस प्लॉट का भू-उपयोग, ज़ोनिंग और मंज़ूरी पक्की होने के बाद ही सूचीबद्ध करते हैं। प्रकृति क्षेत्र में हम खनन या कारख़ाने की ज़मीन सूचीबद्ध नहीं करते, और संरक्षित क्षेत्र की सीमा से 1 किमी के भीतर नए होटल या व्यावसायिक परियोजनाएँ भी नहीं।",
  "Land we handle": "हम किस ज़मीन पर काम करते हैं",
  "Residential plots": "आवासीय प्लॉट",
  "Plots for a home in Alwar, Ajabgarh and nearby, with registered titles and road access.": "अलवर, अजबगढ़ और आसपास घर के लिए प्लॉट, पंजीकृत स्वामित्व और सड़क पहुँच के साथ।",
  "Farm and retreat land": "खेत और रिट्रीट ज़मीन",
  "Agricultural parcels for cultivation, orchards or a farm retreat. Open to eligible Indian resident buyers.": "खेती, बाग़ या फ़ार्म रिट्रीट के लिए कृषि भूमि। पात्र भारतीय निवासी ख़रीदारों के लिए।",
  "Land near nature": "प्रकृति के पास ज़मीन",
  "Quiet parcels close to the hills, only where use for living is permitted.": "पहाड़ियों के पास शांत ज़मीन, केवल जहाँ रहने के उपयोग की अनुमति हो।",
  "Available land": "उपलब्ध ज़मीन",
  "We publish a plot only after the owner has approved it in writing and our advocate has reviewed the documents. New listings are added as they pass.": "हम कोई प्लॉट तभी प्रकाशित करते हैं जब मालिक लिखित अनुमति दे और हमारे वकील दस्तावेज़ जाँच लें। जाँच पूरी होने पर नई सूचियाँ जुड़ती हैं।",
  "Every listing will show": "हर सूची में होगा",
  "Property ID and exact map location": "संपत्ति आईडी और नक़्शे पर सटीक स्थान",
  "Area and asking price": "क्षेत्रफल और माँगी गई क़ीमत",
  "Land classification and permitted use": "भूमि का वर्गीकरण और अनुमत उपयोग",
  "What has been verified, and what is still pending": "क्या सत्यापित हो चुका है और क्या बाक़ी है",
  "Get the current list on WhatsApp": "मौजूदा सूची व्हाट्सऐप पर पाएँ",
  "Send an enquiry": "पूछताछ भेजें",
  "Business land on the highway corridor": "हाईवे कॉरिडोर पर व्यावसायिक ज़मीन",
  "For business owners, we also source commercial and industrial land in the Neemrana, Behror, Kotputli and Bhiwadi corridor on the Delhi–Jaipur highway, well away from the Sariska belt.": "व्यवसायियों के लिए हम दिल्ली–जयपुर हाईवे के नीमराना, बहरोड़, कोटपूतली और भिवाड़ी कॉरिडोर में, सरिस्का क्षेत्र से काफ़ी दूर, व्यावसायिक और औद्योगिक ज़मीन भी उपलब्ध कराते हैं।",
  "We check zoning, access, power and water, and the permissions the authority needs before you commit.": "आपके निर्णय से पहले हम ज़ोनिंग, पहुँच, बिजली-पानी और प्राधिकरण की ज़रूरी अनुमतियाँ जाँचते हैं।",
  "NRI and OCI buyers:": "एनआरआई और ओसीआई ख़रीदार:",
  "Indian rules do not allow NRIs and OCIs to buy agricultural land or farmhouses. We show you eligible residential and commercial property in Jaipur, Ajmer and other approved areas instead.": "भारतीय नियम एनआरआई और ओसीआई को कृषि भूमि या फ़ार्महाउस ख़रीदने की अनुमति नहीं देते। इसके बदले हम जयपुर, अजमेर और अन्य स्वीकृत क्षेत्रों में पात्र आवासीय और व्यावसायिक संपत्ति दिखाते हैं।",
  "How we verify land": "हम ज़मीन का सत्यापन कैसे करते हैं",
  "1. Owner and records": "1. मालिक और अभिलेख",
  "We confirm the owner and collect revenue records and the ownership chain.": "हम मालिक की पुष्टि करते हैं और राजस्व अभिलेख तथा स्वामित्व की कड़ी जुटाते हैं।",
  "2. Land use": "2. भू-उपयोग",
  "We check classification, permitted use, and forest or protected-area status.": "हम वर्गीकरण, अनुमत उपयोग और वन या संरक्षित क्षेत्र की स्थिति जाँचते हैं।",
  "3. Legal review": "3. क़ानूनी जाँच",
  "An advocate reviews title, loans, disputes and access rights.": "वकील स्वामित्व, ऋण, विवाद और रास्ते के अधिकार की जाँच करता है।",
  "4. Site visit": "4. स्थल निरीक्षण",
  "You see the plot, the boundary and the road before any payment.": "किसी भी भुगतान से पहले आप प्लॉट, सीमा और सड़क देखते हैं।",
  "You should also have your own lawyer review the documents before you sign.": "हस्ताक्षर से पहले अपने वकील से भी दस्तावेज़ जँचवाएँ।",
  "Questions buyers ask": "ख़रीदारों के सवाल",
  "Can I build a farmhouse near Sariska?": "क्या मैं सरिस्का के पास फ़ार्महाउस बना सकता हूँ?",
  "Not automatically. Owning land does not mean you can build on it, and restrictions apply near the reserve boundary. We check the permitted use, forest and protected-area status of each plot and tell you what is and is not allowed.": "अपने-आप नहीं। ज़मीन का मालिक होने का मतलब निर्माण का अधिकार नहीं है, और रिज़र्व की सीमा के पास प्रतिबंध लागू हैं। हम हर प्लॉट का अनुमत उपयोग, वन और संरक्षित क्षेत्र की स्थिति जाँचकर बताते हैं कि क्या अनुमत है।",
  "Can an NRI buy land through you?": "क्या एनआरआई आपके ज़रिए ज़मीन ख़रीद सकते हैं?",
  "NRIs and OCIs cannot buy agricultural land or farmhouses under Indian rules. We show eligible residential and commercial property in Jaipur, Ajmer and other approved areas.": "भारतीय नियमों के तहत एनआरआई और ओसीआई कृषि भूमि या फ़ार्महाउस नहीं ख़रीद सकते। हम जयपुर, अजमेर और अन्य स्वीकृत क्षेत्रों में पात्र आवासीय और व्यावसायिक संपत्ति दिखाते हैं।",
  "How do you charge?": "आपका शुल्क कैसे तय होता है?",
  "Buyer and seller both know our fee before work starts, and every fee is written down in advance.": "काम शुरू होने से पहले ख़रीदार और विक्रेता दोनों को हमारा शुल्क पता होता है, और हर शुल्क पहले से लिखित होता है।",
  "Do you guarantee that prices will rise?": "क्या आप दाम बढ़ने की गारंटी देते हैं?",
  "No. We never promise returns, approvals or price growth.": "नहीं। हम मुनाफ़े, मंज़ूरी या दाम बढ़ने का कभी वादा नहीं करते।",
  "Rajasthan changed its farmland rules recently. Does that affect me?": "राजस्थान ने हाल में कृषि भूमि के नियम बदले हैं। क्या इसका मुझ पर असर होगा?",
  "It depends on the plot and on current law. Ask us about your case, and confirm the position with a qualified lawyer before you buy.": "यह प्लॉट और मौजूदा क़ानून पर निर्भर है। अपने मामले के बारे में हमसे पूछें, और ख़रीदने से पहले किसी योग्य वकील से पुष्टि करें।",
  "Tell us what you are looking for": "बताइए आप क्या ढूँढ रहे हैं",
  "Share your budget and area. We reply with options and what we would check first.": "अपना बजट और इलाक़ा बताएँ। हम विकल्पों और पहले क्या जाँचेंगे, इसके साथ जवाब देंगे।",
  "Email:": "ईमेल:",
  "Your name": "आपका नाम",
  "Please enter your name.": "कृपया अपना नाम लिखें।",
  "Phone or email": "फ़ोन या ईमेल",
  "Enter a valid phone number or email.": "सही फ़ोन नंबर या ईमेल लिखें।",
  "What do you need?": "आपको क्या चाहिए?",
  "Residential plot": "आवासीय प्लॉट",
  "Farm or retreat land": "खेत या रिट्रीट ज़मीन",
  "Commercial land": "व्यावसायिक ज़मीन",
  "Industrial land": "औद्योगिक ज़मीन",
  "Hospitality land": "आतिथ्य ज़मीन",
  "Are you a resident Indian, or an NRI/OCI?": "आप भारत के निवासी हैं या एनआरआई/ओसीआई?",
  "Resident Indian": "भारतीय निवासी",
  "NRI / OCI": "एनआरआई / ओसीआई",
  "Budget and preferred area": "बजट और पसंदीदा इलाक़ा",
  "Send enquiry": "पूछताछ भेजें",
  "Aravalli Land & Estates. This site gives general information, not legal advice. Land use, construction permission and eligibility depend on each property and on current law, so confirm with a qualified lawyer before buying.": "अरावली लैंड एंड एस्टेट्स। यह साइट सामान्य जानकारी देती है, क़ानूनी सलाह नहीं। भू-उपयोग, निर्माण की अनुमति और पात्रता हर संपत्ति और मौजूदा क़ानून पर निर्भर है, इसलिए ख़रीदने से पहले किसी योग्य वकील से पुष्टि करें।",
  "WhatsApp us": "व्हाट्सऐप करें"
};

(() => {
  const toggle = document.getElementById('langToggle');
  if (!toggle) return;

  /* Keep form values in English so enquiries arrive in one language */
  document.querySelectorAll('option').forEach((o) => { o.value = o.text; });

  const nodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const key = node.nodeValue.trim();
    if (HINDI[key] && !node.parentElement.closest('[data-no-i18n], script')) nodes.push({ node, key, original: node.nodeValue });
  }
  const labels = [...document.querySelectorAll('td[data-label]')].map((el) => ({ el, original: el.dataset.label }));

  function apply(lang) {
    const hi = lang === 'hi';
    nodes.forEach(({ node, key, original }) => { node.nodeValue = hi ? original.replace(key, HINDI[key]) : original; });
    labels.forEach(({ el, original }) => { el.dataset.label = hi ? HINDI[original] || original : original; });
    document.documentElement.lang = lang;
    toggle.textContent = hi ? 'English' : 'हिन्दी';
    try { localStorage.setItem('ale-lang', lang); } catch { /* ignore */ }
  }

  toggle.addEventListener('click', () => apply(document.documentElement.lang === 'hi' ? 'en' : 'hi'));
  try { if (localStorage.getItem('ale-lang') === 'hi') apply('hi'); } catch { /* ignore */ }
})();
