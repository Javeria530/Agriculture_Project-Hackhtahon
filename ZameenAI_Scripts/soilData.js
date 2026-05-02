export const TIPS = [
  "Zameen ko behtar banane ke liye compost zaroor daalen – yeh mitti ki taqat badhata hai.",
  "Fasal ugane se pehle mitti ka pH check karein – 6.0 se 7.5 sabse behtareen hota hai.",
  "Pani dene ka sabse acha waqt subah hai – paani zaaya nahi hota aur beemariyan bhi kam hoti hain.",
  "Ek hi zamin par baar baar ek hi fasal na ugayein – fasal badalna mitti ko taza rakhta hai.",
  "Organic khad jaise gobar ki khaad mitti ke liye sab se faydemand hai.",
  "Baarish ke baad khet mein kaam karna avoid karein – gili mitti compact ho jaati hai.",
  "Neem ka spray kaafi kirron ko door rakhta hai – yeh ek natural pesticide hai.",
  "Mitti mein earthworms ka hona achi nishaani hai – unhe nuksaan na pahunchayen.",
];

export const CROPS = {
  good: ["Gehu (Wheat)", "Chawal (Rice)", "Makka (Corn)", "Tamatar (Tomato)", "Shimla Mirch", "Aloobukara"],
  moderate: ["Bajra (Millet)", "Jawari (Sorghum)", "Sarson (Mustard)", "Moong Dal", "Masoor (Lentil)"],
  poor: ["Arhar (Pigeon Pea)", "Til (Sesame)", "Methi (Fenugreek)", "Ber (Jujube)", "Keekar"],
};

export const ACTION_PLANS = {
  good: [
    { day: 1, task: "Mitti ki naami check karein", detail: "Upar ki 5cm mitti ko hath se dekhen – thodi nami honi chahiye", icon: "💧", color: "#0ea5e9" },
    { day: 2, task: "Recommended fasal ki buwaai shuru karein", detail: "Beej ko recommend ki gayi depth par lagayen aur halka paani dein", icon: "🌱", color: "#22c55e" },
    { day: 3, task: "Pehli paani dene ki baari", detail: "Subah 6-8 baje paani dein – zyada nahi, sirf nami tak", icon: "🚿", color: "#06b6d4" },
    { day: 4, task: "Khad ki pehli khurak", detail: "N:P:K ka 1/3 hissa daal dein – shaam ko dena behtareen hai", icon: "🧪", color: "#a855f7" },
    { day: 5, task: "Beej ka ubharna dekhen", detail: "Zyada tar beej 4-5 din mein ubhar aate hain – check karein", icon: "👁️", color: "#f59e0b" },
    { day: 6, task: "Dohri khad ki khurak", detail: "Pehli khurak ke 3 din baad dusri khurak dein", icon: "🔬", color: "#ec4899" },
    { day: 7, task: "Hafta bhar ka jaayza lein", detail: "Pani, rang aur nabaat ki jadon ki taraf dhyan dein", icon: "📋", color: "#088178" },
  ],
  moderate: [
    { day: 1, task: "Mitti ki balance check karein", detail: "N aur K ki kami puri karni hai – aaj se plan banayen", icon: "⚗️", color: "#f59e0b" },
    { day: 2, task: "Organic matter milayen", detail: "Compost ya patti ki khaad 3-4 inch gehri daalen", icon: "🍂", color: "#a16207" },
    { day: 3, task: "Phosphorus ki khurak dein", detail: "DAP fertilizer halka sa milayen mitti mein aaj", icon: "🧪", color: "#a855f7" },
    { day: 4, task: "Paani ka schedule banayen", detail: "Har 2 din mein paani dein – zyada nahi, kum nahi", icon: "💧", color: "#0ea5e9" },
    { day: 5, task: "Halki fasal lagayen", detail: "Moderate soil ke liye suitable crops ki buwaai karein", icon: "🌿", color: "#22c55e" },
    { day: 6, task: "Mitti ka dobara test karein", detail: "pH level check karein – 6.5 ke qareeb hona chahiye", icon: "🔍", color: "#ec4899" },
    { day: 7, task: "Progress dekhen aur adjust karein", detail: "Agar mitti behtar nazar aaye toh next cycle ki tayyari karein", icon: "📈", color: "#088178" },
  ],
  poor: [
    { day: 1, task: "Mitti ki tameer ka aghaaz", detail: "Zameen abhi seedhi ugane ke liye tayyar nahi – pehle behtar karein", icon: "🏗️", color: "#ef4444" },
    { day: 2, task: "Bharpoor organic khad milayen", detail: "Gobar ki khaad ya compost kafi miqdar mein daalen", icon: "♻️", color: "#84cc16" },
    { day: 3, task: "pH balance karein", detail: "Agar kum ho toh chuna (lime) milayen, zyada ho toh sulfur", icon: "⚖️", color: "#f97316" },
    { day: 4, task: "Paani ka nikaas theek karein", detail: "Mitti mein paani na ruke – drainage acha hona chahiye", icon: "🌊", color: "#0ea5e9" },
    { day: 5, task: "Cover crop lagayen", detail: "Arhar ya methi jaise crop mitti behtar banate hain", icon: "🌾", color: "#22c55e" },
    { day: 6, task: "Micro-nutrients dein", detail: "Zinc aur iron ki halki khurak spray ki soorat mein dein", icon: "💊", color: "#a855f7" },
    { day: 7, task: "Agle mahine ka plan banayen", detail: "1 maheene mein dobara test karein – phir fasal lagayen", icon: "📅", color: "#088178" },
  ],
};

export const URDU = {
  good: "Aapki zameen ki sehat bohat achi hai! Nitrogen, Phosphorus, Potassium aur pH sab theek hain. Aap abhi seedha behtareen faslen uqa sakte hain.",
  moderate: "Aapki zameen theek hai magar kuch kami hai. Recommended khad use karein aur organic matter milayen – kuch hafton mein zameen behtar ho sakti hai.",
  poor: "Zameen ki halat abhi seedhi fasal ke liye tayyar nahi. Ghabrayein mat – action plan follow karke 4-6 hafton mein zameen behtar ho sakti hai.",
};

export const CFG = {
  good: { label: "Behtareen (Good) ✅", color: "#22c55e", bgL: "#f0fdf4", bgD: "#052e16" },
  moderate: { label: "Theek Hai (Moderate) ⚠️", color: "#f59e0b", bgL: "#fffbeb", bgD: "#1c1400" },
  poor: { label: "Kamzor (Poor) ❌", color: "#ef4444", bgL: "#fef2f2", bgD: "#1c0000" },
};
