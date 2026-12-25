"""Trip content. To add a trip: add an entry here, a route in routes.py, then run the build (see README.md).

place = (id, name, wikipedia article, hours, text, tip)   position and photo come from the article
"""
T = {}

T['lepakshi'] = dict(name='Lepakshi and Nandi Hills', tag='First drive', days=1, season='October to February',
 line='A hanging pillar, a giant granite Nandi and a sunrise hill, all inside one battery.',
 why='The best first outing with a new car: short, straight NH44, and one very fast charging stop on the way home.',
 places=[
  ('nandi','Nandi Hills','Nandi Hills, India',2.5,'Sunrise above the clouds, Tipu\'s Drop and an old summer fort. The climb is short and steep.','Reach the gate before it opens for sunrise; weekends fill up and cars are turned back.'),
  ('bhoga','Bhoga Nandeeshwara Temple','Bhoga Nandeeshwara Temple',1,'A thousand-year-old temple at the foot of Nandi Hills with a stepped tank that few day-trippers stop for.','Go right after the hill, while the light is still low.'),
  ('lepakshi','Veerabhadra Temple','Veerabhadra Temple, Lepakshi',2,'The pillar that does not quite touch the floor, ceiling murals from the Vijayanagara years and a seven-hooded stone Naga.','Slide a cloth under the hanging pillar. Guides wait at the entrance.'),
  ('nandibull','Lepakshi Nandi','Lepakshi',.5,'A single-block Nandi about 4.5 metres high, sitting beside the road facing the temple.','Best photographed in the evening.'),
  ('penukonda','Penukonda Fort','Penukonda',2.5,'The second capital of Vijayanagara, about 45 minutes further north. Quiet, rocky and mostly empty.','Add this only if you start early.')],
 stay=['Do it as a day trip. If you want a night away, the resorts around Nandi Hills and Devanahalli are close to the Shell chargers on the airport road.'],
 plan=[('Day 1',['Leave by 5:00 for sunrise at Nandi Hills','Bhoga Nandeeshwara, then breakfast on NH44','Lepakshi temple and the Nandi by 11:30','Lunch, then home; top up at Bagepalli if you are under 40%'])],
 warn=['Fast chargers on this stretch are single sites, not clusters. The whole return trip needs only one short stop, so keep 35% in hand when you reach Bagepalli.'])

T['mysuru'] = dict(name='Mysuru and Srirangapatna', tag='First drive', days=2, season='All year; October for Dasara',
 line='Palace, river island and a hill temple, with a fast charger every few kilometres.',
 why='The easiest EV road out of Bengaluru. Use it to learn how your car behaves at 80 and at 100 km/h.',
 places=[
  ('ramanagara','Ramanagara hills','Ramanagara',1.5,'The granite boulders of Sholay country, right beside the expressway.','An easy leg stretch if you leave late.'),
  ('channapatna','Channapatna toys','Channapatna toys',.75,'Lacquered wooden toys turned on lathes. Workshops let you watch.','Four fast-charging sites stand together here, so shop while the car charges.'),
  ('srirangapatna','Ranganathaswamy Temple','Ranganathaswamy Temple, Srirangapatna',1.5,'An island fort in the Kaveri: the great Vishnu temple, Tipu\'s summer palace and the Sangama.','Keep half a day if you like history.'),
  ('ranganathittu','Ranganathittu Bird Sanctuary','Ranganathittu Bird Sanctuary',1.5,'Rowing boats among nesting storks, pelicans and very large crocodiles.','December to March is best. Go for the first boat.'),
  ('palace','Mysore Palace','Mysore Palace',2,'The Wadiyar palace, open from 10:00 to 17:30. About a lakh bulbs light it up on Sunday and holiday evenings around 19:00.','Plan the night so that you are there on a Sunday.'),
  ('chamundi','Chamundi Hills','Chamundeshwari Temple',1.5,'The city\'s guardian temple and the big stone Nandi halfway down.','Regeneration gives you a little battery back on the way down.'),
  ('somanathapura','Somanathapura','Chennakeshava Temple, Somanathapura',1.5,'A star-shaped Hoysala temple whose every inch is carved.','35 km east of Mysuru. Fits well on the way home.'),
  ('brindavan','Brindavan Gardens','Brindavan Gardens',1.5,'Terraced gardens under the KRS dam with an evening fountain.','Check locally whether the fountain is running before you drive out.')],
 stay=['Grand Mercure Mysore: Zeon 120 kW charger on site','Southern Star Mysore: Tata Power 60 kW on site'],
 plan=[('Day 1',['Leave at 7:00, coffee and a look at the toy shops in Channapatna','Srirangapatna and Ranganathittu','Palace in the afternoon, lights in the evening']),('Day 2',['Chamundi Hills early','Somanathapura on the way out','Home by evening'])],
 warn=['The expressway is camera-enforced. Holding 80 to 90 km/h is both legal and the best thing you can do for range.'])

T['chikkamagaluru'] = dict(name='Chikkamagaluru with Belur and Halebidu', tag='Hills', days=3, season='September to March',
 line='Coffee estates and Karnataka\'s highest peak, with two of the finest Hoysala temples on the way.',
 why='NH75 has the best-stocked charging hub in this list, at Yediyur, exactly where you want breakfast.',
 places=[
  ('shravanabelagola','Shravanabelagola','Gommateshwara statue',2,'The 57-foot monolith of Bahubali, cut around 981 CE. About 600 steps, climbed barefoot.','Carry socks: the rock burns by 11:00.'),
  ('shettihalli','Shettihalli church','Shettihalli Rosary Church',1,'A Gothic church from the 1860s that drowns when the Hemavathi reservoir fills.','It stands in water after the monsoon and on dry ground by summer.'),
  ('belur','Chennakeshava Temple, Belur','Chennakeshava Temple, Belur',1.5,'Hoysala masterpiece, over a century in the making. Look for the bracket figures of the dancers.','Take a licensed guide here, and only a slow walk at Halebidu.'),
  ('halebidu','Hoysaleswara Temple, Halebidu','Hoysaleswara Temple',1.5,'Twin shrines wrapped in long friezes of elephants, horses and epics.','16 km from Belur.'),
  ('mullayanagiri','Mullayanagiri','Mullayanagiri',2.5,'Karnataka\'s highest peak at 1,930 m. The road goes almost to the top, then steps.','Vehicle entry has been slot-based, booked on the district website (chikkamagaluru.nic.in). Check before you leave.'),
  ('bababudan','Baba Budangiri','Baba Budangiri',2,'The ridge where coffee is said to have been first planted in India.','Same road and same booking as Mullayanagiri.'),
  ('kemmannugundi','Kemmannugundi and Hebbe Falls','Kemmannugundi',4,'Old royal hill station with rose gardens, and a jeep ride down to the falls.','Rough road. Keep a full day and at least 60%.')],
 stay=['Hotel Aadrika, Chikkamagaluru: Jio-bp 60 kW on site','Gateway by Taj, Chikkamagaluru: Tata Power 25 kW on site','Estate homestays: ask for a 15 A socket near the parking'],
 plan=[('Day 1',['Leave at 6:00, breakfast at Yediyur, charge near Channarayapatna','Shravanabelagola or straight to Belur','Halebidu, then reach the hills by evening']),('Day 2',['Mullayanagiri and Baba Budangiri in the morning slot','Estate walk, coffee, slow evening']),('Day 3',['Drive home by NH75, charge near Channarayapatna'])],
 warn=['Only one 60 kW site is inside Chikkamagaluru town. Top up at Hassan on the way in so that you never depend on it.'])

T['coorg'] = dict(name='Coorg (Madikeri)', tag='Hills', days=3, season='October to March',
 line='Golden monastery, elephant camp and misty coffee valleys.',
 why='A gentle climb by hill-station standards. You arrive with battery left and the 60 kW cluster is at Kushalnagar, just before the hills.',
 places=[
  ('srirangapatna','Ranganathaswamy Temple','Ranganathaswamy Temple, Srirangapatna',1.5,'An island fort in the Kaveri, right where you leave the expressway.','Good first stop.'),
  ('nagarhole','Nagarahole National Park','Nagarhole National Park',4,'Tiger and elephant country south of Hunsur. Forest-department safaris run morning and afternoon.','Book the safari ahead.'),
  ('bylakuppe','Namdroling Monastery','Namdroling Monastery',1.5,'The Golden Temple of the Tibetan settlement at Bylakuppe: three huge gilded statues and morning chanting.','Two fast chargers stand within a few kilometres on the highway.'),
  ('dubare','Dubare elephant camp','Dubare',2,'Watch the forest department\'s elephants bathe in the Kaveri.','Mornings only. Reach by 9:00.'),
  ('rajaseat','Raja\'s Seat','Madikeri',1,'Sunset garden over the valley in the middle of Madikeri.','Walk from town; parking is tight.'),
  ('abbey','Abbey Falls','Abbey Falls',1.5,'A broad waterfall inside a coffee estate, 8 km from town.','Strongest from July to December.'),
  ('talakaveri','Talakaveri','Talakaveri',3,'The spring where the Kaveri is born, on a bare ridge at 1,276 m.','45 km each way with climbs. Leave Madikeri with 60%.')],
 stay=['Taj Madikeri: Tata Power 30 kW on site','The Rove Kodagu, Napoklu: Jio-bp 60 kW on site','Purple Palms Resort, Kushalnagar: Zeon 24 kW on site','Club Mahindra Madikeri: hotel charger listed on Statiq'],
 plan=[('Day 1',['Leave at 6:30, charge near Mysuru','Namdroling Monastery after lunch','Top up at Kushalnagar, climb to Madikeri before dark']),('Day 2',['Talakaveri in the morning','Abbey Falls and Raja\'s Seat']),('Day 3',['Dubare at 9:00','Charge at Kushalnagar and drive home'])],
 warn=['Madikeri town has slow chargers only. Fill to 80% at Kushalnagar before the climb.'])

T['wayanad'] = dict(name='Wayanad', tag='Hills', days=3, season='October to May',
 line='Through Bandipur forest to stone-age caves, lakes and tea slopes.',
 why='Kerala\'s charging density starts the moment you cross the forest: five sites in and around Sulthan Bathery.',
 places=[
  ('nanjangud','Srikanteshwara Temple, Nanjangud','Srikanteshwara Temple, Nanjangud',1,'One of Karnataka\'s largest temples, on the bank of the Kabini.','Quick and close to the highway.'),
  ('gopalaswamy','Himavad Gopalaswamy Betta','Himavad Gopalaswamy Betta',2.5,'A misty hilltop temple inside the tiger reserve, where wild elephants often graze.','Private cars stop at the base; a bus takes you up.'),
  ('bandipur','Bandipur National Park','Bandipur National Park',3,'You drive through the reserve itself. Deer and elephants by the road are common.','Never stop or get out inside the forest.'),
  ('muthanga','Wayanad Wildlife Sanctuary','Wayanad Wildlife Sanctuary',3,'Jeep safaris from the Muthanga gate, a few kilometres after the border.','First jeeps go early in the morning.'),
  ('edakkal','Edakkal Caves','Edakkal caves',3,'Rock engravings thousands of years old, up a steep path of steps.','Closed on Mondays. Entry from 8:30 with a daily visitor limit, so go first thing.'),
  ('pookode','Pookode Lake','Pookode Lake',1.5,'A natural lake ringed by forest near Vythiri.','Boats and a flat walking path.'),
  ('banasura','Banasura Sagar Dam','Banasura Sagar Dam',2,'India\'s largest earthen dam, with green islands in the reservoir.','Good for the last hour of light.'),
  ('chembra','Chembra Peak','Chembra Peak',4,'The heart-shaped lake trek. Access is by forest permit and the summit has been closed.','Ask the forest office the evening before.')],
 stay=['Konfudha Resort, Kalpetta: ChargeMOD 30 kW on site','Issacs Centre Square, Sulthan Bathery: Zeon 24 kW on site','Hotel Saugandhika, Meenangadi: Tata Power 60 kW on site'],
 plan=[('Day 1',['Leave at 6:00, charge at Channapatna','Cross Bandipur by early afternoon','Charge at Sulthan Bathery, sleep around Kalpetta']),('Day 2',['Edakkal at 8:30','Pookode Lake and the Vythiri viewpoints','Banasura Sagar for sunset']),('Day 3',['Leave after breakfast, forest gate well before evening'])],
 warn=['The road through Bandipur is shut at night. Reports give 21:00 to 06:00, and one says 20:30. Be through by 19:30.','Kerala\'s charging apps are ChargeMOD and GO EC. Install both and load a little money first.'])

