window.CARS = [
  {
    id: 'huracan',
    brand: 'Lamborghini',
    model: 'Huracán',
    color: '#C8A800',

    exterior: {
      photo: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&q=90&fit=crop',
      parts: [
        { id: 'hood',       name: 'Hood',           x: 28, y: 38, desc: 'The cover over the engine at the front of the car.' },
        { id: 'headlight',  name: 'Headlight',      x: 14, y: 44, desc: 'Lights up the road at night. Lamborghinis have sharp Y-shaped headlights.' },
        { id: 'grille',     name: 'Front Grille',   x: 18, y: 55, desc: 'The opening that lets cool air into the engine.' },
        { id: 'fender',     name: 'Front Fender',   x: 22, y: 52, desc: 'The curved panel above the front wheel.' },
        { id: 'door',       name: 'Door',           x: 50, y: 48, desc: 'Lamborghini doors open upward like scissors. They are called scissor doors.' },
        { id: 'sill',       name: 'Side Sill',      x: 48, y: 68, desc: 'The low panel running under the doors. Helps air flow smoothly under the car.' },
        { id: 'wheel',      name: 'Wheel',          x: 23, y: 72, desc: 'The metal rim that holds the tire. Usually made from lightweight aluminum.' },
        { id: 'tire',       name: 'Tire',           x: 17, y: 78, desc: 'Made of rubber. The only part of the car that touches the road.' },
        { id: 'rear_wheel', name: 'Rear Wheel',     x: 76, y: 72, desc: 'The back wheel. On the Huracán, the engine sends power to all 4 wheels.' },
        { id: 'spoiler',    name: 'Rear Spoiler',   x: 82, y: 38, desc: 'Pushes air down on the car at high speed. More grip. Faster corners.' },
        { id: 'exhaust',    name: 'Exhaust',        x: 80, y: 65, desc: 'Where burnt gases leave the engine. Sports cars have large exhausts for a louder sound.' },
        { id: 'mirror',     name: 'Wing Mirror',    x: 36, y: 42, desc: 'The mirror on the side of the car. The driver uses it to see behind them.' },
        { id: 'rear_fender',name: 'Rear Fender',    x: 70, y: 50, desc: 'The wide curved panel above the rear wheel. Wider = more room for bigger tires.' },
        { id: 'windshield', name: 'Windshield',     x: 44, y: 34, desc: 'The large glass at the front. Protects the driver from wind and rain.' }
      ]
    },

    interior: {
      photo: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=900&q=90&fit=crop',
      parts: [
        { id: 'steering',   name: 'Steering Wheel', x: 38, y: 55, desc: 'The driver turns this to steer the car left and right.' },
        { id: 'dashboard',  name: 'Dashboard',      x: 55, y: 45, desc: 'The panel in front of the driver. Shows speed, engine RPM, and warnings.' },
        { id: 'speedo',     name: 'Speedometer',    x: 35, y: 42, desc: 'Shows how fast the car is going. The Huracán goes up to 202 mph.' },
        { id: 'gear',       name: 'Gear Selector',  x: 52, y: 65, desc: 'Used to choose Park, Reverse, Neutral, or Drive.' },
        { id: 'seat',       name: 'Seat',           x: 25, y: 65, desc: 'The driver\'s seat. Sports car seats are bucket-shaped to hold you in during fast corners.' },
        { id: 'screen',     name: 'Center Screen',  x: 62, y: 52, desc: 'The touchscreen. Controls navigation, music, and car settings.' },
        { id: 'vent',       name: 'Air Vent',       x: 48, y: 38, desc: 'Blows cool or warm air into the cabin. Keeps the driver comfortable.' },
        { id: 'pedals',     name: 'Pedals',         x: 32, y: 80, desc: 'Three pedals on the floor. Gas pedal, brake pedal, and clutch pedal.' },
        { id: 'seatbelt',   name: 'Seatbelt',       x: 18, y: 52, desc: 'Keeps the driver safe in a crash. Always worn. Even in a Lamborghini.' },
        { id: 'door_int',   name: 'Door Panel',     x: 12, y: 60, desc: 'The inside of the door. Has the window button and door handle.' }
      ]
    }
  },

  {
    id: 'ferrari_sf90',
    brand: 'Ferrari',
    model: 'SF90 Stradale',
    color: '#DC0000',

    exterior: {
      photo: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=900&q=90&fit=crop',
      parts: [
        { id: 'hood',       name: 'Hood',           x: 30, y: 40, desc: 'The cover over the engine. On the SF90 the engine is in the middle of the car, not here.' },
        { id: 'headlight',  name: 'Headlight',      x: 15, y: 46, desc: 'Ferrari headlights are slim and sharp. The SF90 uses LED headlights.' },
        { id: 'grille',     name: 'Front Grille',   x: 20, y: 58, desc: 'Large opening to cool the brakes and the electric motors at the front.' },
        { id: 'door',       name: 'Door',           x: 48, y: 46, desc: 'Regular hinged door. Opens outward. Red is Ferrari\'s signature color.' },
        { id: 'wheel',      name: 'Wheel',          x: 22, y: 72, desc: 'Carbon fiber wheels available. Extremely light. Saves weight for better performance.' },
        { id: 'tire',       name: 'Tire',           x: 16, y: 78, desc: 'Wide Michelin Pilot Sport tires. Designed specifically for the SF90.' },
        { id: 'rear_wheel', name: 'Rear Wheel',     x: 75, y: 72, desc: 'Rear wheel driven by the V8 engine and one electric motor together.' },
        { id: 'spoiler',    name: 'Active Spoiler', x: 80, y: 36, desc: 'Moves automatically at speed. Rises for downforce. Lowers for top speed.' },
        { id: 'exhaust',    name: 'Exhaust',        x: 78, y: 68, desc: 'Center-exit exhaust. Three pipes exit at the back center — a Ferrari signature.' },
        { id: 'mirror',     name: 'Wing Mirror',    x: 35, y: 40, desc: 'Cameras replace mirrors on some Ferrari models. Reduces wind resistance.' },
        { id: 'windshield', name: 'Windshield',     x: 44, y: 32, desc: 'Wrap-around windshield for wide driver visibility.' },
        { id: 'diffuser',   name: 'Rear Diffuser',  x: 82, y: 72, desc: 'The shaped panel under the rear. Speeds up air under the car to create downforce.' },
        { id: 'fender',     name: 'Front Fender',   x: 24, y: 50, desc: 'Smooth curved shape designed in a computer to reduce air drag.' },
        { id: 'rear_fender',name: 'Rear Fender',    x: 70, y: 48, desc: 'Wide rear fenders to cover the large rear tires.' }
      ]
    },

    interior: {
      photo: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=900&q=90&fit=crop',
      parts: [
        { id: 'steering',   name: 'Steering Wheel', x: 40, y: 58, desc: 'Ferrari steering wheels have buttons for everything — lights, wipers, driving mode — so hands never leave the wheel.' },
        { id: 'dashboard',  name: 'Dashboard',      x: 60, y: 42, desc: 'Almost entirely digital. All screens, no dials.' },
        { id: 'speedo',     name: 'Digital Cluster', x: 38, y: 40, desc: 'A curved screen in front of the driver. Shows speed, gear, power from each motor.' },
        { id: 'hud',        name: 'Heads-Up Display',x: 44, y: 28, desc: 'Projects speed and navigation onto the windshield so the driver never looks away from the road.' },
        { id: 'gear',       name: 'Manettino Dial', x: 55, y: 60, desc: 'Ferrari\'s famous driving mode switch. Changes between Wet, Sport, Race, and more.' },
        { id: 'seat',       name: 'Racing Seat',    x: 22, y: 62, desc: 'Carbon fiber shell seat. Extremely light and strong. Holds driver firm in corners.' },
        { id: 'screen',     name: 'Passenger Screen',x: 70, y: 50, desc: 'A screen for the passenger showing car data, navigation, or entertainment.' },
        { id: 'vent',       name: 'Air Vent',       x: 50, y: 36, desc: 'Integrated into the dashboard design. Almost invisible.' },
        { id: 'seatbelt',   name: 'Seatbelt',       x: 16, y: 50, desc: 'Red seatbelts match Ferrari racing heritage. Same job as any car — keeps you safe.' },
        { id: 'pedals',     name: 'Pedals',         x: 34, y: 82, desc: 'Aluminum pedals. Gas and brake only — the SF90 has an automatic gearbox.' }
      ]
    }
  },

  {
    id: 'mclaren_750s',
    brand: 'McLaren',
    model: '750S',
    color: '#FF6B00',

    exterior: {
      photo: 'https://images.unsplash.com/photo-1580414057403-c5f451f30e1c?w=900&q=90&fit=crop',
      parts: [
        { id: 'hood',       name: 'Front Clamshell',x: 25, y: 38, desc: 'The entire front of the McLaren opens as one piece — called a clamshell. Easy access to everything.' },
        { id: 'headlight',  name: 'Headlight',      x: 13, y: 44, desc: 'McLaren headlights wrap around the corner of the car. Very wide for maximum visibility.' },
        { id: 'air_intake', name: 'Air Intake',     x: 55, y: 35, desc: 'The large opening behind the door. Feeds cold air directly to the engine behind the driver.' },
        { id: 'door',       name: 'Dihedral Door',  x: 45, y: 44, desc: 'McLaren doors open upward and outward. Called dihedral doors. Easy to get in and out in tight spaces.' },
        { id: 'sill',       name: 'Side Sill',      x: 46, y: 68, desc: 'Aerodynamic shape that guides air from the front to the rear of the car.' },
        { id: 'wheel',      name: 'Front Wheel',    x: 20, y: 72, desc: '20-inch forged aluminum wheels. Strong and light.' },
        { id: 'tire',       name: 'Front Tire',     x: 14, y: 78, desc: 'Pirelli P Zero tires. The front tires are narrower than the rear — for steering precision.' },
        { id: 'rear_wheel', name: 'Rear Wheel',     x: 76, y: 72, desc: 'Rear tires are wider than fronts. More rubber = more grip for the 740 horsepower.' },
        { id: 'active_wing',name: 'Active Rear Wing',x: 80, y: 34, desc: 'Moves automatically 100 times per second. Adjusts angle for grip in corners and braking.' },
        { id: 'exhaust',    name: 'Exhaust',        x: 82, y: 62, desc: 'Twin center exhausts. Titanium — extremely light and resistant to heat.' },
        { id: 'diffuser',   name: 'Rear Diffuser',  x: 84, y: 72, desc: 'Large black panel under the rear. Generates downforce by accelerating airflow under the car.' },
        { id: 'mirror',     name: 'Wing Mirror',    x: 33, y: 40, desc: 'Small and aerodynamic. Shaped to reduce wind noise and drag.' },
        { id: 'windshield', name: 'Windshield',     x: 42, y: 30, desc: 'Wraps around the cockpit. Gives the driver a very wide field of view.' },
        { id: 'mono_cell',  name: 'Carbon Chassis', x: 50, y: 55, desc: 'Underneath the body panels is a carbon fiber safety cell. Incredibly strong, extremely light.' }
      ]
    },

    interior: {
      photo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=90&fit=crop',
      parts: [
        { id: 'steering',   name: 'Steering Wheel', x: 36, y: 55, desc: 'Flat-bottomed for more legroom. Buttons control drive modes, launch control, and indicators.' },
        { id: 'dashboard',  name: 'Dashboard',      x: 55, y: 42, desc: 'Wrapped in Alcantara — a suede-like material that is soft to touch and doesn\'t reflect glare.' },
        { id: 'speedo',     name: 'Driver Display', x: 34, y: 38, desc: 'All digital screen that tilts toward the driver. Shows speed, gears, power, and lap times.' },
        { id: 'gear',       name: 'Gear Selector',  x: 50, y: 62, desc: 'A rotary dial on the center console. Twist to select drive, reverse, or neutral.' },
        { id: 'seat',       name: 'Seat',           x: 22, y: 60, desc: 'Fixed carbon fiber shell with removable cushions. The seat is part of the car structure.' },
        { id: 'screen',     name: 'Infotainment Screen', x: 60, y: 52, desc: 'Portrait-style touchscreen for navigation, phone, and car settings.' },
        { id: 'vent',       name: 'Air Vent',       x: 46, y: 34, desc: 'Round vents inspired by jet aircraft. Rotate to direct airflow exactly where you want.' },
        { id: 'seatbelt',   name: 'Seatbelt',       x: 15, y: 48, desc: 'Standard three-point seatbelt. Safety first, always.' },
        { id: 'pedals',     name: 'Pedals',         x: 30, y: 80, desc: 'Aluminum alloy pedals. Precisely positioned for heel-and-toe technique.' },
        { id: 'roof',       name: 'Glass Roof Panel',x: 50, y: 18, desc: 'Optional glass roof. Lets light in and makes the cabin feel more open.' }
      ]
    }
  },

  {
    id: 'corvette_z06',
    brand: 'Corvette',
    model: 'Z06',
    color: '#0052A5',

    exterior: {
      photo: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=900&q=90&fit=crop',
      parts: [
        { id: 'hood',       name: 'Hood',           x: 30, y: 36, desc: 'The Z06 hood has a large vent in the center. Lets hot air escape from the engine bay.' },
        { id: 'headlight',  name: 'Headlight',      x: 14, y: 45, desc: 'Full LED headlights in a four-circle design. The Corvette\'s signature look.' },
        { id: 'grille',     name: 'Front Grille',   x: 20, y: 56, desc: 'Wide open grille to feed cold air to the radiator and brakes.' },
        { id: 'fender',     name: 'Front Fender',   x: 22, y: 50, desc: 'Wide flared fenders to fit larger tires. The Z06 is wider than a standard Corvette.' },
        { id: 'door',       name: 'Door',           x: 48, y: 46, desc: 'Standard hinged door. The Corvette is practical — easy to get in and out.' },
        { id: 'wheel',      name: 'Front Wheel',    x: 20, y: 72, desc: '20-inch front wheels with a special pattern to help cool the massive brakes.' },
        { id: 'tire',       name: 'Front Tire',     x: 14, y: 78, desc: 'Michelin Pilot Sport 4S. Front tires are 275mm wide.' },
        { id: 'rear_wheel', name: 'Rear Wheel',     x: 76, y: 73, desc: '21-inch rear wheels. Rear tires are 345mm wide — extremely wide for maximum grip.' },
        { id: 'spoiler',    name: 'Rear Wing',      x: 80, y: 36, desc: 'Large adjustable rear wing. Can be set to different angles for different tracks.' },
        { id: 'exhaust',    name: 'Quad Exhausts',  x: 75, y: 68, desc: 'Four exhaust pipes — two on each side. The flat-plane V8 makes a unique high-pitched sound through them.' },
        { id: 'vent',       name: 'Hood Vent',      x: 32, y: 30, desc: 'Extracts hot air from the engine bay to prevent overheating.' },
        { id: 'mirror',     name: 'Wing Mirror',    x: 36, y: 40, desc: 'Camera-based mirror system available. A screen replaces the glass.' },
        { id: 'windshield', name: 'Windshield',     x: 46, y: 30, desc: 'Panoramic windshield for excellent forward visibility.' },
        { id: 'diffuser',   name: 'Rear Diffuser',  x: 82, y: 74, desc: 'Aggressive carbon fiber diffuser. Works with the wing to create race car levels of downforce.' }
      ]
    },

    interior: {
      photo: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=90&fit=crop',
      parts: [
        { id: 'steering',   name: 'Steering Wheel', x: 38, y: 55, desc: 'Flat-bottom wheel with a large Z06 logo. Buttons control the performance settings.' },
        { id: 'dashboard',  name: 'Dashboard',      x: 58, y: 40, desc: 'Driver-focused design. Everything angled toward the driver. Passenger gets their own side.' },
        { id: 'speedo',     name: 'Driver Display', x: 36, y: 38, desc: '12-inch curved screen. Customizable. Track mode shows lap times, G-forces, and tire temps.' },
        { id: 'heads_up',   name: 'Head-Up Display',x: 44, y: 26, desc: 'Projects driving information onto the windshield. Driver never needs to look down.' },
        { id: 'gear',       name: 'Gear Selector',  x: 54, y: 62, desc: 'Flat paddle-style selector. Tap forward for drive, back for reverse.' },
        { id: 'seat',       name: 'GT2 Seat',       x: 22, y: 60, desc: 'Competition seats with large bolsters. Holds the driver firmly during high-G cornering.' },
        { id: 'screen',     name: 'Center Screen',  x: 65, y: 50, desc: '12-inch portrait screen for entertainment and car settings.' },
        { id: 'vent',       name: 'Air Vent',       x: 50, y: 34, desc: 'Square vents match the Corvette\'s angular design language.' },
        { id: 'seatbelt',   name: 'Seatbelt',       x: 14, y: 50, desc: 'Available in red to match performance trim options.' },
        { id: 'pedals',     name: 'Pedals',         x: 32, y: 80, desc: 'Aluminum sport pedals. Large and easy to press precisely at high speed.' }
      ]
    }
  }
];
