const DATA = [
  {
    label: "Sat Dec 5", sub: "Houston --> Saigon", city: "Saigon", stamp: "SGN\nARR",
    stops: [
      {t:"6:00 AM", type:"transit", name:"IAH --> SGN", blurb:"AS 280, AS 119, KE 479 (booked & confirmed). Arrives Sun Dec 6, 11:50 PM.", photo:"images/hcmc.jpg", badges:["~28 hrs"], mapLink:"https://maps.app.goo.gl/XU3XtWifTQuBfFcFA", mapLabel:"Rest at Thanh Long Bach Dang Hotel (Expedia Confirm #: 73548618531876)"}
    ]
  },
  {
    label: "Mon Dec 7", sub: "Saigon", city: "Saigon", stamp: "SAIGON",
    stops: [
      {t:"10:00 AM", type:"activity", name:"Check out Thanh Long Hotel", blurb:""},
      {t:"1:00 PM", type:"activity", name:"Check in Service Apartment, Lunch", blurb:"", mapLink:"https://maps.app.goo.gl/8VN6HkrqQnFzD7qw7", mapLabel:"Stay at Masteri Thao Dien (Expedia Confirm #: 73548621935496)"},        
      {t:"3:00 PM", type:"activity", name:"Ride Metro, Walk Central District and visit Jins store (Saigon Centre)", blurb:"", photo:"images/hcmcmetro.webp"},
      {t:"5:00 PM", type:"activity", name:"Don works remote", blurb:"Online to 1:00 AM Tue."}
    ]
  },
  {
    label: "Tue Dec 8", sub: "Saigon", city: "Saigon", stamp: "SAIGON",
    stops: [
      {t:"10:00 AM", type:"activity", name:"Notre Dame & Central Post & Opera House", blurb:"Notre Dame Cathedral of Saigon.", badges:["6 hrs"], photo:"images/hcmccathedral.png"},
      {t:"5:00 PM", type:"activity", name:"Don works remote & Dinner with uncle", blurb:"Online to 1:00 AM Wed."}
    ]
  },
  {
    label: "Wed Dec 9", sub: "Saigon", city: "Saigon", stamp: "SAIGON",
    stops: [
      {t:"10:00 AM", type:"activity", name:"Indepedence Palace & War Remnants Museum", blurb:"", photo:["images/indpalace.png","images/warrem.jpg"], badges:["6 hrs"]},
      {t:"5:00 PM", type:"activity", name:"Don works remote & Pho Di Bo", blurb:"Online to 1:00 AM Thu.", photo:"images/phodibohcmc.jpg"}
    ]
  },
  {
    label: "Thu Dec 10", sub: "Saigon", city: "Saigon", stamp: "SAIGON",
    stops: [
      {t:"7:30 AM", type:"activity", name:"Cu Chi Tunnels & Mekong Delta Full Day Tour", blurb:"Klook Tour Booked. Confirm #FPK615086. Picked up at Liberty Central Saigon Citypoint Hotel. Back to hotel ~7:30PM.", photo:["images/cuchi.jpg","images/mekong.jpg"], mapLink:"https://maps.app.goo.gl/og1xpTpoJsapUsrj9", mapLabel:"Pick up Point", badges:["~12 hrs"]},
      {t:"7:00 PM", type:"activity", name:"Don works remote", blurb:"Online to 1:00 AM Fri."}
    ]
  },
  {
    label: "Fri Dec 11", sub: "Saigon --> Trị An", city: "Trị An", stamp: "TRI AN",
    stops: [
      {t:"9:00 AM", type:"activity", name:"Check out rental apartment", blurb:""},
      {t:"10:15 AM", type:"transit", name:"Saigon --> Bien Hoa", blurb:"Ride taxi to Bien Hoa station. Arriving ~11:00 AM."},
      {t:"11:15 AM", type:"transit", name:"Bien Hoa --> Tri An by car", blurb:"stop by MM MegaMarket"},
      {t:"5:00 PM", type:"activity", name:"Don works remote & Visit Family", blurb:"Online to 1:00 AM Sat."}
    ]
  },
  {
    label: "Sat Dec 12", sub: "Trị An — Family Visit", city: "Trị An", stamp: "TRI AN",
    stops: [
      {t:"10:00 AM", type:"activity", name:"Visit Family", blurb:"Family Reunion", photo:"images/caosu.jpg"}
    ]
  },
  {
    label: "Sun Dec 13", sub: "Trị An — Family Visit", city: "Trị An", stamp: "TRI AN",
    stops: [
      {t:"10:00 AM", type:"activity", name:"Visit Family", blurb:"Trị An", photo:"images/caosu.jpg"},
      {t:"7:00 PM", type:"activity",  name:"Tri An --> Saigon (with Uncle Luc), check in hotel", blurb:"Rest in Saigon for early flight to Phu Quoc on Mon Dec 14", note:"Pack luggage, bring all necessary items. Wont return till Jan 9, 2027.", mapLink:"https://maps.app.goo.gl/gyoGWZiCLuiA3nBTA", mapLabel:"Stay at Red Sun Airport Saigon Hotel (Expedia Confirm #: 73585111383825)"}
    ]
  },
  {
    label: "Mon Dec 14", sub: "Saigon --> Phu Quoc", city: "Phu Quoc", stamp: "PHU\nQUOC",
    stops: [
      {t:"4:45 AM", type:"activity", name:"Check out hotel, head to airport", blurb:""},
      {t:"6:50 AM", type:"transit", name:"SGN --> PQC (with Uncle Luc). VietJet VJ 329. Confirm # YKH7RA", blurb:"Arriving 7:50 AM", badges:["$52 pp"]},
      {t:"9:00 AM", type:"activity", name:"Pick up rental car", blurb:"",mapLink:"https://kiengiangtravel.vn/thue-xe-o-to-tu-lai-phu-quoc/", mapLabel:"THUÊ XE Ô TÔ TỰ LÁI PHÚ QUỐC", badges:["$95"]},      
      {t:"9:45 AM", type:"activity", name:"Thanh Nga Center (Phu Quoc Dog)", blurb:"Trung tâm bảo tồn chó xoáy Phú Quốc trang trại Thanh Nga.", photo:"images/chophuquoc.jpg"},      
      {t:"11:30 AM", type:"transit", name:"Thanh Nga Center --> Labe Phú Quốc Hotel", blurb:"Stop by local restaurants for lunch. Drop off luggage at hotel using luggage storage service. Check in later. Park car and walk ~15 mins to Sunset Town cable car station"},
      {t:"2:30 PM", type:"activity", name:"Hon Thom Island Cable Car", blurb:"Ga Ánh Dương. Tickets booked.", photo:"images/honthom.jpg", note:"Cable car midday break 11:30 AM - 1:30 PM.", badges:["$32 pp"]},    
      {t:"4:30 PM", type:"activity", name:"Ride cable car back to Sunset Town.", blurb:""},      
      {t:"5:30 PM", type:"activity", name:"Check in Labe Phú Quốc Hotel", blurb:"", mapLink:"https://maps.app.goo.gl/KiaMRZm5YrGEErdx9", mapLabel:"Stay at Labe Phú Quốc Hotel (Expedia Confirm #: 73560227782042)", badges:["$73"]}, 
      {t:"6:00 PM", type:"activity", name:"Walk Sunset town and Night Market, Dinner", blurb:"VuiFest Night Market"},
      {t:"8:45 PM", type:"activity", name:"Sunset Town show: Kiss of the Sea", blurb:"Outdoor night show performed over the ocean in Sunset Town. Tickets booked.", photo:"images/sunsettownshow.jpg", badges:["$32 pp"]},    
      {t:"11:00 PM", type:"activity", name:"Rest at hotel", blurb:""}    
    ]
  },
  {
    label: "Tue Dec 15", sub: "Phu Quoc", city: "Phu Quoc", stamp: "PHU\nQUOC",
    stops: [
      {t:"8:00 AM", type:"activity", name:"Check out Labe Phú Quốc Hotel", note:"Leave luggage at hotel storage"},      
      {t:"9:00 AM", type:"activity", name:"Private Coral Snorkel Trip + Meals", blurb:"Depart from An Thoi port", photo:["images/cano.jpeg"], mapLink:"https://kiengiangtravel.vn/bang-gia-thue-cano-phu-quoc/", mapLabel:"Thuê Cano Phú Quốc", badges:["6hrs","$146"]},
      {t:"4:00 PM", type:"activity", name:"Stop by hotel, pick up luggage", blurb:""},   
      {t:"5:00 PM", type:"activity", name:"Khai Hoan Fish Sauce Barrel House", blurb:"Doanh Nghiệp Tư Nhân Hải Sản Khải Hoàn.", photo:["images/fishsauce.jpg"]},
      {t:"7:30 PM", type:"activity", name:"Check in SUN & SEA Hotel & Dinner", blurb:"", mapLink:"https://maps.app.goo.gl/8rdzHHBmdjPnUfwaA", mapLabel:"Stay at SUN & SEA Hotel (Agoda Confirm #: 1079034718)", badges:["$42"]},
      {t:"8:15 PM", type:"activity", name:"Dinner in Duong Dong area", blurb:""},
      {t:"10:30 PM", type:"activity", name:"Rest at hotel", blurb:""}
      
    ]
  },
  {
    label: "Wed Dec 16", sub: "Phu Quoc --> Hue", city: "Hue", stamp: "HUE",
    stops: [
      {t:"8:30 AM", type:"activity", name:"Check out SUN & SEA hotel Hotel", blurb:""},
      {t:"11:10 AM", type:"transit", name:"PQC --> DAD", blurb:"Sun Phu Quoc Airways 9G 2962. Confirm # 7AYQHY. Arriving 12:55PM."},
      {t:"1:45 PM", type:"activity", name:"Lunch at Bánh tráng thịt heo Cô Huế", blurb:"", mapLink:"https://maps.app.goo.gl/iUXMJrfVqpL55PJh7", mapLabel:"Bánh tráng thịt heo Cô Huế"},          
      {t:"3:20 PM", type:"transit", name:"Da Nang --> Hue on Train", blurb:"Heritage Train HD4. Arriving 6:30PM. Booked, confirm # EQZ951.", photo:["images/trainhue.jpg"], badges:["3 hrs, $15 pp"]},
      {t:"7:00 PM", type:"activity", name:"Check in Kly Boutique Hue & Dinner", blurb:"", mapLink:"https://maps.app.goo.gl/45KG26wvCAMge8ZGA", mapLabel:"Stay at Kly Boutique Hue (Expedia Confirm #: 73565481234639)", badges:["$30"]},
      {t:"9:00 PM", type:"activity", name:"Truong Tien - Phu Xuan Walk & Rest", blurb:"", photo:["images/truongtien.webp"]}
    ]
  },
  {
    label: "Thu Dec 17", sub: "Hue --> Quang Tri", city: "Hue / Quang Tri", stamp: "HUE",
    stops: [
      {t:"6:30 AM", type:"activity", name:"Check out hotel and Hue City Tour", blurb:"Hue Discovery Tour (Full Day, Dong Ba Market included).", mapLink:"https://www.klook.com/en-US/activity/1560-hue-discovery-half-full-day-tour-hue/", mapLabel:"Hue City Tour", note:"Luggage storage service at hotel after checking out."},
      {t:"7:30 PM", type:"transit", name:"Pick up luggage from hotel, Hue --> Quang Tri (Dong Ha) by car", blurb:"", note:"Thuan Phat Transportation Service. Private 7-seater.", badges:["$35"]},
      {t:"10:00 PM", type:"activity", name:"Check in Hotel Dong Ha & Rest", blurb:"", mapLink:"https://maps.app.goo.gl/KM7RgDcSFiY5Z3c48", mapLabel:"Stay at Mỹ Hương Hotel (Agoda Confirm #: 1076309570)", badges:["$55"]}
    ]
  },
  {
    label: "Fri Dec 18", sub: "Quang Tri", city: "Quang Tri", stamp: "QUANG\nTRI",
    stops: [
      {t:"9:00 AM", type:"activity", name:"Truong Son National Cementary, Hien Luong Bridge and Vinh Moc Tunnel", blurb:"17th Parallel — Historic Hiền Lương Bridge", photo:["images/hienluong.webp"], note:"Quang Tri Day Tour", badges:["$60 pp"]},
      {t:"12:00 PM", type:"transit", name:"Vinh Moc --> Dong Ha & Lunch", blurb:""},
      {t:"2:30 PM", type:"activity", name:"Le Duan Residence & Quang Tri Citadel", blurb:"", photo:["images/citadel.jpg"]},
      {t:"7:00 PM", type:"activity", name:"Thach Han River Rituals", blurb:"", note:"Quang Tri Day Tour", photo:["images/quangtri.jpg"]}
    ]
  },
  {
    label: "Sat Dec 19", sub: "Quang Tri --> Hanoi", city: "Quang Tri / Hanoi", stamp: "QUANG\nTRI",
    stops: [
      {t:"7:00 AM", type:"activity", name:"Check out hotel & Dai Hao Village (Uncle Tho)", blurb:"", note:"Contracted Transportation Service. Keep luggage at Uncle Tho."},
      {t:"11:30 AM", type:"activity", name:"Lunch", blurb:""},
      {t:"1:30 PM", type:"activity", name:"Dai Hao Village (Family Cemetery)", blurb:""},
      {t:"3:00 PM", type:"transit", name:"Pick up luggage, Dai Hao --> Da Nang. Arrives Da Nang ~7:30 PM", blurb:"Dinner, drop off Uncle Luc at train station first, then proceed to airport", note:"Thuan Phat Transportation Service. Private 4-seater.", badges:["$35"]},
      {t:"7:30 PM", type:"activity", name:"Dinner near Da Nang station with uncle Luc", blurb:"After dinner, walk to train station."},      
      {t:"8:30 PM", type:"transit", name:"Da nang station --> airport", blurb:"Get uncle Luc situated waiting for train. Don & Giang ride taxi to airport."},      
      {t:"10:30 PM", type:"transit", name:"Uncle Luc Da Nang --> Bien Hoa on SE7 train", blurb:"Arriving Dec 20 at 4:00 PM"},
      {t:"11:30 PM", type:"transit", name:"Don & Giang DAD --> HAN", blurb:"Vietjet VJ 1508. Confirm # ZE3PB2. Arriving ~1AM. Pick up bags. Rest in airport sleeping pods.", note:"Vietnam customs requires all international-bounded luggages to be sreened thru T2 terminal.", badges:["$30"], mapLink:"https://www.vietjetair.com/en/pages/connecting-flight-procedure-1680240942761", mapLabel:"VietJet Air Baggage Handling Guidelines"}
    ]
  },
  {
    label: "Sun Dec 20", sub: "Tokyo Arrival Day", city: "Tokyo", stamp: "TOKYO\nARR",
    stops: [
      {t:"5:30 AM", type:"activity", name:"HAN International Terminal T2 check in", blurb:"", note:"Collect all belongings, make sure all travel documents are ready. Check in at VietJet Counter in T2 terminal, check bags, head to security and immigration."},
      {t:"8:20 AM", type:"transit", name:"Don & Giang HAN --> NRT", blurb:"Vietjet VJ 934. Confirm # ZE3PB2. Arriving 3:25 PM JST", badges:["$250"]},
      {t:"Sat 8:37 AM", type:"transit", name:"DFW --> DEN --> NRT (Zack)", blurb:"UA 143. Arriving 3:35 PM JST", photo:["images/tokyo.jpg"]},
      {t:"4:00 PM", type:"activity", name:"Clear customs and immigration", blurb:"", note:"Make sure to complete the Visit Japan Web Form BEFORE arrival. Have all documents ready for inspection."},      
      {t:"5:00 PM", type:"transit", name:"NRT --> Hotel", blurb:"• Ride Limited Express Skyliner from NRT --> Nippori Sta. (suica + limited express fare)\n• Ride JR Yamanote (for Ueno / Tokyo) to Hamamatsuchō Sta, ~10 min walk to hotel.", badges:["~75 min","¥2,780 (~$17)"]},
      {t:"7:00 PM", type:"activity", name:"Check in hotel Tokyo", blurb:"Mitsui Garden Hotel Shiodome Italia-gai · Conf# 3788-8853-7416", photo:["images/mitsui.jpg"], badges:["¥100,263 (~$650)"]},
      {t:"7:30 PM", type:"transit", name:"Hotel --> Akihabara", blurb:"Walk ~10min to Hamamatsuchō Sta. Ride JR Yamanote Line from Hamamatsuchō Sta --> Akihabara Sta.", badges:["~20 min","¥200 (~$1)"]},
      {t:"8:00 PM", type:"activity", name:"Shopping at Akihabara", blurb:"Yodobashi Akiba", photo:["images/akihabara.jpg"]}, 
      {t:"10:00 PM", type:"activity", name:"Dinner near Akihabara Station", blurb:""},  
      {t:"11:00 PM", type:"transit", name:"Akihabara --> Marunouchi Street Park", blurb:"• Ride JR Yamanote line from Akihabara Sta --> Tokyo Sta.\n• Use Marunouchi Exit. \n• Walk ~5min to Marunouchi Naka-Dori Ave", badges:["~10 min","¥200 (~$1)"]},  
      {t:"11:30 PM", type:"activity", name:"Marunouchi Park Night Illumination", blurb:"Walk down Marunouchi Naka-Dori Ave to see the Christmas lights and decorations.", photo:["images/ginzalight.png"]},      
      {t:"11:59 PM", type:"transit", name:"Tokyo Station --> Hotel", blurb:"Ride JR Yamanote line from Tokyo Sta --> Hamamatsuchō Sta. Walk ~10 min to hotel.", badges:["~5 min","¥200 (~$1)"]},  
      {t:"12:30 AM", type:"activity", name:"Rest at hotel", blurb:""}  

    ]
  },
  {
    label: "Mon Dec 21", sub: "Harajuku · Shinjuku · Shibuya", city: "Shinjuku / Shibuya", stamp: "TOKYO",
    stops: [
      {t:"8:30 AM", type:"transit", name:"Hotel --> Meiji Jingu", blurb:"• Walk ~8 mins to Hamamatsuchō Sta.\n• Ride JR Yamanote from Hamamatsuchō Sta --> Harajuku Sta.\n• Using Harajuku Sta West Exit, walk to Meiji Jingu.", badges:["~13 min","¥180 (~$1)"]},
      {t:"9:00 AM", type:"activity", name:"Visit Meiji Jingu", blurb:"", photo:["images/meiji-shrine1.jpg"]},
      {t:"11:00 AM", type:"transit", name:"Meiji Jingu --> Zauo Shinjuku", blurb:"Walk from Meiji Jingu to Zauo Shinjuku.", badges:["~22 min, ~1 mile"]},
      {t:"11:30 AM", type:"activity", name:"Lunch at Zauo Shinjuku", blurb:"", photo:["images/zauo.jpg"]},
      {t:"1:30 PM", type:"activity", name:"Explore & Shopping in Shinjuku", blurb:"Don Quijote, Loft, Hard-off"},
      {t:"4:00 PM", type:"transit", name:"Shinjuku --> Shibuya Sky", blurb:"Ride JR Yamanote Line from Shinjuku Sta --> Shibuya Sta", badges:["~7 min","2 stops"]},
      {t:"5:00 PM", type:"activity", name:"Shibuya Sky", blurb:"Book a timed ticket ahead — last entry is 9 PM. Catch sunset/dusk from the top. Ticket sale opens exactly 14 days before the date of visit (Dec 7 2026 @ 9:00 AM CST). Tickets sell out quickly !!!.", photo:["images/shibuyasky.jpg"]},
      {t:"6:15 PM", type:"activity", name:"Shibuya Crossing & Hachiko Statue", blurb:"Walk the Scramble Crossing after dark for the classic neon-lit view, then visit the Hachiko statue right outside Shibuya Station's Hachiko Exit.", photo:["images/crossing.avif"]},
      {t:"6:45 PM", type:"activity", name:"Center-Gai & Yokocho Food Court", blurb:"Dinner here.", photo:["images/yokocho.jpg"]},
      {t:"8:00 PM", type:"transit", name:"Shibuya --> Roppongi Hills (taxi ride) --> Tokyo Tower (bicycle: 2 miles) --> Hotel (bicycle: 2 miles)", blurb:"Ride bike sharing rental. Docomo or LUUP.", photo:["images/towerlight.jpg"]},
      {t:"10:30 PM", type:"activity", name:"Rest at hotel", blurb:""}
    ]
  },
  {
    label: "Tue Dec 22", sub: "Toyosu · Skytree", city: "Toyosu / Akasuka", stamp: "TOKYO", 
    stops: [
      {t:"4:45 AM", type:"transit", name:"--> Toyosu Market", blurb:"Too early for trains — ride taxi.", badges:["~15–20 min","¥2,500–3,500 (~$16–22)"]},
      {t:"5:30 AM", type:"activity", name:"Tuna Auction (Optional) + Breakfast at Toyosu Market", blurb:"", note:"• View from behind the open-top glass wall\n•  If too early, skip auction -> depart hotel later -> grab breakfast -> explore Toyosu Market & waterfront", photo:"images/tuna.jpg", mapLink:"https://youtu.be/d6vXehPniI4?si=9PbUOYc4pFduXWQp&t=312", mapLabel:"Toyosu Tuna Auction Youtube"},
      {t:"6:45 AM", type:"transit", name:"Toyosu --> Tsukiji", blurb:"After the auction, take Toei Bus 01, Toyosu-Shijō --> Tsukiji-Rokuchōme (Tsukiji 6), to reach Tsukiji market."}, 
      {t:"7:00 AM", type:"activity", name:"Tsukiji Market", blurb:""},
      {t:"8:00 AM", type:"transit", name:"--> Marunouchi", blurb:"From Tsukiji-Sanchōme (Tsukiji 3) bus stop, Toei Bus 05-1/05-2 bound for Tokyo Station, Marunouchi South Exit.", badges:["~35 min","¥420 (~$3)"]},
      {t:"9:00 AM", type:"activity", name:"Marunouchi Tokyo Station Square & Imperial Palace", blurb:"", photo:["images/tokyostation.jpg", "images/palace.jpg"]},
      {t:"11:40 AM", type:"transit", name:"--> Skytree", blurb:"Exit Imperial palace via Ōte-mon Gate. Walk to Otemachi Station. Ride Hanzomon Line from Otemachi Sta --> Oshiage Sta.", badges:["~20 min","¥210–240 (~$1–2)"]},
      {t:"12:00 PM", type:"activity", name:"Lunch near Tokyo Skytree", blurb:""},
      {t:"1:30 PM", type:"activity", name:"Tokyo Skytree Observation", blurb:"Admission tickets booked", photo:"images/skytree.jpg", badges:["¥3,500 pp"]},
      {t:"3:45 PM", type:"transit", name:"--> Sensō-ji", blurb:"Tobu Skytree Line.", badges:["~3 min","¥180 (~$1)"]},
      {t:"4:00 PM", type:"activity", name:"Visit Sensō-ji Temple", blurb:"", photo:"images/sensoji.jpg"},
      {t:"5:30 PM", type:"transit", name:"Sensō-ji Temple --> Samurai Museum", blurb:"Walk ~10 min from Sensō-ji Temple to Samurai Museum", badges:["~10 mins"]},
      {t:"5:45 PM", type:"activity", name:"Asakusa Samurai Museum", blurb:"Last Museum entry at 6:00 PM. Admission tickets booked.", photo:"images/samurai.jpg", badges:["¥3,300 pp"]},
      {t:"7:30 PM", type:"transit", name:"Museum --> Ameyoko market", blurb:"• Walk ~5mins from museum to Tawaramachi Sta. \n• Ride Ginza Line from Tawaramachi Sta --> Ueno Sta (~5 mins, 2 stops). Walk ~5mins to Ameyoko market", badges:["~15 min","¥170"]},     
      {t:"7:45 PM", type:"activity", name:"Ameyoko market & Dinner", blurb:"Vibrant, neon-lit street food alleyway", photo:["images/ameyoko.webp"]},         
      {t:"9:45 PM", type:"transit", name:"Ameyoko market --> Kabukicho", blurb:"• Walk ~7mins from Ameyoko market to Ueno-okachimachi Sta.\n• Ride Oedo Line from Ueno-okachimachi Sta --> Shinjuku-nishiguchi Sta. Walk ~10 mins to Kabukicho", badges:["~35 mins","¥210 (~$2)"]},      
      {t:"10:30 PM", type:"activity", name:"Walk Kabukicho (Optional)", blurb:"Tokyo nightlife district. ~15mins walk from train station.", photo:["images/kabukicho.jpg"]},
      {t:"11:59 PM", type:"transit", name:"Kabukicho --> Hotel", blurb:"• Walk ~15 mins to from Kabukicho to Shinjuku Sta\n• Ride Oedo Line from Shinjuku Sta --> Shiodome Sta. Walk ~10 min to hotel.", badges:["~30 min","¥210 (~$2)"], note:"Last Oedo Line departs Shinjuku Sta at 12:30AM. Make sure to catch the last train."}      
      
    ]
  },
  {
    label: "Wed Dec 23", sub: "Mt. Fuji · Akihabara", city: "Mt. Fuji", stamp: "TOKYO",
    stops: [
      {t:"7:00 AM", type:"activity", name:"Check out hotel & Mt Fuji Private Tour", blurb:"Klook Tour Booked. Confirm #KKB009572. Picked up & Dropped off at hotel. Back to hotel ~7:00PM.", mapLink:"https://www.klook.com/en-US/activity/100747-mount-fuji-arakurayama-park-oshino-hakkai-kawaguchiko-bus-tour-tokyo/", mapLabel:"Mt Fuji Full Day Tour", photo:["images/fuji.jpg"], badges:["$60 pp"], note:"Leave luggage at hotel. Only carry light day pack."},
      {t:"7:00 PM", type:"activity", name:"Pick up luggage, head to Shinagawa Station", blurb:""},
      {t:"7:15 PM", type:"transit", name:"Hotel --> Shinagawa Station, Dinner", blurb:"Ride ~15mins taxi from hotel to restaurant near Shinagawa Station. Walk to station right after dinner", badges:["~15 min"]},
      {t:"9:19 PM", type:"transit", name:"Shinagawa Station --> Kyoto Station", blurb:"Shinkansen Nozomi 291 — Arriving Kyoto Station ~11:30 PM. Tickets booked. Reservation #: 2006", photo:["images/bullet.jpg"], badges:["~2hr","¥16,000 pp (~$100)"], note:"To-the-minute exact departure time. Reserve free oversized-luggage seat if bags exceed 160cm combined dimensions."},
      {t:"11:59 PM", type:"activity", name:"Check in hotel near Kyoto Station and rest", blurb:"", mapLink:"https://maps.app.goo.gl/AXJG1jCYEXBQKasW8", mapLabel:"Rest at APA Hotel Kyoto Ekihigashi (Expedia Confirm #: 73582049899066)",photo:["images/apakyoto.jpg"], badges:["$115"]}

    ]
  },

  {
    "label": "Thu Dec 24",
    "sub": "Kyoto",
    "city": "Kyoto / Osaka",
    "stamp": "KYOTO",
    "stops": [
      {
        "t": "7:15 AM",
        "type": "activity",
        "name": "Check out Kyoto hotel, head to Kyoto Station",
        "blurb": "Aim to reach Crosta Kyoto (B1) right at 8:00 AM opening."
      },
      {
        "t": "8:00 AM",
        "type": "activity",
        "name": "Drop luggage at Crosta Kyoto",
        "blurb": "• Location: Kyoto Sta B1F, near Central Ticket Gates.\n• Send bags via same-day Carry Service to APA Hotel & Resort Osaka Namba Station Tower.",
        "badges": ["¥2,500/bag"],
        "note": "• Make sure name matches EXACTLY lead guest on APA Osaka reservation.\n• Bring a flashlight for Fushimi Inari Taisha later.",
        "mapLink": "https://engine.cargopass.jp/order/en?dept=crosta-kyoto",
        "mapLabel": "Crosta Reservation Link"
      },
      {
        "t": "8:30 AM",
        "type": "transit",
        "name": "Kyoto Sta --> Kameoka Boat Dock",
        "blurb": "JR San-In direct from Kyoto Sta to Kameoka Sta (~30 mins).\n• Walk ~10 mins to boat dock.",
        "badges": ["~45 min", "¥410 pp (~$3)"]
      },
      {
        "t": "10:00 AM",
        "type": "activity",
        "name": "Hozugawa River Boat Ride",
        "blurb": "2-hour traditional heated winter boat ride downstream.\n• Klook Tour Booked (Confirm #MRH426946).",
        "badges": ["~2 hr", "$38 pp"],
        "photo": ["images/boat.avif"],
        "mapLink": "https://youtu.be/dqWayhCriC8?si=aFABB6e6WCCdSN-V",
        "mapLabel": "Hozugawa River Boat Ride Youtube"
      },
      {
        "t": "12:15 PM",
        "type": "activity",
        "name": "Togetsukyō Bridge & Tenryu-ji Temple",
        "blurb": "Short walk from boat drop-off to Togetsukyō Bridge and Tenryu-ji Temple (UNESCO World Heritage Site).",
        "photo": ["images/saganobridge.jpg", "images/tenryu-ji.jpg"],
        "badges": ["~45 mins", "¥500–¥800 pp"]
      },
      {
        "t": "1:00 PM",
        "type": "activity",
        "name": "Lunch near JR Saga-Arashiyama Sta",
        "blurb": "• Grab lunch near JR Saga-Arashiyama Sta.\n• Short taxi ride to Adashino Nenbutsu-ji to explore stone statues and bamboo grove.",
        "badges": ["~1 hr"]
      },
      {
        "t": "2:05 PM",
        "type": "activity",
        "name": "Adashino Nenbutsu-ji & Chikurin (Bamboo Path)",
        "blurb": "Return to station by taxi.",
        "photo": ["images/bamboo.jpg"],
        "badges": ["~1 hr", "¥500 pp"],
        "note": "Winter last entry typically 3:30 PM."
      },
      {
        "t": "3:15 PM",
        "type": "transit",
        "name": "Arashiyama --> Fushimi Inari Shrine",
        "blurb": "• JR San-In Line to Kyoto Sta\n• JR Nara Line to Inari Sta\n• Walk ~5 mins to Fushimi Inari Taisha Shrine",
        "badges": ["~50 mins", "¥240 pp (~$2)"]
      },
      {
        "t": "4:10 PM",
        "type": "activity",
        "name": "Fushimi Inari Taisha (Sunset & Night)",
        "photo": ["images/fushimi.jpg"],
        "blurb": "• Explore Hidden Bamboo Forest, Senbon Torii, and Kojingamine Observation Deck for sunset (~4:47 PM) and night views.",
        "badges": ["~3 hrs RT hike"],
        "note": "Hidden bamboo forest is on unpaved dirt trail right side of main torii gates path"
      },
      {
        "t": "7:10 PM",
        "type": "activity",
        "name": "Dinner near JR Inari Station",
        "blurb": "Grab local dinner near JR Inari Station.",
        "badges": ["~1 hr"]
      },
      {
        "t": "8:15 PM",
        "type": "transit",
        "name": "Inari Sta --> Umeda Sky Building",
        "blurb": "• JR Nara Line to Kyoto Sta\n• Special Rapid JR Kyoto Line to Osaka Sta (~1 hr total, walk to Umeda Sky Building).",
        "badges": ["~1 hr", "¥840 pp (~$6)"]
      },
      {
        "t": "9:15 PM",
        "type": "activity",
        "name": "Umeda Sky Building (Observatory)",
        "photo": ["images/umeda.avif"],
        "blurb": "Kuchu Teien Observatory (open until 10:30 PM, last entry 10:00 PM). Klook Confirm #FQW785914.",
        "badges": ["~45 mins", "$14 pp"]
      },
      {
        "t": "10:05 PM",
        "type": "transit",
        "name": "Umeda Sky Building --> Hotel",
        "blurb": "Taxi ride to Namba hotel.",
        "badges": ["~20 min"]
      },
      {
        "t": "10:30 PM",
        "type": "activity",
        "name": "Check in APA Namba hotel",
        "blurb": "Receive forwarded luggage and check in.",
        "badges": ["$295"],
        "photo": ["images/apa.jpg"],
        "mapLink": "https://maps.app.goo.gl/5nJDSTiBWFhZM9pXA",
        "mapLabel": "APA HOTEL＆RESORT OSAKA NAMBA EKIMAE TOWER (APA Confirm #: 261003006936)"
      },
      {
        "t": "11:00 PM",
        "type": "activity",
        "name": "Rest at hotel",
        "blurb": ""
      }
    ]
  },

  {
    "label": "Fri Dec 25",
    "sub": "Osaka - Nara",
    "city": "Osaka / Nara",
    "stamp": "OSAKA/NARA",
    "stops": [
      {
        "t": "9:00 AM",
        "type": "transit",
        "name": "Namba --> Sakai",
        "blurb": "• Walk ~10 mins from hotel to Nankai Namba Train Station.\n• Ride Nankai Main Line from Namba to Shichidō Sta (12 mins, 7 stops).\n• Walk ~15 mins to Mizuno Tanrenjo. Arriving ~9:45 AM.",
        "badges": ["~45 mins", "¥300 pp"]
      },
      {
        "t": "9:45 AM",
        "type": "activity",
        "name": "Visit Mizuno Tanrenjo",
        "photo": ["images/knife.webp"],
        "blurb": "Tour traditional workshop, watch morning knife forging, and shop handmade Sakai knives.",
        "badges": ["~2 hrs"],
        "note": "Small family-run shop; forging takes place between 9:30 AM and 11:30 AM. Contact Instagram @mizunotanrenjo to confirm hours."
      },
      {
        "t": "12:00 PM",
        "type": "activity",
        "name": "Lunch in Sakai",
        "blurb": "Grab local lunch in Sakai before heading back to Namba.",
        "badges": ["~1 hr"]
      },
      {
        "t": "1:00 PM",
        "type": "transit",
        "name": "Sakai --> Namba --> Nara",
        "blurb": "• Walk to Shichidō Sta and ride Nankai Main Line back to Namba (~12 mins).\n• Transfer to Kintetsu Osaka-Namba Sta and ride Kintetsu-Nara Line Rapid Express to Kintetsu-Nara Sta (~40 mins). Arriving ~2:30 PM.",
        "badges": ["~1 hr 30 mins", "¥980 pp"]
      },
      {
        "t": "2:30 PM",
        "type": "activity",
        "name": "Tōdai-ji & Nara Park",
        "blurb": "• From Kintetsu-Nara Sta Bus Stop #1, take City Loop Bus #2 (~6 mins) to Daibutsuden Kasugataisha-mae to skip the uphill walk (or walk ~20–25 mins straight east if the bus line is long).\n• Head directly to Tōdai-ji Great Buddha Hall for goshuin stamp, then explore Nara Deer Park and Wakakusayama Hill.\n• Easy ~20min downhill walk back through Nara Park to Kintetsu-Nara Sta.",
        "photo": ["images/nara.jpg"],
        "badges": ["~2 hrs 15 mins"]
      },
      {
        "t": "4:50 PM",
        "type": "transit",
        "name": "Nara --> Osaka Castle",
        "blurb": "• Ride Kintetsu-Nara Line Rapid Express from Kintetsu-Nara Sta to Tsuruhashi Sta (~32 mins).\n• Transfer to JR Osaka Loop Line (Outer Loop) to Ōsakajōkōen Sta (~6 mins, 3 stops) and walk ~15 mins to castle grounds. Arriving ~5:50 PM.",
        "badges": ["~1 hr", "¥740 pp"]
      },
      {
        "t": "5:50 PM",
        "type": "activity",
        "name": "Osaka Castle-Night Illumination (Optional)",
        "blurb": "View the illuminated Osaka Castle tower and moat reflections from the main plaza.",
        "badges": ["~45 mins"],
        "photo": ["images/osakasunset.jpeg"]
      },
      {
        "t": "6:35 PM",
        "type": "transit",
        "name": "Osaka Castle --> Amerikamura",
        "blurb": "Exit via Otemon Gate (west side) and take a taxi directly to Amerikamura (~15–20 mins). Arriving ~6:55 PM.",
        "badges": ["~20 mins", "~¥1,800–¥2,200"]
      },
      {
        "t": "6:55 PM",
        "type": "activity",
        "name": "Shopping at Amerikamura Free Market B.B GARAGE",
        "blurb": "Vintage thrift store (closes at 8:00 PM).",
        "photo": ["images/osakathrift.jpeg"],
        "badges": ["~1 hr"],
        "mapLink": "https://maps.app.goo.gl/MnpTxB5u7JSMERja8",
        "mapLabel": "Amerikamura Free Market B.B GARAGE"
      },
      {
        "t": "8:00 PM",
        "type": "activity",
        "name": "Tombori River Cruise",
        "blurb": "• Walk ~8 mins to Tazaemon Bridge Pier to check in 15 mins before the 8:30 PM departure.\n• 20-min Tombori River Cruise. Tickets booked.",
        "photo": ["images/dotonbori.jpg"],
        "badges": ["¥2,000 pp"]
      },
      {
        "t": "9:00 PM",
        "type": "activity",
        "name": "Walk Dotonbori & Dinner",
        "blurb": "Dotonbori neon lights and grab dinner in Dotonbori / Namba."
      },
      {
        "t": "10:30 PM",
        "type": "activity",
        "name": "Pack luggage and rest",
        "blurb": "Pack bags and prepare for next day flight to Hanoi.",
        "note": "• Make sure to complete Vietnam pre-arrival form before arrival.\n• Prepare all travel documents for immigration and customs inspection at the airport.\n• Keep all receipts for tax refund at Kansai Airport." 
      }
    ]
  },


  {
    label: "Sat Dec 26", sub: "Osaka --> Hanoi", city: "Hanoi", stamp: "HANOI\nARR",
    stops: [
      {t:"10:00 AM", type:"activity", name:"Check out hotel Osaka", blurb:""},
      {t:"11:00 AM", type:"transit", name:"Hotel --> Kansai Airport", blurb:"• Walk to Kintetsu Nambaekinishiguchi bus stop.\n• Ride Kansai Airport Limousine Bus.", badges:["~1hr bus ride"], note:"Depart from the 2nd floor of the OCAT (Osaka City Air Terminal) building, located on Platform 9."},
      {t:"12:30 AM", type:"activity", name:"Arrive at KIX Airport, complete tax refund, check in flight. Lunch", blurb:"Stop by KIX Observation Hall Sky View", photo:["images/kix.jpg"], note:"Make sure to complete tax refund BEFORE checking in luggage."},
      {t:"3:30 PM", type:"transit", name:"KIX --> HAN VJ 931. Arriving 7:15 PM. Confirmed # DEFZUF", blurb:"", badges:["$571 pp"], note:"Zack needs to COMPLETE Vietnam pre-arrival form BEFORE arrival."},
      {t:"9:00 PM", type:"transit", name:"HAN airport --> hotel", blurb:"Take Bus 86 (Express Bus) to Cua Bac Intersection stop, walk 6 mins to La Santé Hotel, or contact hotel for aiprort shuttle service.", badges:["~1 hr"]},
      {t:"10:15 PM", type:"activity", name:"Check in La Santé Hotel", blurb:" ", mapLink:"https://maps.app.goo.gl/2UaK5z1RSm7o6dS39", mapLabel:"Stay at La Santé Hotel (Expedia Confirm #: 73563861527457)", badges:["$138"]}, 
      {t:"10:30 PM", type:"activity", name:"Dinner, Walk West Lake and Rest", blurb:""}
    ]
  },
  {
    label: "Thu Dec 27", sub: "Trang An", city: "Ninh Binh", stamp: "NINH BINH",
    stops: [
      {t:"5:30 AM", type:"transit", name:"Ha Noi --> Trang An", blurb:"• Ride taxi to Opera House, get picked up by shuttle van.\n• Departs at 6:10AM. Arrives Trang An ~8:00 AM. \n• Klook Confirm # VGB276093", badges:["~2 hr","$10 pp"]},
      {t:"8:30 AM", type:"activity", name:"Trang An boat ride", blurb:"Hand-rowed boat tour through a karst landscape. Select between 3 boat routes options.", badges:["~3 hr","$15 pp"], photo:["images/trangan.webp"], mapLink:"https://maps.app.goo.gl/GYSNDSYvMmkehA4G7", mapLabel:"Trang An Boat Dock"},       
      {t:"11:30 AM", type:"transit", name:"--> Hoa Lu Ancient Capital", blurb:"Ride taxi from Trang An --> Hoa Lu. Arrives ~11:45 AM.", badges:["~15 min","$1 pp"]},       
      {t:"11:45 AM", type:"activity", name:"Visit Hoa Lu Ancient Capital", blurb:"First capital of a unified, independent Vietnam from 968 to 1010 AD", photo:["images/hoalu.webp"], mapLink:"https://maps.app.goo.gl/9rPJ9icVhoinhC3WA", mapLabel:"Hoa Lu Ancient Capital", badges:["$1 pp"]},
      {t:"13:30 PM", type:"activity", name:"Lunch near Hoa Lu", blurb:"Rent a bicycle right outside capital sites and ride to the restaurant.", mapLink:"https://maps.app.goo.gl/AHRZHyaz36Y4Khji6", mapLabel:"Ba Cửa Restaurant", badges:["$5 pp"]},            
      {t:"14:30 PM", type:"transit", name:"--> Mua Cave", blurb:"Return rental bicycle and ride taxi to Mua Cave. Arrives ~2:45 PM.", badges:["~20 min","$1 pp"]},       
      {t:"15:00 PM", type:"activity", name:"Mua Cave", blurb:"Climb of 500 stone steps up, 360-degree panoramic views over towering limestone peaks of Tam Coc", photo:["images/muacave.webp"], mapLink:"https://maps.app.goo.gl/B4VQJXowFZTpLeMr8", mapLabel:"Mua Cave", badges:["1.5 hrs RT hike","$6 pp"]},
      {t:"5:30 PM", type:"transit", name:"--> Hanoi", blurb:"• Ride shuttle van from Mua Cave to Hanoi Opera House. Arriving ~8:00 PM.\n• Klook Confirm # JVN627361", badges:["~2 hr","$10 pp"]},
      {t:"8:30 PM", type:"activity", name:"Dinner & Train Track Coffee", blurb:"", photo:["images/traincoffee.jpg"]},
      {t:"10:00 PM", type:"activity", name:"Walk Hoan Kiem Lake and Rest", blurb:"", photo:["images/hoankiem.jpg"]}
    ]
  },
  {
    label: "Mon Dec 28", sub: "Hanoi --> Sapa (overnight train)", city: "Hanoi / Sapa", stamp: "SAPA",
    stops: [
      {t:"8:30 AM", type:"activity", name:"Tour Central Cathedral Interior", blurb:"", photo:["images/hanoicath.jpg"]},
      {t:"10:30 AM", type:"activity", name:"Check out La Santé Hotel hotel and lunch", note:"Keep luggage at hotel storage service."},
      {t:"2:00 PM", type:"activity", name:"Visit Hoa Lo Prison relic and shopping", blurb:"", photo:["images/hoalo.jpg"]},
      {t:"7:00 PM", type:"activity", name:"Dinner, head to rail station for Sapa", blurb:"", note:"Pick up luggage and all belongings from hotel storage service."},      
      {t:"9:45 PM", type:"transit", name:"Sleeper Train Hanoi --> Lao Cai", blurb:"Vic Sapa Train. Arrives Lao Cai Station Tue Dec 29, 6:05 AM.", photo:["images/vicsapa.jpg"], note:"Ride shuttle (booked with train tickets) from Lao Cai station to Sapa town. Arrives Sapa Town ~7:30 AM.", badges:["$143 pp"]}
    ]
  },
  {
    label: "Tue Dec 29", sub: "Sapa", city: "Sapa", stamp: "SAPA",
    stops: [
      {t:"9:00 AM", type:"activity", name:"Check in Shom Li's Homestay", blurb:"Meet Shom Li near Catholic Church in Sapa town. Shom Li's husband takes heavy luggage to homestay. Trekking to homestay with Shom Li.", note:"~10km, 3–4 hrs trekking", badges:["$60 pp (2days)"]},
      {t:"12:00 PM", type:"activity", name:"Guided Cultural Activities", blurb:""},
      {t:"6:30 PM", type:"activity", name:"Dinner at homestay", blurb:"", note:"Arrange early taxi ride next morning. Ask Shom for help."},
      {t:"9:00 PM", type:"activity", name:"Homestay Activities or Sapa Night Market & Rest", blurb:""}
    ]
  },
  {
    label: "Wed Dec 30", sub: "Sapa --> Hanoi (overnight train)", city: "Sapa / Hanoi", stamp: "HANOI",
    stops: [
      {t:"7:00 AM", type:"transit", name:"Homestay --> Hoang Lien Station", blurb:"• Ride taxi to SunWorld Cable Car Station. First cable car departs at 8:00 AM\n• Take red Fansipan Peak Rail (funicular) from Do Quyen station\n• Get to summit ~8:30 AM for best chance of 'sea of clouds'", note:"Only carry light daypack for the day. Get to summit as early as possible. Wear layers.", photo:["images/fansipantrain.avif"]},
      {t:"8:30 AM", type:"activity", name:"Fansipan Summit 1-Day Tour & Cat Cat Village or O Quy Ho Pass", blurb:"Lunch buffet combo. Cable Car Station – Sun World Fansipan Legend, via Sunworld Cable Car.", photo:["images/fansipancable.jpeg", "images/fansipan.jpg"], note:"Book tickets 1 day before depending on weather."},
      {t:"4:00 PM", type:"transit", name:"--> homestay", blurb:"Ride taxi back to homestay"},      
      {t:"5:00 PM", type:"activity", name:"Dinner at homestay", blurb:"Dinner with Shom Li, pick up luggage."},
      {t:"6:30 PM", type:"transit", name:"Homestay --> Lao Cai Station", blurb:"• Ride taxi from homestay to Sapa town\n• Ride shuttle (booked with train tickets) from Sapa town to Lao Cai station." , note:"Shuttle departs from Sapa town ~7:00PM"},      
      {t:"9:30 PM", type:"transit", name:"Lao Cai --> Hanoi Train", blurb:"Vic Sapa Train. Arrives Thu Dec 31, 5:30 AM.", photo:["images/vicsapa.jpg"]}
    ]
  },
  {
    label: "Thu Dec 31", sub: "Ninh Binh · NYE Hanoi", city: "Hanoi", stamp: "HANOI",
    stops: [
      {t:"6:30 AM", type:"activity", name:"Sapa Train Arrival, drop luggage at La Santé Hotel", blurb:"Stop by hotel to drop luggage. Check in later in the day."},
      {t:"8:00 AM", type:"activity", name:"Breakfast and walk", blurb:""},
      {t:"9:00 AM", type:"activity", name:"Ho Chi Minh Museum & Mausoleum", blurb:"", photo:["images/hcmmau.jpg"]},
      {t:"12:30 PM", type:"activity", name:"Lunch", blurb:""},
      {t:"2:30 PM", type:"activity", name:"Military Museum, Quốc Tử Giám", blurb:"", photo:["images/qtg.jpg"]},
      {t:"5:00 PM", type:"activity", name:"Check in La Santé Hotel", blurb:"", mapLink:"https://maps.app.goo.gl/2UaK5z1RSm7o6dS39", mapLabel:"Stay at La Santé Hotel (Expedia Confirm #: 73563866189458)", badges:["$183"]},
      {t:"5:30 PM", type:"activity", name:"Water puppet show", blurb:"Last water puppet show is 8:00 PM.", photo:["images/waterpup.jpg"]},  
      {t:"7:30 PM", type:"activity", name:"Dinner & Night Sightseeing Bus", blurb:""},            
      {t:"9:30 PM", type:"activity", name:"NYE in Hanoi", blurb:"", photo:["images/nye.jpg"]}
    ]
  },
  {
    label: "Fri Jan 1", sub: "Hanoi --> Quang Ninh", city: "Lan Ha Bay", stamp: "LAN HA\nBAY",
    stops: [
      {t:"6:00 AM", type:"transit", name:"hotel --> Ha Noi Opera House", blurb:"Ride taxi to Opera House and get picked up by cruise shuttle at 7:30AM, Hanoi -> Quảng Ninh"},
      {t:"7:00 AM", type:"activity", name:"Full Day Lan Ha Bay Cruise", blurb:"• Klook tour booked. Confirm # ATP114673\n• Back to Hanoi ~8:30PM", photo:["images/lanha.webp"], badges:["$65 pp"], mapLink:"https://www.klook.com/en-US/activity/180262-tropical-day-cruise-lan-ha-bay-cat-ba-island-trung-trang-cave/", mapLabel:"Lan Ha Bay Day Cruise"},
      {t:"9:30 PM", type:"activity", name:"Dinner, Walk West Lake & Rest", blurb:""}
    ]
  },
  {
    label: "Sat Jan 2", sub: "Ha Noi --> Da Nang", city: "Da Nang", stamp: "DA NANG",
    stops: [
      {t:"6:30 AM", type:"activity", name:"Check out La Santé Hotel", blurb:""},
      {t:"10:15 AM", type:"transit", name:"HAN --> DAD", blurb:"Vietnam Airlines VN 159. Arriving 11:40 AM. Booked, Confirm # 5MTAD3", badges:["$97 pp"]},
      {t:"12:30 PM", type:"activity", name:"Drop Luggage and Lunch", blurb:"", note:"Stop by 7 Seven Sea Hotel, do not check in, just drop luggage"},
      {t:"2:30 PM", type:"activity", name:"Hai Van pass trail & Sơn Trà Peninsula", blurb:"", photo:["images/haivan.jpg"]},  
      {t:"5:00 PM", type:"activity", name:"Check in 7 Seven Sea Hotel", blurb:"", mapLink:"https://maps.app.goo.gl/niQaDWB4Pkjv5FhT6", mapLabel:"Stay at 7 Seven Sea Hotel (Expedia Confirm #: 73589749337003)", photo:["images/77sea.avif"], badges:["$150"]},
      {t:"6:00 PM", type:"activity", name:"Walk My Khe beach, Son Tra night market & dinner", blurb:"", photo:["images/mykhe.jpg"]},
      {t:"8:30 PM", type:"activity", name:"Dragon Bridge show & Rest", blurb:"Dragon Bridge fire show starts at 9:00 PM for 15 mins", photo:["images/dragon.jpg"]}
    ]
  },
  {
    label: "Sun Jan 3", sub: "Da Nang · Hoi An", city: "Da Nang", stamp: "DA NANG",
    stops: [
      
      {t:"7:30 AM", type:"activity", name:"Visit My Son Sanctuary - Half Day Tour (Lunch included)", blurb:"• Remarkable ruined Champa temples in Central Vietnam\n• Klook tour booked, confirm # EAU128909\n• Hotel pick-up and drop-off", mapLink:"https://www.klook.com/en-AU/activity/1602-my-son-discovery-hoi-an/", mapLabel:"Explore My Son Sanctuary Half-day Tour", badges:["$30 pp"], photo:["images/myson.jpg"]},  
      {t:"2:30 PM", type:"activity", name:"Back to hotel", blurb:""}, 
      {t:"3:30 PM", type:"transit", name:"Da Nang --> Hoi An (grab or taxi)", blurb:"", badges:["~1hr"]},
      {t:"4:30 PM", type:"activity", name:"Visit Hoi An Ancient Town, Dinner", blurb:"14th century yellow merchant houses, Japanese Covered Bridge, iconic silk lanterns (6:00-6:30 PM)", photo:["images/hoian.jpg"]},
      {t:"8:30 PM", type:"transit", name:"Hoi An --> Da Nang", blurb:""},
      {t:"9:30 PM", type:"activity", name:"Walk Da Nang beach and rest", blurb:""},
    ]
  },
  {
    label: "Mon Jan 4", sub: "Da Nang --> Saigon", city: "Saigon", stamp: "SAIGON",
    stops: [
      {t:"6:30 AM", type:"activity", name:"Check out hotel", blurb:"", note:""},   
      {t:"9:45 AM", type:"transit", name:"DAD --> SGN. Arriving ~11:15 AM", blurb:"Sun PhuQuoc Air. 9G 967. Booked, Confirm # 7JCLZV", badges:["$108 pp"]},  
      {t:"11:59 AM", type:"transit", name:"SGN --> HCM City District 1", blurb:"", badges:["30mins"], note:"Drop Luggage at Hotel, do not check in."},  
      {t:"12:30 PM", type:"activity", name:"Lunch", blurb:""},
      {t:"2:30 PM", type:"activity", name:"HCM City Central District: War Museum, Independence Palace", blurb:""},
      {t:"4:00 PM", type:"activity", name:"Check in Hotel", blurb:""},
      {t:"5:30 PM", type:"activity", name:"Saigon River Night Cruise", blurb:"REVER Cruise: A Journey Along the Saigon River. Dinner not included. Klook tickets booked, confirm # RRS322931", badges:["3hrs","$35 pp"], photo:["images/saigonsunset.jpg"], mapLink:"https://www.klook.com/en-US/activity/189329-rever-cruise-a-refined-dining-journey-along-the-saigon-river/", mapLabel:"Saigon River Night Cruise"},
      {t:"9:30 PM", type:"activity", name:"Dinner & Nguyen Hue Street", blurb:"", photo:"images/phodibohcmc.jpg"},
      {t:"11:59 PM", type:"activity", name:"Rest at hotel", blurb:""},
    ]
  },
  {
    label: "Tue Jan 5", sub: "Ho Chi Minh City", city: "Saigon", stamp: "SAIGON",
    stops: [
      {t:"8:00 AM", type:"activity", name:"Cu Chi Tunnel Half Day Tour", blurb:""},
      {t:"4:00 PM", type:"activity", name:"Relax & Shopping", blurb:""},
      {t:"6:30 PM", type:"activity", name:"Saigon Night Sightseeing Bus", blurb:"", badges:["$10 pp"], photo:["images/saigonbus.jpg"]},
      {t:"10:30 PM", type:"activity", name:"Rest at hotel", blurb:"", note:"Make sure to complete Singapore SG Arrival Card BEFORE arrival."}
    ]
  },
  {
    label: "Wed Jan 6", sub: "Saigon --> Singapore", city: "Saigon / Singapore", stamp: "SIN\nARR",
    stops: [
      {t:"4:00 AM", type:"activity", name:"Check out hotel, Taxi ride to airport", blurb:""},
      {t:"6:50 AM", type:"transit", name:"SGN --> SIN", blurb:"VietJet Air VJ 813. Arriving ~10:15 AM. Booked, Confirm # FX5WDF", badges:["$74 pp"]},
      {t:"11:30 AM", type:"activity", name:"Clear SIN Customs and Immigration", blurb:"Walk out to the T4 Arrival Hall (Door 1) and take the free Airport Shuttle Bus to Terminal 1 / Jewel", badges : ["10mins"]},
      {t:"11:45 AM", type:"activity", name:"Store luggage at Terminal 1", blurb:"Head to Jewel Level 1 (Early Check-In Lounge), use storage at Changi Lounge or Smarte Carte"},
      {t:"12:15 PM", type:"activity", name:"Explore Changi Airport", blurb:"• HSBC Rain Vortex & Shiseido Forest Valley\n• Mastercard Canopy Bridge\n• Manulife Sky Nets", photo:["images/changi.jpg"]},
      {t:"2:00 PM", type:"activity", name:"Lunch & Pick up luggage", blurb:"Grab lunch in Terminal 1 and pick up luggages"},
      {t:"3:30 PM", type:"transit", name:"SIN --> Days Inn Hotel", blurb:"• Ride MRT CG Line from Changi Airport --> Tanah Merah Sta\n• Ride MRT EW Line from Tanah Merah Sta --> City Hall Sta\n• Ride MRT NS Line from City Hall Sta --> Novena Sta. Exit station, take taxi to hotel", badges:["~1hr"]},
      {t:"4:30 PM", type:"activity", name:"Check in Days Inn", blurb:"", mapLink:"https://maps.app.goo.gl/ENUZYEXmy7fNkeDz8", mapLabel:"Stay at Days Inn by Wyndham Novena (Agoda Confirm #: 1079792514)", photo:["images/daysinn.jpg"], badges:["$245"]},
      {t:"5:00 PM", type:"transit", name:"Novena --> Mandai Wildlife", blurb:"• Walk from hotel to Novena MRT, light dinner at Velocity mall (connected to MRT)\n• Ride NS Line to Khatib MRT\n• Take Exit A, ride Mandai Khatib Shuttle"},
      {t:"7:00 PM", type:"activity", name:"Mandai Wildlife Night Safari", blurb:"Wildlife encounter trails, feeding rhinos, animal presentations, and interaction with animal keepers", badges:["S$58 pp"], photo:["images/nightsafari.jpg"]},
      {t:"10:30 PM", type:"transit", name:"Mandai Wildlife --> Novena", blurb:"Take ~20min taxi ride, grab some foods near hotel (if needed)"},
      {t:"11:30 PM", type:"activity", name:"Rest at hotel", blurb:""}
    ]
  },
  {
    label: "Thu Jan 7", sub: "Singapore", city: "Singapore", stamp: "SINGAPORE",
    stops: [
      {t:"8:15 AM", type:"transit", name:"Novena --> Mount Faber", blurb:"• Take taxi or walk to Novena MRT (NS20)\n• Ride NS Line to Dhoby Ghaut Sta --> Transfer to NE Line to HarbourFront Sta (Exit B)\n• Take 5-min Grab/taxi up to Mount Faber Peak (or hike 15-min Marang Trail)", badges:["~40mins"]},
      {t:"9:00 AM", type:"activity", name:"Mount Faber Lookout Point", blurb:"• Walk to Faber Point for 360-degree harbor views, heritage mural wall, and mini Merlion statue\n• Morning visit beats the midday heat and sun", photo:["images/faber.webp"]},
      {t:"11:15 AM", type:"transit", name:"Mount Faber --> Merlion Park", blurb:"• Ride NE Line from HarbourFront --> Outram Park Sta\n• Transfer to EW Line --> Raffles Place Sta (Exit H), 6-min walk to waterfront", badges:["~30mins"]},
      {t:"11:45 AM", type:"activity", name:"Lunch near Raffles Place & Merlion Park", blurb:"Grab lunch near Raffles Place / One Fullerton before heading out to the waterfront"},
      {t:"1:15 PM", type:"activity", name:"Merlion Park", blurb:"• Snap photos with the 8.6m water-spouting Merlion across the bay from Marina Bay Sands\n• Stroll 20 mins along the promenade and across the Helix Bridge toward MBS", photo:["images/merlion.webp"]},
      {t:"2:15 PM", type:"activity", name:"Marina Bay Sands (MBS)", blurb:"• The Shoppes at Marina Bay Sands\n• SkyPark Observation Deck (Level 56)", badges:["S$32–35"], photo:["images/mbs.avif"]},
      {t:"4:30 PM", type:"activity", name:"Gardens by the Bay", blurb:"• Cross the Lions Bridge directly from MBS into Gardens by the Bay\n• Explore the air-conditioned Cloud Forest and Flower Dome", badges:["S$46 pp"], photo:["images/gardens.jpg"]},
      {t:"7:45 PM", type:"activity", name:"Garden Rhapsody Light Show", blurb:"• Head to Supertree Grove by 7:30 PM for a good viewing spot\n• Watch the 15-min light-and-music show beneath the towering Supertrees"},
      {t:"8:15 PM", type:"transit", name:"Gardens by the Bay --> MBS Event Plaza", blurb:"Walk back across Lions Bridge through The Shoppes to the waterfront Event Plaza (arrive by 8:45 PM for front-row railings)", badges:["~15mins"]},
      {t:"9:00 PM", type:"activity", name:"Spectra – A Light & Water Show", blurb:"Watch the 15-minute fountain, laser, and projection show over Marina Bay at the Event Plaza", badges:["Free"], photo:["images/spectra.webp"]},
      {t:"9:20 PM", type:"transit", name:"MBS --> Lau Pa Sat", blurb:"• Enter Bayfront MRT (DT16) right beneath MBS\n• Ride DT Line (Blue Line, 1 stop) to Telok Ayer Sta (Exit A), 3-min walk to Lau Pa Sat", badges:["~10mins"]},
      {t:"9:35 PM", type:"activity", name:"Dinner at Lau Pa Sat Night Market", blurb:"Head straight to Boon Tat Street (Satay Street) for charcoal-grilled satay (open until 3:00 AM)", photo:["images/laupasat.webp"]},
      {t:"10:45 PM", type:"transit", name:"Lau Pa Sat --> Novena", blurb:"• Walk 5 mins to Raffles Place MRT (NS26)\n• Ride NS Line (Red Line) northbound directly to Novena Sta (6 stops, no transfers)", badges:["~20mins"]},
      {t:"11:15 PM", type:"activity", name:"Rest at hotel", blurb:""}
    ]
  },



  {
    label: "Fri Jan 8", sub: "Zack flies home · Don & Giang --> Saigon --> Trị An Lake", city: "Singapore / Saigon / Trị An Lake", stamp: "TRI AN",
    stops: [
      {t:"9:00 AM", type:"activity", name:"Check out hotel", blurb:""},
      {t:"10:10 AM", type:"transit", name:"Zack: SIN --> SFO --> DFW", blurb:"UA2/UA2842", note:"Zack leaves early to catch the flight home. Don and Giang check out hotel and head to the airport later."},
      {t:"4:15 PM", type:"transit", name:"Don and Giang: SIN --> SGN", blurb:"VietJet Air VJ 816. Arriving ~5:30 PM. Booked, Confirm # U39UU6", badges:["$112 pp"]},
      {t:"6:30 PM", type:"transit", name:"Don and Giang: SGN --> Trị An Lake", blurb:"Head straight to Trị An Lake after landing, so Saturday is a full day with family."}
    ]
  },
  {
    label: "Sat Jan 9 – Thu Jan 14", sub: "Trị An Lake — Family Visit (7 days)", city: "Trị An Lake", stamp: "TRI AN",
    stops: [
      {t:"Sat–Thu", type:"activity", name:"Visit Family", blurb:"A full week at Trị An Lake with family, starting Saturday — no fixed daily schedule."}
    ]
  },
  {
    label: "Fri Jan 15", sub: "Trị An Lake → Saigon → Fly Home", city: "Trị An Lake / Saigon", stamp: "FLY\nHOME",
    stops: [
      {t:"3:30 AM", type:"transit", name:"Trị An Lake → Saigon", blurb:"Head to Saigon ahead of the flight home."},
      {t:"7:55 AM", type:"transit", name:"Don and Giang: SGN --> ICN --> LAX --> IAH", blurb:"DAL7920 / DAL7833 / DAL1287."}
    ]
  }
];