T['ooty'] = dict(name='Ooty and Coonoor', tag='Hills', days=3, season='October to June',
 line='From tiger forest to 2,240 metres in one afternoon.',
 why='The most demanding climb here, and the most fun on the way down, when the car charges itself.',
 places=[
  ('gopalaswamy','Himavad Gopalaswamy Betta','Himavad Gopalaswamy Betta',2.5,'A misty hilltop temple inside the tiger reserve.','Private cars stop at the base; a bus takes you up.'),
  ('bandipur','Bandipur National Park','Bandipur National Park',3,'Safari country, and two 60 kW chargers at resorts on the main road.','Charge here before the climb.'),
  ('mudumalai','Mudumalai','Mudumalai National Park',2,'The Tamil Nadu side of the same forest, home of the Theppakadu elephant camp.','Feeding times are morning and evening.'),
  ('pykara','Pykara','Pykara',1.5,'Boats on a cold blue lake and falls below the dam, right on the Gudalur road.','Your first stop after the climb.'),
  ('lake','Ooty Lake','Ooty Lake',1,'Rowing boats and eucalyptus since 1824.','Busy after 11:00.'),
  ('garden','Botanical Gardens','Government Botanical Gardens, Udagamandalam',1.5,'Terraced lawns laid out in 1848 and a fossil tree about 20 million years old.','Best before 10:00.'),
  ('doddabetta','Doddabetta','Doddabetta',1.5,'The highest point of the Nilgiris at 2,637 m.','Clear mornings only; clouds move in by noon.'),
  ('nmr','Nilgiri Mountain Railway','Nilgiri Mountain Railway',2,'The UNESCO-listed toy train. The Ooty to Coonoor section runs through tea and tunnels.','Book ahead and leave the car on a charger.'),
  ('coonoor','Coonoor','Coonoor',3,'Quieter than Ooty: Sim\'s Park, Dolphin\'s Nose and tea factories.','20 km from Ooty, all downhill.')],
 stay=['Savoy (IHCL), Ooty: Tata Power 50 kW on site','Sterling Ooty Fern Hill: Tata Power 60 kW on site','Hotel Gem Park, Ooty: Zeon 24 kW on site','Gateway Coonoor: Tata Power 30 kW on site'],
 plan=[('Day 1',['Leave at 6:00, charge near Mysuru','Bandipur, then up the ghat','Climb through Gudalur, reach Ooty by 17:00']),('Day 2',['Doddabetta at 8:00, Botanical Gardens','Toy train to Coonoor and back']),('Day 3',['Pykara, down through Gudalur and Mudumalai','Forest gate before evening, home at night'])],
 warn=['You need a free Nilgiris e-pass (epass.tnega.org) before you reach the check post.','Take the Gudalur road. The Masinagudi to Ooty road (Kalhatty ghat) is reported closed to vehicles from outside the district.','The road through Bandipur is shut at night. Be through by 19:30.'])

T['puducherry'] = dict(name='Puducherry with Tiruvannamalai and Gingee', tag='Coast', days=3, season='October to March',
 line='A temple mountain, a sky-high fort and French streets by the sea.',
 why='Flat all the way, and Krishnagiri has more chargers beside the road than any other town here.',
 places=[
  ('arunachala','Arunachaleswarar Temple','Arunachalesvara Temple',2,'One of the largest temple complexes in India, under the red hill of Arunachala.','Avoid full-moon nights unless you want to walk the 14 km girivalam with lakhs of others.'),
  ('gingee','Gingee Fort','Gingee Fort',3,'Three hills joined by walls, called the Troy of the East.','Rajagiri is a hard climb. Start before 9:00 and carry water.'),
  ('auroville','Auroville and Matrimandir','Auroville',2.5,'The golden sphere and red-earth paths of an experimental town.','The viewpoint is free. Going inside the Matrimandir needs advance booking.'),
  ('promenade','Promenade Beach','Promenade Beach',1.5,'1.2 km of seafront that closes to cars every evening.','Sunrise here is better than sunset.'),
  ('whitetown','White Town','White Town, Puducherry',2,'Mustard walls, bougainvillea and good bakeries.','Park outside and walk.'),
  ('arikamedu','Arikamedu','Arikamedu',1,'A Roman trading port from two thousand years ago, now a quiet riverside dig.','For history lovers only.')],
 stay=['St. James Court Beach Resort, Kalapet: Relux 120 and 60 kW on site','Accord Puducherry: 60 kW DC listed on site','Radisson Resort Pondicherry Bay: Zeon 24 kW and AC on site'],
 plan=[('Day 1',['Leave at 6:00, charge at Krishnagiri','Arunachaleswarar Temple before it closes for the afternoon','Reach Puducherry by evening']),('Day 2',['Sunrise on the promenade, White Town on foot','Auroville in the afternoon']),('Day 3',['Gingee Fort early','Charge at Tiruvannamalai, home by evening'])],
 warn=['Between Krishnagiri and Tiruvannamalai there is over 100 km with almost nothing fast. Leave Krishnagiri at 80%.'])

T['hampi'] = dict(name='Hampi', tag='Heritage', days=3, season='November to February',
 line='Boulders, banana groves and the ruins of an empire.',
 why='NH48 to Chitradurga is a true EV highway. After that the chargers are fewer, so fill up around Chitradurga both ways.',
 places=[
  ('chitradurga','Chitradurga Fort','Chitradurga Fort',2.5,'Seven rings of walls over granite hills, and the story of Obavva.','The 100 and 120 kW chargers are just outside town.'),
  ('tbdam','Tungabhadra Dam','Tungabhadra Dam',1.5,'A two-kilometre dam wall with gardens and evening lights.','On the way in, 5 km from Hosapete.'),
  ('virupaksha','Virupaksha Temple','Virupaksha Temple, Hampi',1.5,'Living temple at the head of Hampi Bazaar, in worship since the 7th century.','See the inverted shadow of the tower inside.'),
  ('vittala','Vittala Temple and the stone chariot','Hampi',2.5,'The stone chariot and the musical pillars. Open from about 8:30 to 17:30.','Electric carts run the last kilometre. One ticket covers several monuments.'),
  ('anegundi','Anegundi','Anegundi',3,'The older village across the river, with Anjanadri hill on its edge.','Coracles cross when the river is low.'),
  ('daroji','Daroji Bear Sanctuary','Daroji Sloth Bear Sanctuary',3,'Watch wild sloth bears come down the rocks around 15:00.','15 km from Kamalapur.')],
 stay=['Royal Orchid Central Kireeti, Hosapete: Jio-bp 60 kW on site','Maitri Heritage Resort, NH50 before Hosapete: Zeon x TATA.ev 120 kW on site','Evolve Back Kamalapura Palace and Vijayshree Resort: hotel chargers listed on Statiq'],
 plan=[('Day 1',['Leave at 6:00, charge between Sira and Hiriyur','Chitradurga Fort, lunch','Hosapete by 16:00, sunset from Hemakuta hill']),('Day 2',['Vittala Temple at opening time','Royal Enclosure, Lotus Mahal, Queen\'s Bath','Daroji bears in the afternoon']),('Day 3',['Sunrise on Matanga hill','Drive home, charge between Hiriyur and Sira'])],
 warn=['Between Chitradurga and Hosapete (over 120 km) count on two sites. Be at 65% or more as you leave Chitradurga.','Ruins are spread over many kilometres. Hire a cycle or scooter and rest the car.'])

T['munnar'] = dict(name='Munnar', tag='Hills', days=4, season='September to January, April and May',
 line='Sandalwood forest, then tea to the horizon.',
 why='The Udumalpet road enters through Chinnar sanctuary and is the prettiest way into the Kerala hills.',
 places=[
  ('hogenakkal','Hogenakkal Falls','Hogenakkal Falls',3,'Coracles under the Kaveri\'s rock-walled falls, 45 km off the highway.','Skip it on the way in; keep it for a slow return.'),
  ('sankagiri','Sankagiri Fort','Sankagiri Fort',2,'A long hill fort held in turn by Tipu Sultan and the British, near Salem.','For a cool morning only.'),
  ('chinnar','Chinnar Wildlife Sanctuary','Chinnar Wildlife Sanctuary',2,'Dry forest with giant squirrels, bison and star tortoises on the border road.','Watch for wildlife. No night driving.'),
  ('marayur','Marayur','Marayur',1.5,'Natural sandalwood forest, stone-age dolmens and jaggery sheds.','Buy the jaggery hot.'),
  ('eravikulam','Eravikulam National Park','Eravikulam National Park',3,'Home of the Nilgiri tahr, under Anamudi, South India\'s highest peak.','Closes every year for calving, usually 1 February to 31 March. Book a time slot.'),
  ('mattupetty','Mattupetty Dam','Mattupetty Dam',1.5,'Boats on a lake between tea hills.','On the Top Station road.'),
  ('topstation','Top Station','Top Station',2,'A ledge 32 km out, looking down into Tamil Nadu.','Go for sunrise.')],
 stay=['Eastend Hotel, Munnar: ChargeMOD 30 kW on site','Hill View area, Munnar: GO EC 90 kW nearby'],
 plan=[('Day 1',['Leave at 5:30, charge near Sankagiri','Sleep at Udumalpet or Palani']),('Day 2',['Top up at Udumalpet, climb through Chinnar and Marayur','Munnar by afternoon']),('Day 3',['Top Station at sunrise, Mattupetty','Eravikulam slot']),('Day 4',['Charge to 80%, start down early, home by night'])],
 warn=['The last 85 km climb over 1,500 m with no charger at all. Leave Udumalpet at 80%.','Eravikulam is usually shut in February and March. If you go in January, go early in the month.'])

T['gokarna'] = dict(name='Gokarna and Murudeshwar', tag='Coast', days=4, season='November to February',
 line='Cliff-path beaches, a temple town and the tallest Shiva on the coast.',
 why='A long highway day on NH48 and a beautiful descent through the Yellapur forest.',
 places=[
  ('chitradurga','Chitradurga Fort','Chitradurga Fort',2.5,'Seven rings of walls over granite hills.','Lunch and charge stop.'),
  ('magod','Magod Falls','Magod Falls',1.5,'The Bedti river drops in two leaps through forest near Yellapur.','A viewpoint, not a swimming spot.'),
  ('yana','Yana rocks','Yana, India',2.5,'Black limestone towers standing out of the forest.','Short walk from the parking.'),
  ('mirjan','Mirjan Fort','Mirjan Fort',1,'A laterite fort gone green with moss.','21 km from Gokarna, near NH66.'),
  ('mahabaleshwar','Mahabaleshwar Temple','Mahabaleshwar Temple, Gokarna',1,'The Atmalinga shrine that made Gokarna a pilgrim town.','Traditional dress inside.'),
  ('om','Om Beach','Om Beach',3,'Two curves of sand in the shape of Om. Walk on to Half Moon and Paradise.','Leave the car; do the cliff path on foot.'),
  ('murudeshwar','Murudeshwar','Murudeshwar',2.5,'A 37-metre Shiva beside the sea and a 20-storey gopura with a lift.','Pairs with the 60 kW chargers at Honnavar.'),
  ('jog','Jog Falls','Jog Falls',2.5,'The Sharavathi drops 253 m in four streams.','Best from August to December.')],
 stay=['Hotel Ankola International, Ankola: 60 kW listed on site','Sagar Residency, Honnavar: Jio-bp 60 kW on site','Shreekumar Residency, Honnavar: ChargeZone 60 kW on site','In Gokarna itself, choose a stay that confirms a 15 A socket on the phone'],
 plan=[('Day 1',['Leave at 5:00, charge near Hiriyur','Charge at Hubballi before the forest','Gokarna by 17:30']),('Day 2',['Temple at dawn, Om to Paradise on foot']),('Day 3',['Mirjan Fort, Murudeshwar, charge at Honnavar']),('Day 4',['Charge at Ankola or Honnavar, home by NH48'])],
 warn=['This is the thinnest route here. From Hubballi to the coast there is one 30 kW charger, at Yellapur. Leave Hubballi at 80%.','Gokarna town has no fast charger in our data. The nearest are at Ankola and Honnavar.'])

T['goa'] = dict(name='Goa', tag='Coast', days=4, season='November to February',
 line='A forest ghat, a railway waterfall and then the sea.',
 why='Strong charging as far as Dharwad, including a 180 kW site right before the forest.',
 places=[
  ('chitradurga','Chitradurga Fort','Chitradurga Fort',2.5,'Seven rings of walls over granite hills.','First long stop.'),
  ('chandramouleshwara','Chandramouleshwara Temple, Hubballi','Chandramouleshwara Temple, Hubli',.75,'A 900-year-old Chalukya temple hidden in the city at Unkal.','Combine with Unkal lake and a charge.'),
  ('dandeli','Dandeli','Dandeli',4,'Rafting on the Kali and hornbills, for those who want to break the journey.','A detour. Stay one night.'),
  ('dudhsagar','Dudhsagar Falls','Dudhsagar Falls',5,'Four tiers and 310 m of white water with a railway bridge across it.','Jeeps leave from Kulem, near Mollem. Usually October to May.'),
  ('tambdi','Tambdi Surla','Mahadev Temple, Tambdi Surla',1.5,'Goa\'s oldest temple, black basalt in deep forest.','Quiet, and close to Mollem.'),
  ('bomjesus','Basilica of Bom Jesus','Basilica of Bom Jesus',1.5,'Old Goa\'s UNESCO churches, on the road into Panaji.','Mornings are calmer.'),
  ('fontainhas','Fontainhas','Fontainhas, Goa',1.5,'Panaji\'s Latin quarter in blue, ochre and red.','Go on foot at breakfast time.'),
  ('aguada','Fort Aguada','Fort Aguada',1.5,'A 1612 Portuguese fort and lighthouse over Sinquerim.','Sunset point.'),
  ('chapora','Chapora Fort','Chapora Fort',1,'The Dil Chahta Hai wall, above Vagator.','A short, dusty climb.'),
  ('palolem','Palolem Beach','Palolem Beach',4,'A clean crescent in the far south.','70 km from Panaji. Plan the charge in Benaulim or Verna.')],
 stay=['Royal Orchid Beach Resort, Utorda: Jio-bp 60 kW on site','Fortune Resort, Benaulim: ChargeZone 30 kW on site','The Westin Goa, Anjuna: ChargeZone 30 kW on site'],
 plan=[('Day 1',['Leave at 5:00, charge near Hiriyur','Charge at Hubballi or Dharwad','Down the ghat before dark, Panaji by 19:00']),('Day 2',['Fontainhas, Old Goa','Fort Aguada at sunset']),('Day 3',['South Goa beaches, charge at Verna or Utorda']),('Day 4',['Leave at 6:00, climb the ghat, charge at Dharwad, home by night'])],
 warn=['Goa\'s public chargers are patchy: in March 2026 only 59 of 87 oil-company stations were working. Charge when you can, not when you must.','Check the Anmod ghat (NH748) before you leave, especially after rain. Chorla ghat through Belagavi is the alternative.'])

