// script.js — Uses Open-Meteo (no API key required)

// ------------------ Language Translations ------------------
const translations = {
  en: {
    appTitle: "🌱 Weatherly — Agri Advisory",
    tagline: "Localized weather + seasonal farming tips",
    temperature: "Temperature",
    condition: "Condition",
    wind: "Wind",
    humidity: "Humidity",
    adviceTitle: "Expert Advice",
    notes: "Notes",
    notesLine1: "Advice is automated and indicative. Cross-check with local extension officers for critical decisions.",
    notesLine2: "Powered by free Open-Meteo weather API (no API key required).",
    footer: "Built with ❤️ for farmers — Weatherly",
    placeholder: "Enter village / city / district",
    checkBtn: "Check",
    advice: {
      rainHeavy: "🌧️ Rain expected. Delay pesticide/fertilizer application. Ensure drainage in fields.",
      rainLight: "🌦️ Light rain possible. Good day for sowing pulses or maize in well-drained soils.",
      extremeHeat: (t) => `🔥 Extreme heat (${t}°C). Irrigate early morning/evening. Avoid midday labour.`,
      veryHot: (t) => `🔥 Very hot day (${t}°C). Irrigate and avoid transplanting seedlings today.`,
      cold: (t) => `❄️ Cold conditions (${t}°C). Protect nurseries from frost.`,
      windy: (w) => `💨 Strong winds (${w} m/s). Avoid spraying. Secure covers and seedlings.`,
      stable: "✅ Stable weather. Suitable for field work, weeding, compost, sowing vegetables."
    },
    seasonal: {
      kharif: "🌾 Kharif season: Rice, maize, pulses, soybean.",
      rabi: "🌾 Rabi season: Wheat, mustard, barley, peas.",
      zaid: "🌾 Zaid season: Watermelon, cucumber, fodder crops."
    }
  },
  hi: {
    appTitle: "🌱 वेदरली — कृषि सलाह",
    tagline: "स्थानीय मौसम + मौसमी खेती सुझाव",
    temperature: "तापमान",
    condition: "मौसम",
    wind: "हवा",
    humidity: "आर्द्रता",
    adviceTitle: "विशेषज्ञ सलाह",
    notes: "नोट्स",
    notesLine1: "सलाह स्वचालित और संकेतात्मक है। महत्वपूर्ण निर्णयों के लिए स्थानीय अधिकारियों से मिलें।",
    notesLine2: "फ्री ओपन-मेटियो API द्वारा संचालित (कोई API कुंजी आवश्यक नहीं)।",
    footer: "किसानों के लिए ❤️ से बनाया गया — वेदरली",
    placeholder: "गाँव / शहर / ज़िला दर्ज करें",
    checkBtn: "देखें",
    advice: {
      rainHeavy: "🌧️ वर्षा होने की संभावना। कीटनाशक/उर्वरक का छिड़काव टालें। खेतों में जल निकासी सुनिश्चित करें।",
      rainLight: "🌦️ हल्की बारिश संभव। अच्छी जल निकासी वाली मिट्टी में दलहन या मक्का बोने का अच्छा समय।",
      extremeHeat: (t) => `🔥 अत्यधिक गर्मी (${t}°C)। सुबह/शाम सिंचाई करें। दोपहर में श्रम से बचें।`,
      veryHot: (t) => `🔥 बहुत गर्म दिन (${t}°C)। आज सिंचाई करें और पौधों की रोपाई से बचें।`,
      cold: (t) => `❄️ ठंडा मौसम (${t}°C)। पौधशाला को पाले से बचाएँ।`,
      windy: (w) => `💨 तेज हवा (${w} m/s)। छिड़काव से बचें। पौध और ढकने की सामग्री सुरक्षित करें।`,
      stable: "✅ स्थिर मौसम। खेत का काम, निराई-गुड़ाई, खाद डालने और सब्ज़ी बोने के लिए उपयुक्त।"
    },
    seasonal: {
      kharif: "🌾 खरीफ मौसम: धान, मक्का, दलहन, सोयाबीन।",
      rabi: "🌾 रबी मौसम: गेहूं, सरसों, जौ, मटर।",
      zaid: "🌾 ज़ायद मौसम: तरबूज, खीरा, चारा फसलें।"
    }
  },
  as: {
    appTitle: "🌱 ৱেদাৰলি — কৃষি পৰামৰ্শ",
    tagline: "স্থানীয় বতৰৰ সৈতে ঋতুগত খেতি পৰামৰ্শ",
    temperature: "তাপমান",
    condition: "আবহাওয়া",
    wind: "বতাহ",
    humidity: "আর্দ্ৰতা",
    adviceTitle: "বিশেষজ্ঞ পৰামৰ্শ",
    notes: "টোকা",
    notesLine1: "পৰামৰ্শ স্বয়ংক্ৰিয় আৰু সূচনামূলক। গুৰুত্বপূৰ্ণ সিদ্ধান্তৰ বাবে স্থানীয় কাৰ্যকৰীৰ সৈতে পৰীক্ষা কৰক।",
    notesLine2: "বিনামূলীয়া ওপেন-মেটিঅ’ API দ্বাৰা চালিত (API কি প্ৰয়োজন নহয়)।",
    footer: "কৃষকৰ বাবে ❤️ৰে তৈয়াৰ — ৱেদাৰলি",
    placeholder: "গাঁও / চহৰ / জিলাৰ নাম লিখক",
    checkBtn: "চাওক",
    advice: {
      rainHeavy: "🌧️ বৰষুণৰ সম্ভাৱনা। কীটনাশক/সাৰ প্ৰয়োগ নকৰিব। খেতিত পানি নিকাশ নিশ্চিত কৰক।",
      rainLight: "🌦️ সৰু বৰষুণ সম্ভাৱনা। ভাল নিকাশ থকা মাটিত ডাল বা ভুট্টা বোৱাবলৈ উপযুক্ত।",
      extremeHeat: (t) => `🔥 অতি তাপ (${t}°C)। পুৱাৰ ভাগত বা সন্ধিয়া পানী দিয়ক। দিনৰ মধ্যভাগত কাম নকৰিব।`,
      veryHot: (t) => `🔥 বহুত গৰম দিন (${t}°C)। আজিৰ দিনত পানী দিয়ক আৰু চাৰা ৰোপণ নকৰিব।`,
      cold: (t) => `❄️ ঠাণ্ডা পৰিস্থিতি (${t}°C)। চাৰা ঘৰক তুষাৰ পৰা ৰক্ষা কৰক।`,
      windy: (w) => `💨 জোৰ বতাহ (${w} m/s)। স্প্ৰে নকৰিব। ঢাকনি আৰু চাৰা সুৰক্ষিত কৰক।`,
      stable: "✅ স্থিৰ বতাহ। খেতিৰ কাম, ঘাঁহ উলিয়োৱা, খাৰক লগোৱা, সেউজীয়া শস্য বোৱাবলৈ উপযুক্ত।"
    },
    seasonal: {
      kharif: "🌾 খৰিফৰ মওসম: ধান, ভুট্টা, ডাল, ছয়াবিন।",
      rabi: "🌾 ৰবিৰ মওসম: গম, সৰিষা, জৌ, মটৰশুঁটি।",
      zaid: "🌾 জাইদৰ মওসম: তৰবুজ, খীৰা, পশুখাদ্য শস্য।"
    }
  }
};

