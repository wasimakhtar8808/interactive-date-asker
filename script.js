// Date planner state
const state = {
  currentStep: 1,
  city: '',
  selectedRestaurant: '',
  isCustomRestaurant: false,
  selectedCuisines: [],
  selectedDishes: [], // Specific foods selected
  selectedDay: '',
  selectedTime: '',
  customDate: '',
  soundEnabled: true,
  noClickCount: 0
};

// Cheeky remarks for the evasive No button
const cheekyComments = [
  "Nice try! 😉",
  "No is not an option! 😜",
  "Still trying? 😂",
  "Error: Button not reachable! 🤖",
  "Just click YES! 🥺👉👈",
  "I can do this all day... 💅",
  "Resistance is futile! ❤️"
];

// Cuisines database
const cuisinesList = [
  { id: 'italian', label: 'Italian 🍝' },
  { id: 'chinese', label: 'Chinese 🍜' },
  { id: 'indian', label: 'Indian 🍛' },
  { id: 'burgers', label: 'Burgers 🍔' },
  { id: 'sushi', label: 'Sushi 🍣' },
  { id: 'dessert', label: 'Desserts 🍰' },
  { id: 'mexican', label: 'Mexican 🌮' },
  { id: 'coffee', label: 'Coffee & Drinks ☕' }
];

// Days and Times
const dayOptions = [
  { id: 'friday', label: 'Friday 📅' },
  { id: 'saturday', label: 'Saturday 📅' },
  { id: 'sunday', label: 'Sunday 📅' },
  { id: 'custom', label: 'Pick a Date 🗓️' }
];

const timeOptions = [
  { id: 'lunch', label: 'Lunch ☀️' },
  { id: 'dinner', label: 'Dinner 🌙' },
  { id: 'coffee', label: 'Coffee Time ☕' }
];