T['rameswaram'] = dict(name='Rameswaram and Dhanushkodi', tag='Coast', days=4, season='October to March',
 line='Across the sea bridge to the last road in India.',
 why='Straight, flat highway through Salem, Karur and Madurai, now with 120 kW chargers at Paramakudi and Ramanathapuram.',
 places=[
  ('namakkal','Namakkal Fort','Namakkal Fort',1,'A fort on one smooth rock with an 18-foot Hanuman facing it.','Right beside the highway.'),
  ('meenakshi','Meenakshi Temple, Madurai','Meenakshi Temple, Madurai',2.5,'Fourteen painted towers and the thousand-pillar hall.','Phones are not allowed inside. Stay for the night ceremony.'),
  ('nayakkar','Thirumalai Nayakkar Mahal','Thirumalai Nayakkar Mahal',1,'A 1636 palace of giant white columns.','Near the temple.'),
  ('pamban','Pamban Bridge','Pamban Bridge',.75,'Drive the road bridge over the strait, beside the railway\'s lifting span.','Stopping on the bridge is not allowed; use the viewpoint at the end.'),
  ('ramanathaswamy','Ramanathaswamy Temple','Ramanathaswamy Temple',2.5,'The longest temple corridor in the world and 22 sacred wells.','Carry dry clothes if you bathe at the wells.'),
  ('dhanushkodi','Dhanushkodi and Arichal Munai','Dhanushkodi',3,'A town erased by the 1964 cyclone, and a road that ends between two seas.','Entry closes around 17:00. An e-pass was announced, so ask at your hotel.')],
 stay=['Vinayaga by Poppys, Rameswaram: Zeon 120 kW on site','Hotel Star Palace, Rameswaram: Zeon 22 kW AC on site','Courtyard by Marriott, Madurai: ChargeZone charger listed on site'],
 plan=[('Day 1',['Leave at 6:00, charge near Namakkal and at Madurai','Madurai by 16:00, Meenakshi Temple at night']),('Day 2',['Charge at Paramakudi or Ramanathapuram','Pamban Bridge, Ramanathaswamy Temple']),('Day 3',['Dhanushkodi at sunrise','Slow afternoon, charge to 80%']),('Day 4',['Leave at 5:00, home by night'])],
 warn=['Rameswaram island has two fast-charging sites in our data. Charge at Paramakudi or Ramanathapuram before the bridge.'])

T['kanyakumari'] = dict(name='Kanyakumari with Madurai', tag='Long drive', days=5, season='October to March',
 line='Land\'s end, where three seas meet.',
 why='NH44 almost the whole way. Chargers are steady up to Madurai and spaced out after it.',
 places=[
  ('dindigul','Dindigul Fort','Dindigul Fort',1.5,'A pillow-shaped rock fort over the town.','Famous biryani below it.'),
  ('meenakshi','Meenakshi Temple, Madurai','Meenakshi Temple, Madurai',2.5,'Fourteen painted towers and the thousand-pillar hall.','Phones are not allowed inside.'),
  ('nellaiappar','Nellaiappar Temple','Nellaiappar Temple',1.5,'Tirunelveli\'s twin temple with pillars that ring like bells.','Buy the halwa outside.'),
  ('suchindram','Suchindram Temple','Thanumalayan Temple',1,'A towering Hanuman and musical columns, 12 km before the cape.','Men remove shirts inside.'),
  ('padmanabhapuram','Padmanabhapuram Palace','Padmanabhapuram Palace',2,'The finest wooden palace in South India.','Closed on Mondays.'),
  ('vivekananda','Vivekananda Rock Memorial','Vivekananda Rock Memorial',2.5,'Ferry to the rock, then a glass bridge to the Thiruvalluvar statue.','Ferries run about 8:00 to 15:30, weather permitting. Normal ticket about ₹100, faster queue ₹300.'),
  ('sunrise','Kanyakumari sunrise','Kanyakumari',1.5,'Sunrise and sunset over the sea from the same town.','On a full-moon evening you can see the sun set as the moon rises.'),
  ('vattakottai','Vattakottai Fort','Vattakottai Fort',1,'An 18th-century sea fort with a very quiet rampart.','7 km from the cape.')],
 stay=['Regency by GRT, Tirunelveli: Zeon 50 kW on site','Courtyard by Marriott, Madurai: ChargeZone charger listed on site','In Kanyakumari, charge at Thovalai (120 kW) before you check in'],
 plan=[('Day 1',['Leave at 6:00, charge near Namakkal','Madurai by 16:00, temple at night']),('Day 2',['Charge at Madurai, then Tirunelveli','Sunset at the cape']),('Day 3',['Sunrise, first ferry, Suchindram']),('Day 4',['Padmanabhapuram, drive to Madurai or Dindigul']),('Day 5',['Home'])],
 warn=['From Madurai to Tirunelveli (over 150 km) there are only two or three sites. Leave Madurai at 80%.'])

T['varkala'] = dict(name='Varkala with Kochi and Alappuzha', tag='Long drive', days=6, season='November to February',
 line='Fort town, backwaters and red cliffs over the Arabian Sea.',
 why='Kerala has the best charging network in this whole list. After Palakkad you will pass a fast charger every few kilometres.',
 places=[
  ('palakkad','Palakkad Fort','Palakkad Fort',1,'Hyder Ali\'s neat square fort in the gap of the Ghats.','First stop in Kerala.'),
  ('athirappilly','Athirappilly Falls','Athirappilly Falls',3,'The 25-metre curtain of water from Baahubali.','32 km off the highway from Chalakudy.'),
  ('fortkochi','Fort Kochi','Fort Kochi',4,'Chinese fishing nets, spice lanes and the Jew Town synagogue.','Park once and walk.'),
  ('alappuzha','Alappuzha backwaters','Alappuzha',4,'Shikara rides through the canals, or a night on a houseboat.','A morning shikara is quieter and cheaper than a houseboat.'),
  ('marari','Marari Beach','Marari Beach',2,'A clean fishing-village beach just north of Alappuzha.','Good evening halt.'),
  ('ashtamudi','Ashtamudi Lake','Ashtamudi Lake',2,'Eight-armed lake at Kollam with the best karimeen.','Lunch stop.'),
  ('jatayu','Jatayu Earth\'s Center','Jatayu Earth\'s Center Nature Park',3,'The world\'s largest bird sculpture, on a rock reached by cable car.','30 km inland from Varkala.'),
  ('varkala','Varkala Cliff','Varkala',4,'Cafes on a red laterite cliff with the beach below.','Come down for the Papanasam side at sunrise.')],
 stay=['Crowne Plaza Kochi, Maradu: GO EC 80 kW on site','Cassia Regency, Alappuzha: GO EC 30 kW on site, Zeon 60 kW nearby','In Varkala, KVE Charge (60 kW) is a short drive from the cliff'],
 plan=[('Day 1',['Leave at 5:30, charge near Sankagiri and at Walayar','Thrissur or Kochi by evening']),('Day 2',['Fort Kochi']),('Day 3',['Alappuzha backwaters']),('Day 4',['Down the coast through Kollam to Varkala']),('Day 5',['Beach day, Jatayu if you feel like it']),('Day 6',['Long drive home, or break it at Coimbatore'])],
 warn=['NH66 in Kerala has long stretches under construction. Distances are short but average speeds are low.','Install ChargeMOD and GO EC before you cross the border.'])

# ---------------------------------------------------------------- second set, December 2026
T['shivanasamudra'] = dict(name='Shivanasamudra and Talakadu', tag='First drive', days=1, season='August to January',
 line='Twin waterfalls on the Kaveri and a town of temples half buried in sand.',
 why='The whole loop fits in one battery, so this is the trip to learn country roads without thinking about chargers.',
 places=[
  ('mekedatu','Sangama and Mekedatu','Mekedatu',2.5,'Two rivers meet at Sangama, then the Kaveri squeezes through a rock gorge at Mekedatu, "goat\'s leap".','A detour of its own, about 37 km from Kanakapura. When the river runs high only the view is open.'),
  ('shivanasamudra','Shivanasamudra Falls','Shivanasamudra Falls',2.5,'The Kaveri splits and drops as two falls: Gaganachukki, seen from a platform, and Barachukki, where steps lead down.','Barachukki shuts its gate at 17:00. No swimming at either fall: the current is deadly and dam releases come without warning.'),
  ('talakadu','Talakadu','Talakadu',2,'Hoysala and Ganga temples that spent centuries under river dunes. You walk between them on sand under eucalyptus.','Wear sandals, it is a barefoot walk between shrines and the sand heats up by noon.'),
  ('somanathapura','Somanathapura','Chennakeshava Temple, Somanathapura',1.5,'The most complete Hoysala temple of all, a star-shaped jewel from 1258.','25 km beyond Talakadu, and you can go home by the Mysuru expressway with its many chargers.')],
 stay=['Do it as a day trip. If you want a night, Hotel Mayura near Barachukki is run by the state tourism department: ask for a 15 A socket, there is no fast charger','Mysuru is 45 km from Talakadu and has the best choice of rooms with chargers'],
 plan=[('Day 1',['Leave at 6:00 by Kanakapura Road, breakfast on the way','Barachukki when the gate opens at 8:00, then the Gaganachukki view','Talakadu before noon, lunch in Malavalli or T. Narasipura','Somanathapura, then home by the Mysuru expressway'])],
 warn=['There is no cluster of fast chargers near the falls. Leave home at 80% or more and you will not need one.','After March the river is thin and the falls can shrink to a trickle.'])

T['tirupati'] = dict(name='Tirupati and Srikalahasti', tag='Temple town', days=2, season='September to March',
 line='The hill of Venkateswara, with thousand-year-old temples and very good dosa on the way.',
 why='Fast chargers now stand every 10 to 20 km through Kolar, and Tirupati itself has a 240 kW hub.',
 places=[
  ('kolaramma','Kolaramma Temple, Kolar','Kolaramma Temple',.75,'A Chola temple with fine soapstone-smooth carving, and a scorpion goddess who takes your coin.','Five minutes off the highway.'),
  ('avani','Avani','Avani, Kolar',1.5,'A cluster of Nolamba and Chola shrines under a granite hill linked with Sita and the birth of Lava and Kusha.','The hill path is short and rocky.'),
  ('kurudumale','Kurudumale','Kurudumale',1,'A giant single-stone Ganesha, about 4 metres tall, that pilgrims greet before Tirupati.','Commonly open 6:30 to 13:00 and from 15:00.'),
  ('kanipakam','Kanipakam','Kanipakam',1.5,'The Ganesha that is said to be growing inside a well, in a temple from the Chola years.','Open from early morning until about 21:30. Tuesdays and Chaturthi are crowded.'),
  ('chandragiri','Chandragiri Fort','Chandragiri Fort',1.5,'The last capital of Vijayanagara. The Raja Mahal stands under a wall of rock.','Closed on Fridays.'),
  ('tirumala','Sri Venkateswara Temple, Tirumala','Venkateswara Temple, Tirumala',6,'One of the most visited temples on earth, on seven hills above the city.','Book your darshan on the official TTD website weeks ahead. Everything else fits around that slot.'),
  ('kapila','Kapila Theertham','Kapila Theertham',.75,'A waterfall that lands in a temple tank at the foot of the hill.','Strongest after the November rains.'),
  ('tiruchanur','Padmavathi Temple, Tiruchanur','Padmavathi Temple',1,'The goddess Padmavathi\'s own temple. Tradition says a Tirumala visit is complete only after this.','Dawn is calmest.'),
  ('srikalahasti','Srikalahasti','Srikalahasteeswara temple',2,'The Vayu linga, where the lamp flickers with no wind, beside the Swarnamukhi river.','37 km from Tirupati. Kalamkari artists work in the lanes nearby.')],
 stay=['Fortune Select Grand Ridge, Tirupati: 120 kW on site','Marasa Sarovar Premiere, Tirupati: Statiq 120 kW on site','TTD rooms on Tirumala: book on the official site and leave the car charged, there is no fast charger on the hill to count on'],
 plan=[('Day 1',['Leave at 5:30, Mulbagal dosa and a charge near Kolar','Kurudumale or Kanipakam, then Tirupati by early afternoon','Kapila Theertham, or drive up for an evening slot']),('Day 2',['Tirumala darshan at your booked time','Tiruchanur, or Srikalahasti if you are done by noon','Drive home, charge at Chittoor'])],
 warn=['The two ghat roads are one-way, usually open from 3:00 to midnight. Cars are checked at Alipiri, and coming down faster than the fixed minimum time (guides say 40 minutes) gets you fined, so let regeneration do the work.','No alcohol, meat or tobacco may go up the hill, not even in the boot.','Friday evening to Sunday and all long holidays are very crowded.'])

