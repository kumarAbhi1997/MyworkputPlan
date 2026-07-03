/* =========================================================
   MY GYM WORKOUT PLANNER
   All workout content lives in WORKOUT_DATA below.
   Edit exercise names, sets, reps, rest, instructions, tips,
   precautions, image, and video paths right here — the app
   reads directly from this object, nothing else to touch.
   ========================================================= */

const WORKOUT_DATA = {

  monday: {
    label: "Monday",
    focus: "Chest + Triceps",
    exercises: [
      {
        name: "Flat Bench Chest Press",
        muscle: "Chest (Pectoralis Major)",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Lie flat on the bench with feet planted firmly on the floor.",
          "Grip the bar slightly wider than shoulder width.",
          "Lower the bar under control to mid-chest.",
          "Press up until arms are fully extended without locking out hard."
        ],
        tips: [
          "Keep shoulder blades pulled back and down throughout the lift.",
          "Drive through your feet for stability, not to bounce the bar."
        ],
        precautions: [
          "Always use a spotter or safety pins when lifting heavy.",
          "Don't let the bar bounce off your chest."
        ],
        image: "images/flat-bench.jpg",
        video: "videos/flat-bench.mp4"
      },
      {
        name: "Pec Deck Fly",
        muscle: "Chest (Inner/Outer Pectorals)",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Sit with back flat against the pad, handles at chest height.",
          "Bring arms together in a hugging motion, squeezing the chest.",
          "Pause briefly at full contraction.",
          "Return slowly to the starting position."
        ],
        tips: [
          "Keep a slight bend in the elbows throughout.",
          "Focus on the squeeze rather than the weight lifted."
        ],
        precautions: [
          "Avoid letting the handles snap back — control the negative.",
          "Don't overextend shoulders past a comfortable stretch."
        ],
        image: "images/pec-deck-fly.jpg",
        video: "videos/pec-deck-fly.mp4"
      },
      {
        name: "Incline Bench Chest Press",
        muscle: "Upper Chest",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Set the bench to a 30–45° incline.",
          "Grip the bar or dumbbells at shoulder width.",
          "Lower under control to upper chest level.",
          "Press up and slightly back until arms extend."
        ],
        tips: [
          "Keep incline moderate — too steep shifts load to shoulders.",
          "Elbows tracking at roughly 45° protects the shoulder joint."
        ],
        precautions: [
          "Don't flare elbows out to 90 degrees.",
          "Use a spotter for heavier working sets."
        ],
        image: "images/incline-bench-press.jpg",
        video: "videos/incline-bench-press.mp4"
      },
      {
        name: "Cable Pushdown",
        muscle: "Triceps",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Stand tall facing the cable stack, grip the bar overhand.",
          "Keep elbows pinned to your sides.",
          "Push the bar down until arms are fully extended.",
          "Control the return back to start."
        ],
        tips: [
          "Only the forearm should move — upper arm stays still.",
          "Lean forward very slightly for stability, not momentum."
        ],
        precautions: [
          "Don't let elbows drift forward or flare out.",
          "Avoid using body swing to move the weight."
        ],
        image: "images/cable-pushdown.jpg",
        video: "videos/cable-pushdown.mp4"
      },
      {
        name: "Overhead Dumbbell Extension",
        muscle: "Triceps (Long Head)",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Hold one dumbbell with both hands overhead.",
          "Lower it slowly behind your head by bending the elbows.",
          "Keep upper arms close to your ears.",
          "Extend back up to full lockout."
        ],
        tips: [
          "Brace your core to protect the lower back.",
          "Move slowly — this exercise punishes momentum."
        ],
        precautions: [
          "Don't flare elbows outward as you lower the weight.",
          "Choose a lighter weight until form is consistent."
        ],
        image: "images/overhead-dumbbell-extension.jpg",
        video: "videos/overhead-dumbbell-extension.mp4"
      },
      {
        name: "Kick Back",
        muscle: "Triceps",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Hinge forward at the hips, one hand supported on a bench.",
          "Keep upper arm parallel to the floor and elbow bent 90°.",
          "Extend the forearm back until the arm is straight.",
          "Squeeze the triceps, then return slowly."
        ],
        tips: [
          "Keep the upper arm still — only the forearm moves.",
          "Use a light weight; strict form beats heavy swinging."
        ],
        precautions: [
          "Avoid rounding the lower back while hinged forward.",
          "Don't use momentum to swing the dumbbell."
        ],
        image: "images/kick-back.jpg",
        video: "videos/kick-back.mp4"
      },
      {
        name: "Double Bar (Dips)",
        muscle: "Chest, Triceps, Shoulders",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Grip the parallel bars and lift your body to a support position.",
          "Lower yourself under control until elbows reach about 90°.",
          "Lean slightly forward to bias the chest.",
          "Push back up to full arm extension."
        ],
        tips: [
          "Lean forward for more chest, stay upright for more triceps.",
          "Use an assisted-dip machine or band if bodyweight is too heavy."
        ],
        precautions: [
          "Don't dip past the point of shoulder discomfort.",
          "Avoid flaring elbows out excessively at the bottom."
        ],
        image: "images/dips.jpg",
        video: "videos/dips.mp4"
      }
    ]
  },

  tuesday: {
    label: "Tuesday",
    focus: "Back + Biceps",
    exercises: [
      {
        name: "Lat Pulldown",
        muscle: "Lats (Back)",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Sit and secure thighs under the pad, grip bar wider than shoulders.",
          "Pull the bar down to upper chest while leaning back slightly.",
          "Squeeze shoulder blades together at the bottom.",
          "Control the bar back up to full stretch."
        ],
        tips: [
          "Lead with the elbows, not the hands.",
          "Avoid excessive backward lean — a slight incline is enough."
        ],
        precautions: [
          "Don't yank the bar down using body momentum.",
          "Keep the movement smooth to protect the shoulders."
        ],
        image: "images/lat-pulldown.jpg",
        video: "videos/lat-pulldown.mp4"
      },
      {
        name: "Seated Cable Row",
        muscle: "Mid Back",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Sit with knees slightly bent, feet on the platform.",
          "Grip the handle and sit tall with a neutral spine.",
          "Pull the handle toward your torso, elbows close to the body.",
          "Squeeze the back, then extend arms forward with control."
        ],
        tips: [
          "Keep the torso still — avoid rocking back and forth.",
          "Drive elbows back past your ribcage for a full contraction."
        ],
        precautions: [
          "Don't round the lower back at full stretch.",
          "Avoid using momentum to move heavier loads."
        ],
        image: "images/seated-cable-row.jpg",
        video: "videos/seated-cable-row.mp4"
      },
      {
        name: "Back Extension / Deadlift",
        muscle: "Lower Back, Glutes, Hamstrings",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Set up on the back extension bench or with a barbell on the floor.",
          "Hinge at the hips keeping the spine neutral.",
          "Lower under control to your flexibility limit.",
          "Drive the hips forward to return to standing/extended position."
        ],
        tips: [
          "Brace your core hard before every rep.",
          "Keep the weight close to your body on deadlift variations."
        ],
        precautions: [
          "Never round the lower back under load.",
          "Start light and prioritize technique over weight."
        ],
        image: "images/back-extension-deadlift.jpg",
        video: "videos/back-extension-deadlift.mp4"
      },
      {
        name: "Barbell / Dumbbell Curls",
        muscle: "Biceps",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Stand tall, grip bar/dumbbells with palms facing forward.",
          "Keep elbows pinned to your sides.",
          "Curl the weight up toward the shoulders.",
          "Lower slowly back to full arm extension."
        ],
        tips: [
          "Avoid swinging the hips to generate momentum.",
          "Squeeze at the top of every rep."
        ],
        precautions: [
          "Don't let elbows drift forward during the curl.",
          "Use a weight that allows full range of motion."
        ],
        image: "images/barbell-dumbbell-curls.jpg",
        video: "videos/barbell-dumbbell-curls.mp4"
      },
      {
        name: "Hammer Curl",
        muscle: "Biceps, Forearms",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Hold dumbbells at your sides with palms facing inward.",
          "Curl straight up keeping the neutral grip.",
          "Squeeze at the top.",
          "Lower with control back to the start."
        ],
        tips: [
          "Keep wrists straight and locked throughout.",
          "Move one arm at a time if it's hard to keep both strict."
        ],
        precautions: [
          "Don't let the elbows swing forward and backward.",
          "Avoid jerking the weight upward."
        ],
        image: "images/hammer-curl.jpg",
        video: "videos/hammer-curl.mp4"
      },
      {
        name: "Preacher Curl",
        muscle: "Biceps (Lower Head)",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Rest your upper arms flat on the preacher pad.",
          "Grip the bar or dumbbell with arms extended.",
          "Curl up without lifting the upper arms off the pad.",
          "Lower slowly to a full stretch."
        ],
        tips: [
          "Don't fully lock out the elbows at the bottom under heavy load.",
          "Control the eccentric — this is where preacher curls work best."
        ],
        precautions: [
          "Avoid bouncing out of the bottom stretch position.",
          "Keep shoulders down, don't shrug to assist the lift."
        ],
        image: "images/preacher-curl.jpg",
        video: "videos/preacher-curl.mp4"
      },
      {
        name: "Forearm Exercise",
        muscle: "Forearms, Grip",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Hold a barbell or dumbbells with forearms resting on your thighs or a bench.",
          "Let the weight roll down to your fingertips.",
          "Curl the wrists up as far as possible.",
          "Lower with control back to the start."
        ],
        tips: [
          "Use light weight and higher reps for forearm work.",
          "Both wrist flexion and extension variations build balance."
        ],
        precautions: [
          "Don't use heavy weight — forearms are a small, injury-prone muscle group.",
          "Stop if you feel any sharp wrist pain."
        ],
        image: "images/forearm-exercise.jpg",
        video: "videos/forearm-exercise.mp4"
      }
    ]
  },

  wednesday: {
    label: "Wednesday",
    focus: "Legs + Shoulders",
    exercises: [
      {
        name: "Squats",
        muscle: "Quads, Glutes, Hamstrings",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Stand with feet shoulder width apart, bar on your upper back.",
          "Brace your core and push your hips back to descend.",
          "Lower until thighs are at least parallel to the floor.",
          "Drive through your heels to stand back up."
        ],
        tips: [
          "Keep your chest up and knees tracking over your toes.",
          "Warm up with lighter sets before your working weight."
        ],
        precautions: [
          "Never let your knees cave inward.",
          "Use a rack with safety bars for heavy sets."
        ],
        image: "images/squats.jpg",
        video: "videos/squats.mp4"
      },
      {
        name: "Walking Lunges",
        muscle: "Quads, Glutes",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Hold dumbbells at your sides or a bar on your back.",
          "Step forward and lower until both knees form ~90°.",
          "Push off the front foot to step into the next lunge.",
          "Continue alternating legs for the full rep count."
        ],
        tips: [
          "Keep your torso upright throughout each step.",
          "Take a controlled stride length — not too short, not too long."
        ],
        precautions: [
          "Don't let the front knee travel far past the toes.",
          "Watch your footing on uneven or slippery surfaces."
        ],
        image: "images/walking-lunges.jpg",
        video: "videos/walking-lunges.mp4"
      },
      {
        name: "Leg Press",
        muscle: "Quads, Glutes, Hamstrings",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Sit in the machine with feet shoulder width on the platform.",
          "Release the safeties and lower the platform under control.",
          "Lower until knees reach about 90°.",
          "Press through your heels back to the start, without locking knees hard."
        ],
        tips: [
          "Keep your lower back flat against the pad.",
          "Adjust foot position higher on the platform to target glutes more."
        ],
        precautions: [
          "Never fully lock out and bounce the knees at the top.",
          "Don't let your lower back round off the pad."
        ],
        image: "images/leg-press.jpg",
        video: "videos/leg-press.mp4"
      },
      {
        name: "Machine Overhead Press",
        muscle: "Shoulders (Deltoids)",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Sit tall with back against the pad, grip the handles at shoulder height.",
          "Press upward until arms are extended without locking out hard.",
          "Pause briefly at the top.",
          "Lower with control back to shoulder height."
        ],
        tips: [
          "Keep your core braced to protect the lower back.",
          "Avoid shrugging your shoulders up as you press."
        ],
        precautions: [
          "Don't arch the lower back off the pad.",
          "Use a weight that allows full, pain-free range of motion."
        ],
        image: "images/machine-overhead-press.jpg",
        video: "videos/machine-overhead-press.mp4"
      },
      {
        name: "Dumbbell Lateral Raise",
        muscle: "Shoulders (Side Deltoids)",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Stand tall holding a dumbbell in each hand at your sides.",
          "Raise arms out to the sides until roughly shoulder height.",
          "Pause briefly at the top.",
          "Lower slowly back to the start."
        ],
        tips: [
          "Use a light weight — strict form beats heavy swinging here.",
          "Lead with the elbows, keep a slight bend in the arms."
        ],
        precautions: [
          "Don't raise the dumbbells above shoulder height.",
          "Avoid using momentum from the hips or knees."
        ],
        image: "images/dumbbell-lateral-raise.jpg",
        video: "videos/dumbbell-lateral-raise.mp4"
      },
      {
        name: "Face Pull",
        muscle: "Rear Deltoids, Upper Back",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Set a cable at upper chest/face height with a rope attachment.",
          "Pull the rope toward your face, splitting hands apart at the end.",
          "Squeeze your shoulder blades together.",
          "Return slowly to the start with control."
        ],
        tips: [
          "Keep elbows high, at or above shoulder height.",
          "This is a light-weight, high-rep shoulder health exercise."
        ],
        precautions: [
          "Don't use heavy weight that forces you to lean back.",
          "Avoid shrugging the shoulders up toward the ears."
        ],
        image: "images/face-pull.jpg",
        video: "videos/face-pull.mp4"
      },
      {
        name: "Dumbbell Front Raise",
        muscle: "Shoulders (Front Deltoids)",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Stand tall holding dumbbells in front of your thighs.",
          "Raise one or both arms forward to shoulder height.",
          "Pause briefly at the top.",
          "Lower with control back to the start."
        ],
        tips: [
          "Keep a slight bend in the elbows.",
          "Avoid leaning back to swing the weight up."
        ],
        precautions: [
          "Don't raise the dumbbells above shoulder height.",
          "Keep the movement slow and controlled."
        ],
        image: "images/dumbbell-front-raise.jpg",
        video: "videos/dumbbell-front-raise.mp4"
      },
      {
        name: "Legs Stretching",
        muscle: "Quads, Hamstrings, Calves, Hip Flexors",
        sets: [
          { label: "Hold", value: "30–45 sec / stretch" }
        ],
        rest: "20–30 seconds",
        instructions: [
          "Move through quad, hamstring, calf, and hip flexor stretches.",
          "Ease into each stretch until you feel gentle tension, not pain.",
          "Hold each position steadily without bouncing.",
          "Breathe slowly and relax into the stretch."
        ],
        tips: [
          "Do this after your leg work while muscles are warm.",
          "Consistent stretching improves recovery and mobility over time."
        ],
        precautions: [
          "Never force a stretch into sharp or shooting pain.",
          "Avoid bouncing — hold static stretches instead."
        ],
        image: "images/legs-stretching.jpg",
        video: "videos/legs-stretching.mp4"
      }
    ]
  },

  thursday: {
    label: "Thursday",
    focus: "Chest + Triceps",
    exercises: [
      {
        name: "Flat Bench Chest Press",
        muscle: "Chest (Pectoralis Major)",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Lie flat on the bench with feet planted firmly on the floor.",
          "Grip the bar slightly wider than shoulder width.",
          "Lower the bar under control to mid-chest.",
          "Press up until arms are fully extended without locking out hard."
        ],
        tips: [
          "Keep shoulder blades pulled back and down throughout the lift.",
          "Drive through your feet for stability, not to bounce the bar."
        ],
        precautions: [
          "Always use a spotter or safety pins when lifting heavy.",
          "Don't let the bar bounce off your chest."
        ],
        image: "images/flat-bench.jpg",
        video: "videos/flat-bench.mp4"
      },
      {
        name: "Pec Deck Fly",
        muscle: "Chest (Inner/Outer Pectorals)",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Sit with back flat against the pad, handles at chest height.",
          "Bring arms together in a hugging motion, squeezing the chest.",
          "Pause briefly at full contraction.",
          "Return slowly to the starting position."
        ],
        tips: [
          "Keep a slight bend in the elbows throughout.",
          "Focus on the squeeze rather than the weight lifted."
        ],
        precautions: [
          "Avoid letting the handles snap back — control the negative.",
          "Don't overextend shoulders past a comfortable stretch."
        ],
        image: "images/pec-deck-fly.jpg",
        video: "videos/pec-deck-fly.mp4"
      },
      {
        name: "Skull Crusher",
        muscle: "Triceps",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Lie on a flat bench holding a bar or dumbbells above your chest.",
          "Bend the elbows to lower the weight toward your forehead.",
          "Keep upper arms stationary and pointed at the ceiling.",
          "Extend back up to the starting position."
        ],
        tips: [
          "Move slowly on the way down to protect the elbows.",
          "Keep elbows tucked in, not flared outward."
        ],
        precautions: [
          "Don't lower the bar too fast — control is critical near the head.",
          "Use a spotter when going heavy."
        ],
        image: "images/skull-crusher.jpg",
        video: "videos/skull-crusher.mp4"
      },
      {
        name: "Close Grip Bench Press",
        muscle: "Triceps, Inner Chest",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Lie on the bench and grip the bar just inside shoulder width.",
          "Lower the bar under control to your lower chest.",
          "Keep elbows tucked close to your body.",
          "Press back up to full extension."
        ],
        tips: [
          "A shoulder-width-minus-a-fist grip works well for most lifters.",
          "Keep wrists straight and stacked over the elbows."
        ],
        precautions: [
          "Don't grip too narrow — it can strain the wrists.",
          "Use a spotter or safety pins for heavier sets."
        ],
        image: "images/close-grip-bench-press.jpg",
        video: "videos/close-grip-bench-press.mp4"
      },
      {
        name: "Cable Pushdown",
        muscle: "Triceps",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Stand tall facing the cable stack, grip the bar overhand.",
          "Keep elbows pinned to your sides.",
          "Push the bar down until arms are fully extended.",
          "Control the return back to start."
        ],
        tips: [
          "Only the forearm should move — upper arm stays still.",
          "Lean forward very slightly for stability, not momentum."
        ],
        precautions: [
          "Don't let elbows drift forward or flare out.",
          "Avoid using body swing to move the weight."
        ],
        image: "images/cable-pushdown.jpg",
        video: "videos/cable-pushdown.mp4"
      },
      {
        name: "Kick Back",
        muscle: "Triceps",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Hinge forward at the hips, one hand supported on a bench.",
          "Keep upper arm parallel to the floor and elbow bent 90°.",
          "Extend the forearm back until the arm is straight.",
          "Squeeze the triceps, then return slowly."
        ],
        tips: [
          "Keep the upper arm still — only the forearm moves.",
          "Use a light weight; strict form beats heavy swinging."
        ],
        precautions: [
          "Avoid rounding the lower back while hinged forward.",
          "Don't use momentum to swing the dumbbell."
        ],
        image: "images/kick-back.jpg",
        video: "videos/kick-back.mp4"
      },
      {
        name: "Triceps Dips",
        muscle: "Triceps, Chest",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Grip the parallel bars and support your body with arms extended.",
          "Lower yourself keeping your torso upright to bias the triceps.",
          "Descend until elbows reach about 90°.",
          "Push back up to full extension."
        ],
        tips: [
          "Staying upright (vs. leaning forward) shifts emphasis to triceps.",
          "Use an assisted-dip machine or band if needed."
        ],
        precautions: [
          "Don't dip past the point of shoulder discomfort.",
          "Avoid flaring elbows out excessively at the bottom."
        ],
        image: "images/triceps-dips.jpg",
        video: "videos/triceps-dips.mp4"
      }
    ]
  },

  friday: {
    label: "Friday",
    focus: "Legs + Abs",
    exercises: [
      {
        name: "Sumo Squats",
        muscle: "Inner Thighs, Glutes, Quads",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Stand with a wide stance, toes pointed outward.",
          "Hold a dumbbell or kettlebell with both hands in front.",
          "Squat straight down keeping your torso upright.",
          "Drive through your heels to return to standing."
        ],
        tips: [
          "Keep knees tracking in line with your toes.",
          "A wider stance emphasizes the inner thighs and glutes."
        ],
        precautions: [
          "Don't let knees collapse inward at the bottom.",
          "Keep your chest up to avoid rounding the back."
        ],
        image: "images/sumo-squats.jpg",
        video: "videos/sumo-squats.mp4"
      },
      {
        name: "Stiff Leg Deadlift",
        muscle: "Hamstrings, Glutes, Lower Back",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Stand holding a bar or dumbbells in front of your thighs.",
          "With a slight knee bend, hinge at the hips and lower the weight.",
          "Keep the bar close to your legs as it descends.",
          "Feel the hamstring stretch, then drive hips forward to stand up."
        ],
        tips: [
          "Keep the spine neutral throughout — no rounding.",
          "Go only as low as your hamstring flexibility allows."
        ],
        precautions: [
          "Never round your lower back to reach further down.",
          "Start with lighter weight to master the hip hinge."
        ],
        image: "images/stiff-leg-deadlift.jpg",
        video: "videos/stiff-leg-deadlift.mp4"
      },
      {
        name: "Leg Curls",
        muscle: "Hamstrings",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Lie face down (or seated) on the leg curl machine.",
          "Position the pad just above your heels.",
          "Curl your legs up by bending at the knees.",
          "Lower slowly back to the starting position."
        ],
        tips: [
          "Squeeze the hamstrings hard at the top of the curl.",
          "Avoid lifting your hips off the pad."
        ],
        precautions: [
          "Don't let the weight stack slam down between reps.",
          "Use a full, controlled range of motion."
        ],
        image: "images/leg-curls.jpg",
        video: "videos/leg-curls.mp4"
      },
      {
        name: "Crunches",
        muscle: "Abs (Rectus Abdominis)",
        sets: [
          { label: "Target", value: "50 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Lie on your back with knees bent, feet flat on the floor.",
          "Place hands lightly behind your head or across your chest.",
          "Curl your shoulders up off the floor toward your knees.",
          "Lower back down with control, without fully resting between reps."
        ],
        tips: [
          "Exhale on the way up to engage the abs more fully.",
          "Small, controlled reps beat large, momentum-driven ones."
        ],
        precautions: [
          "Don't pull on your neck with your hands.",
          "Keep lower back gently pressed toward the floor."
        ],
        image: "images/crunches.jpg",
        video: "videos/crunches.mp4"
      },
      {
        name: "Lying Leg Raises",
        muscle: "Lower Abs",
        sets: [
          { label: "Target", value: "50 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Lie flat on your back, hands under your glutes or at your sides.",
          "Keep legs straight (or slightly bent) and lift them toward the ceiling.",
          "Raise until hips start to curl off the floor.",
          "Lower slowly without letting feet touch the ground."
        ],
        tips: [
          "Press your lower back into the floor throughout the movement.",
          "Bend the knees slightly if straight-leg raises strain the back."
        ],
        precautions: [
          "Stop if you feel lower back pain rather than ab engagement.",
          "Avoid using momentum to swing the legs up."
        ],
        image: "images/lying-leg-raises.jpg",
        video: "videos/lying-leg-raises.mp4"
      },
      {
        name: "Bicycle Crunches",
        muscle: "Abs, Obliques",
        sets: [
          { label: "Target", value: "50 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Lie on your back, hands behind your head, knees bent to 90°.",
          "Bring one elbow toward the opposite knee while extending the other leg.",
          "Alternate sides in a smooth pedaling motion.",
          "Keep your lower back pressed into the floor throughout."
        ],
        tips: [
          "Focus on rotating through the torso, not just the elbows.",
          "Slow and controlled beats fast and sloppy for oblique engagement."
        ],
        precautions: [
          "Don't yank on your neck with your hands.",
          "Keep movements controlled rather than rushed."
        ],
        image: "images/bicycle-crunches.jpg",
        video: "videos/bicycle-crunches.mp4"
      },
      {
        name: "Standard Plank",
        muscle: "Core (Abs, Lower Back, Shoulders)",
        sets: [
          { label: "Hold", value: "1 minute" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Get into a forearm plank position, elbows under your shoulders.",
          "Keep your body in a straight line from head to heels.",
          "Brace your core and squeeze your glutes.",
          "Hold the position for the full duration."
        ],
        tips: [
          "Breathe steadily — don't hold your breath during the hold.",
          "Break into shorter holds if a full minute is too challenging at first."
        ],
        precautions: [
          "Don't let your hips sag or pike up.",
          "Stop if you feel sharp lower back pain."
        ],
        image: "images/standard-plank.jpg",
        video: "videos/standard-plank.mp4"
      }
    ]
  },

  saturday: {
    label: "Saturday",
    focus: "Back + Biceps",
    exercises: [
      {
        name: "Close Grip Lat Pulldown",
        muscle: "Lats (Back), Biceps",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Attach a close/V-grip handle and sit with thighs secured.",
          "Grip the handle with palms facing each other.",
          "Pull down to your upper chest, elbows close to your body.",
          "Control the return to a full stretch overhead."
        ],
        tips: [
          "The close grip increases bicep involvement — keep tension controlled.",
          "Squeeze your lats at the bottom of every rep."
        ],
        precautions: [
          "Don't lean back excessively to move more weight.",
          "Avoid jerking the handle down."
        ],
        image: "images/close-grip-lat-pulldown.jpg",
        video: "videos/close-grip-lat-pulldown.mp4"
      },
      {
        name: "Seated Back Rowing",
        muscle: "Mid Back, Lats",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Sit with knees slightly bent, feet braced on the platform.",
          "Grip the handle and sit tall with a neutral spine.",
          "Row the handle toward your torso, driving elbows back.",
          "Extend arms forward with control to finish the rep."
        ],
        tips: [
          "Keep your torso upright — avoid excessive forward/backward rocking.",
          "Squeeze your shoulder blades together at the finish."
        ],
        precautions: [
          "Don't round your lower back during the stretch.",
          "Avoid using momentum on heavier sets."
        ],
        image: "images/seated-back-rowing.jpg",
        video: "videos/seated-back-rowing.mp4"
      },
      {
        name: "Barbell or Bar Curls",
        muscle: "Biceps",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Stand tall, grip the bar with palms facing forward.",
          "Keep elbows pinned to your sides.",
          "Curl the bar up toward your shoulders.",
          "Lower slowly back to full arm extension."
        ],
        tips: [
          "Avoid swinging your hips to generate momentum.",
          "Squeeze the biceps hard at the top of each rep."
        ],
        precautions: [
          "Don't let elbows drift forward during the curl.",
          "Use a weight that allows a full range of motion."
        ],
        image: "images/barbell-bar-curls.jpg",
        video: "videos/barbell-bar-curls.mp4"
      },
      {
        name: "Hammer Curls",
        muscle: "Biceps, Forearms",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Hold dumbbells at your sides with palms facing inward.",
          "Curl straight up keeping the neutral grip.",
          "Squeeze at the top.",
          "Lower with control back to the start."
        ],
        tips: [
          "Keep wrists straight and locked throughout.",
          "Move one arm at a time if it's hard to keep both strict."
        ],
        precautions: [
          "Don't let the elbows swing forward and backward.",
          "Avoid jerking the weight upward."
        ],
        image: "images/hammer-curls-sat.jpg",
        video: "videos/hammer-curls-sat.mp4"
      },
      {
        name: "Reverse Biceps Curl",
        muscle: "Forearms, Biceps",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Stand tall gripping a bar with palms facing down (overhand).",
          "Keep elbows pinned to your sides.",
          "Curl the bar up toward your shoulders.",
          "Lower slowly back to full arm extension."
        ],
        tips: [
          "Use a lighter weight than regular curls — grip strength is the limiter.",
          "Keep wrists firm and neutral, not bent."
        ],
        precautions: [
          "Don't use heavy weight that forces wrist bending.",
          "Stop if you feel forearm or wrist strain."
        ],
        image: "images/reverse-biceps-curl.jpg",
        video: "videos/reverse-biceps-curl.mp4"
      },
      {
        name: "Preacher Curl",
        muscle: "Biceps (Lower Head)",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Rest your upper arms flat on the preacher pad.",
          "Grip the bar or dumbbell with arms extended.",
          "Curl up without lifting the upper arms off the pad.",
          "Lower slowly to a full stretch."
        ],
        tips: [
          "Don't fully lock out the elbows at the bottom under heavy load.",
          "Control the eccentric — this is where preacher curls work best."
        ],
        precautions: [
          "Avoid bouncing out of the bottom stretch position.",
          "Keep shoulders down, don't shrug to assist the lift."
        ],
        image: "images/preacher-curl-sat.jpg",
        video: "videos/preacher-curl-sat.mp4"
      },
      {
        name: "Forearm Machine Exercise",
        muscle: "Forearms, Grip",
        sets: [
          { label: "Set 1", value: "15 reps" },
          { label: "Set 2", value: "12 reps" },
          { label: "Set 3", value: "10 reps" }
        ],
        rest: "60–90 seconds",
        instructions: [
          "Set up on the forearm/wrist curl machine or cable attachment.",
          "Rest forearms on the pad, wrists free to move.",
          "Curl the handle up using only wrist movement.",
          "Lower with control back to the start."
        ],
        tips: [
          "Use light weight and higher reps for forearm work.",
          "Slow, controlled reps build grip endurance effectively."
        ],
        precautions: [
          "Don't use heavy weight — forearms are a small, injury-prone muscle group.",
          "Stop if you feel any sharp wrist pain."
        ],
        image: "images/forearm-machine-exercise.jpg",
        video: "videos/forearm-machine-exercise.mp4"
      }
    ]
  }

};