// Restaurant databases for major cities
const restaurantDatabase = {
  delhi: [
    { name: "Rose Cafe (Saket)", desc: "Cute pastel rose theme with beautiful garden seating." },
    { name: "Diggin (Chanakyapuri)", desc: "Stunning fairy lights, brick walls, and delicious Italian." },
    { name: "Olive Bar & Kitchen (Mehrauli)", desc: "Fine dining Mediterranean restaurant under a canopy of trees." },
    { name: "Sevilla - The Claridges", desc: "Super romantic Spanish styling, canopy seating, and water streams." },
    { name: "Indian Accent (Lodhi)", desc: "World-class modern Indian dining for a premium evening." },
    { name: "Fio Cookhouse & Bar (Nehru Place)", desc: "Lush green seating with elegant European and Italian food." },
    { name: "The Piano Man Jazz Club", desc: "Dim lighting, live jazz music, and a classic retro vibe." },
    { name: "Lodi - The Garden Restaurant", desc: "Dine under historic trees in a lush garden near Lodi Gardens." },
    { name: "Cafe Lota (Pragati Maidan)", desc: "Artistic open-air spot serving gorgeous regional Indian twists." },
    { name: "Cherie One Qutub", desc: "Gorgeous rooftop courtyard overlooking the majestic Qutub Minar." }
  ],
  mumbai: [
    { name: "Candies (Bandra)", desc: "Iconic multi-tiered Portuguese style villa café." },
    { name: "Pizza By The Bay (Marine Drive)", desc: "Enjoy perfect pizza overlooking the beautiful ocean." },
    { name: "The Sassy Spoon (Nariman Point)", desc: "Vibrant, quirky decor with excellent European dishes." },
    { name: "Dome - InterContinental", desc: "Rooftop lounge overlooking the stunning Queen's Necklace." },
    { name: "Leopold Cafe (Colaba)", desc: "Classic historic cafe with a nostalgic, bustling vibe." },
    { name: "Cecconi's (Soho House)", desc: "Seafront Italian dining with gorgeous beach views." },
    { name: "Gadda Da Vida (Juhu)", desc: "Beachfront lounge inside Novotel with sunset views." },
    { name: "Bayview Cafe (Colaba)", desc: "Affordable rooftop spot overlooking the harbor." },
    { name: "Prithvi Cafe (Juhu)", desc: "Artistic open-air cafe attached to the famous Prithvi Theatre." },
    { name: "Estella (Juhu)", desc: "Premium deck seating overlooking the Juhu beach waves." }
  ],
  bangalore: [
    { name: "Olive Beach (Ashok Nagar)", desc: "Gorgeous white-walled villa serving gourmet Mediterranean." },
    { name: "The Hole In The Wall Cafe", desc: "The ultimate cozy breakfast date spot." },
    { name: "Toit (Indiranagar)", desc: "Bustling microbrewery with excellent sourdough pizzas." },
    { name: "Corner House (Lavelle Rd)", desc: "Simple ice cream date spot for the legendary 'Death by Chocolate'." },
    { name: "Rasta Cafe (Mysore Road)", desc: "Late-night open-air hangout spot perfect for long talks." },
    { name: "Windmills Craftworks (Whitefield)", desc: "Elegant library, live jazz, and microbrewery." },
    { name: "Sunny's (Lavelle Rd)", desc: "Gourmet European dining with a lovely pet-friendly garden." },
    { name: "Fenny's Lounge & Game (Koramanagala)", desc: "Whimsical treehouse-themed rooftop lounge." },
    { name: "Byg Brewski (Hennur)", desc: "Massive Nordic-themed open-air pool bar and kitchen." },
    { name: "The 13th Floor (MG Road)", desc: "Stunning city views from a high-rise rooftop." }
  ],
  pune: [
    { name: "Prem's (Koregaon Park)", desc: "Beautiful outdoor garden dining with a peaceful, historic vibe." },
    { name: "German Bakery", desc: "Cozy date spot famous for cakes, teas, and casual conversations." },
    { name: "Terttulia (Koregaon Park)", desc: "Classy bistro with a rustic white aesthetic and great music." },
    { name: "Effingut Brewerkz", desc: "Warm wooden brewpub with lively vibes and great finger food." },
    { name: "Exotica (Yerawada)", desc: "Elegant rooftop garden buffet overlooking the city skyline." },
    { name: "High Spirits Cafe (Koregaon Park)", desc: "Legendary music venue with a vibrant backyard." },
    { name: "Shizusan (Viman Nagar)", desc: "Asian kitchen with retro-themed aesthetics." },
    { name: "Paasha - JW Marriott", desc: "Ultra-premium rooftop lounge overlooking the city." },
    { name: "The Sassy Spoon (Koregaon Park)", desc: "Whimsical pink and green floral theme." },
    { name: "Cafe Goodluck (Deccan Gymkhana)", desc: "Historic Irani cafe famous for Bun Maska Chai." }
  ],
  hyderabad: [
    { name: "Olive Bistro (Jubilee Hills)", desc: "Tuscan villa overlooking Durgam Cheruvu lake. Exceptionally romantic." },
    { name: "Autumn Leaf Cafe", desc: "Quaint, leafy garden cafe with vintage wooden aesthetics." },
    { name: "Roastery Coffee House", desc: "Beautiful courtyard cafe serving some of the finest specialty coffees." },
    { name: "Exotica (Banjara Hills)", desc: "Rooftop dining with bamboo structures, running water, and nice views." },
    { name: "Jewel of Nizams", desc: "Fine royal dining set in a high tower, overlooking the lake." },
    { name: "Glasshouse (Gachibowli)", desc: "Stylish glasshouse lounge with modern dining." },
    { name: "Concu (Jubilee Hills)", desc: "Premium European dessert lounge." },
    { name: "Heart Cup Coffee (Kondapur)", desc: "Open-air casual cafe with live music." },
    { name: "SodaBottleOpenerWala", desc: "Quirky, nostalgic Irani cafe." },
    { name: "Over The Moon (Gachibowli)", desc: "Modern rooftop lounge with water bodies." }
  ],
  kolkata: [
    { name: "Flurys (Park Street)", desc: "Famous legendary vintage tea room serving legendary pastries." },
    { name: "Peter Cat (Park Street)", desc: "Known for the iconic Chelo Kebab and vintage dim lighting." },
    { name: "Mocambo (Park Street)", desc: "Kolkata's historic fine dining hub with a romantic retro atmosphere." },
    { name: "Oudh 1590 (Deshapriya Park)", desc: "Period dining restaurant serving authentic Awadhi cuisine." },
    { name: "Blue Poppy Thakali", desc: "Cozy spot serving the absolute best authentic momos and thali." },
    { name: "6 Ballygunge Place", desc: "Traditional Bengali fine-dining inside a heritage mansion." },
    { name: "Someplace Else (Park Street)", desc: "Iconic live rock pub." },
    { name: "Café Mezzuna (Elgin Road)", desc: "Stylish, contemporary Mediterranean cafe." },
    { name: "The Daily Cafe (Ballygunge)", desc: "Minimalist pastel pink cafe with healthy global food." },
    { name: "What's Up! Cafe (Southern Avenue)", desc: "Rooftop overlooking Rabindra Sarobar lake." }
  ],
  chennai: [
    { name: "Amethyst Cafe (Royapettah)", desc: "Serene garden cafe housed in a restored heritage mansion." },
    { name: "Shiraz Art Cafe (East Coast Road)", desc: "Cozy seaside Persian dining with views of the beach." },
    { name: "Toscano (Nungambakkam)", desc: "Elegant fine-dining Italian eatery with an amazing wine list." },
    { name: "The Marina (Nungambakkam)", desc: "High-end fresh seafood display restaurant with romantic seating." },
    { name: "Chamiers Cafe", desc: "Charming English-style bistro with beautiful wallpapers and vintage decor." },
    { name: "Kipling Cafe (Akkarai)", desc: "Garden pavilions near the beach." },
    { name: "Little Lasry (ECR)", desc: "Aesthetic beachside cafe." },
    { name: "Writer's Cafe (Gopalapuram)", desc: "Book cafe serving Swiss bakery treats." },
    { name: "Basil With A Twist", desc: "Romantic European fine dining." },
    { name: "The Flying Elephant (Park Hyatt)", desc: "Ultra-luxurious multi-level dining." }
  ],
  jaipur: [
    { name: "Bar Palladio (Jaipur)", desc: "Breathtakingly beautiful Italian lounge inside a historic palace orchard." },
    { name: "The Peacock Rooftop Restaurant", desc: "Scenic rooftop garden dining with soft live sitar music." },
    { name: "Caffe Palladio", desc: "Turkish & Mediterranean garden bistro with gorgeous pastel wall paintings." },
    { name: "Padao (Nahargarh Fort)", desc: "Dine at the edge of the fort overlooking the entire illuminated city view." },
    { name: "Tapri Central", desc: "Watch the sunset from the rooftop with hot chai and veggie bites." },
    { name: "Handi (MI Road)", desc: "Famous for authentic Rajasthani Lal Maas." },
    { name: "Laxmi Mishthan Bhandar (LMB)", desc: "Iconic sweet shop in Old City." },
    { name: "Forresta Kitchen & Bar", desc: "Forest-themed open bar under trees." },
    { name: "Wind Music Cafe", desc: "Rooftop cafe overlooking Hawa Mahal." },
    { name: "Stepout Cafe (C Scheme)", desc: "Cozy book cafe with great coffee." }
  ],
  goa: [
    { name: "Thalassa (Siolim)", desc: "Famous Greek taverna on the cliffs overlooking the sea." },
    { name: "Curlies (Anjuna)", desc: "Iconic beachfront shack." },
    { name: "Gunpowder (Assagao)", desc: "Amazing South Indian kitchen inside a heritage house garden." },
    { name: "Burger Factory (Anjuna)", desc: "Famous gourmet burgers." },
    { name: "Martin's Corner (Betalbatim)", desc: "Legendary Goan seafood and live music." },
    { name: "Olive Bar & Kitchen (Vagator)", desc: "Cliffs of Vagator overlooking the beach." },
    { name: "Artjuna (Anjuna)", desc: "Garden cafe in a Portuguese house with a lifestyle store." },
    { name: "Pousada by the Beach (Calangute)", desc: "Elegant beachfront dining." },
    { name: "Baba Au Rhum (Anjuna)", desc: "Bakery and cafe nestled in bamboo trees." },
    { name: "Vinayak Family Restaurant", desc: "Famous for local Goan fish thali." }
  ],
  fallback: [
    { name: "The Garden Bistro", desc: "Lovely open-air dining surrounded by plants and fairy lights." },
    { name: "Sunset Vineyard Cafe", desc: "Relaxing spot with wine pairings and perfect sunset views." },
    { name: "Moonlight Lounge", desc: "Cozy rooftop spot serving artisanal drinks and light appetizers." },
    { name: "Sweetheart Cupcakes & Cafe", desc: "Indulging dessert cafe with floral walls and sweet treats." },
    { name: "Little Italy", desc: "Timeless candlelight Italian restaurant with romantic background music." }
  ]
};