T['gandikota'] = dict(name='Gandikota and Belum Caves', tag='Adventure', days=2, season='November to February',
 line='A red gorge on the Penna, a fort on its rim and a cave that runs for kilometres.',
 why='The closest thing India has to a canyon, and it lies inside one charge of Bagepalli if you plan the way back.',
 places=[
  ('kadiri','Kadiri Narasimha Temple','Kadiri',1,'A huge Vijayanagara gateway in a busy small town, and a hall with painted ceilings.','Right beside your road.'),
  ('marrimanu','Thimmamma Marrimanu','Thimmamma Marrimanu',1.5,'One banyan that covers more than two hectares, once in the record books as the largest in the world.','About 25 km from Kadiri.'),
  ('gandikota','Gandikota','Gandikota',4,'The gorge view is a short scramble behind the Ranganatha temple. The fort also holds a granary and the Jamia Masjid.','Be on the rocks 20 minutes before sunrise. There are no railings, keep children by the hand.'),
  ('belum','Belum Caves','Belum Caves',2,'The longest cave open to visitors on the Indian plains: about 1.5 km of lit passages.','Roughly 10:00 to 17:00, last entry near 16:30. It is hot and humid inside, carry water.'),
  ('tadipatri','Bugga Ramalingeswara Temple, Tadipatri','Bugga Ramalingeswara Temple',1.5,'Two late Vijayanagara temples with stone work as fine as jewellery, one on the river, one in the town.','Closed roughly 13:00 to 16:00.')],
 stay=['Haritha Resort, Gandikota (state tourism): basic rooms beside the fort. Ask for a 15 A socket when you book','Camps on the plateau: fun, but there is no charging','Proddatur and Tadipatri have plain town hotels and the nearest fast chargers'],
 plan=[('Day 1',['Leave at 5:30 and top up to 80% where the plan says, between Chikkaballapur and Bagepalli','Kadiri temple, or the great banyan','Reach Gandikota by 15:00, sunset over the gorge']),('Day 2',['Sunrise, then the fort','Belum Caves at 10:00, Tadipatri after lunch','Home by Anantapur and NH44, which has far more fast chargers'])],
 warn=['The last fast charger I could confirm is at Bagepalli, 177 km before Gandikota. If you use more than planned on the way there, top up again. Hold 80 km/h after that.','Charge at Proddatur, about 30 km away, before you go home, or return by Tadipatri and Anantapur. Directories also list chargers at Kadiri, but I could not confirm their power, so treat them as a bonus.','Do not drive the Kadiri and Muddanur stretches after dark: unlit, with tractors and animals.'])

T['agumbe'] = dict(name='Agumbe and Sringeri', tag='Hills', days=3, season='October to February',
 line='Rainforest, a hill of sunsets, an elephant camp and the Sharada temple on the Tunga.',
 why='Green all the way after Shivamogga, and there is now a 180 kW charger at Thirthahalli, just before the forest.',
 places=[
  ('amruthapura','Amruteshvara Temple','Amrutesvara Temple, Amruthapura',1,'A Hoysala temple from 1196 with 140 carved panels of the epics, and almost nobody there.','A few kilometres off the road near Tarikere.'),
  ('bhadradam','Bhadra Dam, Lakkavalli','Bhadra Dam',1.5,'A long lake against the Bhadra tiger reserve. River terns nest on its islands from January to May.','Boats and safaris go from River Tern Lodge.'),
  ('tyavarekoppa','Tyavarekoppa Safari','Tyavarekoppa Lion and Tiger Safari',2,'Lions, tigers and deer from a caged bus, 10 km from Shivamogga.','10:00 to 13:00 and 14:15 to 17:00. Closed on Tuesdays.'),
  ('sakrebailu','Sakrebailu Elephant Camp','Sakrebailu Elephant Camp',1.5,'Forest-department elephants come to the Tunga backwater to be bathed and fed.','Only about 8:30 to 11:00. After that they walk back into the forest.'),
  ('kavaledurga','Kavaledurga Fort','Kavaledurga Fort',3,'A ruined Nayaka fort in the forest, with a palace floor, a pond and a sea view on a clear evening.','About 5 km of walking in all. Entry closes by 17:00.'),
  ('kundadri','Kundadri Hill','Kundadri',1.5,'A single huge rock with a Jain temple and pools on top. You can drive almost all the way.','The last bends are steep and narrow. Go for sunrise.'),
  ('agumbe','Agumbe Sunset Point','Agumbe',2,'One of the wettest places in India, and the plains and the sea at your feet at sunset.','Clearest from November to January.'),
  ('sringeri','Sringeri Sharada Peetham','Sringeri',2.5,'Shankaracharya\'s first matha, the Vidyashankara temple with its zodiac pillars, and tame fish in the Tunga.','Morning darshan 6:00 to 14:00, evening from 17:00. 28 km from Agumbe.')],
 stay=['Hotel Medha Grand, Thirthahalli: 180 kW on site, the most useful room on this trip','Harsha The Fern, Shivamogga: 120 kW on site, for a slower first day','Home stays in and around Agumbe: ask for a 15 A socket and pay for the units'],
 plan=[('Day 1',['Leave at 5:30, breakfast at Kyathsandra','Amruthapura, lunch and a charge at Shivamogga','Tyavarekoppa or straight on to Thirthahalli, sunset at Agumbe']),('Day 2',['Kundadri at sunrise, then Sringeri','Falls or Kavaledurga in the afternoon','Night charge at Thirthahalli']),('Day 3',['Sakrebailu elephants at 8:30','Drive home, charge after Tarikere'])],
 warn=['Agumbe village itself has no fast charger. Arrive with 60% and use Thirthahalli, 32 km back.','From June to September it rains for days, there are leeches, and the ghat can close after landslides. Heavy vehicles are banned then, cars are not.','The forest road is dark and narrow. Finish driving by 18:30.'])

T['mahabalipuram'] = dict(name='Kanchipuram and Mahabalipuram', tag='Coast', days=3, season='November to February',
 line='Biryani country, silk looms and a temple with its feet in the sea.',
 why='The old Chennai highway has 120 kW chargers all along, and you never need to enter Chennai.',
 places=[
  ('vellorefort','Vellore Fort','Vellore Fort',1.5,'A complete 16th-century fort with water still in its moat and the superb Jalakandeswarar temple inside.','Fort 8:00 to 18:00.'),
  ('sripuram','Golden Temple, Sripuram','Sripuram',2,'A temple under sheets of gold, reached by a long star-shaped walkway through gardens.','8:00 to 20:00. Phones and cameras stay in the locker.'),
  ('kailasanathar','Kailasanathar Temple','Kailasanathar Temple, Kanchipuram',1,'Kanchipuram\'s oldest temple, about 700 CE, in sandstone with 58 small shrines around the court.','Opens again near 16:00, when the light turns the stone gold.'),
  ('ekambareswarar','Ekambareswarar Temple','Ekambareswarar Temple (Kanchipuram)',1.5,'A 59-metre gateway and a very old mango tree. This is the earth linga of the five elements.','Closed from about 12:30 to 16:00.'),
  ('varadharaja','Varadharaja Perumal Temple','Varadharaja Perumal Temple, Kanchipuram',1.5,'A hundred-pillared hall whose stone chains are cut from one block.','Look for the golden lizard on the ceiling.'),
  ('descent','Arjuna\'s Penance and Krishna\'s Butterball','Descent of the Ganges (Mahabalipuram)',1.5,'A whole cliff carved with elephants, gods and a cat on one leg, and a boulder that refuses to roll.','Free to see, best before 9:00.'),
  ('rathas','Five Rathas','Pancha Rathas',1,'Five temples, each cut from a single rock in the 7th century.','One ticket covers the rathas and the Shore Temple on the same day.'),
  ('shoretemple','Shore Temple','Shore Temple',1.5,'Two spires against the Bay of Bengal, standing since about 700 CE.','6:00 to 18:00. Sunrise is the moment.'),
  ('crocbank','Madras Crocodile Bank','Madras Crocodile Bank Trust',2,'Thousands of crocodiles, some very large, and serious conservation work.','9:00 to 17:00. Closed on Mondays.')],
 stay=['Four Points by Sheraton, Mahabalipuram: 60 kW on site','Radisson Blu Temple Bay, Mahabalipuram: Zeon charger on site','Regency by GRT, Kanchipuram: Zeon charger on site'],
 plan=[('Day 1',['Leave at 5:30, early biryani at Ambur','Vellore Fort or the Golden Temple, then charge','Kanchipuram temples from 16:00, night there']),('Day 2',['Silk weavers in the morning','Mahabalipuram by noon, the rathas and the penance rock in the evening']),('Day 3',['Sunrise at the Shore Temple','Crocodile Bank or DakshinaChitra, then home'])],
 warn=['Temples here close from about 12:30 to 16:00. Plan driving, lunch and charging for those hours.','The new expressway from Hoskote is open only in part, about 100 km. The route on this page uses the old highway, where the chargers are.','October to early December is cyclone season on this coast.'])

T['udupi'] = dict(name='Udupi and the coast', tag='Coast', days=3, season='October to February',
 line='Down the Shiradi Ghat to Krishna\'s town, a lighthouse on a rock and an island of stone columns.',
 why='NH75 to Hassan is the best-charged road in this guide, and the coast road has a fast charger every 10 km.',
 places=[
  ('shravanabelagola','Shravanabelagola','Gommateshwara statue',2,'The 57-foot monolith of Bahubali, cut around 981 CE.','12 km off the road from Channarayapatna. Go early, the rock burns by 11:00.'),
  ('manjarabad','Manjarabad Fort','Manjarabad Fort',1.25,'Tipu Sultan\'s star-shaped fort of 1792 above the ghat. About 250 steps.','8:00 to 18:00, free. Park at the foot.'),
  ('dharmasthala','Dharmasthala','Dharmasthala',3,'A Shiva temple run by a Jain family that feeds thousands every day, and a remarkable car museum.','A detour. Dress modestly.'),
  ('panambur','Panambur Beach','Panambur Beach',1.5,'Mangaluru\'s cleanest city beach, with lifeguards and food stalls.','Good sunset stop beside NH66.'),
  ('saavira','Thousand Pillar Basadi, Moodabidri','Saavira Kambada Basadi',1.25,'A Jain temple from 1430 where no two pillars match.','A loop by Moodabidri and Karkala, instead of the coast road, adds little.'),
  ('karkala','Bahubali of Karkala','Gommateshwara statue, Karkala',1,'A 42-foot monolith from 1432 on a bare rock hill.','The great anointing is announced for 18 to 28 February 2027: wonderful, and packed.'),
  ('kaup','Kaup Beach and Lighthouse','Kaup, Karnataka',1.5,'A lighthouse from 1901 on a rock in the surf. You can usually climb it late in the afternoon.','Sunset. Swim only where the guards allow.'),
  ('krishnamatha','Sri Krishna Matha, Udupi','Udupi Sri Krishna Matha',1.5,'Krishna is seen through a silver window with nine holes. Eight mathas take turns to serve here.','Mornings before 9:00. Simple free meals at noon.'),
  ('stmary','St Mary\'s Islands','St. Mary\'s Islands',3,'Columns of basalt from the time Madagascar split from India. Boats leave from Malpe.','October to May, about 9:00 to 17:00, if the sea is calm.'),
  ('manipal','Hasta Shilpa Heritage Village','Manipal',2,'Whole old houses, saved and rebuilt in a garden near Manipal.','10:00 to 17:00, last ticket about 15:00, closed on Mondays.')],
 stay=['Country Inn & Suites, Manipal: 120 kW on site','Shambhavi Hotel, Manipal: Zeon 120 kW on site','Hotel Samrat Grand, Sakleshpur: Zeon 24 kW, if you want to break the drive before the ghat'],
 plan=[('Day 1',['Leave at 5:30, breakfast at Yediyur, charge near Channarayapatna','Manjarabad Fort, down the ghat before 14:00','Coast road with a stop at Kaup for sunset']),('Day 2',['Krishna Matha early, island by the first boat','Heritage Village after lunch, Malpe in the evening']),('Day 3',['Home by Karkala and Moodabidri, or straight up the ghat','Charge at Hassan'])],
 warn=['The Shiradi Ghat road is wide and new except for a 26 km two-lane concrete part between Maranahalli and Addahole. In the monsoon it can close after landslides: check before you leave.','Climbing home up the ghat costs about 10% more battery than coming down. Start the climb with at least 60%.'])

T['badami'] = dict(name='Badami, Aihole and Pattadakal', tag='History', days=4, season='October to February',
 line='Red cliffs, a green lake and the workshop where the Indian temple was invented.',
 why='Hampi\'s older cousin with a tenth of the crowd. The highway is strong up to Hosapete, so charge there and arrive relaxed.',
 places=[
  ('chitradurga','Chitradurga Fort','Chitradurga Fort',2.5,'Seven rings of walls over granite hills.','A good long stop while the car charges in town.'),
  ('tbdam','Tungabhadra Dam','Tungabhadra Dam',1,'A wide lake at Hosapete, with a garden and an evening fountain.','Beside your charging stop.'),
  ('itagi','Mahadeva Temple, Itagi','Mahadeva Temple (Itagi)',1.25,'Finished in 1112 and called the "emperor among temples" in its own inscription.','A detour west of Koppal, and you will probably be alone.'),
  ('aihole','Aihole','Durga temple, Aihole',2.5,'More than a hundred early temples in one village: a school of design in stone. The rounded Durga temple is the star.','The museum is closed on Fridays.'),
  ('pattadakal','Pattadakal','Pattadakal',2,'A UNESCO site where northern and southern temple towers stand side by side.','Late afternoon light is best.'),
  ('mahakuta','Mahakuta','Mahakuta group of temples',1,'Small old temples around a spring-fed pool where families still bathe.','Between Badami and Pattadakal.'),
  ('banashankari','Banashankari Temple','Banashankari Amma Temple',.75,'A temple with a grand stepped tank. Its month-long fair is in January.','Women sell jolada rotti and curries from baskets outside.'),
  ('badamicaves','Badami Cave Temples','Badami cave temples',2.5,'Four caves cut into the red cliff in the 6th century, with an 18-armed dancing Shiva.','Go at opening time. Hold on to food and bags: the monkeys are bold.'),
  ('bhutanatha','Agastya Lake and Bhutanatha','Bhutanatha group of temples, Badami',1.5,'Temples at the edge of a green lake under the cliffs.','Sunset from the lake steps.'),
  ('kudalasangama','Kudalasangama','Kudalasangama',1.5,'Where the Krishna and Malaprabha meet, and where Basavanna spent his last years.','About 60 km from Badami. Combine with Ilkal.')],
 stay=['Hotel Badami Court, Station Road: a 7 kW charging point is listed there, about 7 hours from 20 to 80%. Phone to check that it works','The Heritage Resort, Badami: booking sites tag it with car charging, but no power is given','Hosapete for the first night if you leave late: 120 kW chargers in town'],
 plan=[('Day 1',['Leave at 5:00, charge between Sira and Hiriyur','Lunch and charge to 80% at Hosapete','Badami by evening, sunset at the lake']),('Day 2',['Caves at opening time, north fort','Banashankari for lunch, Mahakuta']),('Day 3',['Pattadakal and Aihole','Kudalasangama or the Ilkal weavers']),('Day 4',['Leave at 6:00, charge at Hosapete and near Hiriyur, home by evening'])],
 warn=['This is the thinnest road for charging in the guide. Badami has no fast charger that I could confirm. The nearest is a single 30 kW unit at Kaladagi, about 35 km away, and one of its guns was reported faulty. Leave Hosapete at 80% and book a room where you can plug in.','April and May pass 40°C. The rock gives the heat back until night.'])

