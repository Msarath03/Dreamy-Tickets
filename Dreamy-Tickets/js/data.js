// Movies (10 total per spec)
const MOVIES = [
  {id:'m1',title:'Whisker Wonderland',genre:'kids',category:'Kids • Animation',rating:8.6,
   poster:'https://images.unsplash.com/photo-1633613286848-e6f43bbafb8d?w=600',
   cast:'Voices: Emma Stone, Tom Holland',theater:'PVR Cinemas - Phoenix Mall',
   times:['10:00 AM','12:30 PM','3:00 PM'],status:'available'},
  {id:'m2',title:'The Hollow House',genre:'horror',category:'Horror • Supernatural',rating:7.9,
   poster:'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=600',
   cast:'Vera Farmiga, Patrick Wilson',theater:'INOX - Forum Mall',
   times:['6:00 PM','9:15 PM','11:45 PM'],status:'available'},
  {id:'m3',title:'Midnight Echoes',genre:'horror',category:'Horror • Psychological',rating:8.2,
   poster:'https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?w=600',
   cast:'Anya Taylor-Joy, Bill Skarsgård',theater:'Cinepolis - VR Mall',
   times:['7:30 PM','10:00 PM'],status:'housefull'},
  {id:'m4',title:'Crimson Veil',genre:'horror',category:'Horror • Slasher',rating:7.4,
   poster:'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=600',
   cast:'Mia Goth, Ethan Hawke',theater:'PVR ICON - UB City',
   times:['9:00 PM','11:30 PM'],status:'available'},
  {id:'m5',title:'Sunshine Bakery',genre:'family',category:'Family • Feel-good',rating:8.4,
   poster:'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600',
   cast:'Meryl Streep, Stanley Tucci',theater:'PVR Gold - Orion Mall',
   times:['11:00 AM','2:00 PM','5:30 PM'],status:'available'},
  {id:'m6',title:'The Family Tree',genre:'family',category:'Family • Drama',rating:8.1,
   poster:'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600',
   cast:'Hugh Jackman, Laura Dern',theater:'INOX Insignia - Mantri Mall',
   times:['12:00 PM','4:00 PM','8:00 PM'],status:'available'},
  {id:'m7',title:'Shadow Syndicate',genre:'crime',category:'Crime • Thriller',rating:8.8,
   poster:'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600',
   cast:'Idris Elba, Florence Pugh',theater:'Cinepolis Premium - Lulu Mall',
   times:['3:30 PM','7:00 PM','10:30 PM'],status:'available'},
  {id:'m8',title:'Heist of Hearts',genre:'crime',category:'Crime • Action',rating:8.0,
   poster:'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600',
   cast:'Ryan Gosling, Margot Robbie',theater:'PVR Director\'s Cut - DLF',
   times:['5:00 PM','8:30 PM'],status:'housefull'},
  {id:'m9',title:'Letters in the Rain',genre:'romance',category:'Romance • Drama',rating:8.5,
   poster:'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=600',
   cast:'Timothée Chalamet, Zendaya',theater:'PVR LUXE - Forum Mall',
   times:['1:00 PM','4:30 PM','8:00 PM','11:00 PM'],status:'available'},
  {id:'m10',title:'Two Cities, One Love',genre:'romance',category:'Romance • Musical',rating:8.3,
   poster:'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=600',
   cast:'Emma Stone, Ryan Gosling',theater:'INOX MAX - Garuda Mall',
   times:['2:00 PM','6:00 PM','9:30 PM'],status:'available'}
];

// IPL 2026 Teams
const TEAMS = [
  {code:'CSK',name:'Chennai Super Kings',city:'Chennai',color:'#fdb913'},
  {code:'RCB',name:'Royal Challengers Bengaluru',city:'Bengaluru',color:'#da1818'},
  {code:'MI',name:'Mumbai Indians',city:'Mumbai',color:'#004ba0'},
  {code:'KKR',name:'Kolkata Knight Riders',city:'Kolkata',color:'#3a225d'},
  {code:'DC',name:'Delhi Capitals',city:'Delhi',color:'#17449b'},
  {code:'SRH',name:'Sunrisers Hyderabad',city:'Hyderabad',color:'#fb643e'},
  {code:'PBKS',name:'Punjab Kings',city:'Mohali',color:'#dd1f2d'},
  {code:'RR',name:'Rajasthan Royals',city:'Jaipur',color:'#ea1a85'},
  {code:'GT',name:'Gujarat Titans',city:'Ahmedabad',color:'#1c2c5b'},
  {code:'LSG',name:'Lucknow Super Giants',city:'Lucknow',color:'#00b3b0'}
];

