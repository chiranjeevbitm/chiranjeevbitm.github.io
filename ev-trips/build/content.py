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
 plan=[('Day 1',['Leave by 5:00 for sunrise at Nandi Hills','Bhoga Nandeeshwara, then breakfast on NH44','Lepakshi temple and the Nandi by 11:30','Lunch, then charge at Bagepalli on the way home'])],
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
 plan=[('Day 1',['Leave at 6:00, breakfast and charge at Yediyur','Shravanabelagola or straight to Belur','Halebidu, then reach the hills by evening']),('Day 2',['Mullayanagiri and Baba Budangiri in the morning slot','Estate walk, coffee, slow evening']),('Day 3',['Charge at Aadrika, drive home by NH75'])],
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
 plan=[('Day 1',['Leave at 6:00, charge near Mysuru','Cross Bandipur by early afternoon','Charge at Sulthan Bathery, sleep around Kalpetta']),('Day 2',['Edakkal at 8:30','Pookode Lake and the Vythiri viewpoints','Banasura Sagar for sunset']),('Day 3',['Leave after breakfast, forest gate well before evening'])],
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
 plan=[('Day 1',['Leave at 6:00, charge near Mysuru','Top up at Gundlupet or Bandipur','Climb through Gudalur, reach Ooty by 17:00']),('Day 2',['Doddabetta at 8:00, Botanical Gardens','Toy train to Coonoor and back']),('Day 3',['Pykara, down through Gudalur and Mudumalai','Forest gate before evening, home at night'])],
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
 plan=[('Day 1',['Leave at 6:00, charge at Chitradurga','Fort, lunch','Hosapete by 16:00, sunset from Hemakuta hill']),('Day 2',['Vittala Temple at opening time','Royal Enclosure, Lotus Mahal, Queen\'s Bath','Daroji bears in the afternoon']),('Day 3',['Sunrise on Matanga hill','Charge at Hosapete, drive home'])],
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
 plan=[('Day 1',['Leave at 5:30, charge near Salem','Sleep at Udumalpet or Palani']),('Day 2',['Top up at Udumalpet, climb through Chinnar and Marayur','Munnar by afternoon']),('Day 3',['Top Station at sunrise, Mattupetty','Eravikulam slot']),('Day 4',['Charge to 80%, start down early, home by night'])],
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
 plan=[('Day 1',['Leave at 5:00, charge at Chitradurga','Charge at Hubballi before the forest','Gokarna by 17:30']),('Day 2',['Temple at dawn, Om to Paradise on foot']),('Day 3',['Mirjan Fort, Murudeshwar, charge at Honnavar']),('Day 4',['Charge at Ankola or Honnavar, home by NH48'])],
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
 plan=[('Day 1',['Leave at 5:00, charge at Chitradurga','Charge at Hubballi or Dharwad','Down the ghat before dark, Panaji by 19:00']),('Day 2',['Fontainhas, Old Goa','Fort Aguada at sunset']),('Day 3',['South Goa beaches, charge at Verna or Utorda']),('Day 4',['Leave at 6:00, climb the ghat, charge at Dharwad, home by night'])],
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
 plan=[('Day 1',['Leave at 6:00, charge near Salem and at Karur','Madurai by 16:00, Meenakshi Temple at night']),('Day 2',['Charge at Paramakudi or Ramanathapuram','Pamban Bridge, Ramanathaswamy Temple']),('Day 3',['Dhanushkodi at sunrise','Slow afternoon, charge to 80%']),('Day 4',['Leave at 5:00, home by night'])],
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
 plan=[('Day 1',['Leave at 6:00, charge near Salem and at Karur','Madurai by 16:00, temple at night']),('Day 2',['Charge at Madurai, then Tirunelveli','Sunset at the cape']),('Day 3',['Sunrise, first ferry, Suchindram']),('Day 4',['Padmanabhapuram, drive to Madurai or Dindigul']),('Day 5',['Home'])],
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
 plan=[('Day 1',['Leave at 5:30, charge near Salem and Avinashi','Thrissur or Kochi by evening']),('Day 2',['Fort Kochi']),('Day 3',['Alappuzha backwaters']),('Day 4',['Down the coast through Kollam to Varkala']),('Day 5',['Beach day, Jatayu if you feel like it']),('Day 6',['Long drive home, or break it at Coimbatore'])],
 warn=['NH66 in Kerala has long stretches under construction. Distances are short but average speeds are low.','Install ChargeMOD and GO EC before you cross the border.'])