(function countdownClock(){
  const el = document.getElementById('countdown');
  if(!el) return;
  // Trip departure: Sat Dec 5, 2026, 7:00 AM (Houston / Central Time, UTC-6)
  const target = new Date('2026-12-05T07:00:00-06:00').getTime();

  function render(){
    const now = Date.now();
    const diff = target - now;
    if(diff <= 0){
      el.classList.add('cd-live');
      el.innerHTML = `<span class="cd-label">Status</span><span class="cd-num">Trip in progress ✈️</span>`;
      return;
    }
    const sec = Math.floor(diff / 1000);
    const days = Math.floor(sec / 86400);
    const hours = Math.floor((sec % 86400) / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    el.innerHTML = `<span class="cd-label">Departure in</span>` +
      `<span class="cd-num">${days}</span>d ` +
      `<span class="cd-num">${String(hours).padStart(2,'0')}</span>h ` +
      `<span class="cd-num">${String(mins).padStart(2,'0')}</span>m ` +
      `<span class="cd-num">${String(secs).padStart(2,'0')}</span>s`;
  }
  render();
  setInterval(render, 1000);
})();

(function destinationWeather(){
  const grid = document.getElementById('destination-weather-grid');
  if (!grid) return;

  const destinations = [
    {
      country: 'Vietnam',
      timeZone: 'Asia/Ho_Chi_Minh',
      cities: [
        { name: 'Sapa', latitude: 22.3364, longitude: 103.8438 },
        { name: 'Ha Noi', latitude: 21.0285, longitude: 105.8542 },
        { name: 'Da Nang', latitude: 16.0544, longitude: 108.2022 },
        { name: 'Ho Chi Minh City', latitude: 10.8231, longitude: 106.6297 }
      ]
    },
    {
      country: 'Japan',
      timeZone: 'Asia/Tokyo',
      cities: [
        { name: 'Tokyo', latitude: 35.6762, longitude: 139.6503 },
        { name: 'Osaka', latitude: 34.6937, longitude: 135.5023 }
      ]
    },
    {
      country: 'Singapore',
      timeZone: 'Asia/Singapore',
      cities: [
        { name: 'Singapore', latitude: 1.3521, longitude: 103.8198 }
      ]
    }
  ];
  const weatherDescriptions = {
    0: ['☀️', 'Clear sky'],
    1: ['🌤️', 'Mainly clear'],
    2: ['⛅', 'Partly cloudy'],
    3: ['☁️', 'Overcast'],
    45: ['🌫️', 'Fog'],
    48: ['🌫️', 'Rime fog'],
    51: ['🌦️', 'Light drizzle'],
    53: ['🌦️', 'Drizzle'],
    55: ['🌧️', 'Heavy drizzle'],
    56: ['🌧️', 'Freezing drizzle'],
    57: ['🌧️', 'Heavy freezing drizzle'],
    61: ['🌦️', 'Light rain'],
    63: ['🌧️', 'Rain'],
    65: ['🌧️', 'Heavy rain'],
    66: ['🌧️', 'Freezing rain'],
    67: ['🌧️', 'Heavy freezing rain'],
    71: ['🌨️', 'Light snow'],
    73: ['🌨️', 'Snow'],
    75: ['❄️', 'Heavy snow'],
    77: ['🌨️', 'Snow grains'],
    80: ['🌦️', 'Light showers'],
    81: ['🌧️', 'Showers'],
    82: ['🌧️', 'Heavy showers'],
    85: ['🌨️', 'Snow showers'],
    86: ['❄️', 'Heavy snow showers'],
    95: ['⛈️', 'Thunderstorm'],
    96: ['⛈️', 'Thunderstorm with hail'],
    99: ['⛈️', 'Thunderstorm with heavy hail']
  };
  const cardElements = [];
  const weatherEntries = [];

  destinations.forEach(destination => {
    const card = document.createElement('section');
    card.className = 'destination-card';
    const heading = document.createElement('div');
    heading.className = 'destination-card-heading';
    const country = document.createElement('h3');
    country.textContent = destination.country;
    const clock = document.createElement('time');
    clock.className = 'destination-time mono';
    clock.dateTime = new Date().toISOString();
    clock.setAttribute('aria-label', `${destination.country} local time`);
    const date = document.createElement('span');
    date.className = 'destination-date';
    const timeContainer = document.createElement('div');
    timeContainer.append(date, clock);
    heading.append(country, timeContainer);

    const cityList = document.createElement('ul');
    cityList.className = 'destination-cities';
    const cities = destination.cities.map(city => {
      const item = document.createElement('li');
      item.className = 'destination-city';
      const name = document.createElement('span');
      name.className = 'destination-city-name';
      name.textContent = city.name;
      const condition = document.createElement('span');
      condition.className = 'destination-condition';
      condition.setAttribute('aria-busy', 'true');
      condition.textContent = 'Loading weather…';
      item.append(name, condition);
      cityList.append(item);
      return { ...city, condition };
    });
    card.append(heading, cityList);
    grid.append(card);
    cardElements.push({ destination, clock, date });
    weatherEntries.push(...cities);
    cities.forEach(city => loadCityWeather(city));
  });

  function updateClocks(){
    const now = new Date();
    cardElements.forEach(({ destination, clock, date }) => {
      clock.textContent = new Intl.DateTimeFormat('en', {
        timeZone: destination.timeZone,
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        timeZoneName: 'short'
      }).format(now);
      clock.dateTime = now.toISOString();
      date.textContent = new Intl.DateTimeFormat('en', {
        timeZone: destination.timeZone,
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      }).format(now);
    });
  }

  async function loadCityWeather(city){
    const params = new URLSearchParams({
      latitude: city.latitude,
      longitude: city.longitude,
      current: 'temperature_2m,weather_code',
      temperature_unit: 'fahrenheit',
      timezone: 'auto'
    });
    try {
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
      if (!response.ok) throw new Error(`Weather request failed (${response.status})`);
      const data = await response.json();
      const current = data.current;
      if (!current || !Number.isFinite(current.temperature_2m) || !Number.isFinite(current.weather_code)) {
        throw new Error('Weather response did not include current conditions');
      }
      const [icon, description] = weatherDescriptions[current.weather_code] || ['🌡️', 'Current conditions'];
      city.condition.removeAttribute('aria-busy');
      city.condition.textContent = '';
      const temperature = document.createElement('strong');
      temperature.textContent = `${Math.round(current.temperature_2m)}°F`;
      city.condition.append(`${icon} `, temperature, ` · ${description}`);
    } catch (error) {
      console.error(`Unable to load current weather for ${city.name}:`, error);
      city.condition.removeAttribute('aria-busy');
      city.condition.textContent = 'Weather unavailable';
    }
  }

  updateClocks();
  setInterval(updateClocks, 1000);
  setInterval(() => weatherEntries.forEach(loadCityWeather), 15 * 60 * 1000);
})();

const tabsEl = document.getElementById('tabs');
const daysEl = document.getElementById('days');
const sectionTabs = document.querySelectorAll('[data-section]');
const contentSections = {
  prep: document.querySelector('.todo-panel').closest('.content-section'),
  itinerary: document.querySelector('.itinerary-section'),
  'cost-tracking': document.querySelector('.cost-tracking-section')
};
const todoItems = document.querySelectorAll('[data-todo]');
const todoCount = document.getElementById('todo-count');
const todoStorageKey = 'asia-trip-2026-todos';

function updateTodoCount() {
  const completed = [...todoItems].filter(item => item.checked).length;
  todoCount.textContent = `${completed} / ${todoItems.length}`;
}

try {
  const savedTodos = JSON.parse(localStorage.getItem(todoStorageKey) || '{}');
  todoItems.forEach(item => {
    item.checked = savedTodos[item.dataset.todo] === true;
    item.addEventListener('change', () => {
      const currentTodos = JSON.parse(localStorage.getItem(todoStorageKey) || '{}');
      currentTodos[item.dataset.todo] = item.checked;
      localStorage.setItem(todoStorageKey, JSON.stringify(currentTodos));
      updateTodoCount();
    });
  });
} catch (error) {
  todoItems.forEach(item => item.addEventListener('change', updateTodoCount));
}
updateTodoCount();

sectionTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const selectedSection = tab.dataset.section;
    sectionTabs.forEach(item => item.classList.toggle('active', item === tab));
    Object.entries(contentSections).forEach(([name, section]) => {
      section.classList.toggle('active', name === selectedSection);
    });
    tabsEl.hidden = selectedSection !== 'itinerary';
  });
});