// Specific foods database based on cuisines selected
const dishesDatabase = {
  'Italian 🍝': ['Margherita Pizza 🍕', 'Penne Alfredo Pasta 🍝', 'Garlic Bread 🧄', 'Creamy Lasagna 🧀', 'Bruschetta 🍞'],
  'Chinese 🍜': ['Hakka Noodles 🍜', 'Veg Momos 🥟', 'Gobi Manchurian 🧆', 'Spring Rolls 🌯', 'Fried Rice 🍚'],
  'Indian 🍛': ['Paneer Tikka / Butter Chicken 🍛', 'Chicken / Veg Biryani 🍛', 'Hot Masala Chai ☕', 'Crispy Samosa 🥟', 'Garlic Naan 🫓'],
  'Burgers 🍔': ['Double Cheese Burger 🍔', 'French Fries 🍟', 'Crispy Onion Rings 🧅', 'Veggie Burger 🍔'],
  'Sushi 🍣': ['Salmon Sushi Roll 🍣', 'Shrimp Tempura 🍤', 'Spicy Miso Ramen 🍜', 'Edamame 🫛'],
  'Desserts 🍰': ['Chocolate Lava Cake 🍫', 'Waffles with Ice Cream 🧇', 'Sizzling Chocolate Brownie 🍨', 'Red Velvet Pastry 🍰'],
  'Mexican 🌮': ['Cheesy Loaded Nachos 🧀', 'Soft Shell Tacos 🌮', 'Cheese Quesadilla 🫓', 'Burrito Bowl 🌯'],
  'Coffee & Drinks ☕': ['Hazelnut Cold Coffee 🧋', 'Classic Lime Mojito 🍹', 'Hot Belgian Chocolate ☕', 'Iced Peach Tea 🍹']
};

// Sound Synthesizer using Web Audio API
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playRunawaySound() {
  if (!state.soundEnabled) return;
  initAudio();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  const now = audioCtx.currentTime;
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(140, now);
  osc.frequency.exponentialRampToValueAtTime(580, now + 0.15);
  
  gain.gain.setValueAtTime(0.12, now);
  gain.gain.linearRampToValueAtTime(0.01, now + 0.15);
  
  osc.start(now);
  osc.stop(now + 0.15);
}

function playSuccessSound() {
  if (!state.soundEnabled) return;
  initAudio();
  const now = audioCtx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.50]; // C5 -> E5 -> G5 -> C6
  
  notes.forEach((freq, index) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + index * 0.08);
    
    gain.gain.setValueAtTime(0.1, now + index * 0.08);
    gain.gain.exponentialRampToValueAtTime(0.01, now + index * 0.08 + 0.35);
    
    osc.start(now + index * 0.08);
    osc.stop(now + index * 0.08 + 0.4);
  });
}