const FIXTURES = [
  {a:'CSK',b:'RCB',date:'Mar 22, 2026',time:'7:30 PM',venue:'M.A. Chidambaram Stadium, Chennai'},
  {a:'MI',b:'KKR',date:'Mar 24, 2026',time:'7:30 PM',venue:'Wankhede Stadium, Mumbai'},
  {a:'DC',b:'PBKS',date:'Mar 26, 2026',time:'3:30 PM',venue:'Arun Jaitley Stadium, Delhi'},
  {a:'SRH',b:'RR',date:'Mar 27, 2026',time:'7:30 PM',venue:'Rajiv Gandhi Stadium, Hyderabad'},
  {a:'GT',b:'LSG',date:'Mar 29, 2026',time:'7:30 PM',venue:'Narendra Modi Stadium, Ahmedabad'},
  {a:'RCB',b:'MI',date:'Apr 2, 2026',time:'7:30 PM',venue:'M. Chinnaswamy Stadium, Bengaluru'},
  {a:'KKR',b:'CSK',date:'Apr 5, 2026',time:'7:30 PM',venue:'Eden Gardens, Kolkata'}
];

// Reviews (25)
const REVIEWS = [
  {n:'Aarav Sharma',c:'Bengaluru',t:'Booking was insanely smooth. Picked seats, paid via GPay, got my QR in 12 seconds. Wow.',r:5},
  {n:'Priya Iyer',c:'Mumbai',t:'The 3D theater preview is genius. I knew exactly what I was buying before paying.',r:5},
  {n:'Rohan Kapoor',c:'Delhi',t:'Used DreamyTickets for the IPL match. Premium UI, zero hiccups, brilliant experience.',r:5},
  {n:'Ananya Reddy',c:'Hyderabad',t:'Couple seats for our anniversary movie were perfect. Loved the romantic touch.',r:5},
  {n:'Vikram Singh',c:'Pune',t:'Fastest payment flow I have used. The receipt with QR popped instantly.',r:5},
  {n:'Meera Nair',c:'Kochi',t:'Beautiful design, feels like a flagship app. Booked horror movie tickets in 30s.',r:5},
  {n:'Karthik Raj',c:'Chennai',t:'CSK match booking was a breeze. The stadium seat map is super clear.',r:5},
  {n:'Sneha Gupta',c:'Jaipur',t:'I love that I can see availability instantly. No more guesswork.',r:5},
  {n:'Arjun Mehta',c:'Ahmedabad',t:'Premium seats indicator is so helpful. Great UX overall.',r:5},
  {n:'Divya Patel',c:'Surat',t:'Fast, clean, gorgeous. The animations alone make me want to use it more.',r:5},
  {n:'Nikhil Joshi',c:'Bengaluru',t:'I booked 6 tickets for our group in under a minute. Fantastic app.',r:5},
  {n:'Riya Verma',c:'Lucknow',t:'The QR confirmation worked instantly at the cinema. Big thumbs up.',r:5},
  {n:'Aditya Rao',c:'Mysuru',t:'Loved the dark cinematic theme. Feels truly premium.',r:5},
  {n:'Kavya Krishnan',c:'Chennai',t:'I never thought booking could be this delightful. Smooth and fun!',r:5},
  {n:'Sandeep Yadav',c:'Noida',t:'Great filtering by genre. Found a horror movie for friends in seconds.',r:5},
  {n:'Pooja Menon',c:'Bengaluru',t:'The animated cards and hover effects make browsing addictive.',r:4},
  {n:'Harsh Agarwal',c:'Kolkata',t:'IPL fixtures look incredible. Pricing per row is transparent.',r:5},
  {n:'Tanvi Shah',c:'Mumbai',t:'I love how housefull shows are clearly marked. Saves time.',r:5},
  {n:'Rahul Bose',c:'Goa',t:'Card payment validation caught my typo gracefully. Great UX detail.',r:5},
  {n:'Ishita Roy',c:'Kolkata',t:'Receipts are gorgeous. I almost want to print and frame them.',r:5},
  {n:'Manish Sinha',c:'Patna',t:'Switched from another app. Never going back.',r:5},
  {n:'Lavanya Pillai',c:'Trivandrum',t:'IPL booking and movies in one place is a dream.',r:5},
  {n:'Rohit Khanna',c:'Chandigarh',t:'Mobile experience is buttery. Hats off to the team.',r:5},
  {n:'Shreya Bansal',c:'Indore',t:'I love the premium seat highlight. Worth every rupee.',r:5},
  {n:'Yash Chauhan',c:'Vadodara',t:'Effortless. Modern. Premium. The best ticketing experience in India.',r:5}
];

const SEAT_PRICES = {standard:220,premium:380,couple:650};
const IPL_PRICES = {general:600,premium:1500,vip:3500};

if (typeof window !== 'undefined'){
  window.MOVIES=MOVIES;window.TEAMS=TEAMS;window.FIXTURES=FIXTURES;
  window.REVIEWS=REVIEWS;window.SEAT_PRICES=SEAT_PRICES;window.IPL_PRICES=IPL_PRICES;
}
