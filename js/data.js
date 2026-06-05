window.CARS = [
  {
    id: 'huracan',
    brand: 'Lamborghini',
    model: 'Huracán',
    color: '#C8A800',

    // Photo: 3/4 front-left angle, car fills bottom 55% of frame
    // Car body runs roughly: left edge x=5%, right edge x=90%
    // Car top y=42%, bottom y=92%, front-left corner closest
    exterior: {
      photo: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&q=90&fit=crop',
      parts: [
        { id: 'front_splitter', name: 'Front Splitter',  x: 28, y: 82, desc: 'The sharp black lip at the very bottom front. It cuts through air to push the car down onto the road.' },
        { id: 'headlight',      name: 'Headlight',       x: 22, y: 68, desc: 'The sharp Y-shaped light. This is the Lamborghini signature look. Lights up the road at night.' },
        { id: 'hood',           name: 'Hood',            x: 38, y: 55, desc: 'The flat panel over the front of the car. On the Huracán, the engine is in the middle — not under here.' },
        { id: 'windshield',     name: 'Windshield',      x: 50, y: 47, desc: 'The large slanted glass. The driver looks through this. It is angled low to reduce wind resistance.' },
        { id: 'door',           name: 'Door',            x: 62, y: 58, desc: 'The Huracán has scissor doors — they open upward like scissors, not outward like a normal car.' },
        { id: 'rear_wheel',     name: 'Rear Wheel',      x: 80, y: 75, desc: 'The back wheel. Wider than the front wheel. More rubber on the road means more grip.' },
        { id: 'front_wheel',    name: 'Front Wheel',     x: 18, y: 78, desc: 'Made from lightweight aluminum. The red brake caliper behind it is the part that stops the car.' },
        { id: 'side_air_vent',  name: 'Side Air Vent',   x: 68, y: 63, desc: 'The opening behind the door. Sucks cold air into the engine to keep it cool at high speed.' },
        { id: 'spoiler',        name: 'Rear Spoiler',    x: 85, y: 50, desc: 'The wing at the back. Pushes air upward, which pushes the car downward. More grip at high speed.' }
      ]
    },

    // Interior: cockpit shot looking toward dashboard
    interior: {
      photo: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=900&q=90&fit=crop',
      parts: [
        { id: 'steering',   name: 'Steering Wheel', x: 42, y: 58, desc: 'The driver turns this left and right to steer the car. The Huracán\'s wheel is flat at the bottom for more legroom.' },
        { id: 'dashboard',  name: 'Dashboard',      x: 62, y: 42, desc: 'The panel in front. Shows the driver everything — speed, gear, engine temperature, and warnings.' },
        { id: 'speedo',     name: 'Speedometer',    x: 38, y: 40, desc: 'The dial that shows how fast the car is going. Goes up to 220 mph.' },
        { id: 'gear_shift', name: 'Gear Shifter',   x: 55, y: 68, desc: 'The lever or paddles that change the gear. Like a bicycle — different gears for different speeds.' },
        { id: 'seat',       name: 'Racing Seat',    x: 22, y: 62, desc: 'The bucket-shaped seat. The sides are high to hold the driver in place during fast corners.' },
        { id: 'center_screen', name: 'Screen',      x: 65, y: 55, desc: 'The touchscreen for navigation, music, and car settings.' },
        { id: 'air_vent',   name: 'Air Vent',       x: 50, y: 36, desc: 'Blows cool or warm air into the cabin. Keeps the driver at a comfortable temperature.' },
        { id: 'pedals',     name: 'Pedals',         x: 35, y: 82, desc: 'The foot controls on the floor. Right pedal = go faster. Middle pedal = slow down.' }
      ]
    }
  },

  {
    id: 'ferrari_sf90',
    brand: 'Ferrari',
    model: 'SF90 Stradale',
    color: '#DC0000',

    // Photo: 3/4 front angle, red Ferrari, car fills most of frame
    exterior: {
      photo: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=900&q=90&fit=crop',
      parts: [
        { id: 'headlight',   name: 'Headlight',      x: 18, y: 62, desc: 'Slim LED headlights. Ferrari uses a sharp, narrow design to make the front look aggressive.' },
        { id: 'front_grille',name: 'Front Grille',   x: 25, y: 74, desc: 'The large black opening at the front. Pulls cold air in to cool the brakes and electric motors.' },
        { id: 'hood',        name: 'Hood',           x: 40, y: 52, desc: 'The smooth cover at the front. Designed in a computer to cut through air with minimum drag.' },
        { id: 'windshield',  name: 'Windshield',     x: 52, y: 40, desc: 'The wrap-around glass. Gives the driver a very wide view of the road ahead.' },
        { id: 'door',        name: 'Door',           x: 60, y: 55, desc: 'The red door. Ferrari\'s signature color is called Rosso Corsa — Italian for Racing Red.' },
        { id: 'front_wheel', name: 'Front Wheel',    x: 22, y: 78, desc: 'Carbon fiber wheels available on the SF90. Extremely light — saves weight for better acceleration.' },
        { id: 'rear_wheel',  name: 'Rear Wheel',     x: 78, y: 76, desc: 'The rear wheels are driven by both the V8 engine and an electric motor working together.' },
        { id: 'active_wing', name: 'Active Spoiler', x: 82, y: 42, desc: 'This wing moves on its own. At high speed it rises to push the car down. At low speed it lowers to reduce drag.' },
        { id: 'side_mirror', name: 'Wing Mirror',    x: 38, y: 48, desc: 'The small mirror on the side. The driver uses it to see cars behind and beside them.' }
      ]
    },

    interior: {
      photo: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=900&q=90&fit=crop',
      parts: [
        { id: 'steering',    name: 'Steering Wheel',  x: 38, y: 55, desc: 'All the important controls are on this wheel — so the driver\'s hands never have to leave it.' },
        { id: 'dig_cluster', name: 'Driver Screen',   x: 35, y: 38, desc: 'A curved screen showing speed, gear, and how much power each motor is making right now.' },
        { id: 'hud',         name: 'Head-Up Display', x: 44, y: 25, desc: 'Displays speed and directions on the windshield itself. The driver never looks away from the road.' },
        { id: 'manettino',   name: 'Drive Mode Dial', x: 58, y: 60, desc: 'Ferrari\'s famous dial. Turn it to change how the car behaves — from calm to full race mode.' },
        { id: 'seat',        name: 'Carbon Seat',     x: 20, y: 60, desc: 'Made from carbon fiber. Very light and very stiff. Holds the driver firmly during fast cornering.' },
        { id: 'pass_screen', name: 'Passenger Screen',x: 72, y: 48, desc: 'A screen on the passenger side. Shows the same car data or can display navigation.' },
        { id: 'air_vent',    name: 'Air Vent',        x: 50, y: 34, desc: 'Built into the dashboard so neatly you almost can\'t see it. Ferrari design hides everything.' },
        { id: 'pedals',      name: 'Pedals',          x: 32, y: 82, desc: 'Just two pedals — gas and brake. The gearbox changes gear automatically.' }
      ]
    }
  },

  {
    id: 'mclaren_750s',
    brand: 'McLaren',
    model: '750S',
    color: '#FF6B00',

    // Photo: 3/4 front-left angle moving, autumn background
    exterior: {
      photo: 'https://images.unsplash.com/photo-1580414057403-c5f451f30e1c?w=900&q=90&fit=crop',
      parts: [
        { id: 'headlight',   name: 'Headlight',       x: 20, y: 62, desc: 'Wide wrap-around LED headlights. McLaren headlights are designed to look like eyes staring forward.' },
        { id: 'front_splitter',name:'Front Splitter',  x: 28, y: 80, desc: 'The aggressive front lip. Slices through air and directs it under the car to create downforce.' },
        { id: 'hood',        name: 'Front Clamshell', x: 32, y: 52, desc: 'The entire front of the McLaren opens in one piece — like a clamshell. Mechanics can reach everything easily.' },
        { id: 'windshield',  name: 'Windshield',      x: 46, y: 42, desc: 'Wraps around the cockpit. Gives the driver a panoramic view — like sitting inside a glass bubble.' },
        { id: 'door',        name: 'Dihedral Door',   x: 55, y: 54, desc: 'McLaren doors open upward and outward — called dihedral doors. Makes getting in and out easy even in tight parking.' },
        { id: 'air_intake',  name: 'Air Intake',      x: 65, y: 50, desc: 'The large scoop behind the door feeds cold air directly to the engine sitting just behind the driver.' },
        { id: 'front_wheel', name: 'Front Wheel',     x: 18, y: 76, desc: 'Forged aluminum wheel. The 750S front wheels are 20 inches wide.' },
        { id: 'rear_wheel',  name: 'Rear Wheel',      x: 78, y: 74, desc: 'Rear tires are much wider than the fronts — to handle 740 horsepower without spinning.' },
        { id: 'active_wing', name: 'Active Rear Wing',x: 82, y: 44, desc: 'Adjusts its angle 100 times every second. In corners it adds grip. During braking it acts as an air brake.' }
      ]
    },

    interior: {
      photo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=90&fit=crop',
      parts: [
        { id: 'steering',    name: 'Steering Wheel',  x: 36, y: 55, desc: 'Flat bottom for extra legroom. Launch control button starts the 0–60 mph in 2.8 second sprint.' },
        { id: 'driver_screen',name:'Driver Screen',   x: 33, y: 38, desc: 'Tilts toward the driver automatically. In Track mode it shows lap times and tire grip levels.' },
        { id: 'gear_dial',   name: 'Gear Dial',       x: 50, y: 62, desc: 'A rotary dial on the center console. Twist forward for Drive, backward for Reverse.' },
        { id: 'seat',        name: 'Seat',            x: 20, y: 60, desc: 'The seat shell is fixed to the car. The cushions are removable. The whole thing weighs less than 5kg.' },
        { id: 'infotainment',name: 'Touch Screen',    x: 60, y: 52, desc: 'Portrait-style screen — taller than wide. Used for navigation, phone, and all car settings.' },
        { id: 'air_vent',    name: 'Air Vent',        x: 46, y: 34, desc: 'Round vents inspired by jet aircraft cockpits. Rotate them to point air exactly where you want.' },
        { id: 'seatbelt',    name: 'Seatbelt',        x: 14, y: 48, desc: 'Always worn — even at 200 mph. The seatbelt is the most important safety device in any car.' },
        { id: 'pedals',      name: 'Pedals',          x: 30, y: 80, desc: 'Polished aluminum pedals. Positioned so the driver can press both at once if needed.' }
      ]
    }
  },

  {
    id: 'corvette_z06',
    brand: 'Corvette',
    model: 'Z06',
    color: '#0052A5',

    // Photo: 3/4 front angle, likely side or front dominant
    exterior: {
      photo: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=900&q=90&fit=crop',
      parts: [
        { id: 'headlight',   name: 'Headlight',       x: 16, y: 58, desc: 'Four round LED lights in a row — the Corvette\'s signature look since 1963.' },
        { id: 'front_grille',name: 'Front Grille',    x: 25, y: 70, desc: 'Wide open mouth at the front. Feeds cold air to the radiator behind it.' },
        { id: 'hood_vent',   name: 'Hood Vent',       x: 34, y: 44, desc: 'The raised section in the middle of the hood. Lets hot air escape from the engine bay.' },
        { id: 'windshield',  name: 'Windshield',      x: 48, y: 38, desc: 'Panoramic glass that wraps around. The driver has an excellent view of the road.' },
        { id: 'door',        name: 'Door',            x: 57, y: 52, desc: 'Standard door that opens outward. The Z06 is practical — easy to get in every day.' },
        { id: 'wide_fender', name: 'Wide Fender',     x: 70, y: 52, desc: 'The Z06 has extra-wide fenders compared to the standard Corvette. More room for bigger tires.' },
        { id: 'front_wheel', name: 'Front Wheel',     x: 18, y: 74, desc: '20-inch front wheel with a special design to help cool the huge brake discs behind it.' },
        { id: 'rear_wheel',  name: 'Rear Wheel',      x: 76, y: 74, desc: 'The rear tires are 345mm wide — almost as wide as a hand. Massive grip for 670 horsepower.' },
        { id: 'rear_wing',   name: 'Rear Wing',       x: 82, y: 40, desc: 'Large adjustable wing. Can be set to different angles — flatter for top speed, steeper for grip.' }
      ]
    },

    interior: {
      photo: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=90&fit=crop',
      parts: [
        { id: 'steering',    name: 'Steering Wheel',  x: 36, y: 55, desc: 'The Z06 logo sits at the center. Buttons control drive modes, performance readouts, and voice commands.' },
        { id: 'driver_screen',name:'Driver Screen',   x: 34, y: 37, desc: '12-inch curved screen. In Track mode it shows lap times, G-force meter, and tire temperature.' },
        { id: 'hud',         name: 'Head-Up Display', x: 44, y: 25, desc: 'Projects speed and navigation onto the windshield. The driver\'s eyes stay on the road.' },
        { id: 'gear_selector',name:'Gear Selector',   x: 53, y: 62, desc: 'Flat paddle-style selector on the center console. Push forward for Drive, pull back for Reverse.' },
        { id: 'seat',        name: 'GT2 Seat',        x: 20, y: 60, desc: 'Competition-spec seat with high bolsters. Keeps the driver firmly in place during hard cornering.' },
        { id: 'center_screen',name:'Center Screen',   x: 65, y: 50, desc: '12-inch portrait touchscreen. Entertainment, navigation, and performance settings all here.' },
        { id: 'air_vent',    name: 'Air Vent',        x: 50, y: 34, desc: 'Square vents match the Corvette\'s sharp, angular design language.' },
        { id: 'pedals',      name: 'Pedals',          x: 30, y: 80, desc: 'Brushed aluminum sport pedals. Large enough to press accurately even at very high speed.' }
      ]
    }
  }
];