// Confetti Particle System
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animationFrameId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class ConfettiParticle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 8 + 6;
    this.color = `hsl(${Math.random() * 360}, 90%, 65%)`;
    
    const shapes = ['circle', 'square', 'heart'];
    this.shape = shapes[Math.floor(Math.random() * shapes.length)];
    
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 8 + 4;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed - 3;
    
    this.gravity = 0.2;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 4 - 2;
    this.opacity = 1;
    this.fadeSpeed = Math.random() * 0.01 + 0.008;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += this.gravity;
    this.vx *= 0.98;
    this.rotation += this.rotationSpeed;
    this.opacity -= this.fadeSpeed;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.fillStyle = this.color;

    if (this.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.shape === 'square') {
      ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    } else if (this.shape === 'heart') {
      ctx.beginPath();
      const d = this.size;
      ctx.moveTo(0, d / 4);
      ctx.quadraticCurveTo(-d / 2, -d / 2, -d / 2, d / 4);
      ctx.quadraticCurveTo(-d / 2, d, 0, d * 1.25);
      ctx.quadraticCurveTo(d / 2, d, d / 2, d / 4);
      ctx.quadraticCurveTo(d / 2, -d / 2, 0, d / 4);
      ctx.fill();
    }
    ctx.restore();
  }
}

function startConfetti() {
  particles = [];
  const startX = window.innerWidth / 2;
  const startY = window.innerHeight / 2 - 50;
  
  for (let i = 0; i < 150; i++) {
    particles.push(new ConfettiParticle(startX, startY));
  }
  
  const spawnFountain = () => {
    if (particles.length < 300) {
      for (let i = 0; i < 4; i++) {
        const p = new ConfettiParticle(0, window.innerHeight * 0.8);
        p.vx = Math.random() * 8 + 4;
        p.vy = -Math.random() * 10 - 5;
        particles.push(p);
      }
      for (let i = 0; i < 4; i++) {
        const p = new ConfettiParticle(window.innerWidth, window.innerHeight * 0.8);
        p.vx = -Math.random() * 8 - 4;
        p.vy = -Math.random() * 10 - 5;
        particles.push(p);
      }
    }
    if (animationFrameId) {
      setTimeout(spawnFountain, 120);
    }
  };
  
  spawnFountain();
  animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  particles.forEach((p, index) => {
    p.update();
    p.draw();
    if (p.opacity <= 0 || p.y > window.innerHeight) {
      particles.splice(index, 1);
    }
  });

  if (particles.length > 0) {
    animationFrameId = requestAnimationFrame(animateConfetti);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    animationFrameId = null;
  }
}

function stopConfetti() {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = [];
}