const costTripTabs = document.querySelectorAll('[data-cost-trip]');
const costTripPanels = document.querySelectorAll('[data-cost-trip-panel]');
const costSettlements = document.querySelectorAll('[data-cost-settlement]');

const costCurrency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2
});
const costChartColors = ['#AE3B34', '#A6842A', '#267447', '#526A9C', '#B66B2C', '#805A91', '#4C8587'];

function escapeChartText(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function getCostEntries(panel) {
  return Array.from(panel.querySelectorAll('.cost-table tbody tr')).flatMap(row => {
    const cells = row.cells;
    const category = cells[6]?.textContent.trim();
    const dateMatch = cells[4]?.textContent.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (!category || category === '—' || !dateMatch) return [];

    let usdAmount = 0;
    for (let index = 7; index < cells.length; index += 2) {
      const paidAmount = Number.parseFloat(cells[index].textContent.replace(/,/g, '').trim());
      if (Number.isFinite(paidAmount) && paidAmount > 0) usdAmount += paidAmount;
    }
    if (usdAmount <= 0) return [];

    const [, month, day, year] = dateMatch;
    return [{
      category,
      amount: usdAmount,
      date: new Date(Number(year), Number(month) - 1, Number(day))
    }];
  });
}

function renderCategoryChart(panel, entries) {
  const chart = panel.querySelector('.cost-category-chart');
  const totalElement = panel.querySelector('[data-cost-category-total]');
  const table = panel.querySelector('.cost-table');
  const participantHeaders = Array.from(table.querySelector('thead tr:first-child').cells)
    .slice(7)
    .map(header => header.textContent.trim());
  const personCosts = participantHeaders.map((person, index) => ({
    person,
    amount: Array.from(table.querySelectorAll('.cost-table tbody tr')).reduce((sum, row) => {
      const category = row.cells[6]?.textContent.trim();
      const date = row.cells[4]?.textContent.trim();
      if (!category || category === '—' || !date) return sum;
      const owed = Number.parseFloat(row.cells[8 + index * 2]?.textContent.replace(/,/g, '').trim());
      return sum + (Number.isFinite(owed) ? Math.max(0, -owed) : 0);
    }, 0)
  }));
  const totals = new Map();
  entries.forEach(({ category, amount }) => totals.set(category, (totals.get(category) || 0) + amount));
  const categories = Array.from(totals, ([category, amount]) => ({ category, amount }))
    .sort((left, right) => right.amount - left.amount);
  const total = categories.reduce((sum, item) => sum + item.amount, 0);
  totalElement.textContent = costCurrency.format(total);
  const personSummary = `
    <section class="cost-person-summary" aria-label="Net cost by person">
      <h4>Net cost by person</h4>
      <ul>${personCosts.map(({ person, amount }) => `<li><span>${escapeChartText(person)}</span><strong>${costCurrency.format(amount)}</strong></li>`).join('')}</ul>
    </section>`;

  if (total <= 0) {
    chart.innerHTML = `<p class="cost-chart-empty">No categorized expenses to chart yet.</p>${personSummary}`;
    return;
  }

  let angle = -Math.PI / 2;
  const slices = categories.map(({ category, amount }, index) => {
    const portion = amount / total;
    const color = costChartColors[index % costChartColors.length];
    let path;
    if (portion >= 0.9999) {
      path = 'M 160 30 A 130 130 0 1 1 160 290 A 130 130 0 1 1 160 30 Z';
    } else {
      const endAngle = angle + portion * Math.PI * 2;
      const startX = 160 + 130 * Math.cos(angle);
      const startY = 160 + 130 * Math.sin(angle);
      const endX = 160 + 130 * Math.cos(endAngle);
      const endY = 160 + 130 * Math.sin(endAngle);
      const largeArc = portion > 0.5 ? 1 : 0;
      path = `M 160 160 L ${startX} ${startY} A 130 130 0 ${largeArc} 1 ${endX} ${endY} Z`;
      angle = endAngle;
    }
    return `<path d="${path}" fill="${color}"><title>${escapeChartText(category)}: ${costCurrency.format(amount)} (${(portion * 100).toFixed(1)}%)</title></path>`;
  }).join('');
  const legend = categories.map(({ category, amount }, index) => {
    const percent = (amount / total * 100).toFixed(1);
    return `<li><span class="cost-legend-swatch" style="--swatch:${costChartColors[index % costChartColors.length]}"></span><span class="cost-legend-name">${escapeChartText(category)}</span><span>${costCurrency.format(amount)} · ${percent}%</span></li>`;
  }).join('');

  chart.innerHTML = `
    <div class="cost-category-content">
      <svg class="cost-pie-svg" viewBox="0 0 320 320" role="img" aria-label="Expense share by category, total ${costCurrency.format(total)}">
        <title>Expense share by category</title>${slices}
      </svg>
      <ul class="cost-chart-legend">${legend}</ul>
    </div>
    ${personSummary}`;
}

function renderDailyChart(panel, entries) {
  const chart = panel.querySelector('.cost-daily-chart');
  const totalElement = panel.querySelector('[data-cost-daily-total]');
  const totals = new Map();
  entries.forEach(({ date, amount }) => {
    const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    const current = totals.get(key) || { date, amount: 0 };
    current.amount += amount;
    totals.set(key, current);
  });
  const days = Array.from(totals.values()).sort((left, right) => left.date - right.date);
  const total = days.reduce((sum, item) => sum + item.amount, 0);
  totalElement.textContent = costCurrency.format(total);

  if (!days.length) {
    chart.innerHTML = '<p class="cost-chart-empty">No dated expenses to chart yet.</p>';
    return;
  }

  const width = Math.max(720, days.length * 82 + 120);
  const height = 330;
  const left = 108;
  const right = width - 108;
  const top = 30;
  const bottom = 264;
  const plotHeight = bottom - top;
  const step = (right - left) / days.length;
  const dailyMaximum = Math.max(...days.map(day => day.amount));
  const runningMaximum = total;
  let runningTotal = 0;
  const linePoints = [];
  const bars = [];
  const labels = [];

  days.forEach(({ date, amount }, index) => {
    const center = left + step * (index + 0.5);
    const barHeight = amount / dailyMaximum * plotHeight;
    const barY = bottom - barHeight;
    runningTotal += amount;
    const lineY = bottom - runningTotal / runningMaximum * plotHeight;
    const dateLabel = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    linePoints.push(`${center},${lineY}`);
    bars.push(`<g><title>${dateLabel}: daily ${costCurrency.format(amount)}, running total ${costCurrency.format(runningTotal)}</title><rect x="${center - Math.min(40, step * 0.28)}" y="${barY}" width="${Math.min(80, step * 0.56)}" height="${barHeight}" rx="3" fill="#A6842A" opacity="0.82"/></g>`);
    labels.push(`<text x="${center}" y="${bottom + 22}" text-anchor="middle">${dateLabel}</text>`);
  });

  const dailyTicks = [0, dailyMaximum / 2, dailyMaximum];
  const dailyGrid = dailyTicks.map((value, index) => {
    const y = bottom - index / 2 * plotHeight;
    return `<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" class="cost-chart-grid"/><text x="${left - 8}" y="${y + 4}" text-anchor="end">${costCurrency.format(value)}</text><text x="${right + 8}" y="${y + 4}">${costCurrency.format(total * index / 2)}</text>`;
  }).join('');
  chart.innerHTML = `
    <div class="cost-daily-scroll">
      <svg class="cost-daily-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Daily expenses as bars and running total as a line">
        <title>Daily spend and running total in USD</title>
        <text x="${left}" y="16" class="cost-chart-axis-title">Daily spend</text>
        <text x="${right}" y="16" text-anchor="end" class="cost-chart-axis-title">Running total</text>
        ${dailyGrid}
        ${bars.join('')}
        <polyline points="${linePoints.join(' ')}" fill="none" stroke="#AE3B34" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        ${linePoints.map(point => {
          const [x, y] = point.split(',');
          return `<circle cx="${x}" cy="${y}" r="4" fill="#AE3B34"/>`;
        }).join('')}
        ${labels.join('')}
      </svg>
    </div>
    <div class="cost-chart-key"><span><i class="cost-bar-key"></i>Daily spend</span><span><i class="cost-line-key"></i>Running total</span></div>`;
}

function renderCostCharts(panel) {
  const entries = getCostEntries(panel);
  renderCategoryChart(panel, entries);
  renderDailyChart(panel, entries);
}

costTripPanels.forEach(renderCostCharts);
costTripTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const selectedTrip = tab.dataset.costTrip;
    costTripTabs.forEach(item => {
      const isSelected = item === tab;
      item.classList.toggle('active', isSelected);
      item.setAttribute('aria-pressed', String(isSelected));
    });
    costTripPanels.forEach(panel => {
      const isSelected = panel.dataset.costTripPanel === selectedTrip;
      panel.classList.toggle('active', isSelected);
      panel.hidden = !isSelected;
    });
    costSettlements.forEach(settlement => {
      settlement.hidden = settlement.dataset.costSettlement !== selectedTrip;
    });
    const selectedPanel = Array.from(costTripPanels).find(panel => panel.dataset.costTripPanel === selectedTrip);
    if (selectedPanel) renderCostCharts(selectedPanel);
  });
});

