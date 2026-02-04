const navLinks = document.getElementById("nav-links");
const navRight = document.getElementById("nav-right");
const langBtn = document.querySelector(".lang-toggle");
const heroTitle = document.getElementById("hero-title");
const heroSub = document.getElementById("hero-sub");

let tamil = false;

function toggleMenu() {
  navRight.classList.toggle("show");
}

function toggleLanguage() {
  tamil = !tamil;

  // Switch text for navigation links
  const links = tamil
    ? ["முகப்பு", "உள்நுழை", "வலைத்தள அறிமுகம்", "சேவைகள்", "திட்டங்கள்", "வலைப்பதிவு", "தொடர்பு"]
    : ["Home", "Login", "About the Website", "Services", "Schemes", "Blog", "Contact"];

  navLinks.querySelectorAll("a").forEach((link, i) => {
    link.textContent = links[i];
  });

  // Switch hero title and subtitle
  const heroText = tamil
    ? {
        title: "நம்ம கோவை வியாபாரிகளை வரவேற்கிறோம்",
        sub: "கோயம்புத்தூரின் தெருவியாபாரிகளை டிஜிட்டலாக ஆதரிக்கிறோம்"
      }
    : {
        title: "Welcome to Namma Kovai Vendors",
        sub: "Empowering Coimbatore's Street Vendors Digitally"
      };

  heroTitle.textContent = heroText.title;
  heroSub.textContent = heroText.sub;

  // Switch the text of the language toggle button
  langBtn.textContent = tamil ? "English" : "தமிழ்";

  // Switch "How It Works" section text
  document.getElementById("how-title").textContent = tamil ? "எப்படி செயல்படுகிறது?" : "How It Works";
  document.getElementById("step1-title").textContent = tamil ? "படி 1" : "Step 1";
  document.getElementById("step1-text").textContent = tamil
    ? "உங்கள் அடிப்படை விவரங்களுடன் பதிவு செய்யவும்"
    : "Register with your basic details";

  document.getElementById("step2-title").textContent = tamil ? "படி 2" : "Step 2";
  document.getElementById("step2-text").textContent = tamil
    ? "உங்கள் தகவல் உறுதிப்படுத்தப்படும்"
    : "Our local team verifies your info";

  document.getElementById("step3-title").textContent = tamil ? "படி 3" : "Step 3";
  document.getElementById("step3-text").textContent = tamil
    ? "உங்கள் விவரங்கள் பட்டியலிடப்பட்டு மக்கள் உங்களை எளிதாகக் காணலாம்"
    : "You get listed and customers find you";

  // Switch "Our Key Features" text
  document.getElementById("features-title").textContent = tamil ? "எங்கள் முக்கிய அம்சங்கள்" : "Our Key Features";
  document.getElementById("feature1-title").textContent = tamil ? "வியாபாரி பதிவு" : "Vendor Registration";
  document.getElementById("feature1-desc").textContent = tamil
    ? "கோயம்புத்தூரின் தெருவியாபாரிகளுக்கு எளிதான ஆன்லைன் பதிவு, தமிழிலும் ஆங்கிலத்திலும் ஆதரவு."
    : "Easy online registration for street vendors in Coimbatore with support in Tamil & English.";

  document.getElementById("feature2-title").textContent = tamil ? "அரசு திட்டங்கள்" : "Government Schemes";
  document.getElementById("feature2-desc").textContent = tamil
    ? "அத்தியாவசிய சலுகைகள் மற்றும் அரசின் திட்டங்களில் சேர அனுப்புதல் உதவி."
    : "Access to latest updates and help with applying for official schemes and benefits.";

  document.getElementById("feature3-title").textContent = tamil ? "இடதுணை தேடல்" : "Location-based Search";
  document.getElementById("feature3-desc").textContent = tamil
    ? "வாடிக்கையாளர்கள் அருகிலுள்ள வியாபாரிகளை கண்டறிய உதவி."
    : "Help customers find nearby vendors and improve your visibility.";

  // Switch "Call to Action" section text
  document.getElementById("cta-title").textContent = tamil ? "நீங்கள் கோயம்புத்தூரில் ஒரு வியாபாரி ஆகிறீர்களா?" : "Are you a vendor in Coimbatore?";
  document.getElementById("cta-desc").textContent = tamil
    ? "நம்ம கோவை வியாபாரிகள் தளத்தில் இணைந்து உங்கள் தெருவியாபாரியை டிஜிட்டலாக வளர்க்கவும்!"
    : "Join NammaKovaiVendors today and grow your street business digitally!";
  document.getElementById("cta-btn").textContent = tamil ? "இப்போது பதிவு செய்யவும்" : "Register Now";
}

// Add event listener for the language toggle
langBtn.addEventListener("click", toggleLanguage);