// Accurate Geolocation detection (HTML5 + Reverse Geocoding, fallback to IP API)
async function detectLocation() {
  const statusEl = document.getElementById('location-status');
  const inputEl = document.getElementById('location-input');
  const nextBtn = document.getElementById('location-next-btn');
  
  if (navigator.geolocation) {
    statusEl.textContent = "📍 Requesting location access...";
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        statusEl.textContent = "📍 Resolving your city name...";
        
        try {
          // Reverse geocode to get city name from Nominatim (100% free and keyless)
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=jsonv2`, {
            headers: { 'User-Agent': 'InteractiveDatePlanner/1.0' }
          });
          if (!response.ok) throw new Error('Reverse geocoding failed');
          const data = await response.json();
          
          const addr = data.address || {};
          const city = addr.city || addr.town || addr.village || addr.suburb || addr.municipality || addr.state_district || addr.state;
          
          if (city) {
            state.city = city;
            inputEl.value = city;
            nextBtn.disabled = false;
            statusEl.textContent = `📍 Automatically detected city: ${city}!`;
            statusEl.className = 'location-status success';
            generateRestaurants();
          } else {
            throw new Error('City name not found in address data');
          }
        } catch (err) {
          console.warn("Reverse geocode failed, falling back to IP lookup.", err);
          fallbackToIpLookup(statusEl, inputEl, nextBtn);
        }
      },
      (error) => {
        console.warn("Geolocation permission denied or timed out, falling back to IP lookup.", error);
        fallbackToIpLookup(statusEl, inputEl, nextBtn);
      },
      { enableHighAccuracy: true, timeout: 6000 }
    );
  } else {
    fallbackToIpLookup(statusEl, inputEl, nextBtn);
  }
}

async function fallbackToIpLookup(statusEl, inputEl, nextBtn) {
  statusEl.textContent = "📍 Fetching location via IP...";
  try {
    const response = await fetch('https://ipapi.co/json/');
    if (!response.ok) throw new Error('IP API request failed');
    const data = await response.json();
    
    if (data.city) {
      state.city = data.city;
      inputEl.value = data.city;
      nextBtn.disabled = false;
      statusEl.textContent = `📍 Automatically detected city: ${data.city}!`;
      statusEl.className = 'location-status success';
      generateRestaurants();
    } else {
      throw new Error('City info not found');
    }
  } catch (e) {
    statusEl.textContent = "Could not auto-detect location. Please type yours.";
    statusEl.className = 'location-status';
  }
}

// Interactive runaway "No" button
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const mainPrompt = document.getElementById('main-prompt');
const cardEl = document.getElementById('main-card');

function moveNoButton() {
  playRunawaySound();
  
  if (!noBtn.classList.contains('moving')) {
    noBtn.classList.add('moving');
    document.body.appendChild(noBtn); // Append to body so it escapes containing-block overflow issues
  }

  const btnWidth = noBtn.offsetWidth;
  const btnHeight = noBtn.offsetHeight;
  
  // Safe boundaries: ensure the button stays strictly visible on the screen
  const padding = 24;
  const maxX = window.innerWidth - btnWidth - padding;
  const maxY = window.innerHeight - btnHeight - padding;

  let randomX = Math.random() * (maxX - padding) + padding;
  let randomY = Math.random() * (maxY - padding) + padding;

  // Avoid placing it under the card or YES button if possible
  const yesRect = yesBtn.getBoundingClientRect();
  const cardRect = cardEl.getBoundingClientRect();
  const spacing = 50;

  const overlapsCard = (
    randomX + btnWidth > cardRect.left - spacing &&
    randomX < cardRect.right + spacing &&
    randomY + btnHeight > cardRect.top - spacing &&
    randomY < cardRect.bottom + spacing
  );

  // If it overlaps card, push it to outer screen viewport area (keeps it visible and always clickable elsewhere)
  if (overlapsCard) {
    const side = Math.floor(Math.random() * 4);
    if (side === 0) { // top side
      randomY = Math.max(padding, cardRect.top - btnHeight - spacing);
    } else if (side === 1) { // right side
      randomX = Math.min(maxX, cardRect.right + spacing);
    } else if (side === 2) { // bottom side
      randomY = Math.min(maxY, cardRect.bottom + spacing);
    } else { // left side
      randomX = Math.max(padding, cardRect.left - btnWidth - spacing);
    }
  }

  // Ensure within physical boundaries
  randomX = Math.max(padding, Math.min(randomX, maxX));
  randomY = Math.max(padding, Math.min(randomY, maxY));

  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;

  // Dynamic comments
  state.noClickCount++;
  const commentIndex = Math.min(state.noClickCount - 1, cheekyComments.length - 1);
  mainPrompt.textContent = cheekyComments[commentIndex];
  mainPrompt.style.color = 'var(--color-primary)';
}

// No button listeners (mouseover, touches, pointer interactions, block clicks)
noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moveNoButton();
});
noBtn.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch') {
    e.preventDefault();
    moveNoButton();
  }
});
noBtn.addEventListener('click', (e) => {
  e.preventDefault();
  moveNoButton();
});

// Step Navigation Helper
function navigateToStep(stepNumber) {
  const currentStepEl = document.getElementById(`step-${state.currentStep}`);
  const nextStepEl = document.getElementById(`step-${stepNumber}`);
  
  if (currentStepEl) {
    currentStepEl.classList.add('hidden');
    currentStepEl.classList.remove('active');
  }
  
  if (nextStepEl) {
    nextStepEl.classList.remove('hidden');
    nextStepEl.classList.add('active');
  }
  
  state.currentStep = stepNumber;
  window.scrollTo(0, 0);
}

// Yes click triggers step 2 and initiates geolocation API
yesBtn.addEventListener('click', () => {
  // Put No button back in case it moved
  noBtn.classList.remove('moving');
  noBtn.style.left = '';
  noBtn.style.top = '';
  const buttonWrapper = document.querySelector('.button-wrapper');
  if (buttonWrapper && noBtn.parentNode !== buttonWrapper) {
    buttonWrapper.appendChild(noBtn); // Return to original card container parent
  }
  
  navigateToStep(2);
  detectLocation();
});

// Step 2: Location
const locationInput = document.getElementById('location-input');
const locationNextBtn = document.getElementById('location-next-btn');

locationInput.addEventListener('input', () => {
  state.city = locationInput.value.trim();
  locationNextBtn.disabled = state.city === '';
});

locationNextBtn.addEventListener('click', () => {
  state.city = locationInput.value.trim() || 'your city';
  generateRestaurants();
  navigateToStep(3);
});

// Step 3: Restaurants
const restaurantNextBtn = document.getElementById('restaurant-next-btn');
const restaurantBackBtn = document.getElementById('restaurant-back-btn');
const customRestInput = document.getElementById('custom-restaurant-input');
const customRestContainer = document.getElementById('custom-restaurant-container');

restaurantBackBtn.addEventListener('click', () => navigateToStep(2));

async function generateRestaurants() {
  const container = document.getElementById('restaurant-list-container');
  container.innerHTML = '<div style="padding: 20px; font-weight: 500; color: var(--color-secondary);">🔍 Fetching famous restaurants in ' + state.city + '...</div>';
  customRestContainer.classList.add('hidden');
  customRestInput.value = '';
  restaurantNextBtn.disabled = true;
  state.selectedRestaurant = '';
  state.isCustomRestaurant = false;

  document.getElementById('restaurant-subtitle').textContent = `Looking up the best spots in ${state.city}...`;

  let list = [];
  
  try {
    // Fetch prominent restaurants in the city via Nominatim Keyword Search (ranked by OSM importance)
    const searchUrl = `https://nominatim.openstreetmap.org/search?q=restaurants+in+${encodeURIComponent(state.city)}&format=jsonv2&addressdetails=1&limit=25`;
    const response = await fetch(searchUrl, {
      headers: { 'User-Agent': 'InteractiveDatePlanner/1.0' }
    });
    if (!response.ok) throw new Error('Nominatim restaurant search failed');
    const geoData = await response.json();
    
    if (geoData && geoData.length > 0) {
      const found = geoData
        .filter(item => item.name || (item.display_name && item.display_name.split(',')[0]))
        .map(item => {
          const name = item.name || item.display_name.split(',')[0];
          const addr = item.address || {};
          
          const parts = [];
          if (addr.road) parts.push(addr.road);
          if (addr.suburb) parts.push(addr.suburb);
          if (addr.neighbourhood) parts.push(addr.neighbourhood);
          
          if (parts.length === 0) {
            if (addr.city_district) parts.push(addr.city_district);
            else if (addr.county) parts.push(addr.county);
          }
          
          const desc = parts.length > 0 
            ? parts.slice(0, 2).join(', ') 
            : `Highly rated spot in ${state.city}`;
            
          return {
            name: name,
            desc: desc
          };
        });
        
      // Remove duplicates by name
      const uniqueFound = [];
      const seenNames = new Set();
      for (const item of found) {
        if (!seenNames.has(item.name.toLowerCase())) {
          seenNames.add(item.name.toLowerCase());
          uniqueFound.push(item);
        }
      }
      
      list = uniqueFound.slice(0, 15); // Show up to 15 elements!
    }
  } catch (error) {
    console.warn("Real-time restaurant search failed, loading pre-defined database.", error);
  }

  // If no restaurants found or fetch failed, load from local database
  if (list.length === 0) {
    const key = state.city.toLowerCase().replace(/[^a-z]/g, '');
    const dbList = restaurantDatabase[key];
    if (dbList) {
      list = dbList;
    } else {
      list = [
        { name: `The Garden Bistro of ${state.city} 🌿`, desc: "Lovely open-air dining surrounded by local plants and fairy lights." },
        { name: `Sunset Vineyard Cafe in ${state.city} 🍷`, desc: "Relaxing spot with wine pairings and perfect sunset views." },
        { name: `Moonlight Lounge of ${state.city} 🌙`, desc: "Cozy rooftop spot serving artisanal drinks and light appetizers." },
        { name: `Sweetheart Cupcakes & Cafe in ${state.city} 🧁`, desc: "Indulging dessert cafe with floral walls and sweet treats." },
        { name: `Little Italy ${state.city} 🍝`, desc: "Timeless candlelight Italian restaurant with romantic background music." },
        { name: `The Piano Lounge of ${state.city} 🎹`, desc: "Elegant candlelit cocktail lounge with live acoustic covers." },
        { name: `The Rooftop Garden at ${state.city} 🌿`, desc: "Dine on the high roof overlooking the beautiful streetlights." },
        { name: `Le Bistrot de ${state.city} 🇫🇷`, desc: "French bistro serving premium coffee, croissants, and romantic mains." },
        { name: `Coastal Bites in ${state.city} 🐟`, desc: "Fresh catches, tropical breeze mocktails, and romantic cabanas." },
        { name: `The Cocoa Lab of ${state.city} 🍫`, desc: "Dessert dates spot serving signature hot chocolates and chocolate fondues." }
      ];
    }
  } else if (list.length < 10) {
    // Fill up to 10 elements if we got fewer from Nominatim
    const fillCount = 10 - list.length;
    const fallbacks = [
      { name: `The Garden Bistro of ${state.city} 🌿`, desc: "Lovely open-air dining surrounded by local plants and fairy lights." },
      { name: `Sunset Vineyard Cafe in ${state.city} 🍷`, desc: "Relaxing spot with wine pairings and perfect sunset views." },
      { name: `Moonlight Lounge of ${state.city} 🌙`, desc: "Cozy rooftop spot serving artisanal drinks and light appetizers." },
      { name: `Sweetheart Cupcakes & Cafe in ${state.city} 🧁`, desc: "Indulging dessert cafe with floral walls and sweet treats." },
      { name: `Little Italy ${state.city} 🍝`, desc: "Timeless candlelight Italian restaurant with romantic background music." }
    ];
    list = [...list, ...fallbacks.slice(0, fillCount)];
  }

  // Clear container
  container.innerHTML = '';
  document.getElementById('restaurant-subtitle').textContent = `Here are some popular spots in ${state.city}. Pick one or suggest your own!`;

  // Render the retrieved spots
  list.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'restaurant-card';
    card.innerHTML = `
      <div class="restaurant-name">📍 ${item.name}</div>
      <div class="restaurant-desc">${item.desc}</div>
    `;
    card.addEventListener('click', () => selectRestaurantCard(card, item.name, false));
    container.appendChild(card);
  });

  // Render the custom restaurant suggestion card
  const customCard = document.createElement('div');
  customCard.className = 'restaurant-card';
  customCard.innerHTML = `
    <div class="restaurant-name">✨ Suggest somewhere else...</div>
    <div class="restaurant-desc">Type your own favorite date spot!</div>
  `;
  customCard.addEventListener('click', () => selectRestaurantCard(customCard, 'Custom', true));
  container.appendChild(customCard);
}