function applyLanguage(lang) {
  const t = translations[lang];
  document.getElementById("appTitle").textContent = t.appTitle;
  document.getElementById("tagline").textContent = t.tagline;
  document.querySelector("#temperature").previousElementSibling.textContent = t.temperature;
  document.querySelector("#description").previousElementSibling.textContent = t.condition;
  document.querySelector("#wind").previousElementSibling.textContent = t.wind;
  document.querySelector("#humidity").previousElementSibling.textContent = t.humidity;
  document.querySelector("#farmerAdvice").previousElementSibling.textContent = t.adviceTitle;
  document.querySelector("#notes h4").textContent = t.notes;
  document.querySelector("#notes ul li:first-child").textContent = t.notesLine1;
  document.querySelector("#notes ul li:last-child").textContent = t.notesLine2;
  document.querySelector("footer small").textContent = t.footer;
  document.getElementById("city").placeholder = t.placeholder;
  document.getElementById("searchBtn").innerHTML = `<i class="fas fa-search"></i> ${t.checkBtn}`;
}

// ------------------ Weather Logic ------------------
document.getElementById("searchBtn").addEventListener("click", getWeather);
document.getElementById("city").addEventListener("keydown", (e) => {
  if (e.key === "Enter") getWeather();
});

async function getWeather() {
  const q = document.getElementById("city").value.trim();
  if (!q) {
    alert("Please enter a location.");
    return;
  }
  const weatherEl = document.getElementById("weather");
  weatherEl.classList.add("hidden");

  try {
    // Geocode
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1`
    );
    const geoData = await geoRes.json();
    if (!geoData.results || geoData.results.length === 0) throw new Error("Location not found");
    const { latitude, longitude, name, country } = geoData.results[0];

    // Weather
    const wRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relative_humidity_2m`
    );
    const wData = await wRes.json();
    const cw = wData.current_weather || {};
    const humidity = wData.hourly?.relative_humidity_2m?.[0] ?? "-";

    document.getElementById("cityName").innerText = `${name}, ${country || ""}`.trim();
    document.getElementById("temperature").innerText = (cw.temperature ?? '-') + " °C";
    document.getElementById("description").innerText = weatherCodeToText(cw.weathercode);
    document.getElementById("wind").innerText = (cw.windspeed ?? '-') + " m/s";
    document.getElementById("humidity").innerText = humidity + " %";

    // Farmer advice (localized)
    const lang = document.getElementById("language").value;
    const adv = translations[lang].advice;
    let advice = "";

    const temp = cw.temperature;
    const wind = cw.windspeed;

    if (["rain","drizzle"].some(k=>weatherCodeToText(cw.weathercode).toLowerCase().includes(k))) {
      if (humidity > 80) {
        advice = adv.rainHeavy;
      } else {
        advice = adv.rainLight;
      }
    } else if (temp >= 40) {
      advice = adv.extremeHeat(Math.round(temp));
    } else if (temp >= 35) {
      advice = adv.veryHot(Math.round(temp));
    } else if (temp <= 5) {
      advice = adv.cold(Math.round(temp));
    } else if (wind >= 12) {
      advice = adv.windy(wind);
    } else {
      advice = adv.stable;
    }

    const month = new Date().getMonth()+1;
    let seasonal = "";
    if ([6,7,8,9].includes(month)) seasonal = translations[lang].seasonal.kharif;
    else if ([10,11,12,1].includes(month)) seasonal = translations[lang].seasonal.rabi;
    else seasonal = translations[lang].seasonal.zaid;

    document.getElementById("farmerAdvice").innerText = advice + "\n\n" + seasonal;

    weatherEl.classList.remove("hidden");
  } catch (err) {
    alert("Error: " + err.message);
    console.error(err);
  }
}

function weatherCodeToText(code){
  const map = {
    0:"Clear sky",1:"Mainly clear",2:"Partly cloudy",3:"Overcast",
    45:"Fog",48:"Rime fog",51:"Light drizzle",53:"Moderate drizzle",55:"Dense drizzle",
    61:"Slight rain",63:"Moderate rain",65:"Heavy rain",80:"Rain showers",95:"Thunderstorm"
  };
  return map[code] || "Weather";
}

// ------------------ Language Init ------------------
document.getElementById("language").addEventListener("change", (e) => {
  applyLanguage(e.target.value);
});

// Default to English
applyLanguage("en");