function renderPhotos(photo, alt, className) {
  if (!photo) return '';
  const photos = Array.isArray(photo) ? photo : [photo];
  return `<div class="${className}">${photos.map(src => `<img src="${src}" alt="${alt}">`).join('')}</div>`;
}

function renderNote(note) {
  if (!note) return '';
  const lines = note.split(/\r?\n/);
  const hasBullets = lines.some(line => /^\s*[•*-]\s+/.test(line));
  if (!hasBullets) return `<div class="note"><b>Note —</b> ${note}</div>`;

  const content = [];
  let bullets = [];
  const flushBullets = () => {
    if (bullets.length) content.push(`<ul>${bullets.map(item => `<li>${item}</li>`).join('')}</ul>`);
    bullets = [];
  };
  lines.forEach(line => {
    const bullet = line.match(/^\s*[•*-]\s+(.*)$/);
    if (bullet) {
      bullets.push(bullet[1]);
    } else {
      flushBullets();
      if (line.trim()) content.push(`<p>${line}</p>`);
    }
  });
  flushBullets();
  return `<div class="note"><b>Note —</b> ${content.join('')}</div>`;
}

DATA.forEach((day, i) => {
  const btn = document.createElement('button');
  btn.innerHTML = `<span class="tab-date">${day.label}${day.icon ? ' ' + day.icon : ''}</span><span class="tab-city">${day.city || ''}</span>`;
  btn.className = i === 0 ? 'active' : '';
  btn.onclick = () => selectDay(i);
  tabsEl.appendChild(btn);

  const section = document.createElement('section');
  section.className = 'day' + (i === 0 ? ' active' : '');
  section.id = 'day-' + i;

  const stopsHtml = day.stops.map(s => {
    const badgesHtml = (s.badges && s.badges.length)
      ? `<div class="badges">${s.badges.map(b => `<span class="badge${/min|hr/.test(b) ? ' time-badge':''}">${b}</span>`).join('')}</div>`
      : '';
    const noteHtml = renderNote(s.note);
    const photoHtml = renderPhotos(s.photo, s.name, 'stop-photo');
    const links = s.links || (s.mapLink ? [{url: s.mapLink, label: s.mapLabel || 'Open in Google Maps'}] : []);
    const linksHtml = links.length
      ? `<ul class="activity-links">${links.map(link => `<li><a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label}</a></li>`).join('')}</ul>`
      : '';
    return `
      <div class="stop${s.type === 'transit' ? ' transit' : ''}">
        <div class="time mono">${s.t}</div>
        <div class="rail"><div class="dot"></div></div>
        <div class="stop-content">
          <div class="name">${s.name}</div>
          ${s.blurb ? `<div class="blurb">${s.blurb}</div>` : ''}
          ${badgesHtml}
          ${noteHtml}
          ${photoHtml}
          ${linksHtml}
        </div>
      </div>`;
  }).join('');

  section.innerHTML = `
    <div class="ticket">
      <div class="ticket-head">
        <div>
          <div class="daylabel">${day.label}</div>
          <div class="daysub">${day.sub}</div>
        </div>
        <div class="stamp mono">${day.stamp}</div>
      </div>
      ${renderPhotos(day.photo, `${day.label} photo`, 'day-photo')}
      <div class="stops">${stopsHtml}</div>
    </div>`;

  daysEl.appendChild(section);
});

