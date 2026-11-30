export type ProjectImage = { src: string; alt: string; caption?: string };
export type ProjectVideo = { src: string; caption?: string };

export type ProjectVariant = {
  name: string;
  description: string;
  images: ProjectImage[];
  // Short, muted, looping demo clip (no sound needed) shown alongside the gallery.
  video?: ProjectVideo;
  specs?: { label: string; value: string }[];
};

// One dated entry in an ongoing project's build log, e.g. "Dec 3, 2025: first breadboard prototype".
export type BuildLogEntry = {
  date: string;
  title: string;
  description: string;
  images?: ProjectImage[];
  // One or more short, muted, looping demo clips, shown side by side.
  videos?: ProjectVideo[];
};

// A distinct software mode/feature within a project, briefly described (e.g. the turret's
// separate motion-tracking, color-masking, and object-recognition vision modes).
export type ProjectMode = { title: string; description: string };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  featured: boolean;
  year: string;
  tools: string[];
  role: string;
  summary: string;
  highlights: string[];
  modes?: ProjectMode[];
  specs?: { label: string; value: string }[];
  links?: { label: string; href: string }[];
  coverGradient: [string, string];
  // Real photo/screenshot used on the card + detail hero instead of the gradient placeholder.
  coverImage?: ProjectImage;
  // Sub-builds of the same project (e.g. astable vs. bistable versions), each with its own gallery.
  variants?: ProjectVariant[];
  // Simple flat image gallery for single-story projects that don't need the variants split.
  gallery?: ProjectImage[];
  // Chronological log of iterations for an ongoing project, oldest first.
  buildLog?: BuildLogEntry[];
  // Flags an actively evolving project so the UI can show a "Work in Progress" badge.
  inProgress?: boolean;
  // Marks fictional placeholder projects so the UI can flag them clearly.
  // Remove this field (or set to false) once you swap in a real project.
  isExample?: boolean;
};