T['kodaikanal'] = dict(name='Kodaikanal', tag='Hills', days=3, season='September to May',
 line='A star-shaped lake at 2,100 metres, pine forests and cliffs that end in cloud.',
 why='The Salem and Dindigul highway has a 120 kW charger every few kilometres, with two more right before the climb.',
 places=[
  ('namakkal','Namakkal Fort','Namakkal Fort',1,'A fort on one smooth white rock in the middle of the town.','A quick climb while the car charges below.'),
  ('dindigul','Dindigul Fort','Dindigul Fort',1.5,'A Madurai Nayak fort on a rock shaped like a pillow, with wide views.','Go before 10:00.'),
  ('silvercascade','Silver Cascade','Silver Cascade Falls',.5,'A tall roadside fall, 8 km before the town.','Traffic jams here: park properly.'),
  ('kodailake','Kodaikanal Lake','Kodaikanal Lake',2,'A lake made in 1863. Row, cycle around it, or just walk the 5 km shore.','Before 8:00 the mist is on the water and the shore is yours.'),
  ('coakers','Coaker\'s Walk','Coaker\'s Walk',1,'A kilometre of path along the edge of the plains.','7:00 to 19:00. Clouds usually close in after 14:30.'),
  ('pillarrocks','Pillar Rocks','Pillar Rocks, Kodaikanal',1,'Three granite pillars, about 120 metres high, playing hide and seek with the fog.','9:00 to 16:00. Morning.'),
  ('gunacave','Guna Cave','Guna Caves',1,'Deep chambers between the rocks, made famous by two films. You see them from behind a fence.','Close to Pillar Rocks and the pine forest.'),
  ('berijam','Berijam Lake','Berijam Lake',3,'A silent lake inside the forest. Only a few vehicles go in each day.','Needs a forest-department permit. About 9:00 to 15:00, and not on every weekday.'),
  ('poombarai','Poombarai','Poombarai',2,'Terraced fields of garlic and carrot, and an old Murugan temple.','The most beautiful drive from Kodaikanal, 18 km each way.')],
 stay=['Green Pastures by Hill Country, Kodaikanal: Zeon 60 kW, the only fast charger up in the hills','Kodai Resort, JC Residency, Great Trails by GRT and The Kodaikanal Club: slow chargers of 7 to 22 kW, ideal overnight'],
 plan=[('Day 1',['Leave at 5:00, breakfast and charge near Namakkal','Dindigul biryani for lunch','Charge at Dindigul, climb in daylight']),('Day 2',['Lake at dawn, Coaker\'s Walk, Pillar Rocks','Poombarai and Mannavanur in the afternoon']),('Day 3',['Coffee, cheese and chocolate, then roll down with regeneration','Charge at Salem, home by night'])],
 warn=['Every visiting car needs a free e-pass from epass.tnega.org. The High Court limits cars to 4,000 a day, 6,000 at weekends, and has asked for priority for electric cars. Get it before you leave.','The climb from Batlagundu gains 1,750 metres in 60 km and uses about 25% of the battery. Start it with 70%.','Single-use plastic bottles are banned in the hills.'])

T['thanjavur'] = dict(name='Thanjavur and Chettinad', tag='History', days=4, season='November to February',
 line='The great Chola temple, a dam older than most countries and mansions with ballrooms.',
 why='A long drive that stays easy: 120 kW chargers from Salem to Trichy, at Thanjavur, and at Karaikudi where it ends.',
 places=[
  ('namakkal','Namakkal Fort','Namakkal Fort',1,'A fort on one smooth white rock in the middle of the town.','A quick climb while the car charges below.'),
  ('srirangam','Ranganathaswamy Temple, Srirangam','Ranganathaswamy Temple, Srirangam',2.5,'A whole town inside seven walls and 21 gateways: the largest living temple in India.','The view from the roof terrace is worth the small ticket.'),
  ('rockfort','Rockfort, Tiruchirappalli','Tiruchirappalli Rock Fort',1.5,'More than 400 steps through the rock to a Ganesha above the city.','Sunset, with the lights of Srirangam coming on.'),
  ('kallanai','Kallanai (Grand Anicut)','Kallanai Dam',1,'A dam laid across the Kaveri by a Chola king about 1,900 years ago, and still working.','You can drive over it.'),
  ('bigtemple','Brihadisvara Temple','Brihadisvara Temple, Thanjavur',2.5,'Raja Raja Chola\'s temple of 1010, with a 63-metre tower and a capstone of some 80 tonnes.','6:00 to 12:30 and 16:00 to 20:30. The evening glow is unforgettable.'),
  ('tanjorepalace','Thanjavur Palace','Thanjavur Maratha Palace',2,'Chola bronzes, the painted durbar hall and the Saraswathi Mahal library.','The bronze gallery alone deserves an hour. Closed for lunch.'),
  ('darasuram','Airavatesvara Temple, Darasuram','Airavatesvara Temple',1.5,'The finest Chola carving, with a hall shaped like a stone chariot.','33 km from Thanjavur.'),
  ('gangaikonda','Gangaikonda Cholapuram','Gangaikonda Cholapuram',1.5,'Rajendra Chola\'s capital: a softer, curving sister of the Big Temple in the middle of green fields.','70 km from Thanjavur. Pair it with Darasuram.'),
  ('sittanavasal','Sittanavasal','Sittanavasal Cave',1.5,'A Jain cave with a painted lotus pond from the 9th century on its ceiling.','About 10:00 to 18:00.'),
  ('thirumayam','Thirumayam Fort','Thirumayam Fort',1.25,'A ring fort of 1687 with two rock-cut temples at its foot.','The sun is fierce on top, go late.'),
  ('kanadukathan','Chettinad mansions, Kanadukathan','Kanadukathan Palace',2.5,'Streets of merchant houses with Burma teak, Belgian glass and egg-white plaster.','Several open 9:00 to 17:00 for a small fee.')],
 stay=['Hotel NN Palace, Thanjavur: Zeon 120 kW on site','Hotel Grand Ashok, Thanjavur: Zeon 120 kW on site','Hotel Malar, Karaikudi: 120 kW on site','Visalam or Chidambara Vilas, for a night in a real mansion: ask about a 15 A socket'],
 plan=[('Day 1',['Leave at 5:00, charge near Namakkal','Srirangam by late afternoon, Rockfort at sunset','Night at Trichy or Thanjavur']),('Day 2',['Big Temple at 6:00, palace and bronzes','Darasuram and the bronze makers, Big Temple again after dark']),('Day 3',['Sittanavasal and Thirumayam','Chettinad lunch, mansions and tiles']),('Day 4',['Antique lane at Karaikudi, then home by Trichy with two charges'])],
 warn=['Between Thanjavur and Karaikudi, about 100 km, there is little on the road except Thirumayam. Leave Thanjavur at 70% or more.','Temples close from about 12:30 to 16:00.','Pongal, in the middle of January, is lovely in the villages and hard for rooms.'])

T['hyderabad'] = dict(name='Hyderabad', tag='Big city', days=4, season='November to February',
 line='One straight highway to Charminar, Golconda and the best biryani argument in India.',
 why='NH44 has become a true EV road: 120 to 480 kW chargers from Penukonda to the city, most of them used every day.',
 places=[
  ('lepakshi','Veerabhadra Temple, Lepakshi','Veerabhadra Temple, Lepakshi',2,'The hanging pillar and the painted ceilings, 15 km off the highway.','Good on the way home, when you know your times.'),
  ('gooty','Gooty Fort','Gooty Fort',2,'A shell-shaped ring of walls on bare hills above the highway.','A stiff climb without shade: early or not at all.'),
  ('kondareddy','Konda Reddy Buruju, Kurnool','Konda Reddy Fort',.75,'The last tower of Kurnool\'s fort, in the middle of the old town.','Halfway point: charge, eat, stretch.'),
  ('alampur','Navabrahma Temples, Alampur','Alampur Navabrahma Temples',1.5,'Nine red Chalukya temples from the 7th century, near the meeting of the Tungabhadra and the Krishna.','Close to Kurnool and the highway. Cousins of Pattadakal.'),
  ('pillalamarri','Pillalamarri','Pillalamarri',1,'A banyan about 700 years old that covers more than an acre, with a small museum.','At Mahabubnagar, a short detour. You see the tree from behind a fence.'),
  ('equality','Statue of Equality','Statue of Equality (Ramanuja)',2,'A 66-metre seated Ramanuja ringed by 108 temples.','South of the city, before the traffic. Check the closed day on its website.'),
  ('charminar','Charminar','Charminar',2,'Four minarets of 1591 and the bazaars around them.','Come after 20:00 for the lights, or at 7:00 for empty streets.'),
  ('chowmahalla','Chowmahalla Palace','Chowmahalla Palace',2,'The Nizams\' palace, with chandeliers, courtyards and a hall of old cars.','10:00 to 17:00, closed on Fridays.'),
  ('salarjung','Salar Jung Museum','Salar Jung Museum',2.5,'One man\'s giant collection: the veiled Rebecca, clocks and jade.','10:00 to 17:00, closed on Fridays. The musical clock draws a crowd every hour.'),
  ('golconda','Golconda Fort','Golconda',3,'Clap at the gate and be heard at the top. The Koh-i-Noor came through here.','9:00 to 17:00. The sound and light show starts at 18:30 from November to February.'),
  ('qutbshahi','Qutb Shahi Tombs','Qutb Shahi tombs',1.5,'Onion domes in a restored garden, a kilometre from Golconda.','About 9:30 to 16:30. Do it before the fort.')],
 stay=['City hotels: pick one near Hitec City, Banjara Hills or Shamshabad and ask for parking with a charger. The city has dozens of fast chargers, so it need not be on site','Kurnool, if you want to split the drive: several 120 to 360 kW chargers near the town'],
 plan=[('Day 1',['Leave at 5:00, breakfast at Bagepalli','Charge at Penukonda, lunch and Alampur at Kurnool','Reach the city by 18:00']),('Day 2',['Old city on foot: Charminar, Laad Bazaar, Chowmahalla','Salar Jung, then biryani']),('Day 3',['Qutb Shahi tombs and Golconda, with the evening show']),('Day 4',['Statue of Equality on the way out','Home with charges at Kurnool and Penukonda'])],
 warn=['It is 570 km. Split it with a night at Kurnool if you are alone at the wheel.','NH44 tempts you to drive at 110. At that speed the range drops by about a quarter and you gain nothing, because you charge once more.','From March to June it is above 40°C, and the air conditioning takes its share.'])

# ---- thirteen more, December 2026 ----
T['hogenakkal'] = dict(name='Hogenakkal', tag='Adventure', days=2, season='October to February, when the boats run',
 line='Round basket boats under the falls of the Cauvery, fried river fish, and a very old temple in Dharmapuri.',
 why='The easiest water weekend from Bengaluru: 190 km, most of it on NH 44, and enough battery to come back to Dharmapuri without looking for a socket.',
 places=[
  ('rayakottai','Rayakottai Fort','Rayakottai',2,'A bare rock hill with a fort on top. The British took it from Tipu Sultan\'s army in 1791.','About 45 minutes up on steps and rock. Go early, there is no shade.'),
  ('kottaikovil','Mallikarjunar Temple, Dharmapuri','Mallikarjunar Temple, Dharmapuri',1,'The old fort temple from around the ninth century. Carved elephants hold up the shrine, and one stone pillar hangs about 2 cm off the floor.','Reported hours 6:00 to 11:00 and 16:00 to 20:30. Pass a thin cloth under the pillar.'),
  ('theerthamalai','Theerthamalai','Theerthamalai',2.5,'A temple hill where five springs run out of the rock face.','An hour east of the highway. Only if you start early.'),
  ('hogenakkal','Hogenakkal Falls','Hogenakkal Falls',4,'The Cauvery breaks into many falls inside a rock gorge, and round coracles take you right up to the spray.','No boats when the river is high: they stopped for 24 days until 10 September 2026. Ask before you leave home.'),
  ('mettur','Mettur Dam','Mettur Dam',2,'The dam from 1934 that holds the water of Hogenakkal, with a park and fish stalls below it.','A detour to the south. Worth it only if you have the whole second day.')],
 stay=['Dharmapuri hotels on the highway: 60 kW at Annai Ananda Bhavan nearby, the most practical night','Hotel Tamilnadu, Hogenakkal (TTDC): five minutes from the falls, ask for a 15 A socket','Lodges in Hogenakkal village are simple. Look at the room first'],
 plan=[('Day 1',['Leave at 6:00, breakfast on the highway near Krishnagiri','Kottai temple in Dharmapuri before it closes at 11:00, charge to 80%','Hogenakkal by lunch, coracle in the afternoon']),('Day 2',['Hanging bridge and a bath in the falls before the crowd','Rayakottai or Krishnagiri dam on the way home'])],
 warn=['There is no fast charger at Hogenakkal. Leave Dharmapuri with 80%: the round trip is about 95 km.','Agree the boat price before you sit down. Visitors report ₹750 to ₹1,500 for a boat, and always wear the life jacket.','The last 15 km go down through elephant forest. Be out before dark.'])

