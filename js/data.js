window.APP_DATA = {

  phases: [
    { id: 1, name: 'Look',    desc: 'See the car. Read one fact.' },
    { id: 2, name: 'Learn',   desc: 'Short facts. Real numbers.' },
    { id: 3, name: 'Understand', desc: 'How it works and why.' },
    { id: 4, name: 'Expert',  desc: 'You own this knowledge.' }
  ],

  // ── REAL CARS ──────────────────────────────────────────────────────────────
  cars: [
    {
      id: 'huracan',
      brand: 'Lamborghini',
      model: 'Huracán EVO',
      year: '2023',
      brandColor: '#C8A800',
      brandLogo: '🐂',
      // High-quality Unsplash photos of Lamborghini Huracan
      photos: [
        'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1630817690611-a8c32dd80cb1?w=800&q=85&fit=crop'
      ],
      tagline: 'The bull that corners like it\'s on rails.',
      phase1: 'Top speed: 202 mph',
      phase2: [
        '630 horsepower V10 engine',
        '0 to 60 mph in 2.9 seconds',
        'Top speed: 202 mph',
        'All-wheel drive — all 4 wheels get power',
        'Mid-engine — engine sits behind the driver'
      ],
      phase3: 'The Huracán uses a naturally aspirated V10 — meaning no turbo, pure engine breathing. It revs to 8,500 RPM, which is why it screams. The engine sits behind the driver and in front of the rear wheels — called mid-engine — which balances the weight perfectly for cornering. The all-wheel drive system sends power to whichever wheel has the most grip.',
      specs: {
        'Engine':       'V10, 5.2L naturally aspirated',
        'Power':        '630 hp',
        'Torque':       '443 lb-ft',
        '0–60 mph':     '2.9 seconds',
        'Top Speed':    '202 mph',
        'Weight':       '3,135 lbs',
        'Drive':        'All-wheel drive',
        'Gearbox':      '7-speed dual-clutch',
        'Price (new)':  '~$261,000'
      },
      funFact: 'Lamborghini names are taken from famous fighting bulls. Huracán was a bull that fought in Spain in 1879.',
      lego_link: 'The Lego Technic Lamborghini Huracán Tecnica (42161) has 806 pieces and includes a working V6 engine model — very close to the real one.'
    },
    {
      id: 'urus',
      brand: 'Lamborghini',
      model: 'Urus Performante',
      year: '2023',
      brandColor: '#C8A800',
      brandLogo: '🐂',
      photos: [
        'https://images.unsplash.com/photo-1610416218880-b9b4859c8c52?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1580414057403-c5f451f30e1c?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=85&fit=crop'
      ],
      tagline: 'An SUV that beats most sports cars.',
      phase1: 'Top speed: 190 mph — in an SUV',
      phase2: [
        '657 horsepower twin-turbo V8',
        '0 to 60 mph in 3.3 seconds',
        'Top speed: 190 mph',
        'Weighs 4,850 lbs — twice a Huracán',
        'Still faster than most sports cars'
      ],
      phase3: 'The Urus proves that aerodynamics and power can overcome weight. Its twin-turbocharged V8 forces compressed air into the engine — unlike the Huracán\'s natural breathing. Turbos mean more power from a smaller engine. Active aerodynamics adjust automatically at speed: the front splitter extends, the rear wing rises, all to keep 4,850 lbs planted at 190 mph.',
      specs: {
        'Engine':       'V8, 4.0L twin-turbo',
        'Power':        '657 hp',
        'Torque':       '627 lb-ft',
        '0–60 mph':     '3.3 seconds',
        'Top Speed':    '190 mph',
        'Weight':       '4,850 lbs',
        'Drive':        'All-wheel drive',
        'Gearbox':      '8-speed automatic',
        'Price (new)':  '~$260,000'
      },
      funFact: 'The Urus was the first SUV Lamborghini ever made. Engineers had to learn an entirely new type of vehicle from scratch.',
      lego_link: 'No official Lego Urus set yet — but the platform shares DNA with the Audi Q8, which has been featured in Lego Speed Champions.'
    },
    {
      id: 'sf90',
      brand: 'Ferrari',
      model: 'SF90 Stradale',
      year: '2023',
      brandColor: '#DC0000',
      brandLogo: '🐎',
      photos: [
        'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1569171551254-d9e87c6f4e79?w=800&q=85&fit=crop'
      ],
      tagline: 'Ferrari\'s most powerful road car ever built.',
      phase1: '986 horsepower. Ferrari\'s most powerful car ever.',
      phase2: [
        '986 combined horsepower',
        'Hybrid: V8 petrol + 3 electric motors',
        '0 to 60 mph in 2.5 seconds',
        'Top speed: 211 mph',
        'Can drive in electric-only mode — silent'
      ],
      phase3: 'The SF90 is a hybrid — it combines a 769 hp twin-turbo V8 with three electric motors adding 217 hp. Two electric motors drive the front wheels (Ferrari\'s first ever front-wheel drive system), one assists the rear. The electric motors respond in milliseconds — faster than any mechanical system. This is how a Ferrari reaches 60 mph in 2.5 seconds.',
      specs: {
        'Engine':       'V8 4.0L twin-turbo + 3 electric motors',
        'Power':        '986 hp (combined)',
        'Torque':       '590 lb-ft',
        '0–60 mph':     '2.5 seconds',
        'Top Speed':    '211 mph',
        'Weight':       '3,461 lbs',
        'Drive':        'All-wheel drive (hybrid)',
        'Gearbox':      '8-speed dual-clutch',
        'Price (new)':  '~$507,000'
      },
      funFact: 'SF90 stands for Scuderia Ferrari 90 — celebrating 90 years of Ferrari\'s racing team. Every road car Ferrari makes is inspired by their Formula 1 technology.',
      lego_link: 'The Lego Technic Ferrari Daytona SP3 (42143) has 3,778 pieces — one of the most complex Lego car sets ever made, with a working V12 engine model.'
    },
    {
      id: 'roma',
      brand: 'Ferrari',
      model: 'Roma Spider',
      year: '2023',
      brandColor: '#DC0000',
      brandLogo: '🐎',
      photos: [
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85&fit=crop'
      ],
      tagline: 'Beauty and power in perfect proportion.',
      phase1: 'A Ferrari convertible. 612 horsepower.',
      phase2: [
        '612 horsepower twin-turbo V8',
        '0 to 60 mph in 3.4 seconds',
        'Top speed: 198 mph',
        'Retractable hardtop — opens in 13.5 seconds',
        'Named after Rome — most beautiful city in Italy'
      ],
      phase3: 'The Roma Spider\'s retractable hardtop is an engineering achievement — a rigid metal roof that folds into the trunk in 13.5 seconds at speeds up to 37 mph. This is different from a soft fabric convertible top. The body design uses computational fluid dynamics (CFD) — computers simulate millions of airflow scenarios before a single physical prototype is built.',
      specs: {
        'Engine':       'V8 3.9L twin-turbo',
        'Power':        '612 hp',
        'Torque':       '561 lb-ft',
        '0–60 mph':     '3.4 seconds',
        'Top Speed':    '198 mph',
        'Weight':       '3,461 lbs',
        'Drive':        'Rear-wheel drive',
        'Gearbox':      '8-speed dual-clutch',
        'Price (new)':  '~$280,000'
      },
      funFact: 'Ferrari paints their cars in a special shade called Rosso Corsa (Racing Red). It has been Ferrari\'s signature color since 1907.',
      lego_link: 'The Lego Speed Champions Ferrari Roma (76895) is a simpler 297-piece set — a great starting point before the advanced Technic sets.'
    },
    {
      id: 'p1',
      brand: 'McLaren',
      model: 'Artura',
      year: '2023',
      brandColor: '#FF8000',
      brandLogo: '🔶',
      photos: [
        'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=85&fit=crop'
      ],
      tagline: 'McLaren\'s first hybrid. Built from Formula 1 DNA.',
      phase1: '671 horsepower hybrid. McLaren\'s future starts here.',
      phase2: [
        '671 combined horsepower',
        'Hybrid: twin-turbo V6 + electric motor',
        '0 to 60 mph in 3.0 seconds',
        'Carbon fiber body — lighter than aluminum',
        'Can run 19 miles on electric power only'
      ],
      phase3: 'McLaren builds every car around a carbon fiber tub — the central structure the driver sits in. Carbon fiber is stronger than steel but 4x lighter. This is directly from Formula 1. The Artura\'s V6 engine is brand new — designed from scratch to be lighter and fit with the electric motor. The entire powertrain is 110 lbs lighter than the V8 it replaced, despite adding an electric motor.',
      specs: {
        'Engine':       'V6 3.0L twin-turbo + electric motor',
        'Power':        '671 hp (combined)',
        'Torque':       '531 lb-ft',
        '0–60 mph':     '3.0 seconds',
        'Top Speed':    '205 mph',
        'Weight':       '3,252 lbs',
        'Drive':        'Rear-wheel drive',
        'Gearbox':      '8-speed dual-clutch',
        'Price (new)':  '~$237,000'
      },
      funFact: 'McLaren started as a Formula 1 team in 1963. They have won 8 F1 Constructors\' Championships. Every road car uses technology directly from their racing cars.',
      lego_link: 'The Lego Speed Champions McLaren Solus GT & McLaren F1 LM (76918) has 581 pieces and captures the aggressive McLaren design language perfectly.'
    },
    {
      id: 'senna',
      brand: 'McLaren',
      model: '750S',
      year: '2023',
      brandColor: '#FF8000',
      brandLogo: '🔶',
      photos: [
        'https://images.unsplash.com/photo-1580414057403-c5f451f30e1c?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=85&fit=crop'
      ],
      tagline: 'More power, less weight. McLaren\'s formula never changes.',
      phase1: '740 horsepower. 0–60 in 2.8 seconds.',
      phase2: [
        '740 horsepower twin-turbo V8',
        '0 to 60 mph in 2.8 seconds',
        'Top speed: 206 mph',
        'Weighs only 2,932 lbs — lighter than a Honda Civic',
        'Active rear wing adjusts 100 times per second'
      ],
      phase3: 'The 750S has an active rear wing — a computer moves it up to 100 times per second based on speed, steering angle, and braking. When braking, it acts as an air brake, adding drag to help slow the car. In corners, it adjusts for maximum downforce. This system processes data from 50+ sensors continuously. The driver does nothing — it all happens automatically.',
      specs: {
        'Engine':       'V8 4.0L twin-turbo',
        'Power':        '740 hp',
        'Torque':       '590 lb-ft',
        '0–60 mph':     '2.8 seconds',
        'Top Speed':    '206 mph',
        'Weight':       '2,932 lbs',
        'Drive':        'Rear-wheel drive',
        'Gearbox':      '7-speed dual-clutch',
        'Price (new)':  '~$329,000'
      },
      funFact: 'McLaren\'s 750S is lighter than a Honda Civic. McLaren engineers obsess over every gram — even drilling holes in parts that no one will ever see, just to save weight.',
      lego_link: 'The McLaren 750S shares its platform with the 720S, which inspired the Lego Speed Champions McLaren 720S (75880).'
    },
    {
      id: 'z06',
      brand: 'Corvette',
      model: 'Z06',
      year: '2023',
      brandColor: '#0052A5',
      brandLogo: '🏁',
      photos: [
        'https://images.unsplash.com/photo-1566024349775-8b1b1b8b8b8b?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=85&fit=crop'
      ],
      tagline: 'America\'s supercar. Beats Ferraris at half the price.',
      phase1: '670 horsepower flat-plane V8. Made in America.',
      phase2: [
        '670 horsepower naturally aspirated V8',
        '0 to 60 mph in 2.6 seconds',
        'Top speed: 196 mph',
        'Mid-engine — first Corvette ever with engine behind driver',
        'Costs $109,000 — Ferrari costs 5x more'
      ],
      phase3: 'The Z06\'s 5.5L flat-plane V8 is unique in American cars. A flat-plane crankshaft fires cylinders in a different order than normal V8s — the same design used in Ferrari road cars and F1 engines. This lets it rev to 8,600 RPM, producing a high-pitched scream completely unlike a typical American V8 rumble. GM engineers spent 3 years developing this engine specifically to make it sound like a race car.',
      specs: {
        'Engine':       'V8 5.5L naturally aspirated flat-plane',
        'Power':        '670 hp',
        'Torque':       '460 lb-ft',
        '0–60 mph':     '2.6 seconds',
        'Top Speed':    '196 mph',
        'Weight':       '3,366 lbs',
        'Drive':        'Rear-wheel drive',
        'Gearbox':      '8-speed dual-clutch',
        'Price (new)':  '~$109,000'
      },
      funFact: 'Every Corvette since 1953 has been built in Bowling Green, Kentucky. You can visit the factory and watch your Corvette being built.',
      lego_link: 'The Lego Speed Champions Chevrolet Corvette C8.R Race Car (76903) has 512 pieces and comes with both the race version and road version.'
    },
    {
      id: 'stingray',
      brand: 'Corvette',
      model: 'Stingray Convertible',
      year: '2023',
      brandColor: '#0052A5',
      brandLogo: '🏁',
      photos: [
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85&fit=crop',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=85&fit=crop'
      ],
      tagline: 'The icon. 70 years of American performance.',
      phase1: '495 horsepower. Open top. Pure America.',
      phase2: [
        '495 horsepower V8 engine',
        '0 to 60 mph in 2.9 seconds',
        'Top speed: 194 mph',
        'Magnetic ride suspension — adjusts 1,000 times per second',
        'Convertible top folds in 16 seconds at up to 30 mph'
      ],
      phase3: 'The Stingray\'s Magnetic Ride Control suspension uses fluid containing magnetic particles. When electricity passes through it, the particles align and the fluid stiffens — in 1 millisecond. This happens 1,000 times per second, constantly adjusting to the road. On a smooth road it stays soft and comfortable. Hit a bump at high speed — it stiffens instantly to keep the car stable. No mechanical parts move — only magnetism.',
      specs: {
        'Engine':       'V8 6.2L naturally aspirated',
        'Power':        '495 hp',
        'Torque':       '470 lb-ft',
        '0–60 mph':     '2.9 seconds',
        'Top Speed':    '194 mph',
        'Weight':       '3,366 lbs',
        'Drive':        'Rear-wheel drive',
        'Gearbox':      '8-speed dual-clutch',
        'Price (new)':  '~$67,000'
      },
      funFact: 'The Corvette Stingray name has been used since 1963. The car was inspired by a mako shark that the designer caught fishing with the company president.',
      lego_link: 'The Lego Creator Chevrolet Corvette (10321) is a large 1,210-piece Creator Expert set with detailed interior, a V8 engine model, and opening doors.'
    }
  ],

  // ── JOBS (tied to real cars) ──────────────────────────────────────────────
  jobs: [
    {
      id: 'designer',
      icon: '✏️',
      title: 'Exterior Designer',
      tag: 'You draw what the car looks like',
      color: '#C8A800',
      realCar: 'Lamborghini Huracán',
      realTask: 'The sharp angles and Y-shaped headlights of the Huracán were hand-sketched thousands of times before becoming the car you see.',
      day: ['Sketch car shapes — hundreds of variations', 'Build digital 3D models in software like Alias', '3D print small scale models to hold and study', 'Present designs to the chief designer', 'Study real cars in person — proportions, reflections, gaps'],
      memory_strength: 'Every car you have ever seen in pictures and videos is your design library. The more you have absorbed, the more ideas you have.',
      skills: ['Drawing and sketching', '3D design software', 'Understanding proportions', 'Patience to try 100 versions']
    },
    {
      id: 'engineer',
      icon: '⚙️',
      title: 'Powertrain Engineer',
      tag: 'You build what makes the car fast',
      color: '#DC0000',
      realCar: 'Ferrari SF90 Stradale',
      realTask: 'The team that built the SF90\'s hybrid system had to make a V8 and 3 electric motors work together perfectly — they had never done it before.',
      day: ['Run computer simulations of engine performance', 'Test engines on a dynamometer (engine on a bench)', 'Measure power output at every RPM point', 'Find and fix vibrations or heat problems', 'Write technical reports on what was found'],
      memory_strength: 'Memorizing exactly how each component behaves under different conditions makes you the person everyone comes to with problems.',
      skills: ['Deep knowledge of how engines work', 'Reading data and graphs', 'Problem solving step by step', 'Computer simulation tools']
    },
    {
      id: 'aerodynamicist',
      icon: '💨',
      title: 'Aerodynamicist',
      tag: 'You make the car cut through air',
      color: '#FF8000',
      realCar: 'McLaren 750S',
      realTask: 'McLaren\'s team ran 2,000+ computer simulations to design the 750S active rear wing before a single physical part was made.',
      day: ['Run CFD (Computational Fluid Dynamics) simulations', 'Study how air flows around every surface', 'Design and test components in wind tunnel', 'Measure downforce and drag numbers precisely', 'Work with designers to improve shape without ruining looks'],
      memory_strength: 'Remembering exactly how different shapes affected airflow in past tests makes you faster at finding solutions.',
      skills: ['Understanding of physics and airflow', 'Computer simulation software', 'Extreme attention to measurement data', 'Working with designers and engineers']
    },
    {
      id: 'inspector',
      icon: '🔍',
      title: 'Quality Inspector',
      tag: 'You make sure every car is perfect',
      color: '#0052A5',
      realCar: 'Corvette Z06',
      realTask: 'Every Corvette Z06 engine is hand-built by one technician and signed with their name. Inspectors check each engine to the same standard.',
      day: ['Walk around every car with a precise checklist', 'Measure panel gaps with a feeler gauge (fractions of mm)', 'Check paint depth with an electronic meter', 'Inspect every bolt torque value', 'Approve or reject — no middle ground'],
      memory_strength: 'You remember exactly what perfect looks like. Any deviation — even 0.2mm — is immediately obvious to you.',
      skills: ['Extreme attention to detail', 'Following checklists precisely', 'Using measuring tools accurately', 'Clear reporting of findings']
    },
    {
      id: 'technician',
      icon: '🔧',
      title: 'Performance Technician',
      tag: 'You set up cars for the track',
      color: '#C8A800',
      realCar: 'McLaren 750S',
      realTask: 'Before a McLaren customer takes their car to a track day, technicians spend hours adjusting suspension, alignment, and brake settings for that specific driver.',
      day: ['Set suspension height and stiffness to exact specs', 'Adjust wheel alignment to fractions of a degree', 'Bleed brake lines and check fluid condition', 'Run car on rollers to test all systems', 'Test drive and confirm everything feels right'],
      memory_strength: 'Remembering exactly how each adjustment changed the car\'s behavior in past setups makes you faster and more accurate.',
      skills: ['Hands-on mechanical ability', 'Reading alignment and diagnostic data', 'Following technical procedures exactly', 'Feeling how a car drives and diagnosing by feel']
    },
    {
      id: 'specialist',
      icon: '⭐',
      title: 'Product Specialist',
      tag: 'You know every spec of every car',
      color: '#DC0000',
      realCar: 'All of them',
      realTask: 'A Ferrari Product Specialist can walk a customer through every difference between a Roma and an SF90 from memory — 200+ specification points.',
      day: ['Memorize full specifications of every current model', 'Explain technical features in simple language', 'Walk customers through option configurations', 'Attend factory training for every new model launch', 'Answer any question a customer asks — accurately'],
      memory_strength: 'This job is built entirely on your ability to retain and recall precise information. Your memory IS the job.',
      skills: ['Memorizing detailed technical specifications', 'Explaining complex things simply', 'Genuine passion for cars', 'Patience with customers']
    }
  ],

  // ── CHALLENGES ────────────────────────────────────────────────────────────
  challenges: [
    {
      car: 'Lamborghini Huracán',
      photo: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80',
      q: 'The Huracán has a V10 engine that revs to 8,500 RPM. The Urus has a twin-turbo V8. Which one makes MORE power at high RPM — and why?',
      hint: 'A naturally aspirated engine breathes freely at high RPM. A turbo helps at lower RPM. Think about which one is designed to spin faster.',
      options: [
        'The Urus — turbos always make more power',
        'The Huracán — naturally aspirated V10s are designed to rev high and make peak power at high RPM',
        'They make the same power at high RPM',
        'The Urus — it has more cylinders'
      ],
      correct: 1,
      explanation: 'Correct. The Huracán V10 is designed to rev to 8,500 RPM — that\'s where it makes peak power. Turbos help at lower RPM by forcing air in, but a naturally aspirated engine at high RPM breathes freely and efficiently. The V10 also has 10 cylinders vs the Urus\'s 8.'
    },
    {
      car: 'Ferrari SF90 Stradale',
      photo: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600&q=80',
      q: 'The SF90 has electric motors on the FRONT wheels and a petrol engine driving the REAR wheels. Why is this useful in corners?',
      hint: 'Think about what happens when you have power going to all 4 wheels independently — each wheel can get exactly the right amount.',
      options: [
        'It makes the car look better',
        'Each wheel can be controlled independently — electric motors can add or reduce torque to each front wheel in milliseconds for perfect cornering',
        'Electric motors are quieter so the driver can focus',
        'It saves fuel on the front wheels'
      ],
      correct: 1,
      explanation: 'Electric motors respond in milliseconds and can be controlled independently. In a corner, the outside front wheel gets more power to pull the car through the turn. The inside wheel gets less. This happens automatically, 100s of times per second. No mechanical system can react that fast.'
    },
    {
      car: 'McLaren 750S',
      photo: 'https://images.unsplash.com/photo-1580414057403-c5f451f30e1c?w=600&q=80',
      q: 'The McLaren 750S weighs 2,932 lbs. A Honda Civic weighs about 2,900 lbs. How did McLaren make a 740 horsepower supercar weigh the same as a family car?',
      hint: 'Carbon fiber is the key word. Think about what McLaren uses instead of steel.',
      options: [
        'They removed the back seats and trunk',
        'They use smaller wheels',
        'The body, chassis, and many components are made from carbon fiber — which is stronger than steel but 4x lighter',
        'They use a smaller engine'
      ],
      correct: 2,
      explanation: 'Carbon fiber is the answer. McLaren\'s carbon fiber MonoCell chassis — the structure the driver sits in — weighs only 176 lbs but is incredibly strong. Steel would weigh 4x as much. Combine that with lightweight panels, titanium bolts, and removing every gram that isn\'t necessary, and you get supercar power in a family car\'s weight.'
    },
    {
      car: 'Corvette Z06',
      photo: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80',
      q: 'The Corvette Z06 costs $109,000. The Ferrari SF90 costs $507,000. The Z06 does 0–60 in 2.6 seconds. The SF90 does it in 2.5 seconds. Why would anyone buy the Ferrari?',
      hint: 'Think beyond the numbers. Brand, exclusivity, technology, the experience of owning it — what else matters to someone spending $500,000?',
      options: [
        'No reason — the Corvette is the better car',
        'Ferrari buyers are not thinking about value for money — they are buying the brand, the exclusivity, the Italian handcraftsmanship, and the status of owning a Ferrari',
        'The Ferrari is faster so it is worth 5x the price',
        'Corvettes break down more'
      ],
      correct: 1,
      explanation: 'This is about more than numbers. Ferrari sells exclusivity — they deliberately limit production so not everyone can have one. Owning a Ferrari means joining a community with a 75-year racing heritage. Every Ferrari is partly hand-assembled in Maranello, Italy. The experience, the sound, the brand story — these things have real value to buyers. The Corvette is an incredible performance bargain, but it is a completely different type of product.'
    },
    {
      car: 'Lamborghini Huracán',
      photo: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=600&q=80',
      q: 'The Huracán is mid-engine — the engine sits behind the driver. Most normal cars are front-engine. Why does putting the engine in the middle make a sports car handle better?',
      hint: 'Think about balance. If all the heavy weight is at one end, what happens when you try to turn?',
      options: [
        'Mid-engine cars look better',
        'The engine is closer to the exhaust pipes',
        'The heavy engine weight is near the center of the car — this means the front and rear are balanced, making the car easier to rotate and control in corners',
        'Mid-engine cars have bigger boots'
      ],
      correct: 2,
      explanation: 'Weight distribution is everything in handling. A front-heavy car has a tendency to understeer (push wide) in corners because the nose is heavy. A mid-engine car has roughly 40% weight on the front and 60% on the rear — near-perfect balance. The car rotates around its center of gravity naturally, making it more responsive and predictable at the limit.'
    },
    {
      car: 'Ferrari Roma',
      photo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
      q: 'A Ferrari quality inspector finds that one panel gap on a Roma Spider is 3.2mm instead of the required 3.0mm. The difference is invisible to the human eye. Should they pass or reject the car?',
      hint: 'Think about what quality standards are for and what happens if exceptions are made.',
      options: [
        'Pass it — no customer will notice 0.2mm',
        'Reject it — the standard is 3.0mm, not 3.2mm. If exceptions are made for small deviations, standards become meaningless',
        'Pass it but write a note',
        'Ask a manager to decide'
      ],
      correct: 1,
      explanation: 'Reject. This is what quality standards mean — they are not guidelines, they are requirements. If inspectors pass cars that are "close enough," standards erode. Today 0.2mm, next week 0.5mm. Ferrari\'s reputation for quality is built on this discipline. A customer paying $280,000 deserves exactly what the standard says — every time.'
    },
    {
      car: 'McLaren Artura',
      photo: 'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=600&q=80',
      q: 'The McLaren Artura hybrid can drive 19 miles on electric power only — silently. When would a driver actually use this mode?',
      hint: 'Think about WHERE you drive and what situations require being quiet.',
      options: [
        'On the racetrack for maximum speed',
        'In a residential area late at night, in a city center, or in a car park — anywhere that requires quiet and low emissions',
        'On the highway to save fuel at high speed',
        'It is automatic and the driver cannot choose'
      ],
      correct: 1,
      explanation: 'Electric mode is for low-speed, urban driving. Many cities now have zero-emission zones where petrol engines are restricted. The Artura can navigate these silently on electric power, then switch to full hybrid power on open roads. It also means leaving home at 6am without waking the neighbors — a very real consideration for supercar owners.'
    },
    {
      car: 'Corvette Stingray',
      photo: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80',
      q: 'The Stingray\'s Magnetic Ride suspension adjusts 1,000 times per second. A driver cannot react in 1 millisecond. So who — or what — is actually controlling the suspension?',
      hint: 'Think about what is fast enough to process sensor data and make decisions 1,000 times per second.',
      options: [
        'The driver, through the steering wheel buttons',
        'A computer control unit that reads 50+ sensors and adjusts automatically — the driver only sets the overall mode',
        'The suspension adjusts itself based on speed only',
        'A Corvette engineer monitors it remotely'
      ],
      correct: 1,
      explanation: 'A computer — specifically a dedicated suspension control module — reads accelerometers, wheel speed sensors, steering angle sensors, and more, 1,000 times per second. It calculates the optimal suspension stiffness for each wheel independently and sends an electrical signal to change it in 1 millisecond. The driver sets a mode (Tour, Sport, Track) which tells the computer the overall target behavior. Everything else is automatic.'
    }
  ],

  // ── ROUTINES ──────────────────────────────────────────────────────────────
  routines: [
    {
      id: 'car-of-day',
      name: 'Car of the Day',
      icon: '🚗',
      desc: 'Pick one car. Learn one thing about it.',
      steps: [
        'Open the Cars tab',
        'Pick any car you want to look at today',
        'Read the top speed and 0–60 number',
        'Tap to read one fact about how it works',
        'Remember one number from the specs'
      ]
    },
    {
      id: 'spec-compare',
      name: 'Spec Battle',
      icon: '⚡',
      desc: 'Compare two cars. Which wins and why?',
      steps: [
        'Pick two cars from the Cars tab',
        'Look at the horsepower of both',
        'Look at the weight of both',
        'Decide which is faster — and why',
        'Check the 0–60 time to see if you were right'
      ]
    },
    {
      id: 'job-day',
      name: 'Job of the Day',
      icon: '💼',
      desc: 'Learn one job. Picture yourself doing it.',
      steps: [
        'Open the Jobs tab',
        'Pick a job you haven\'t looked at recently',
        'Read "a day in this job"',
        'Find the ONE step that sounds most like you',
        'Ask yourself: could I learn to do that step?'
      ]
    },
    {
      id: 'challenge',
      name: 'Daily Challenge',
      icon: '🧩',
      desc: 'One question. Think it through.',
      steps: [
        'Open the Challenges tab',
        'Read the question slowly — all the way through',
        'Read the hint',
        'Think before tapping an answer',
        'Read the full explanation — even if you got it right'
      ]
    }
  ]
};