// Real projects. Set `isExample: true` on an entry to flag it as an illustrative
// placeholder instead (shows a badge and banner) until it's swapped for real work.
export const projects: Project[] = [
  {
    slug: "tic-tac-toe-game",
    title: "Interactive Tic-Tac-Toe Board",
    tagline: "A physical tic-tac-toe game, rebuilt and documented through multiple hardware iterations",
    category: "Electronics",
    featured: true,
    year: "2025-2026",
    tools: [
      "Toggle switches",
      "RGB LEDs",
      "Breadboard",
      "Soldering",
      "Arduino",
      "ESP32",
      "Joystick module",
      "WS2812B LEDs",
      "OLED Display",
      "Logic Level Shifter",
      "SolidWorks/FreeCAD",
      "3D Printing",
    ],
    role: "Sole designer: circuit design, prototyping, iteration",
    summary:
      "An ongoing project to build a physical, hardware-based tic-tac-toe game. Rather than only showing a finished result, this project is documented iteration by iteration, starting from its first breadboard prototype and updated as more work is done.",
    highlights: [
      "Documenting the full design process from first prototype through later revisions, not just a polished final result",
      "Evolved from purely discrete toggle-switch and RGB LED circuits to an Arduino-driven build with joystick input",
    ],
    coverGradient: ["#a9835a", "#2b2018"],
    coverImage: {
      src: "/projects/tic-tac-toe/finished-prototype.jpeg",
      alt: "Finished tic-tac-toe prototype in its labeled 3D-printed housing",
    },
    buildLog: [
      {
        date: "December 3, 2025",
        title: "First version: toggle-switch prototype (Electronics course final project)",
        description:
          "Nine independent 3-way toggle switch, RGB LED, and resistor circuits, all tied to a common ground and power supply. Flipping a switch one direction diverts power to light the RGB LED one color; the third pin on each switch isn't used. Built on breadboards, with light soldering on the toggle switch contacts.",
        images: [
          {
            src: "/projects/tic-tac-toe/toggle-proto-1.jpeg",
            alt: "Toggle switch and RGB LED breadboard prototype, wide view",
            caption: "Toggle Proto 1",
          },
          {
            src: "/projects/tic-tac-toe/toggle-proto-2.jpeg",
            alt: "Toggle switch and RGB LED breadboard prototype, near the oscilloscope",
            caption: "Toggle Proto 2",
          },
        ],
      },
      {
        date: "March 6, 2026",
        title: "Switched to an Arduino and joystick for analog control",
        description:
          "Moved off manual toggle switches to an Arduino microcontroller, adding a joystick for analog control over the LEDs. Wrote a program that tracks the LEDs in an array, follows which one the joystick is hovering over, and lights it up on joystick button press.",
        videos: [
          {
            src: "/projects/tic-tac-toe/joystick-test.mp4",
            caption: "Joystick-controlled LED test",
          },
        ],
      },
      {
        date: "March 17, 2026",
        title: "Switched to individually addressable WS2812B LEDs",
        description:
          "Moved to WS2812B individually addressable LED strips. The strip was cut into segments and spliced back together with jumper wires to form the tic-tac-toe grid layout.",
        images: [
          {
            src: "/projects/tic-tac-toe/ws2812b-splice.jpeg",
            alt: "Three WS2812B LED strip segments spliced together with jumper wires",
            caption: "Spliced WS2812B segments",
          },
        ],
      },
      {
        date: "March 23, 2026",
        title: "Designed the 3D-printed shell in CAD",
        description:
          "Modeled the shell's two main parts: a base and a 3x3 grid piece with square diffusing-plate cavities, designed the day before it was printed.",
        images: [
          {
            src: "/projects/tic-tac-toe/base-shell-model.png",
            alt: "CAD model of the tic-tac-toe shell's base piece",
            caption: "Base shell model",
          },
          {
            src: "/projects/tic-tac-toe/grid-shell-model.png",
            alt: "CAD model of the tic-tac-toe shell's 3x3 grid piece",
            caption: "Grid shell model",
          },
        ],
      },
      {
        date: "March 24, 2026",
        title: "Custom 3D-printed shell and diffusing plates",
        description:
          "Designed and printed a custom housing to hold and protect the LED grid, with millimeter-thick white PLA diffusing plates over each square so the LEDs underneath illuminate the whole square instead of showing up as a single colored dot.",
        images: [
          {
            src: "/projects/tic-tac-toe/3d-printed-shell.jpeg",
            alt: "3D-printed shell with white PLA diffusing plates over the 3x3 LED grid",
            caption: "3D-printed shell with diffusing plates",
          },
        ],
      },
      {
        date: "May 19, 2026",
        title: "First playable game version, and an Arduino RAM wall",
        description:
          "Got the first full playable version running: joystick input, the LED grid, and a restart button, all on an Arduino. Ran into the Uno's 2 KB of RAM almost immediately, and trying to add an OLED display on top of the game logic exceeded it.",
        videos: [
          {
            src: "/projects/tic-tac-toe/first-version-game.mp4",
            caption: "First playable version",
          },
        ],
      },
      {
        date: "May 21, 2026",
        title: "Win and draw end-game animations",
        description:
          "Added end-game animations: a win pulses the winning permutation in the winner's color, and a draw flashes the whole grid yellow before clearing the board in a snaking reset animation of white lights.",
        videos: [
          {
            src: "/projects/tic-tac-toe/win-animation.mp4",
            caption: "Win animation",
          },
          {
            src: "/projects/tic-tac-toe/draw-animation.mp4",
            caption: "Draw animation",
          },
        ],
      },
      {
        date: "May 22, 2026",
        title: "Hit a major flickering bug while adding the OLED",
        description:
          "While trying to add the OLED display, LEDs at the end of the strip started flickering red, green, and blue on their own, suggesting the data line was acting like an antenna and picking up noise. Spent a long time revising the program trying to track it down, with the OLED's I2C communication seeming like the likely source. This turned out to be the project's biggest obstacle by far, and the reason for a long break before coming back to it.",
        videos: [
          {
            src: "/projects/tic-tac-toe/flickering-bug.mp4",
            caption: "Flickering bug",
          },
        ],
      },
      {
        date: "May 24, 2026",
        title: "Original color selection screen",
        description:
          "Before the game starts, 9 different colors would light up across the grid and the two players would take turns selecting one to play with. The pulsing selection cursor was hard to see against the solid colors and the whole screen wasn't visually appealing, so this approach was later replaced.",
        videos: [
          {
            src: "/projects/tic-tac-toe/original-color-selection.mp4",
            caption: "Original color selection",
          },
        ],
      },
      {
        date: "October 14, 2026",
        title: "Fixed the flickering: shorter data line and a level shifter",
        description:
          "Came back to the project after the long break, reassembled the circuitry, and significantly shortened the LED data line to cut down on noise pickup. Added a logic level shifter to bring the 3.3 V control signal up to 5 V, and worked out the RC time constant for that conversion to confirm the shifted signal would still switch fast enough for the LED timing.",
        images: [
          {
            src: "/projects/tic-tac-toe/reassembled-setup.jpeg",
            alt: "Reassembled tic-tac-toe circuit with a shortened LED data line and a level shifter",
            caption: "Reassembled setup with level shifter",
          },
        ],
      },
      {
        date: "October 15, 2026",
        title: "Redesigned color selection: 7 colors, scroll wheel layout",
        description:
          "Cut the color count from 9 down to 7, dropping green/lime and pink/purple since each pair looked too similar to tell apart. Replaced the cluttered 9-at-once screen with a scroll wheel layout: the currently highlighted color sits in the middle of the board, with the next and previous options previewed on either side. The OLED shows \"Player 1 Color: ___\", filling in the blank with whatever color is highlighted, then switches to Player 2 once Player 1 has picked, before the game begins as normal.",
        videos: [
          {
            src: "/projects/tic-tac-toe/color-scroll-wheel.mp4",
            caption: "Color scroll wheel selection",
          },
        ],
      },
      {
        date: "October 15, 2026",
        title: "Mode and difficulty menus",
        description:
          "Added joystick-controlled OLED menus ahead of color selection: a mode menu to choose 1 Player or 2 Player, and, if 1 Player is selected, a difficulty menu to choose the CPU's level (Easy, Medium, or Hard).",
        images: [
          {
            src: "/projects/tic-tac-toe/mode-menu.jpeg",
            alt: "OLED menu reading Mode: 1 Player, 2 Player",
            caption: "Mode menu",
          },
          {
            src: "/projects/tic-tac-toe/difficulty-menu.jpeg",
            alt: "OLED menu reading Level: Easy, Medium, Hard",
            caption: "Difficulty menu",
          },
        ],
      },
      {
        date: "October 15, 2026",
        title: "CPU opponent with three difficulty levels",
        description:
          "Wrote the CPU's move logic as a priority check: look for any move that wins immediately, then any move that blocks the opponent from winning, then take the center if it's open, then a corner, then any open square. Easy mode ignores this and places randomly. Medium mode follows it but occasionally makes a mistake. Hard mode follows it perfectly, playing an unbeatable game where the best a human opponent can do is tie.",
        videos: [
          {
            src: "/projects/tic-tac-toe/cpu-test-game.mp4",
            caption: "CPU opponent test",
          },
        ],
      },
      {
        date: "October 20, 2026",
        title: "KiCad schematic",
        description:
          "Designed a full schematic for the circuit: the ESP32 DevKit, OLED screen, joystick, buzzer, pushbuttons, and the level shifter with its RC network, all tied together in KiCad.",
        images: [
          {
            src: "/projects/tic-tac-toe/pcb-schematic.png",
            alt: "KiCad schematic of the ESP32, OLED, joystick, buzzer, and level shifter circuit",
            caption: "KiCad schematic",
          },
        ],
      },
      {
        date: "October 27, 2026",
        title: "PCB layout and 3D preview",
        description:
          "Laid out a PCB from the schematic, routing the ESP32, OLED, joystick, buzzer, pushbuttons, LED data line, and level shifter onto a single board, and rendered a 3D preview of the finished design in KiCad.",
        images: [
          {
            src: "/projects/tic-tac-toe/pcb-layout.png",
            alt: "KiCad PCB layout for the tic-tac-toe circuit board",
            caption: "PCB layout",
          },
          {
            src: "/projects/tic-tac-toe/pcb-3d-preview.png",
            alt: "3D render of the tic-tac-toe PCB",
            caption: "3D board preview",
          },
        ],
      },
      {
        date: "November 11, 2026",
        title: "Bare PCBs back from fab",
        description:
          "Received the manufactured boards and checked the top and bottom copper against the layout before starting to populate any components.",
        images: [
          {
            src: "/projects/tic-tac-toe/pcb-top.jpeg",
            alt: "Top side of the bare manufactured tic-tac-toe PCB",
            caption: "PCB top",
          },
          {
            src: "/projects/tic-tac-toe/pcb-bottom.jpeg",
            alt: "Bottom side of the bare manufactured tic-tac-toe PCB",
            caption: "PCB bottom",
          },
        ],
      },
      {
        date: "November 13, 2026",
        title: "Soldered board",
        description:
          "Populated and soldered the board: ESP32, OLED, joystick, pushbuttons, level shifter, and the LED grid all wired in and running on real hardware for the first time.",
        images: [
          {
            src: "/projects/tic-tac-toe/pcb-soldered.jpeg",
            alt: "Fully soldered tic-tac-toe PCB running on the bench",
            caption: "Soldered board",
          },
        ],
      },
      {
        date: "November 14, 2026",
        title: "Board mounted in housing",
        description:
          "Mounted the finished board back inside the 3D-printed housing with the OLED, joystick, and LED grid all lined up, running a full game against the CPU opponent.",
        images: [
          {
            src: "/projects/tic-tac-toe/pcb-in-housing.jpeg",
            alt: "Soldered tic-tac-toe PCB mounted inside its 3D-printed housing",
            caption: "Board in housing",
          },
        ],
      },
      {
        date: "November 16, 2026",
        title: "Finished prototype",
        description:
          "Finished the housing, with a labeled front panel, X and O markers, and cutouts for the OLED, joystick, pushbuttons, and LED grid.",
        images: [
          {
            src: "/projects/tic-tac-toe/finished-prototype.jpeg",
            alt: "Finished tic-tac-toe prototype in its labeled 3D-printed housing",
            caption: "Finished prototype",
          },
        ],
      },
    ],
  },
  {
    slug: "defense-turret",
    title: "Autonomous Defense Turret",
    tagline: "A camera-aimed turret that acquires and tracks targets with a two-axis PID gimbal",
    category: "Controls / Robotics",
    featured: true,
    year: "2026",
    tools: ["Python", "OpenCV", "PID Control", "Servo Motors", "Ultrasonic Sensor", "ESP32-CAM", "SolidWorks"],
    role: "Sole designer: computer vision, controls, electronics",
    summary:
      "An all-in-one turret project combining computer vision, closed-loop PID control, and distance sensing on a two-axis (pan and tilt) servo gimbal. The plan is to detect and center a target in frame using multiple detection modes (motion tracking, color masking, and YOLO object detection), range it with an ultrasonic sensor, and eventually fire a NERF launcher with a trajectory calculated from the tilt angle (via an accelerometer/gyroscope module) and the measured distance. This is being built and documented one subsystem at a time.",
    highlights: [
      "Writing and testing the vision algorithms (motion tracking, color masking, YOLO) in Python/OpenCV against a laptop webcam before moving them onto the turret's onboard camera",
      "Currently working through a resolution/latency tradeoff on the ESP32-CAM module, whose wireless video transmission has enough delay to hurt live tracking at higher quality settings",
    ],
    modes: [
      {
        title: "Motion tracking",
        description:
          "Diffs consecutive grayscale frames and thresholds the result to find movement, then tracks the centroid of the thresholded region using image moments.",
      },
      {
        title: "Color masking",
        description:
          "Thresholds the frame in HSV space against a selectable color range (red, orange, yellow, green, or blue) and tracks the centroid of the resulting mask.",
      },
      {
        title: "Object recognition",
        description:
          "Runs a YOLOv8 model (via Ultralytics) on each frame and locks onto the largest detected person in view.",
      },
    ],
    specs: [
      { label: "Degrees of freedom", value: "2 (pan + tilt)" },
      { label: "Detection modes (planned)", value: "Motion, color mask, YOLO" },
      { label: "Ranging", value: "Ultrasonic" },
      { label: "Planned launcher", value: "NERF, trajectory-calculated" },
    ],
    coverGradient: ["#a9835a", "#2b2018"],
    coverImage: {
      src: "/projects/defense-turret/lazy-susan-bearing-cover.png",
      alt: "CAD model of a turret base built around a Lazy Susan bearing",
    },
    inProgress: true,
    buildLog: [
      {
        date: "May 12, 2026",
        title: "Ultrasonic distance sensing test",
        description:
          "Wired an HC-SR04 ultrasonic sensor to a breadboard with a 0.96\" OLED display showing live distance in centimeters, tested by moving an obstruction toward and away from the sensor.",
        videos: [
          {
            src: "/projects/defense-turret/ultrasonic-distance-test.mp4",
            caption: "Ultrasonic distance test",
          },
        ],
      },
      {
        date: "May 13, 2026",
        title: "Servo-driven survey mode sweep",
        description:
          "Mounted the ultrasonic sensor on a servo set to rotate in increments across its 180-degree range, stopping and reversing direction at each end. The OLED displays the distance to whatever is in front of the sensor in centimeters, and turns off past a roughly 30 cm threshold to filter out background clutter. In this test, the sweep picked up a water bottle sitting on the table as it panned across it.",
        videos: [
          {
            src: "/projects/defense-turret/survey-mode-test.mp4",
            caption: "Survey mode sweep test",
          },
        ],
      },
      {
        date: "May 2026",
        title: "Mechanical design for the rotating base",
        description:
          "Designed the mechanical parts for the turret's pan axis in CAD: a base built around a Lazy Susan bearing for smooth rotation, a custom servo horn and housing to drive it, and a second iteration of the turret base plate with a mounting bracket.",
        images: [
          {
            src: "/projects/defense-turret/lazy-susan-bearing-base.png",
            alt: "CAD model of a turret base built around a Lazy Susan bearing",
            caption: "Lazy Susan bearing base",
          },
          {
            src: "/projects/defense-turret/servo-horn.png",
            alt: "CAD model of a custom servo horn",
            caption: "Servo horn",
          },
          {
            src: "/projects/defense-turret/servo-housing.png",
            alt: "CAD model of a servo housing bracket",
            caption: "Servo housing",
          },
          {
            src: "/projects/defense-turret/turret-base-2.png",
            alt: "CAD model of the second iteration of the turret base plate",
            caption: "Turret base, v2",
          },
        ],
      },
    ],
  },
  {
    slug: "555-timer-led-pcbs",
    title: "555 Timer Driven LED PCBs",
    tagline: "Astable and bistable 555 timer circuits, each designed as a KiCad schematic and PCB",
    category: "Analog Design",
    featured: true,
    year: "2026",
    tools: ["KiCad", "555 Timer IC", "Soldering"],
    role: "Sole designer: schematic, PCB layout, prototype",
    summary:
      "A pair of small 555 timer boards, one bistable and one astable, each designed from schematic through PCB layout in KiCad and hand-soldered as a prototype. The bistable version uses two pushbuttons to manually latch an LED on and off, acting as a simple set-reset flip-flop. The astable version free-runs as an oscillator, blinking two banks of LEDs on its own.",
    highlights: [
      "Designed the bistable 555 timer schematic in KiCad, using pin 4 (RST) and the tied THRES/TRIG inputs (pins 2 & 6) as manual reset and set pushbuttons to latch the LED on and off",
      "Designed the astable 555 timer schematic in KiCad, using an RC timing network (R1, R2, and a timing capacitor) to free-run the timer and blink two banks of LEDs off its output",
      "Laid out 2-layer PCBs in KiCad for both circuits and rendered 3D previews of each board before fabrication",
      "Hand-soldered dead-bug style prototypes of both circuits directly on the ICs' leads to validate each design before committing to a board",
    ],
    specs: [{ label: "Supply", value: "+5 V" }],
    coverGradient: ["#a9835a", "#2b2018"],
    coverImage: {
      src: "/projects/555-timer-led-pcbs/bistable-pcb-render.png",
      alt: "3D render of the bistable 555 timer PCB",
    },
    variants: [
      {
        name: "Bistable version",
        description:
          "Two pushbuttons act as manual set/reset inputs: one latches the LED on, and the other resets it off, using the 555's RST pin and tied TRIG/THRES pins instead of the usual RC timing network.",
        specs: [
          { label: "Pull-up resistors", value: "1 kΩ (R1, R2)" },
          { label: "LED resistor", value: "330 Ω (R3)" },
          { label: "Decoupling cap", value: "0.1 µF" },
        ],
        images: [
          {
            src: "/projects/555-timer-led-pcbs/bistable-schematic.png",
            alt: "Bistable 555 timer KiCad schematic",
            caption: "KiCad schematic",
          },
          {
            src: "/projects/555-timer-led-pcbs/bistable-pcb-layout.png",
            alt: "Bistable 555 timer PCB layout in KiCad",
            caption: "PCB layout",
          },
          {
            src: "/projects/555-timer-led-pcbs/bistable-pcb-render.png",
            alt: "3D render of the bistable 555 timer PCB",
            caption: "3D board render",
          },
          {
            src: "/projects/555-timer-led-pcbs/bistable-prototype.jpeg",
            alt: "Hand-soldered dead-bug prototype of the bistable 555 timer circuit",
            caption: "Hand-soldered prototype",
          },
        ],
      },
      {
        name: "Astable version",
        description:
          "An RC timing network (R1, R2, and a timing capacitor) makes the 555 free-run as an oscillator, with its output driving two banks of LEDs so they blink on their own with no input needed.",
        specs: [
          { label: "Timing resistors", value: "15 kΩ (R1), 1 kΩ (R2)" },
          { label: "Timing capacitor", value: "1000 µF" },
          { label: "LED banks", value: "3 yellow, 3 green" },
        ],
        video: {
          src: "/projects/555-timer-led-pcbs/astable-demo.mp4",
          caption: "Prototype in action",
        },
        images: [
          {
            src: "/projects/555-timer-led-pcbs/astable-schematic.png",
            alt: "Astable 555 timer KiCad schematic",
            caption: "KiCad schematic",
          },
          {
            src: "/projects/555-timer-led-pcbs/astable-pcb-layout.png",
            alt: "Astable 555 timer PCB layout in KiCad",
            caption: "PCB layout",
          },
          {
            src: "/projects/555-timer-led-pcbs/astable-pcb-render.png",
            alt: "3D render of the astable 555 timer PCB",
            caption: "3D board render",
          },
          {
            src: "/projects/555-timer-led-pcbs/astable-prototype.jpeg",
            alt: "Hand-soldered dead-bug prototype of the astable 555 timer circuit",
            caption: "Hand-soldered prototype",
          },
        ],
      },
    ],
  },
  {
    slug: "low-noise-amplifier",
    title: "Low-Noise MEMS Microphone Amplifier",
    tagline: "A MEMS microphone preamp with multi-stage RC filtering and USB-C power, designed in KiCad",
    category: "Analog Design",
    featured: true,
    year: "2026",
    tools: ["KiCad", "Op-Amp", "MEMS Microphone", "LDO Regulator", "RC Filter Design"],
    role: "Sole designer: schematic, PCB layout",
    summary:
      "A basic low-noise amplifier built around a MEMS microphone and a dual op-amp. RC networks throughout the circuit handle DC blocking, low- and high-pass filtering, and noise suppression between gain stages. A USB-C port supplies power, which an LDO regulator steps down from 5V to 3.3V, and the amplified output is available from either a 3.5mm audio jack or a set of test headers.",
    highlights: [
      "A MEMS microphone feeds a two-stage gain stage built around a TLV9062 dual op-amp",
      "RC networks between stages handle DC blocking, low- and high-pass filtering, and noise suppression",
      "USB-C input supplies power, stepped down from 5V to 3.3V by an AMS1117-3.3 LDO regulator",
      "Output is broken out to both a 3.5mm audio jack and a set of test headers",
    ],
    specs: [
      { label: "Power input", value: "USB-C" },
      { label: "Regulated rail", value: "3.3V (AMS1117 LDO)" },
      { label: "Microphone", value: "MEMS (IM68A13)" },
      { label: "Op-amp", value: "TLV9062 (dual)" },
    ],
    coverGradient: ["#a9835a", "#2b2018"],
    coverImage: {
      src: "/projects/low-noise-amplifier/pcb-3d-preview.png",
      alt: "3D render of the low-noise MEMS microphone amplifier PCB",
    },
    inProgress: true,
    buildLog: [
      {
        date: "November 26, 2026",
        title: "Schematic design",
        description:
          "Designed the full schematic in KiCad: a MEMS microphone feeding a two-stage TLV9062 op-amp gain stage, RC networks handling DC blocking and low/high-pass filtering between stages, USB-C power regulated down to 3.3V through an AMS1117 LDO, and an output broken out to a 3.5mm audio jack and test headers.",
        images: [
          {
            src: "/projects/low-noise-amplifier/schematic.png",
            alt: "KiCad schematic of the low-noise MEMS microphone amplifier",
            caption: "KiCad schematic",
          },
        ],
      },
      {
        date: "November 29, 2026",
        title: "PCB layout and 3D preview",
        description:
          "Laid out a PCB from the schematic and rendered a 3D preview of the finished board in KiCad.",
        images: [
          {
            src: "/projects/low-noise-amplifier/pcb-layout.png",
            alt: "KiCad PCB layout for the low-noise MEMS microphone amplifier",
            caption: "PCB layout",
          },
          {
            src: "/projects/low-noise-amplifier/pcb-3d-preview.png",
            alt: "3D render of the low-noise MEMS microphone amplifier PCB",
            caption: "3D board preview",
          },
        ],
      },
    ],
  },
  {
    slug: "magnetic-chess-set",
    title: "Magnetic 3D-Printed Chess Set",
    tagline: "A fully original chess set with magnets in every piece and every board square",
    category: "3D Design & Fabrication",
    featured: true,
    year: "2026",
    tools: ["SolidWorks", "FDM 3D Printing", "Slicer software"],
    role: "Sole designer: modeling, printing, assembly",
    summary:
      "A complete chess set designed from scratch in SolidWorks and FDM printed piece by piece. Every piece and every board square has a magnet embedded inside it, so pieces snap into place on the board instead of sliding around.",
    highlights: [
      "Balanced size constraints against sculptural detail on the more complex pieces, especially the knight's head and the king and queen's crowns",
      "Designed the board as 64 individually printed squares plus a frame, using three colors total",
      "Tested every magnet's polarity before installing it, then designed magnet cavities into each piece and square so the print could be paused partway through, the magnet inserted, and the print resumed around it",
      "Modeled the knight's organic curves by tracing reference images and lofting between the traced profiles, rather than using simple primitive shapes",
    ],
    specs: [
      { label: "Pieces", value: "32, fully original design" },
      { label: "Board", value: "64 individually printed squares + frame" },
      { label: "Colors", value: "3" },
      { label: "Print process", value: "FDM, pause/resume for magnets" },
    ],
    coverGradient: ["#a9835a", "#2b2018"],
    coverImage: {
      src: "/projects/chess-set/chess-board.jpeg",
      alt: "The finished 3D-printed magnetic chess set, fully set up",
    },
    gallery: [
      {
        src: "/projects/chess-set/chess-board.jpeg",
        alt: "The full finished chess board and piece set",
        caption: "Full board",
      },
      {
        src: "/projects/chess-set/king-model.png",
        alt: "SolidWorks model of the king",
        caption: "King",
      },
      {
        src: "/projects/chess-set/queen-model.png",
        alt: "SolidWorks model of the queen",
        caption: "Queen",
      },
      {
        src: "/projects/chess-set/knight-model.png",
        alt: "SolidWorks model of the knight",
        caption: "Knight",
      },
      {
        src: "/projects/chess-set/bishop-model.png",
        alt: "SolidWorks model of the bishop",
        caption: "Bishop",
      },
      {
        src: "/projects/chess-set/rook-model.png",
        alt: "SolidWorks model of the rook",
        caption: "Rook",
      },
      {
        src: "/projects/chess-set/pawn-model.png",
        alt: "SolidWorks model of the pawn",
        caption: "Pawn",
      },
      {
        src: "/projects/chess-set/knight-magnet-cross-section.png",
        alt: "Slicer cross-section of the knight showing the magnet cavity",
        caption: "Magnet cavity, sliced cross-section",
      },
    ],
  },
  {
    slug: "weather-display",
    title: "WiFi Weather Display",
    tagline: "An ESP32 pulls live weather over WiFi and shows it on a 0.96\" OLED",
    category: "Embedded Systems",
    featured: true,
    year: "2026",
    tools: ["ESP32", "C++ (Arduino)", "0.96\" OLED", "Weather API", "Soldering", "3D Printing"],
    role: "Sole designer: firmware, soldering, enclosure",
    summary:
      "A small ESP32-based display that connects to WiFi, pulls live weather data from an online API every 60 seconds, and shows the temperature, conditions, and \"feels like\" reading on a 0.96\" OLED screen.",
    highlights: [
      "Obtained an API key and connected the ESP32 to WiFi to pull live weather data, verifying functionality with real readings on the OLED",
      "Polls the weather API on a 60-second interval and updates the OLED display automatically",
      "Soldered the OLED display directly to the ESP32 dev board's pins for a permanent, breadboard-free assembly",
      "Designed and 3D printed a custom enclosure with a cutout window for the OLED and a USB pass-through for power",
    ],
    specs: [
      { label: "Microcontroller", value: "ESP32" },
      { label: "Display", value: "0.96\" OLED" },
      { label: "Update interval", value: "60 s" },
      { label: "Connectivity", value: "WiFi + weather API" },
    ],
    coverGradient: ["#a9835a", "#2b2018"],
    coverImage: {
      src: "/projects/weather-display/weather-display-test.jpeg",
      alt: "Breadboard test of the ESP32 and OLED showing live weather data for Boston",
    },
    gallery: [
      {
        src: "/projects/weather-display/weather-display-test.jpeg",
        alt: "Breadboard test of the ESP32 and OLED showing live weather data for Boston",
        caption: "Functional test: live weather data",
      },
      {
        src: "/projects/weather-display/weather-display-soldered.jpeg",
        alt: "OLED display soldered directly to the ESP32 dev board",
        caption: "OLED soldered to the ESP32",
      },
      {
        src: "/projects/weather-display/weather-display-shell.jpeg",
        alt: "Finished 3D-printed enclosure for the WiFi weather display",
        caption: "3D-printed enclosure",
      },
    ],
  },
  {
    slug: "misc-3d-models",
    title: "3D Model Collection",
    tagline: "An assortment of standalone, practical parts modeled and designed independently",
    category: "3D Design & Fabrication",
    featured: true,
    year: "2026",
    tools: ["SolidWorks"],
    role: "Sole designer: CAD modeling",
    summary:
      "A collection of smaller, self-contained 3D models, each solving its own practical problem (charging, organizing, mounting) rather than being part of one larger build. Simpler designs were left out in favor of the ones below.",
    highlights: [
      "Designed as independent, one-off parts rather than components of a single system, each exploring a different mounting, organizing, or holding mechanism",
      "Ranges from consumer accessory concepts (AirPods and MagSafe chargers, a Wii Remote charging dock) to household organizers (utensils, toothbrushes, sponges) and mounting hardware",
    ],
    coverGradient: ["#a9835a", "#2b2018"],
    coverImage: {
      src: "/projects/misc-3d-models/wii-remote-holder-cover.png",
      alt: "SolidWorks model of a 4-slot Wii Remote charging dock",
    },
    gallery: [
      {
        src: "/projects/misc-3d-models/wii-remote-holder.png",
        alt: "SolidWorks model of a 4-slot Wii Remote charging dock",
        caption: "Wii Remote Charging Dock",
      },
      {
        src: "/projects/misc-3d-models/airpods-dock.png",
        alt: "SolidWorks model of an AirPods charging dock",
        caption: "AirPods Charging Dock",
      },
      {
        src: "/projects/misc-3d-models/magsafe-platform.png",
        alt: "SolidWorks model of a MagSafe charging platform",
        caption: "MagSafe Charging Platform",
      },
      {
        src: "/projects/misc-3d-models/tv-remote-holder.png",
        alt: "SolidWorks model of a TV remote holder",
        caption: "TV Remote Holder",
      },
      {
        src: "/projects/misc-3d-models/utensil-stand.png",
        alt: "SolidWorks model of a utensil stand",
        caption: "Utensil Stand",
      },
      {
        src: "/projects/misc-3d-models/toothbrush-organizer.png",
        alt: "SolidWorks model of a toothbrush organizer",
        caption: "Toothbrush Organizer",
      },
      {
        src: "/projects/misc-3d-models/sponge-organizer.png",
        alt: "SolidWorks model of a sponge organizer",
        caption: "Sponge Organizer",
      },
      {
        src: "/projects/misc-3d-models/soap-pedestal.png",
        alt: "SolidWorks model of a soap bar pedestal",
        caption: "Soap Bar Pedestal",
      },
      {
        src: "/projects/misc-3d-models/wall-mount-can-holder.png",
        alt: "SolidWorks model of a wall-mount can holder",
        caption: "Wall-Mount Can Holder",
      },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