T['yercaud'] = dict(name='Yercaud', tag='Hills', days=2, season='October to June',
 line='Twenty hairpin bends from Salem to a small lake, coffee estates and cliffs that look down on the city lights.',
 why='The nearest cool hill in Tamil Nadu, and it has two chargers of its own, so you can climb without counting every percent.',
 places=[
  ('sankagiri','Sankagiri Fort','Sankagiri Fort',2,'Ten gates up a steep hill. Tipu Sultan kept a treasury here, and Dheeran Chinnamalai was hanged here in 1805.','An hour each way on foot. It is 35 km past Salem, so keep it for a long weekend.'),
  ('mettur','Mettur Dam','Mettur Dam',2,'One of the largest dams of its time when it opened in 1934, with a park and fried fish outside.','West of the highway. A good way home from Yercaud.'),
  ('yercaudlake','Yercaud Lake','Yercaud',1.5,'The lake in the middle of town, with boats, a deer park and the flower-filled Anna Park next door.','Boats 8:30 to 17:30. Quiet only before 10:00.'),
  ('ladyseat','Lady\'s Seat','Yercaud Ladys Seat',1,'A rock ledge over the hairpins and the plains. After dark, Salem becomes a carpet of lights.','Come for sunset and stay 30 minutes more. Reported hours 7:00 to 19:00.'),
  ('pagodapoint','Pagoda Point','Yercaud Pagoda Point',1,'Stone pyramids built by the hill people, a small Rama temple, and a long view east.','4.5 km from the lake. Best at sunrise.'),
  ('kiliyur','Kiliyur Falls','Kiliyur Falls',1.5,'A 90-metre fall where the lake spills into the valley.','Runs only after rain, from about June to December. The path down is steep.'),
  ('shevaroyan','Shevaroyan Temple','Servarayan Hills',1.5,'A cave shrine on the flat top of the hill, the highest point at about 1,620 metres.','8:30 to 17:00. The big festival is in May.')],
 stay=['GRT Nature Trails Sky Rocca, Yercaud: Zeon AC and 24 kW DC on site','Hotels around the lake, 2 km from the 49 kW charger at HR Legacy','Grand Estancia, Salem: 150 kW on site, if you want to climb fresh in the morning'],
 plan=[('Day 1',['Leave at 6:00, charge at Salem over lunch','Climb in the early afternoon: boat, Anna Park','Lady\'s Seat at sunset']),('Day 2',['Pagoda Point at sunrise, Shevaroyan temple','Estate coffee, then down the hill','Mango or silk shopping in Salem, home by night'])],
 warn=['The climb of about 1,200 metres takes roughly 14% battery. Leave Salem with 80%.','The two chargers on the hill are slow, 24 and 49 kW. Use them while you sleep or eat, and keep 30% to go down to Salem.','May brings the flower show and long queues on the hairpins.'])

T['kollihills'] = dict(name='Kolli Hills', tag='Adventure', days=2, season='October to February',
 line='Seventy numbered hairpin bends, a waterfall at the bottom of a thousand steps, and pepper growing on every tree.',
 why='The best driving road in this list, and hardly anybody from Bengaluru goes. A car with instant torque enjoys it more than any other.',
 places=[
  ('sankagiri','Sankagiri Fort','Sankagiri Fort',2,'A hill fort with ten gates between Salem and Erode.','Off to the west. Good for a third day.'),
  ('tiruchengode','Tiruchengode Hill Temple','Ardhanareeswarar temple, Tiruchengode',2,'Shiva and Parvati as one body, half man and half woman, in a temple on a red rock hill.','You can drive up, or climb about 1,200 steps.'),
  ('namakkal','Namakkal Fort','Namakkal Fort',1,'A round fort on one huge rock, with a cave temple cut into its side.','The 5.5-metre Anjaneyar statue looks straight at it from across the road.'),
  ('kollibends','The seventy bends','Kolli Hills',1,'Seventy numbered hairpins from Karavalli to the top. Around bend 40 the plains open up under you.','Stop only in the wide pockets. The one going up has the right of way.'),
  ('agayagangai','Agaya Gangai Falls','Agaya Gangai',3,'The "Ganga of the sky": the Aiyaru river falls about 90 metres into a closed valley.','Around 1,000 steps down and the same up. Reported last entry is 15:00.'),
  ('arapaleeswarar','Arapaleeswarar Temple','Kolli Arapaleeswarar Temple',1,'The old Shiva temple at the top of the falls steps, and the heart of the hill\'s August festival.','Fish in the stream here are fed, not caught.'),
  ('masila','Masila Aruvi','Kolli Masila Aruvi',1,'A small, easy waterfall with railings, for people who skip the thousand steps.','Near the Masi Periyasamy hill.')],
 stay=['Home stays and small resorts around Semmedu and the falls road: ask for a 15 A socket and pay for the units','Namakkal hotels: 60 to 120 kW nearby, if you want to climb only for the day'],
 plan=[('Day 1',['Leave at 5:30, charge at Salem or near Rasipuram','Seventy bends before 15:00, Masila falls','Temple in the evening, sleep on top']),('Day 2',['Agaya Gangai steps at opening time','Honey, pepper and fruit at Semmedu','Down to Namakkal, charge, home'])],
 warn=['There is no fast charger on the hill. Leave the highway with 80%, and keep 35% to come down to Namakkal, where there are six.','The climb is about 1,000 metres in 23 km of hairpins. Give it 12% battery and an hour.','No driving on the bends after dark or in fog. Phone signal comes and goes on top.'])

T['sakleshpur'] = dict(name='Sakleshpur', tag='Hills', days=2, season='October to March; June to September for the green',
 line='A star-shaped fort, coffee estates, a temple on a windy ridge and two great Hoysala temples on the way.',
 why='The closest part of the Western Ghats. You can drive from Bengaluru, sleep on a plantation and be back with one good charge at Hassan.',
 places=[
  ('shravanabelagola','Shravanabelagola','Gommateshwara statue',2,'The 17.4-metre Bahubali, cut from one rock about a thousand years ago, at the top of some 650 steps.','Barefoot, so be there by 8:00 before the rock heats up.'),
  ('shettihalli','Shettihalli church','Shettihalli Rosary Church',1,'A French church of the 1860s that goes under the Gorur reservoir every monsoon.','Half under water from about August to October, dry in summer.'),
  ('doddagaddavalli','Lakshmi Devi Temple, Doddagaddavalli','Lakshmi Devi Temple, Doddagaddavalli',.75,'An early Hoysala temple from 1113 beside a village lake, with four shrines and nobody else there.','Between Hassan and Belur. The caretaker opens it in daytime.'),
  ('belur','Chennakeshava Temple, Belur','Chennakeshava Temple, Belur',1.5,'A UNESCO site that took 103 years to build. Look for the dancer with the mirror.','Take a licensed guide, it changes the visit.'),
  ('halebidu','Hoysaleswara Temple, Halebidu','Hoysaleswara Temple',1.5,'Seven long bands of elephants, lions, horsemen and stories around the whole wall.','Afternoon light is best on the west side.'),
  ('manjarabad','Manjarabad Fort','Manjarabad Fort',1.25,'Tipu Sultan\'s eight-pointed star fort from 1792, with the ghats all around.','A short climb of about 250 steps. The star shows only from the air or on the ceiling carving at the gate.'),
  ('abbegundi','Abbe Gundi Falls','Sakleshpur Abbe Gundi',1.5,'A low, wide fall inside coffee land, where you can sit in the water.','About 20 km north of town, and the last stretch is a rough estate road.'),
  ('bettabyra','Betta Byraveshwara Temple','Sakleshpur Betta Byraveshwara',2,'A 600-year-old stone temple alone on a grass ridge. The locals call it Pandavara Gudda.','35 km from town. Go for sunrise or late evening and take a jacket.')],
 stay=['Hotel Samrat Grand, Sakleshpur: Zeon on site, and Srinivasa Residency has 30 kW','Coffee-estate home stays: ask for a 15 A socket, and how rough the last kilometre is','Hotel Shiv Surya, between Hassan and Sakleshpur: 240 kW beside your lunch'],
 plan=[('Day 1',['Leave at 6:00, breakfast at Yediyur','Shravanabelagola or Belur, fast charge before Sakleshpur','Manjarabad fort in the evening light, sleep on an estate']),('Day 2',['Betta Byraveshwara at sunrise','Abbe Gundi falls and a plantation walk','Halebidu on the way home'])],
 warn=['In town the chargers are only 24 to 30 kW. Fill up at the 240 kW one 18 km before.','Estate roads are steep and broken. In the rain ask your host for a jeep.','From June to September the ghat gets heavy rain and leeches, and the road beyond Sakleshpur can close after landslides.'])

T['kabini'] = dict(name='Kabini', tag='Adventure', days=2, season='October to May; March to May for elephants',
 line='Elephants on the backwater, the famous forest of the black panther, and Mysuru on the way.',
 why='A real safari 220 km from home on an easy road, with many fast chargers in Mysuru before the forest.',
 places=[
  ('srirangapatna','Ranganathaswamy Temple','Ranganathaswamy Temple, Srirangapatna',1.5,'A thousand-year-old island temple beside Tipu Sultan\'s fort walls.','Closed 13:30 to 16:00.'),
  ('ranganathittu','Ranganathittu Bird Sanctuary','Ranganathittu Bird Sanctuary',1.5,'Row boats among pelicans, storks and sleeping crocodiles.','Best from December to June, before 10:00.'),
  ('palace','Mysore Palace','Mysore Palace',2,'The Wadiyars\' palace, lit by almost 100,000 bulbs on Sunday evenings.','10:00 to 17:30. Shoes stay outside.'),
  ('chamundi','Chamundi Hills','Chamundeshwari Temple',1.5,'The goddess of Mysuru, a giant Nandi and the whole city below.','Go before 8:00.'),
  ('nanjangud','Srikanteshwara Temple, Nanjangud','Srikanteshwara Temple, Nanjangud',1,'A huge Shiva temple on the bank of the Kabini itself.','A small loop south of Mysuru.'),
  ('kabinisafari','Kabini safari','Kabini safari gate',4,'The south side of Nagarahole. In summer hundreds of elephants gather on the dry lake bed, and this is where the black panther is photographed.','Seats are limited. Book the forest department or your lodge weeks ahead.'),
  ('kabinidam','Kabini Dam and backwater','Kabini River',1.5,'The dam of 1974 that made the lake. Fishermen, coracles and long sunsets.','Stay on public banks. The forest side is closed.')],
 stay=['Kabini River Lodge (Jungle Lodges, government): room, meals and safaris in one price','Private lodges around Karapura: ask each one about a car charger or a 15 A socket','Hotels in Mysuru: 120 kW at Continental Inn and Mall of Mysore, for a day trip to the forest'],
 plan=[('Day 1',['Leave at 6:30, Maddur vada for breakfast','Charge at Mysuru to 80%, lunch at the lodge','Afternoon safari']),('Day 2',['Morning safari','Backwater walk and breakfast','Srirangapatna or the palace on the way home'])],
 warn=['No fast charger was found around Kabini. Leave Mysuru with 80%; the last one is 30 kW at Poojari\'s, 46 km before the end.','Safaris were stopped in November 2025 after tiger attacks and opened fully again in June 2026, with fewer vehicles. Confirm your slot before you pay for a room.','Safari prices differ a lot between websites, from about ₹1,500 to ₹2,300 a seat. Trust only the forest department\'s page or your lodge.','Forest roads towards Kerala close at night. Never stop or get out inside the forest.'])