function selectRestaurantCard(cardEl, name, isCustom) {
  // Deselect previous cards
  document.querySelectorAll('.restaurant-card').forEach(card => card.classList.remove('selected'));
  
  // Select this card
  cardEl.classList.add('selected');
  
  if (isCustom) {
    customRestContainer.classList.remove('hidden');
    state.isCustomRestaurant = true;
    state.selectedRestaurant = customRestInput.value.trim();
    restaurantNextBtn.disabled = state.selectedRestaurant === '';
    customRestInput.focus();
  } else {
    customRestContainer.classList.add('hidden');
    state.isCustomRestaurant = false;
    state.selectedRestaurant = name;
    restaurantNextBtn.disabled = false;
  }
}

customRestInput.addEventListener('input', () => {
  if (state.isCustomRestaurant) {
    state.selectedRestaurant = customRestInput.value.trim();
    restaurantNextBtn.disabled = state.selectedRestaurant === '';
  }
});

restaurantNextBtn.addEventListener('click', () => {
  generateCuisines();
  navigateToStep(4);
});

// Step 4: Cuisines (Multiple Select)
const cuisineNextBtn = document.getElementById('cuisine-next-btn');
const cuisineBackBtn = document.getElementById('cuisine-back-btn');

cuisineBackBtn.addEventListener('click', () => navigateToStep(3));