const DAY_ORDER = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const STORAGE_KEY = "gymPlannerProgress";

/* ---------------- state / storage ---------------- */

function loadProgress(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  }catch(e){
    console.warn("Could not read progress from localStorage", e);
    return {};
  }
}

function saveProgress(progress){
  try{
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }catch(e){
    console.warn("Could not save progress to localStorage", e);
  }
}

let progress = loadProgress();

function exerciseKey(dayKey, exIndex){
  return `${dayKey}__${exIndex}`;
}

function isDone(dayKey, exIndex){
  return !!progress[exerciseKey(dayKey, exIndex)];
}

function setDone(dayKey, exIndex, done){
  const key = exerciseKey(dayKey, exIndex);
  if(done){ progress[key] = true; }
  else{ delete progress[key]; }
  saveProgress(progress);
}

function dayStats(dayKey){
  const day = WORKOUT_DATA[dayKey];
  const total = day.exercises.length;
  let completed = 0;
  day.exercises.forEach((_, i) => { if(isDone(dayKey, i)) completed++; });
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { total, completed, pct };
}

/* ---------------- navigation state ---------------- */

let currentDay = null;
let currentExerciseIndex = null;

function showScreen(id){
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

function goHome(){
  closeModal();
  currentDay = null;
  currentExerciseIndex = null;
  renderHome();
  showScreen("screen-home");
}

function openDay(dayKey){
  currentDay = dayKey;
  renderDay(dayKey);
  showScreen("screen-day");
}

function backFromDay(){
  goHome();
}

/* ---------------- rendering: home ---------------- */

function renderHome(){
  const grid = document.getElementById("day-grid");
  grid.innerHTML = "";

  DAY_ORDER.forEach(dayKey => {
    const day = WORKOUT_DATA[dayKey];
    const { total, completed, pct } = dayStats(dayKey);

    const card = document.createElement("button");
    card.className = "day-card";
    card.type = "button";
    card.setAttribute("aria-label", `${day.label}: ${day.focus}`);
    card.innerHTML = `
      <div>
        <div class="day-card__num">Day Plan</div>
        <div class="day-card__name">${day.label}</div>
        <div class="day-card__focus">${day.focus}</div>
      </div>
      <div>
        <div class="day-card__bar"><div class="day-card__bar-fill" style="width:${pct}%"></div></div>
        <div class="day-card__meta"><span>${total} exercises</span><strong>${pct}%</strong></div>
      </div>
    `;
    card.addEventListener("click", () => openDay(dayKey));
    grid.appendChild(card);
  });
}

/* ---------------- rendering: day screen ---------------- */

const RING_CIRCUMFERENCE = 2 * Math.PI * 52; // r=52

function renderDay(dayKey){
  const day = WORKOUT_DATA[dayKey];

  document.getElementById("day-screen-title").textContent = day.label;
  document.getElementById("day-muscle-title").textContent = day.focus;

  renderDayProgress(dayKey);

  const list = document.getElementById("exercise-list");
  list.innerHTML = "";

  day.exercises.forEach((ex, idx) => {
    const done = isDone(dayKey, idx);

    const card = document.createElement("div");
    card.className = "exercise-card" + (done ? " is-done" : "");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open details for ${ex.name}`);

    const setsSummary = summarizeSets(ex.sets);

    card.innerHTML = `
      <div class="exercise-card__idx">${idx + 1}</div>
      <div class="exercise-card__main">
        <div class="exercise-card__name">${ex.name}</div>
        <div class="exercise-card__meta">
          <span>${ex.muscle}</span>
          <span>${setsSummary}</span>
        </div>
      </div>
      <button type="button" class="check-box${done ? " checked" : ""}" aria-label="Mark ${ex.name} complete">
        <svg viewBox="0 0 24 24" width="16" height="16"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19l12-12-1.4-1.4L9 16.2Z" fill="#0a0a0a"/></svg>
      </button>
    `;

    const checkBtn = card.querySelector(".check-box");
    checkBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const nowDone = !isDone(dayKey, idx);
      setDone(dayKey, idx, nowDone);
      refreshDayUI(dayKey);
    });

    card.addEventListener("click", () => openExercise(dayKey, idx));
    card.addEventListener("keydown", (e) => {
      if(e.key === "Enter" || e.key === " "){
        e.preventDefault();
        openExercise(dayKey, idx);
      }
    });

    list.appendChild(card);
  });
}

function summarizeSets(sets){
  if(!sets || sets.length === 0) return "";
  if(sets.length === 1){
    return sets[0].value;
  }
  return `${sets.length} sets`;
}

function renderDayProgress(dayKey){
  const { total, completed, pct } = dayStats(dayKey);
  document.getElementById("progress-count-text").textContent = `Completed: ${completed} / ${total}`;
  document.getElementById("progress-ring-label").textContent = `${pct}%`;

  const fg = document.getElementById("progress-ring-fg");
  const offset = RING_CIRCUMFERENCE - (pct / 100) * RING_CIRCUMFERENCE;
  fg.style.strokeDasharray = `${RING_CIRCUMFERENCE}`;
  fg.style.strokeDashoffset = `${offset}`;
}

function refreshDayUI(dayKey){
  renderDayProgress(dayKey);
  const { completed, total } = dayStats(dayKey);
  const list = document.getElementById("exercise-list");
  const day = WORKOUT_DATA[dayKey];
  day.exercises.forEach((ex, idx) => {
    const card = list.children[idx];
    if(!card) return;
    const done = isDone(dayKey, idx);
    card.classList.toggle("is-done", done);
    const checkBtn = card.querySelector(".check-box");
    checkBtn.classList.toggle("checked", done);
  });
  // keep modal checkbox in sync if open on this exercise
  if(currentExerciseIndex !== null && currentDay === dayKey){
    document.getElementById("modal-checkbox").checked = isDone(dayKey, currentExerciseIndex);
  }
}

/* ---------------- exercise detail modal ---------------- */

function openExercise(dayKey, idx){
  currentDay = dayKey;
  currentExerciseIndex = idx;
  const ex = WORKOUT_DATA[dayKey].exercises[idx];

  document.getElementById("modal-name").textContent = ex.name;
  document.getElementById("modal-muscle").textContent = ex.muscle;
  document.getElementById("modal-rest").textContent = `Rest: ${ex.rest}`;
  document.getElementById("modal-image-path").textContent = ex.image;
  document.getElementById("modal-video-path").textContent = ex.video;

  const setsGrid = document.getElementById("modal-sets");
  setsGrid.innerHTML = "";
  ex.sets.forEach(s => {
    const pill = document.createElement("div");
    pill.className = "set-pill";
    pill.innerHTML = `<div class="set-pill__label">${s.label}</div><div class="set-pill__value">${s.value}</div>`;
    setsGrid.appendChild(pill);
  });

  fillList("modal-instructions", ex.instructions);
  fillList("modal-tips", ex.tips);
  fillList("modal-precautions", ex.precautions);

  const checkbox = document.getElementById("modal-checkbox");
  checkbox.checked = isDone(dayKey, idx);
  checkbox.onchange = () => {
    setDone(dayKey, idx, checkbox.checked);
    refreshDayUI(dayKey);
  };

  const modal = document.getElementById("exercise-modal");
  modal.classList.add("active");
}

function fillList(elementId, items){
  const el = document.getElementById(elementId);
  el.innerHTML = "";
  (items || []).forEach(text => {
    const li = document.createElement("li");
    li.textContent = text;
    el.appendChild(li);
  });
}

function closeModal(){
  const modal = document.getElementById("exercise-modal");
  modal.classList.remove("active");
  currentExerciseIndex = null;
}

/* ---------------- global event wiring ---------------- */

document.addEventListener("click", (e) => {
  const actionEl = e.target.closest("[data-action]");
  if(!actionEl) return;
  const action = actionEl.getAttribute("data-action");

  if(action === "home"){
    goHome();
  } else if(action === "close-modal"){
    // Back from modal returns to the day screen it was opened from
    closeModal();
    if(currentDay){
      showScreen("screen-day");
    } else {
      goHome();
    }
  }
});

document.getElementById("exercise-modal").addEventListener("click", (e) => {
  if(e.target.id === "exercise-modal"){
    closeModal();
    if(currentDay){ showScreen("screen-day"); } else { goHome(); }
  }
});

document.getElementById("reset-day-btn").addEventListener("click", () => {
  if(!currentDay) return;
  const day = WORKOUT_DATA[currentDay];
  const ok = confirm(`Reset progress for ${day.label}? This clears all checked exercises for this day.`);
  if(!ok) return;
  day.exercises.forEach((_, idx) => setDone(currentDay, idx, false));
  refreshDayUI(currentDay);
});

document.addEventListener("keydown", (e) => {
  if(e.key === "Escape"){
    const modal = document.getElementById("exercise-modal");
    if(modal.classList.contains("active")){
      closeModal();
      if(currentDay){ showScreen("screen-day"); } else { goHome(); }
    }
  }
});

/* ---------------- init ---------------- */

renderHome();
showScreen("screen-home");