T['brhills'] = dict(name='BR Hills', tag='Hills', days=2, season='October to May',
 line='A white temple on a cliff, a forest that joins two mountain ranges, and the honey and coffee of the Soliga people.',
 why='Only 175 km and three hours, past waterfalls and sand-buried temples, and still one of the quietest hills in Karnataka.',
 places=[
  ('shivanasamudra','Shivanasamudra Falls','Shivanasamudra Falls',2.5,'The Cauvery splits in two and drops 90 metres, at Gaganachukki and Barachukki.','Fullest from July to October.'),
  ('talakadu','Talakadu','Talakadu',2,'Temples that the river sand keeps burying, and a wide beach on the Cauvery.','Hot sand after 11:00. Take slippers.'),
  ('somanathapura','Somanathapura','Chennakeshava Temple, Somanathapura',1.5,'The most complete Hoysala temple, a UNESCO site since 2023.','8:30 to 17:30. Quiet on weekdays.'),
  ('gaurishvara','Gaurishvara Temple, Yelandur','Gaurishvara Temple, Yelandur',.75,'A small temple with chains cut from single stones hanging at its gate.','Right in Yelandur town. Ten minutes are enough, twenty are better.'),
  ('brtemple','Biligiri Ranganatha Temple','Biligiriranga Hills',1.5,'The "white rock" temple at the edge of a high cliff, open again since 2021 after four years of repair.','Closed about 14:00 to 16:00. The Soligas offer the god a huge pair of leather sandals.'),
  ('kgudi','K Gudi safari','BRT K Gudi',3,'Tiger reserve forest with gaur, elephants and wild dogs. Jungle Lodges runs the camp and the safari.','Morning around 6:00 to 8:00 and afternoon from about 15:30. Book ahead.'),
  ('doddasampige','Dodda Sampige','BRT Dodda Sampige',2,'A giant champak tree, hundreds of years old, that the Soligas worship as a god.','Only by jeep and with forest permission. Ask at your stay.'),
  ('mmhills','Male Mahadeshwara Hills','Male Mahadeshwara Hills',3,'The big pilgrim temple in the next range, where people walk the last hills barefoot.','About 140 km there and back. Make it a third day.')],
 stay=['K Gudi Wilderness Camp (Jungle Lodges): inside the forest, with the safari','Home stays and small resorts on the temple road: ask for a 15 A socket','Kollegal hotels, close to the 60 kW charger at Shepra Farms, 29 km before the end'],
 plan=[('Day 1',['Leave at 6:00 on the Kanakapura road, charge at Harohalli or Malavalli','Barachukki falls and the stone chains of Yelandur','Temple before 14:00 or after 16:00, sleep in the hills']),('Day 2',['Morning safari at K Gudi','Honey and coffee from the Soliga shop','Talakadu on the way home'])],
 warn=['No fast charger was found on the hill. Top up to 80% near Kollegal.','The forest gates are closed to vehicles from 18:00 to 6:00.','Elephants use the ghat road. Keep the windows up and never honk at them.'])

T['jog'] = dict(name='Jog Falls with Ikkeri and Keladi', tag='Long drive', days=3, season='August to November for the water',
 line='The Sharavathi drops 253 metres in four streams, near the lost capitals of the Keladi kings.',
 why='A 120 kW charger at Sagara, 30 km from the falls, turned this from a worry into an easy long weekend.',
 places=[
  ('amruthapura','Amruteshvara Temple','Amrutesvara Temple, Amruthapura',1,'A Hoysala temple from 1196 with carved panels of the epics, and almost nobody there.','A few kilometres off the road near Tarikere.'),
  ('bhadradam','Bhadra Dam, Lakkavalli','Bhadra Dam',1.5,'A long lake against the Bhadra tiger reserve.','River terns nest on the islands from January to May.'),
  ('tyavarekoppa','Tyavarekoppa Safari','Tyavarekoppa Lion and Tiger Safari',2,'Lions, tigers and deer from a caged bus.','On your road, 10 km after Shivamogga. Closed on Tuesdays.'),
  ('sakrebailu','Sakrebailu Elephant Camp','Sakrebailu Elephant Camp',1.5,'Elephants bathing in the Tunga backwater.','Only about 8:30 to 11:00.'),
  ('keladi','Keladi','Keladi',1.25,'The first capital of the Nayakas: a stone-and-wood temple, and a museum of palm leaves and swords.','6 km north of Sagara. The museum is reported closed on Sundays.'),
  ('ikkeri','Ikkeri Aghoreshwara Temple','Ikkeri',1,'A big granite temple with a Nandi pavilion like a small fort, all that is left of a capital city.','6 km south of Sagara. Three kings are carved into the floor, lying down before the god.'),
  ('honnemaradu','Honnemaradu','Honnemaradu',3,'A quiet arm of the Linganamakki lake where you can kayak and sleep on an island.','Book the adventure centre before you go. They do not take drop-ins easily.'),
  ('linganamakki','Linganamakki Dam','Linganamakki Dam',1,'The 2.4 km long dam that decides how much water you see at Jog.','Reported open 6:00 to 17:00. Photos may not be allowed.'),
  ('sigandur','Sigandur and the new bridge','Sigandur Bridge',2,'The lake temple of Chowdeshwari. Until 2025 you took a ferry, now a cable-stayed bridge of over 2 km crosses the backwater.','The bridge opened on 14 July 2025. Stop at the ends, not on it.'),
  ('jog','Jog Falls','Jog Falls',2.5,'Raja, Rani, Rover and Rocket: four streams side by side, 253 metres straight down.','7:30 to 21:30, about ₹20, and a visit is limited to two hours.')],
 stay=['Hotel Mayura Gerusoppa (KSTDC): on the rim, book early for August to October','Sharavathi Adventure Camp (Jungle Lodges), Talakalale: on the water, near Jog','Harsha The Fern, Shivamogga: 120 kW on site, for a slower first day'],
 plan=[('Day 1',['Leave at 5:30, breakfast at Kyathsandra','Amruthapura, lunch and a charge at Shivamogga','Charge at Sagara, reach Jog for the evening']),('Day 2',['Jog in the morning mist','Sigandur bridge, Honnemaradu or the dam','Ikkeri at sunset']),('Day 3',['Keladi and the weavers of Heggodu','Sakrebailu elephants if you leave by 7:00','Home by night'])],
 warn=['From January to June the falls can be thin threads. The dam upstream decides.','The path to the bottom was reported closed. Do not count on it.','Sagara is the only 120 kW charger in this corner. The backups are a 30 kW one at Siddapur, close to Jog, and five stations in Shivamogga.'])

T['dandeli'] = dict(name='Dandeli', tag='Adventure', days=3, season='October to May for rafting',
 line='White water on the Kali, hornbills over the river, and a giant black rock deep in the forest.',
 why='NH 48 to Dharwad is the best charging road in Karnataka, and the forest starts an hour after it.',
 places=[
  ('chitradurga','Chitradurga Fort','Chitradurga Fort',2.5,'Seven rings of walls between giant boulders, and the hole where Obavva stood with her pestle.','Reach by 8:00.'),
  ('chandramouleshwara','Chandramouleshwara Temple, Hubballi','Chandramouleshwara Temple, Hubli',.75,'A 900-year-old Chalukya temple hidden between houses at Unkal.','Ten minutes off the bypass.'),
  ('dandeli','Dandeli and the Kali river','Dandeli',4,'Rafting through nine rapids, or a slow coracle if the water is not for you.','Rafting depends on water from the Supa dam. Morning runs are surest.'),
  ('supa','Supa Dam','Supa Dam',1,'A 101-metre dam in the jungle at Ganeshgudi, where the rafts start.','You see it from the road. The dam itself is closed.'),
  ('syntheri','Syntheri Rock','Kali Tiger Reserve',2.5,'One block of rock about 90 metres high with the Kaneri river at its foot and wild bees on its face.','10:00 to 17:30. Over 200 steps, and no swimming: the river has taken people.'),
  ('kalireserve','Kali Tiger Reserve safari','Dandeli Wildlife Sanctuary',3,'Black panthers live here, but hornbills and giant squirrels are what you will really see.','Jeeps from Kulgi, about 6:00 to 9:00 and 15:00 to 18:00.'),
  ('ulavi','Ulavi','Ulavi',1.5,'The resting place of Channabasavanna, in the middle of the forest, 47 km from Dandeli.','Fill the battery before. There is nothing on the way.'),
  ('magod','Magod Falls','Magod Falls',1.5,'The Bedti river falls about 180 metres in two steps.','Near Yellapur. Works as a loop on the way home.')],
 stay=['Kali Adventure Camp (Jungle Lodges): on the river, with rafting and safari','River resorts along the Kali: most have only 15 A sockets, so ask first','Tekfarm Retreat, on the bypass at Dharwad: 160 kW on site, for the night before'],
 plan=[('Day 1',['Leave at 5:00, breakfast at Kyathsandra','Charge at Davanagere with benne dosa, and again at Hubballi','Dandeli before dark']),('Day 2',['Rafting in the morning','Syntheri rock after lunch','Coracle and hornbills at sunset']),('Day 3',['Jeep safari at 6:00','Home on NH 48, Dharwad pedha for the family'])],
 warn=['There is no fast charger in Dandeli. Charge to 80% on the Hubballi bypass, 75 km before; the nearest one after that is 60 kW at Ramnagar.','Rafting stops in the monsoon and when the dam holds the water back. Pay only a licensed operator.','Kavala caves and Sykes Point need permission and were reported closed. Ask in Dandeli before you drive there.'])

T['thekkady'] = dict(name='Thekkady and Periyar', tag='Long drive', days=4, season='October to March',
 line='A boat among drowned trees and drinking elephants, cardamom hills, and grape vines at the foot of the ghat.',
 why='Good chargers almost to the last climb, and a cool spice town at the end that you can enjoy on foot.',
 places=[
  ('sankagiri','Sankagiri Fort','Sankagiri Fort',2,'A hill fort with ten gates near Salem.','Only if you split the drive over two days.'),
  ('namakkal','Namakkal Fort','Namakkal Fort',1,'A round fort on one huge rock, a kilometre off the highway.','Good leg stretch while the car charges.'),
  ('dindigul','Dindigul Fort','Dindigul Fort',1.5,'A bare rock with a fort on it, used by Hyder Ali and then the British.','Eat biryani after the climb, not before.'),
  ('vaigaidam','Vaigai Dam','Vaigai Dam',1,'A long dam and garden near Andipatti that waters Madurai.','Gardens on both sides, joined by a small bridge.'),
  ('suruli','Suruli Falls','Suruli Falls',1.5,'A two-step fall that the old Tamil poem Silappathikaram already praised.','10 km from Cumbum. Closed when elephants or floods come.'),
  ('periyar','Periyar lake boat','Periyar National Park',3,'A 1895 dam drowned a forest and made this lake. Elephants, gaur and otters come down to drink.','Boats at about 7:30, 9:30, 11:15, 13:45 and 15:30. Book the first or the last online.'),
  ('chellarkovil','Chellarkovil view','Kumily Chellarkovil',1,'A cliff edge between two states: Kerala\'s hills behind you, Tamil Nadu\'s green chessboard below.','Best before 9:00 or after 16:00.'),
  ('ramakkalmedu','Ramakkalmedu','Ramakkalmedu',2,'One of the windiest hills in India, with windmills and the giant statue of Kuravan and Kurathi.','45 km from Kumily. Hold on to your cap.'),
  ('idukkidam','Idukki Dam','Idukki Dam',2,'An arch dam of 168 metres between two hills, Kuravan and Kurathi again.','Visitors are let in only on some days. See it from Hill View Park otherwise.')],
 stay=['Spice Grove, Thekkady: 60 kW on site, the useful one','Amritara Shalimar: AC charging, up in a spice garden','Dindigul or Theni for the first night, if 513 km is too long'],
 plan=[('Day 1',['Leave at 5:00, charge near Salem and at Dindigul with biryani','Grapes at Cumbum before sunset','Up the ghat to Kumily']),('Day 2',['First boat at 7:30','Spice garden walk','Kathakali and kalari in the evening']),('Day 3',['Ramakkalmedu and Chellarkovil','Tea factory, then a slow evening']),('Day 4',['Down early, Vaigai dam','Home'])],
 warn=['The boats are popular and few. Without an online ticket, be in the queue by 6:30.','The climb from Cumbum to Kumily is short, about 500 metres up, and takes roughly 6% battery.','The hill towns of Kerala look close on the map. Count 25 km an hour up here.'])

T['valparai'] = dict(name='Valparai', tag='Hills', days=4, season='September to May',
 line='Forty hairpin bends above Aliyar lake into tea, mist and lion-tailed macaques.',
 why='Greener and quieter than Ooty or Munnar, with 60 to 120 kW chargers in Pollachi at the foot of the hills.',
 places=[
  ('sankagiri','Sankagiri Fort','Sankagiri Fort',2,'A hill fort with ten gates beside your road.','An early climb while the car charges near Salem.'),
  ('masani','Masani Amman Temple, Anaimalai','Anaimalai Masani Amman',1,'A 15-foot goddess lying down. People grind chillies on a stone here to ask for justice.','6:00 to 12:00 and 16:00 to 20:00. Very full on new-moon days.'),
  ('topslip','Topslip','Anaimalai Tiger Reserve',4,'The teak forest where logs once slid down the hill. Elephant camp and safari buses of the forest department.','Safaris run mostly on weekends. The gate at Sethumadai closes around 16:00.'),
  ('aliyar','Aliyar Dam','Aliyar Reservoir',1,'A blue lake against a wall of mountains, with a park and boats.','8:00 to 18:00. Your last flat road before the bends.'),
  ('monkeyfalls','Monkey Falls','Valparai Monkey Falls',1,'A natural shower right beside the ghat road.','9:00 to 17:00, about ₹50. Close the windows, the name is honest.'),
  ('loamsview','Loam\'s View Point','Valparai Loams View',.5,'Bend nine of forty, with the whole of Aliyar lake below.','Nilgiri tahr often graze on the rocks above.'),
  ('valparaitea','Valparai tea country','Valparai',2,'Rounded green hills with patches of rainforest, 1,000 metres up.','Walk only with somebody from the estate. Leopards and elephants use the same paths.'),
  ('sholayar','Upper Sholayar Dam','Sholayar Dam',1,'Said to be one of the deepest dams in Asia, on the road to Kerala.','20 km from town, best in the evening light.'),
  ('athirappilly','Athirappilly Falls','Athirappilly Falls',3,'The broad fall of the Chalakudy river, 80 km further through the forest.','The forest road takes in no new cars in late afternoon. Start before noon.')],
 stay=['Tea-estate bungalows: Briar and Star, among others. Book early and ask about a 15 A socket','Hotels in Valparai town: simple and central','Pollachi: 60 and 120 kW in town, for a night before the climb'],
 plan=[('Day 1',['Leave at 5:30, charge near Salem and at Coimbatore','Pollachi before dark, charge to 80%']),('Day 2',['Aliyar lake at opening time, then forty bends','Macaques at Puthuthottam','Estate bungalow and tea']),('Day 3',['Balaji temple and Nallamudi view','Sholayar dam at sunset']),('Day 4',['Down before 8:00 and home, with lunch at Coimbatore'])],
 warn=['An e-pass is a must for every car since 1 November 2025. It is free, at epass.tnega.org.','There is no fast charger in Valparai. Leave Pollachi with 80%, 65 km before; coming down gives much of it back.','The Aliyar check post stops cars after about 18:00.','Drive slowly near Puthuthottam. The rare macaques cross the road there, and cars kill them. Never feed them.'])