function generateCuisines() {
  const container = document.getElementById('cuisines-container');
  container.innerHTML = '';
  cuisineNextBtn.disabled = state.selectedCuisines.length === 0;

  cuisinesList.forEach(cuisine => {
    const chip = document.createElement('div');
    chip.className = 'chip';
    if (state.selectedCuisines.includes(cuisine.label)) {
      chip.classList.add('selected');
    }
    chip.textContent = cuisine.label;
    
    chip.addEventListener('click', () => {
      if (state.selectedCuisines.includes(cuisine.label)) {
        state.selectedCuisines = state.selectedCuisines.filter(c => c !== cuisine.label);
        chip.classList.remove('selected');
      } else {
        state.selectedCuisines.push(cuisine.label);
        chip.classList.add('selected');
      }
      cuisineNextBtn.disabled = state.selectedCuisines.length === 0;
    });
    container.appendChild(chip);
  });
}

cuisineNextBtn.addEventListener('click', () => {
  generateDishes();
  navigateToStep(5);
});

// Step 5: Dishes Selection (Multi-select based on cuisines)
const dishesNextBtn = document.getElementById('dishes-next-btn');
const dishesBackBtn = document.getElementById('dishes-back-btn');

dishesBackBtn.addEventListener('click', () => navigateToStep(4));

function generateDishes() {
  const container = document.getElementById('dishes-container');
  container.innerHTML = '';
  
  // Clean up selected dishes that are no longer in selected cuisines
  const validDishes = [];
  state.selectedCuisines.forEach(cuisine => {
    const list = dishesDatabase[cuisine] || [];
    list.forEach(dish => {
      if (state.selectedDishes.includes(dish)) {
        validDishes.push(dish);
      }
    });
  });
  state.selectedDishes = validDishes;
  
  dishesNextBtn.disabled = state.selectedDishes.length === 0;

  // Gather and render food options
  state.selectedCuisines.forEach(cuisine => {
    const list = dishesDatabase[cuisine] || [];
    list.forEach(dish => {
      const chip = document.createElement('div');
      chip.className = 'chip';
      if (state.selectedDishes.includes(dish)) {
        chip.classList.add('selected');
      }
      chip.textContent = dish;

      chip.addEventListener('click', () => {
        if (state.selectedDishes.includes(dish)) {
          state.selectedDishes = state.selectedDishes.filter(d => d !== dish);
          chip.classList.remove('selected');
        } else {
          state.selectedDishes.push(dish);
          chip.classList.add('selected');
        }
        dishesNextBtn.disabled = state.selectedDishes.length === 0;
      });
      container.appendChild(chip);
    });
  });
}

dishesNextBtn.addEventListener('click', () => {
  generateDateTime();
  navigateToStep(6);
});

// Step 6: Day & Time
const datetimeBackBtn = document.getElementById('datetime-back-btn');
const submitPlanBtn = document.getElementById('submit-plan-btn');

datetimeBackBtn.addEventListener('click', () => navigateToStep(5)); // Back to step 5 Dishes

function generateDateTime() {
  const daysContainer = document.getElementById('days-container');
  const timesContainer = document.getElementById('times-container');
  
  daysContainer.innerHTML = '';
  timesContainer.innerHTML = '';
  submitPlanBtn.disabled = true;

  // Render Day Options
  dayOptions.forEach(day => {
    const chip = document.createElement('div');
    chip.className = 'chip';
    if (state.selectedDay === day.label || (day.id === 'custom' && state.selectedDay.includes('📅'))) {
      chip.classList.add('selected');
    }
    chip.textContent = day.label;

    chip.addEventListener('click', () => {
      document.querySelectorAll('#days-container .chip').forEach(c => c.classList.remove('selected'));
      const datePicker = document.querySelector('.date-picker-container');
      if (datePicker) datePicker.remove();

      chip.classList.add('selected');

      if (day.id === 'custom') {
        const pickerContainer = document.createElement('div');
        pickerContainer.className = 'date-picker-container';
        pickerContainer.innerHTML = `
          <input type="date" class="date-picker-input" id="custom-date-picker">
        `;
        daysContainer.parentNode.insertBefore(pickerContainer, daysContainer.nextSibling);
        
        const picker = document.getElementById('custom-date-picker');
        const today = new Date().toISOString().split('T')[0];
        picker.min = today;

        if (state.customDate) {
          picker.value = state.customDate;
          state.selectedDay = `📅 ${state.customDate}`;
        }
        
        picker.addEventListener('change', () => {
          state.customDate = picker.value;
          state.selectedDay = `📅 ${picker.value}`;
          validateSubmitBtn();
        });
      } else {
        state.selectedDay = day.label;
        state.customDate = '';
      }
      validateSubmitBtn();
    });
    daysContainer.appendChild(chip);
  });

  // Render Time Options
  timeOptions.forEach(time => {
    const chip = document.createElement('div');
    chip.className = 'chip';
    if (state.selectedTime === time.label) {
      chip.classList.add('selected');
    }
    chip.textContent = time.label;

    chip.addEventListener('click', () => {
      document.querySelectorAll('#times-container .chip').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      state.selectedTime = time.label;
      validateSubmitBtn();
    });
    timesContainer.appendChild(chip);
  });
}