function selectDay(i){
  document.querySelectorAll('nav.tabs button').forEach((b, idx) => b.classList.toggle('active', idx === i));
  document.querySelectorAll('.day').forEach((d, idx) => d.classList.toggle('active', idx === i));
  window.scrollTo({top: 0, behavior: 'smooth'});
}

const intro = document.getElementById('intro-screen');
const introSkip = document.getElementById('intro-skip');
const introError = document.getElementById('intro-error');
const introReplay = document.getElementById('intro-replay');
const introImages = Array.from(document.querySelectorAll('.intro-image'));
const introCarousel = document.getElementById('intro-carousel');
const introTrack = document.getElementById('intro-track');
const introPrevious = document.getElementById('intro-previous');
const introNext = document.getElementById('intro-next');
const introPageLabel = document.getElementById('intro-page-label');

if (intro && introSkip && introError && introReplay && introImages.length && introCarousel && introTrack && introPrevious && introNext && introPageLabel) {
  const backgroundElements = Array.from(document.body.children)
    .filter(element => element !== intro && element !== document.currentScript);
  const originalInertStates = backgroundElements.map(element => element.inert);
  backgroundElements.forEach(element => { element.inert = true; });

  let isOpen = true;
  let currentIntroSlide = 0;
  let swipeStart = null;
  const introImageNames = ['Japan', 'Vietnam'];

  const closeIntro = () => {
    if (!isOpen) return;
    isOpen = false;
    intro.hidden = true;
    backgroundElements.forEach((element, index) => {
      element.inert = originalInertStates[index];
    });
    introReplay.focus();
  };

  const openIntro = () => {
    if (isOpen) return;
    isOpen = true;
    currentIntroSlide = 0;
    updateIntroSlide();
    backgroundElements.forEach(element => { element.inert = true; });
    intro.hidden = false;
    intro.classList.remove('is-visible');
    window.requestAnimationFrame(() => {
      if (!isOpen) return;
      showIntro();
      introSkip.focus();
    });
  };

  const showIntro = () => {
    if (!isOpen || intro.classList.contains('is-visible')) return;
    intro.classList.add('is-visible');
  };

  const handleImageError = (image, index) => {
    console.error(`Unable to load the ${introImageNames[index]} intro image:`, image.src);
    image.dataset.failed = 'true';
    image.hidden = true;
    if (index === currentIntroSlide) {
      introError.textContent = `The ${introImageNames[index]} map couldn't be loaded.`;
      introError.hidden = false;
    }
    showIntro();
  };

  const updateIntroSlide = () => {
    introTrack.style.transform = `translateX(-${currentIntroSlide * 100}%)`;
    introPrevious.disabled = currentIntroSlide === 0;
    introNext.disabled = currentIntroSlide === introImages.length - 1;
    introPrevious.textContent = currentIntroSlide === 0
      ? 'Previous'
      : `Previous: ${introImageNames[currentIntroSlide - 1]}`;
    introNext.textContent = currentIntroSlide === introImages.length - 1
      ? 'End'
      : `Next: ${introImageNames[currentIntroSlide + 1]}`;
    introPageLabel.textContent = `${introImageNames[currentIntroSlide]} · ${currentIntroSlide + 1} of ${introImages.length}`;
    const currentImage = introImages[currentIntroSlide];
    introError.hidden = !currentImage.dataset.failed;
    if (currentImage.dataset.failed) {
      introError.textContent = `The ${introImageNames[currentIntroSlide]} map couldn't be loaded.`;
    }
  };

  const moveIntroSlide = (direction) => {
    const nextSlide = currentIntroSlide + direction;
    if (nextSlide < 0 || nextSlide >= introImages.length) return;
    currentIntroSlide = nextSlide;
    updateIntroSlide();
  };

  introImages.forEach((image, index) => {
    image.addEventListener('load', () => {
      showIntro();
    }, { once: true });
    image.addEventListener('error', () => handleImageError(image, index), { once: true });
  });

  introSkip.addEventListener('click', closeIntro);
  introReplay.addEventListener('click', openIntro);
  introPrevious.addEventListener('click', () => moveIntroSlide(-1));
  introNext.addEventListener('click', () => moveIntroSlide(1));
  introCarousel.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveIntroSlide(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveIntroSlide(1);
    }
  });
  introCarousel.addEventListener('pointerdown', event => {
    swipeStart = { x: event.clientX, y: event.clientY };
  });
  introCarousel.addEventListener('pointerup', event => {
    if (!swipeStart) return;
    const deltaX = event.clientX - swipeStart.x;
    const deltaY = event.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      moveIntroSlide(deltaX < 0 ? 1 : -1);
    }
  });
  introCarousel.addEventListener('pointercancel', () => {
    swipeStart = null;
  });
  updateIntroSlide();

  introImages.forEach((image, index) => {
    if (image && image.complete) {
      if (image.naturalWidth > 0) {
        showIntro();
      } else {
        handleImageError(image, index);
      }
    }
  });
}