T['vijayapura'] = dict(name='Vijayapura', tag='History', days=4, season='November to February',
 line='A dome that gives your whisper back again and again, and a whole sultan\'s city that hardly anyone visits.',
 why='Six fast chargers inside the city itself, and Hampi, Kudalasangama and the great dams lie on the way.',
 places=[
  ('chitradurga','Chitradurga Fort','Chitradurga Fort',2.5,'Seven rings of walls between giant boulders.','Reach by 8:00.'),
  ('tbdam','Tungabhadra Dam','Tungabhadra Dam',1,'A lake you cannot see across, with a garden and evening fountains.','At Hosapete, a few minutes off the road.'),
  ('virupaksha','Virupaksha Temple, Hampi','Virupaksha Temple, Hampi',1.5,'The living temple in the middle of the ruined city.','Hampi needs its own trip. This is a taste.'),
  ('kudalasangama','Kudalasangama','Kudalasangama',1.5,'Where the Krishna and Malaprabha meet, and where Basavanna found his god.','You walk down a shaft to a shrine under the river level.'),
  ('almatti','Almatti Dam','Almatti Dam',1.5,'The great dam on the Krishna, with rock, Mughal and Krishna gardens along it.','Come in the evening for the gardens.'),
  ('basavanabagewadi','Basavana Bagewadi','Basavana Bagevadi',1,'The town where Basavanna was born in the twelfth century, with his family house as a memorial.','A short way off the highway.'),
  ('golgumbaz','Gol Gumbaz','Gol Gumbaz',2,'A dome of 38 metres inside with no pillar under it, finished in 1656. A whisper crosses the gallery and comes back again and again.','Be first in the morning, before the school groups shout. Listings differ on 6:00 or 10:00, so ask your hotel.'),
  ('jamiabijapur','Jamia Masjid','Jamia Masjid, Bijapur',1,'A calm mosque from the 1570s with a floor marked for over two thousand people and a golden prayer niche.','Cover your head and legs. Ask to see the niche.'),
  ('gaganmahal','Gagan Mahal and Barakaman','Gagan Mahal',1.5,'A ruined palace with one huge arch, and nearby the twelve unfinished arches of a sultan who was too ambitious.','Barakaman is loveliest at sunset.'),
  ('malikmaidan','Malik-e-Maidan','Malik-E-Maidan',.75,'A 55-tonne bell-metal cannon with a lion eating an elephant on its mouth. It stays cool in the sun.','Climb the round tower Upli Buruj next to it.'),
  ('ibrahimrauza','Ibrahim Rauza','Ibrahim Rauza',1.25,'The tomb that is said to have inspired the Taj Mahal\'s minarets, with whole windows cut as writing.','Last hour of light. Bring a zoom for the stone chains.')],
 stay=['The Fern Residency or Kyriad, Vijayapura: ask for charging, there are six stations in town','KSTDC Mayura Adil Shahi: old, central and green','Hosapete for the first night: Hampi next door, and many chargers'],
 plan=[('Day 1',['Leave at 5:00, Chitradurga at 8:00','Lunch and a charge at Hosapete, Tungabhadra dam','Sleep at Hosapete']),('Day 2',['Kudalasangama and Almatti','Vijayapura by evening, Barakaman at sunset']),('Day 3',['Gol Gumbaz early','Jamia Masjid, Gagan Mahal, the cannon','Ibrahim Rauza in the last light']),('Day 4',['Straight home, 532 km with three charges'])],
 warn=['Between the 60 kW charger after Kushtagi and the next one near Vijayapura there are 77 km with nothing. Leave the Hosapete side with 80%.','From March to June it is 40 °C and more, and stone floors burn. Carry socks.','Museums and monuments of the archaeological department often close one day a week. The Gol Gumbaz museum is usually shut on Fridays.'])

T['tharangambadi'] = dict(name='Tharangambadi with Chidambaram', tag='Coast', days=4, season='December to March',
 line='A Danish fort on a Tamil beach, the dancing Shiva at Chidambaram, and the drowned city of Poompuhar.',
 why='A coast without crowds. The temples of Tiruvannamalai and Gingee lie on the way, and there is a 120 kW charger 9 km before the sea.',
 places=[
  ('arunachala','Arunachaleswarar Temple','Arunachalesvara Temple',2,'One of the largest temples in India, under the holy hill of Arunachala.','Closed 12:30 to 15:30. Avoid full-moon nights unless you want to walk.'),
  ('gingee','Gingee Fort','Gingee Fort',3,'Three hills joined by one wall. The British called it the Troy of the East.','Climb Rajagiri before 9:00.'),
  ('gangaikonda','Gangaikonda Cholapuram','Gangaikonda Cholapuram',1.5,'The capital Rajendra Chola built after his army reached the Ganga. The temple is a softer sister of Thanjavur\'s.','West of Chidambaram. Late afternoon is best.'),
  ('chidambaram','Nataraja Temple, Chidambaram','Nataraja Temple, Chidambaram',2,'Shiva as the dancer, under a roof of gold, and next to him the empty space that is also a god.','About 6:00 to 12:00 and 17:00 to 22:00.'),
  ('vaitheeswaran','Vaitheeswaran Koil','Vaitheeswaran Koil',1,'The temple of the healing god, and a street full of palm-leaf readers.','The leaf readers will find you. A polite no is enough.'),
  ('poompuhar','Poompuhar','Poompuhar',1.5,'A harbour of the early Cholas that the sea took. A seven-storey gallery tells the story of Kannagi.','The complex has been under repair. Enjoy the beach if the gallery is shut.'),
  ('thirukkadaiyur','Thirukkadaiyur','Thirukkadaiyur',1,'The temple where couples marry again at 60 and 80.','Go around 9:00 and you will see five weddings at once.'),
  ('dansborg','Fort Dansborg','Fort Dansborg',1.5,'The Danes built this fort in 1620 to trade in pepper. It is a small museum now, with the sea at its feet.','10:00 to 17:00, closed on Fridays. The beach outside is best at sunrise.'),
  ('newjerusalem','King\'s Street and its churches','New Jerusalem Church',1,'Zion Church of 1701, New Jerusalem Church of 1718 and white houses on one straight street from the town gate to the sea.','The first Tamil New Testament was printed in this town in 1715.'),
  ('nagore','Nagore Dargah','Nagore Dargah',1,'Five minarets by the sea, visited by Muslims and Hindus together.','Cover your head. 30 km further south.'),
  ('velankanni','Velankanni Basilica','Basilica of Our Lady of Good Health',1.5,'The white church of Our Lady of Good Health, where pilgrims of every faith come.','Avoid 29 August to 8 September unless you come for the feast.')],
 stay=['Bungalow on the Beach, Tharangambadi: an old colonial house, now a heritage hotel. Ask about a 15 A socket','Hotel Mookambigai Residency, 9 km before: 120 kW on site','Navagiraga Resort, 27 km before: 60 kW on site'],
 plan=[('Day 1',['Leave at 5:30, charge at Krishnagiri','Tiruvannamalai temple, charge and sleep there or at Gingee']),('Day 2',['Rajagiri at sunrise','Chidambaram in the evening, when the lamps are lit','On to the sea']),('Day 3',['Sunrise at the fort, then King\'s Street','Thirukkadaiyur, Poompuhar']),('Day 4',['Pichavaram mangroves at 8:00','Home'])],
 warn=['October and November bring the north-east monsoon and sometimes a cyclone. Check the forecast.','South of Tharangambadi only 24 kW chargers were found, at Karaikal and Velankanni. Fill up before you go there.','Swim nowhere on this coast. The current is strong and there are no guards.'])

T['kudremukh'] = dict(name='Kudremukh and Kalasa', tag='Hills', days=3, season='October to December',
 line='Rolling grass hills like green waves, the horse-face mountain, and the golden goddess who feeds everybody at Horanadu.',
 why='Six fast chargers around Hassan and Belur, then the emptiest and greenest road in Karnataka.',
 places=[
  ('shravanabelagola','Shravanabelagola','Gommateshwara statue',2,'The 17.4-metre Bahubali, cut from one rock.','Barefoot, so be there by 8:00.'),
  ('halebidu','Hoysaleswara Temple, Halebidu','Hoysaleswara Temple',1.5,'Long bands of elephants, lions and stories around the wall.','16 km before Belur by the side road.'),
  ('belur','Chennakeshava Temple, Belur','Chennakeshava Temple, Belur',1.5,'The dancers of Belur, a UNESCO site since 2023.','Right on your road.'),
  ('charmadi','Charmadi Ghat','Charmadi Ghat',1,'A cliff road with small falls coming down at every bend after rain.','Turn right at Kottigehara, drive 8 km, look, and come back.'),
  ('devaramane','Devaramane','Devaramane',1.5,'A Kala Bhairava temple alone on a grass hill, with cloud below you on most mornings.','The last road is narrow. Come at sunrise, before the bikes.'),
  ('ballalarayana','Ballalarayana Durga','Ballalarayana Durga Fort',4,'A ruined Hoysala fort on a long green ridge, for people who like to walk.','Take a local guide and start by 7:00. The trail is often closed in the fire season, from January.'),
  ('kalasatemple','Kalaseshwara Temple, Kalasa','Kalasa, Karnataka',1,'An old Shiva temple on a rise in the town, inside a bend of the Bhadra.','Closed in the afternoon.'),
  ('horanadu','Horanadu Annapoorneshwari','Horanadu',1.5,'The goddess of food in gold. Everyone who comes gets a free meal, sitting on the floor.','Men take off the shirt and women cover their shoulders. Lunch from about 12:00.'),
  ('kudremukhpeak','Kudremukh Peak','Kudremukh',8,'The horse-face, 1,894 metres. A full day on foot over grass and through shola forest.','Only with a booked forest permit and guide, from Mullodi. About 50 people a day.'),
  ('gangamoola','Kudremukh forest road','Kudremukh National Park',2,'The road from Kudremukh to the pass, through hills without one house. Three rivers rise here.','Enter in daylight, do not stop outside the marked places.'),
  ('hanumangundi','Hanuman Gundi Falls','Hanumana Gundi Falls',1.5,'A 30-metre fall you can stand under, about 300 steps below the road.','Reported 9:00 to 16:00 or 17:00. On weekends a forest van takes you in. It has been closed at times, so ask at the gate.')],
 stay=['Home stays around Kalasa and Samse: food is included and jeeps can be arranged. Ask for a 15 A socket','Bhagavathi Nature Camp (forest department): tents and rooms by the river','Chikkamagaluru: 120 to 240 kW, for the way back'],
 plan=[('Day 1',['Leave at 5:30, breakfast at Yediyur','Belur, charge to 80%, neer dosa at Kottigehara','Kalasa before dark']),('Day 2',['Kudremukh trek, or','the forest road and Hanuman Gundi','Horanadu for the evening meal']),('Day 3',['Tea at a hill estate','Home through Chikkamagaluru, with a fast charge'])],
 warn=['Kalasa has only a very slow 3.3 kW unit, and it was reported broken. Belur is about 95 km before, so arrive with 80% there.','The trek was closed in the fire season from January 2026 and opened again on 1 June 2026. Always check the forest department\'s site first.','From June to September this is one of the wettest places in India. Roads slide, and phone signal is poor all year.','Forest gates between Kudremukh and Karkala have day hours and time limits. Take the slip and keep moving.'])

ALIAS = {   # places without an article of their own: which article to link to
 'Pillar Rocks, Kodaikanal': 'Kodaikanal', 'Coaker\'s Walk': 'Kodaikanal', 'Sakrebailu Elephant Camp': 'Shimoga',
 'Anaimalai Masani Amman': 'Pollachi', 'Kalasa, Karnataka': 'Kalasa', 'Ballalarayana Durga Fort': 'Bandaje Falls', 'Kabini safari gate': 'Nagarhole National Park', 'BRT Dodda Sampige': 'Biligiriranga Hills', 'BRT K Gudi': 'Biligiriranga Hills', 'Kolli Arapaleeswarar Temple': 'Kolli Hills', 'Kolli Masila Aruvi': 'Kolli Hills', 'Jamia Masjid, Bijapur': 'Jama Mosque, Bijapur', 'Kumily Chellarkovil': 'Kumily', 'Sakleshpur Abbe Gundi': 'Sakleshpur', 'Sakleshpur Betta Byraveshwara': 'Sakleshpur', 'Sigandur Bridge': 'Sigandur', 'Valparai Loams View': 'Valparai', 'Yercaud Ladys Seat': 'Yercaud', 'Yercaud Pagoda Point': 'Yercaud', 'Valparai Monkey Falls': 'Monkey Falls', 'New Jerusalem Church': 'New Jerusalem Church, Tranquebar'}