function validateSubmitBtn() {
  submitPlanBtn.disabled = !(state.selectedDay && state.selectedTime);
}

submitPlanBtn.addEventListener('click', () => {
  playSuccessSound();
  startConfetti();
  generateSummary();
  navigateToStep(7); // Show Confirmation Step 7
});

// Step 7: Summary & Message Redirection
function generateSummary() {
  const summaryBox = document.getElementById('summary-box-container');
  
  // Format details
  const cuisinesFormatted = state.selectedCuisines.join(', ');
  const dishesFormatted = state.selectedDishes.join(', ');

  // Populated UI Box
  summaryBox.innerHTML = `
    <div class="summary-item">
      <span class="summary-emoji">📍</span>
      <div>
        <span class="summary-label">City:</span>
        <span class="summary-value">${state.city}</span>
      </div>
    </div>
    <div class="summary-item">
      <span class="summary-emoji">🍽️</span>
      <div>
        <span class="summary-label">Spot:</span>
        <span class="summary-value">${state.selectedRestaurant}</span>
      </div>
    </div>
    <div class="summary-item">
      <span class="summary-emoji">🍕</span>
      <div>
        <span class="summary-label">Cravings:</span>
        <span class="summary-value">${cuisinesFormatted}</span>
      </div>
    </div>
    <div class="summary-item">
      <span class="summary-emoji">🍲</span>
      <div>
        <span class="summary-label">Dishes:</span>
        <span class="summary-value">${dishesFormatted}</span>
      </div>
    </div>
    <div class="summary-item">
      <span class="summary-emoji">⏰</span>
      <div>
        <span class="summary-label">When:</span>
        <span class="summary-value">${state.selectedDay} at ${state.selectedTime}</span>
      </div>
    </div>
  `;

  // Encode text for WhatsApp URL
  const textMessage = `I said YES! 💖 Here is our perfect date plan:\n\n` + 
                      `📍 City: ${state.city}\n` + 
                      `🍽️ Spot: ${state.selectedRestaurant}\n` + 
                      `🍕 Eating: ${cuisinesFormatted}\n` + 
                      `🍲 Dishes Chosen: ${dishesFormatted}\n` +
                      `📅 When: ${state.selectedDay} at ${state.selectedTime}\n\n` +
                      `Can't wait! 🥰`;

  const dmLink = document.getElementById('dm-link');
  dmLink.href = `https://wa.me/?text=${encodeURIComponent(textMessage)}`;
}

// Reset / Try again
const resetBtn = document.getElementById('reset-btn');
resetBtn.addEventListener('click', () => {
  stopConfetti();
  
  // Reset state
  state.currentStep = 1;
  state.city = '';
  state.selectedRestaurant = '';
  state.isCustomRestaurant = false;
  state.selectedCuisines = [];
  state.selectedDishes = [];
  state.selectedDay = '';
  state.selectedTime = '';
  state.customDate = '';
  state.noClickCount = 0;
  
  // Restore elements and navigation
  mainPrompt.textContent = "Will you go on a date with me?";
  mainPrompt.style.color = '';
  locationInput.value = '';
  locationNextBtn.disabled = true;

  const statusEl = document.getElementById('location-status');
  statusEl.textContent = 'Detecting city...';
  statusEl.className = 'location-status';

  // Restore "No" button parent and styles
  noBtn.classList.remove('moving');
  noBtn.style.left = '';
  noBtn.style.top = '';
  const buttonWrapper = document.querySelector('.button-wrapper');
  if (buttonWrapper && noBtn.parentNode !== buttonWrapper) {
    buttonWrapper.appendChild(noBtn);
  }

  const datePicker = document.querySelector('.date-picker-container');
  if (datePicker) datePicker.remove();

  navigateToStep(1);
});

// Sound Toggle control
const soundToggle = document.getElementById('sound-toggle');
const soundOnIcon = document.getElementById('sound-on-icon');
const soundOffIcon = document.getElementById('sound-off-icon');

soundToggle.addEventListener('click', () => {
  state.soundEnabled = !state.soundEnabled;
  if (state.soundEnabled) {
    soundOnIcon.classList.remove('hidden');
    soundOffIcon.classList.add('hidden');
    initAudio();
  } else {
    soundOnIcon.classList.add('hidden');
    soundOffIcon.classList.remove('hidden');
  }
});

// Start AudioContext and trigger Geolocation on user load
document.body.addEventListener('click', () => initAudio(), { once: true });
document.body.addEventListener('touchstart', () => initAudio(), { once: true });

// Ask for location permission and start detecting city immediately on load!
detectLocation();
