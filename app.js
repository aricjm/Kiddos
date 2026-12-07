const categories = [
  { id: "crafts", name: "Arts & crafts", shortName: "Arts & crafts", emoji: "🎨", color: "#ffe0d2", wheelColor: "#f7a58f", text: "#6d4543", description: "Make something magical" },
  { id: "move", name: "Physical activities", shortName: "Physical activities", emoji: "🏒", color: "#e5ddf6", wheelColor: "#bfa9e3", text: "#514769", description: "Wiggle, dance, and go" },
  { id: "learn", name: "Learning", shortName: "Learning", emoji: "🔎", color: "#dcecfb", wheelColor: "#9bc8e9", text: "#3d586b", description: "Curious minds welcome" },
  { id: "cook", name: "Cooking", shortName: "Cooking", emoji: "🥣", color: "#ffedbf", wheelColor: "#f3ce77", text: "#68552f", description: "Mix up some yum" },
  { id: "games", name: "Games", shortName: "Games", emoji: "🧩", color: "#dcefe1", wheelColor: "#9fd2b2", text: "#405a49", description: "Play a game together" },
  { id: "music", name: "Music & dance", shortName: "Music & dance", emoji: "🎶", color: "#f8dcec", wheelColor: "#e5acd1", text: "#68465f", description: "Sing, sway, and play" },
  { id: "imagination", name: "Imagination", shortName: "Imagination", emoji: "🧚", color: "#ece3fb", wheelColor: "#c5aee9", text: "#55466c", description: "Pretend, wonder, and dream" },
  { id: "nature", name: "Nature & Outdoors", shortName: "Nature & Outdoors", emoji: "🌳", color: "#e3efdc", wheelColor: "#a8ce91", text: "#465b3e", description: "Explore the world outside" },
  { id: "quiet", name: "Quiet Time", shortName: "Quiet Time", emoji: "🌙", color: "#e4e9fb", wheelColor: "#aeb9e9", text: "#46516f", description: "Rest, read, and recharge" },
  { id: "christmas", name: "Christmas", shortName: "Christmas", emoji: "🎄", color: "#e1f0df", wheelColor: "#83bd91", text: "#3d6047", description: "Make merry memories together" }
];

const activities = [
  { id:"milk-jug-boat", category:"crafts", title:"Milk Jug Sailboat", emoji:"⛵", time:"25 min", age:"Ages 2+", description:"Turn a clean, empty milk jug into a boat that really floats in the bathtub.", materials:["Clean, empty plastic milk jug","Child-safe scissors (grown-up use)","Craft foam or a sponge","Paper for a sail","Drinking straw","Washable markers or stickers"], steps:["A grown-up cuts the jug in half lengthwise, keeping the handle side as the boat's hull. Dry it well.","Decorate the outside with washable markers or stickers. Leave the inside clear so you can see your boat float.","Draw a sail on paper and let your little one color it. A grown-up makes two small holes and threads the straw through as a mast.","Press the bottom of the straw into a small piece of craft foam or sponge, then set it inside the boat to help it stand.","Float your boat in a shallow tub of water. Gently blow to send it sailing!"], tip:"A grown-up should handle all cutting. Play with the boat in a shallow tub with an adult right beside children; empty the water when done." },
  { id:"rainbow-collage", category:"crafts", title:"Rainbow Scrap Collage", emoji:"🌈", time:"20 min", age:"Ages 2+", description:"Make a bright rainbow using paper scraps and a little bit of glue.", materials:["Thick paper or cardboard","Colorful paper scraps","Glue stick","Crayons (optional)"], steps:["Draw a big rainbow outline together on the paper, or let your child make their own colorful lines.","Tear or cut paper scraps into small pieces. A grown-up helps with scissors if needed.","Put a little glue on one rainbow stripe at a time.","Press the matching colored scraps onto each stripe, or use any colors you like.","Add clouds, sunshine, or a name, then proudly display your collage."], tip:"Use a washable glue stick and supervise little ones so paper scraps don't go in their mouths." },
  { id:"sock-puppet", category:"crafts", title:"Silly Sock Puppets", emoji:"🧦", time:"15 min", age:"Ages 2+", description:"Give a lonely clean sock a funny face, then make up a puppet show.", materials:["A clean adult or child sock","Large felt shapes or paper shapes","Washable glue","Markers","Yarn (optional, grown-up help)"], steps:["Slip the sock over your hand and show where the puppet's mouth opens and closes.","Choose a face: add large paper or felt eyes and a nose using washable glue.","Draw a smile, freckles, or funny eyebrows with markers.","Let the glue dry, then think of a name and a silly voice for your puppet.","Put on a mini puppet show for your family."], tip:"For children under 3, use large, securely attached decorations and keep small pieces, buttons, and loose yarn away." },
  { id:"nature-print", category:"crafts", title:"Nature Print Studio", emoji:"🍃", time:"20 min", age:"Ages 2+", description:"Make leafy patterns by pressing safe, fallen leaves into washable paint.", materials:["A few large fallen leaves","Washable, non-toxic paint","Paper","A shallow paper plate","Smock or old shirt"], steps:["On a grown-up-supervised walk, collect a few large fallen leaves from a safe area.","Squeeze a thin layer of washable paint onto a paper plate.","Help your child gently press the veiny side of a leaf into the paint.","Press the leaf onto paper and lift it carefully to reveal its print.","Try different leaf shapes and colors. Let your nature artwork dry."], tip:"An adult should check that leaves are clean, non-toxic, and safe to touch. Don't pick or taste unknown plants." },
  { id:"animal-dance", category:"move", title:"Animal Dance Party", emoji:"🦁", time:"10 min", age:"Ages 2+", description:"Dance, stomp, and stretch like your favorite animals.", materials:["A little space to move","Favorite music (optional)","Stuffed animals (optional)"], steps:["Move chairs and toys out of the way so everyone has a clear space.","Pick an animal and show how it moves: waddle like a penguin, stretch like a cat, or stomp like an elephant.","Put on a favorite song and dance like that animal until the music stops.","Choose another animal and let your little one lead the next round.","Finish by taking a slow, gentle stretch together."], tip:"Keep movements gentle and the dance space clear. Skip jumps or moves that don't feel comfortable for your child." },
  { id:"pillow-path", category:"move", title:"Cushion Island Hop", emoji:"🏝️", time:"15 min", age:"Ages 2+", description:"Pretend the floor is a sea and make a gentle path from island to island.", materials:["A few firm cushions or folded towels","A clear, non-slip floor","Stuffed animal (optional)"], steps:["Choose a clear area away from stairs, sharp corners, and furniture.","Place a few firm cushions or folded towels on the floor with small gaps between them.","Pretend the cushions are islands and the floor is the sea.","Hold hands or offer a hand as your child steps from island to island; keep the path short and low.","Take a stuffed animal for a turn, then let your child rearrange the islands with you."], tip:"Stay close and hold hands as needed. Use cushions directly on a non-slip floor; no climbing on furniture or jumping from heights." },
  { id:"teddy-obstacle", category:"move", title:"Teddy's Easy Obstacle Trail", emoji:"🐻", time:"15 min", age:"Ages 2+", description:"Help a favorite teddy go around, over, and under a few safe obstacles.", materials:["Stuffed animal","2 or 3 pillows","A blanket","A clear floor space"], steps:["Pick a clear floor space, away from stairs and furniture with sharp corners.","Place a pillow on the floor to walk around, and drape a blanket low over two sturdy chairs for a tunnel.","Show teddy how to walk around the pillow and crawl under the low blanket.","Take turns helping teddy (and you!) through the simple trail.","Change one obstacle together, making sure everything stays low and steady."], tip:"Keep obstacles floor-level and secure. An adult should stay within arm's reach and avoid tunnels that could collapse." },
  { id:"bubble-chase", category:"move", title:"Bubble Chase & Pop", emoji:"🫧", time:"10 min", age:"Ages 2+", description:"Blow bubbles outside and take turns reaching, pointing, and popping.", materials:["Store-bought bubble solution","Bubble wand","Open outdoor space"], steps:["Find a flat outdoor spot away from steps, roads, and slippery surfaces.","A grown-up blows a few bubbles at a time, keeping the bubble container nearby.","Point to a bubble and invite your child to reach, walk, or clap to pop it.","Take turns: your child can point where the next bubbles should go.","Wipe up any spilled bubble solution and wash hands when finished."], tip:"Bubble solution can make floors slippery; outdoors is best. A grown-up handles the solution and stays close during play." },
  { id:"color-hunt", category:"learn", title:"Color Detective Hunt", emoji:"🔴", time:"10 min", age:"Ages 2+", description:"Pick a color and look around the room for things that match.", materials:["A few colored paper scraps or color cards (optional)"], steps:["Choose one color together, such as red, blue, or yellow.","Look around the room and take turns pointing to safe objects in that color.","Name each object and its color. For older children, try finding two of the same color.","Pick a new color and keep exploring.","Finish by naming your favorite thing you found."], tip:"Let your child point to objects rather than picking up anything unsafe, breakable, or small enough to swallow." },
  { id:"counting-snack", category:"learn", title:"Count & Sort Snack Time", emoji:"🍓", time:"10 min", age:"Ages 2+", description:"Count a snack together and sort pieces by color, shape, or size.", materials:["A familiar, age-appropriate snack","Small plate or bowl"], steps:["Wash hands together and place a small portion of a familiar snack on a plate.","Count a few pieces together out loud, pointing to each one as you count.","Sort the pieces into simple groups, like big and little, or different colors.","Ask playful questions: 'Which group has more?' or 'Can you find one more?'","Enjoy the snack while chatting about what you counted."], tip:"An adult should choose a snack appropriate for the child's age and supervise eating. Avoid choking hazards; cut food safely as recommended by your pediatrician." },
  { id:"story-bag", category:"learn", title:"What's in the Story Bag?", emoji:"📚", time:"15 min", age:"Ages 2+", description:"Pick a familiar object and make up a tiny story about it together.", materials:["A tote bag or pillowcase","2 or 3 familiar, child-safe objects","A favorite book (optional)"], steps:["Together, choose two or three large, familiar, safe objects and put them in a bag.","Take one object out and name it. Ask a simple question like, 'Where could it go?'","Make up one sentence about the object; invite your child to add a sound or a word.","Take out the next object and add it to your little story.","Tell the whole story again together, using the objects as props."], tip:"Choose only large, age-appropriate objects with no small parts, sharp edges, or cords. A grown-up stays close." },
  { id:"letter-tracing", category:"learn", title:"Big Air Letter Tracing", emoji:"✏️", time:"10 min", age:"Ages 2+", description:"Use big arm movements to draw the first letter of your child's name in the air.", materials:["A little space to stretch arms","Paper and chunky crayons (optional)"], steps:["Choose a familiar letter, like the first letter of your child's name.","Show how to draw that letter in the air using one big, slow arm movement.","Trace the letter together a few times, saying its name or sound if your child enjoys it.","Invite your child to make a big letter in the air, on paper, or with a finger on a tray.","Celebrate the effort, whether or not the letter looks just right."], tip:"Keep crayons chunky and age-appropriate. Writing is optional—at this age, exploring movements and sounds is the fun." },
  { id:"fruit-yogurt-dip", category:"cook", title:"Stir-Together Fruit Dip", emoji:"🍌", time:"10 min", age:"Ages 2+", description:"Let your little helper stir a simple yogurt dip for fruit.", materials:["Plain or favorite yogurt","Small bowl","Spoon","Pre-washed, age-appropriate fruit"], steps:["A grown-up washes hands and prepares fruit safely into pieces suitable for your child's age.","Spoon yogurt into a small bowl together.","Let your child stir slowly with a spoon while you hold the bowl steady.","Serve the dip with a few safe pieces of prepared fruit.","Enjoy your snack together and help clean up."], tip:"An adult handles knives and food preparation. Check for allergies and choose fruit pieces that are safe for your child; supervise eating." },
  { id:"banana-face", category:"cook", title:"Build-a-Banana Smile", emoji:"🍌", time:"10 min", age:"Ages 2+", description:"Arrange soft fruit into a funny face on a plate, then enjoy your edible art.", materials:["A ripe banana","Soft, age-appropriate fruit","Plate"], steps:["Wash hands and have a grown-up prepare the fruit into safe, age-appropriate pieces.","Peel the banana together and lay it on the plate as a smile or a face shape.","Arrange a few fruit pieces to make eyes, hair, or a silly hat.","Give your fruit creation a name and tell a little story about it.","Enjoy the snack together and help tidy up."], tip:"A grown-up prepares all fruit and checks for allergies. Avoid small, round, hard foods; supervise children while eating." },
  { id:"rainbow-toast", category:"cook", title:"Rainbow Toast Painter", emoji:"🍞", time:"15 min", age:"Ages 2+", description:"Use colorful fruit to decorate a slice of toast like an edible picture.", materials:["Bread","A toaster (grown-up use)","A spread your child can safely eat","Soft fruit cut into safe pieces"], steps:["A grown-up toasts the bread and lets it cool completely before serving.","Spread a thin layer of a familiar, allergy-safe spread on the cooled toast.","Invite your child to arrange prepared soft fruit into colorful stripes or a simple picture.","Name the colors together and admire your toast masterpiece.","Eat together and wipe down your prep space."], tip:"A grown-up handles the toaster and checks the toast temperature. Check ingredients for allergies and supervise eating." },
  { id:"color-sort", category:"games", title:"Color Cup Sort", emoji:"🟡", time:"10 min", age:"Ages 2+", description:"Sort a few large toys or socks into matching colored bowls or piles.", materials:["A few large, safe colorful toys or socks","Two or three bowls (optional)"], steps:["Choose two or three colors and gather a few large, safe objects that match.","Put one object down and name its color together.","Invite your child to place the object with other things of the same color.","Celebrate matching, even if colors get mixed up along the way.","Put the objects back in their home together."], tip:"Use large objects only; keep small pieces and anything that could be a choking hazard out of reach." },
  { id:"copy-my-clap", category:"games", title:"Copy My Clap", emoji:"👏", time:"5 min", age:"Ages 2+", description:"Take turns clapping a simple rhythm and copying each other's sound.", materials:["Just your hands!"], steps:["Sit or stand facing each other somewhere comfortable.","Clap once slowly and invite your child to copy you.","Try two claps, a gentle tap on your knees, or a clap and a pause.","Let your child make a sound or movement for you to copy.","Finish with your favorite silly rhythm together."], tip:"Keep sounds comfortable and gentle. Your child can join in by watching, tapping, or using another movement." },
  { id:"sock-match", category:"games", title:"Find the Sock Friend", emoji:"🧦", time:"10 min", age:"Ages 2+", description:"Find matching pairs of clean, colorful socks and make silly patterns.", materials:["Three or four pairs of clean, colorful socks"], steps:["Gather three or four pairs of clean socks with clear colors or patterns.","Mix them up on the floor and choose one sock to look at together.","Look for its matching friend. Talk about the colors or pictures you notice.","Try lining the pairs up, making a silly sock puppet, or matching by color.","Put the pairs away together when you're done."], tip:"Use clean socks only and keep them away from stairs or walkways so nobody slips." },
  { id:"freeze-and-go", category:"games", title:"Freeze & Go!", emoji:"🎵", time:"10 min", age:"Ages 2+", description:"Move gently when the music plays and freeze like a statue when it pauses.", materials:["A little open space","Music (optional)"], steps:["Move breakable objects and toys out of the way to make a clear space.","Explain: when music plays, we move; when it pauses, we freeze.","Play a short song and dance gently together.","Pause the music and make a funny still pose. Your child can freeze or simply slow down.","Take turns choosing a pose, then finish with a calm stretch."], tip:"Keep movement gentle and the floor clear. An adult controls the music and stays nearby." }
];

function makeActivities(category, ideas) {
  return ideas.map(([id, title, emoji, time, description, materials, steps, tip]) => ({
    id, category, title, emoji, time, age: "Ages 2+", description, materials, steps, tip
  }));
}

const additionalActivities = [
  ...makeActivities("crafts", [
    ["paper-plate-sun", "Paper Plate Sunshine", "☀️", "15 min", "Turn a paper plate into a cheerful sunshine for the wall.", ["Paper plate", "Chunky crayons", "Large pre-cut paper strips", "Washable glue stick"], ["Color the plate yellow or any sunshine color you like.", "With a grown-up, glue large paper strips around the back as sunny rays.", "Draw a happy face with chunky crayons.", "Let it dry, then choose a special place to show your sunshine."], "A grown-up prepares the large paper strips. Keep paper and glue out of little mouths."],
    ["handprint-garden", "Handprint Garden", "🌷", "20 min", "Make colorful handprint flowers and add stems to grow a pretend garden.", ["Paper", "Washable non-toxic paint", "Paintbrush", "Washable markers"], ["Put on a smock and spread a little paint on a plate.", "Help your child press an open hand onto the paint, then onto the paper.", "Repeat with another color to make a few flowers.", "After the prints dry, draw stems and leaves together."], "Use washable, non-toxic paint and supervise so paint stays away from mouths and eyes."],
    ["sponge-stamp-garden", "Sponge Stamp Garden", "🧽", "15 min", "Print a garden of colorful shapes with a clean kitchen sponge.", ["Clean new sponge", "Washable non-toxic paint", "Paper", "Shallow plate"], ["A grown-up cuts the sponge into large, easy-to-hold shapes.", "Put a thin layer of paint on a shallow plate.", "Press a sponge shape gently into the paint.", "Stamp flowers, clouds, or pretend vegetables onto the paper and let it dry."], "A grown-up handles scissors. Use a new sponge and non-toxic paint, and keep both out of mouths."],
    ["color-mixing-art", "Two-Color Magic", "🎨", "15 min", "Explore how two paint colors change when they meet on paper.", ["Washable red paint", "Washable yellow or blue paint", "Paper", "Paintbrush or sponge"], ["Choose just two paint colors and name them together.", "Make one big patch of each color on the paper.", "Let your child gently brush the colors together where they meet.", "Notice the new color and use it to finish a picture."], "Use washable, non-toxic paint and supervise closely; children should not taste paint."],
    ["cardboard-town", "Little Cardboard Town", "🏘️", "25 min", "Draw doors and windows on cardboard boxes to make a pretend town.", ["Clean, empty small cardboard boxes", "Chunky crayons or markers", "Large sheets of paper"], ["Ask a grown-up to check that the boxes are clean, dry, and have no sharp edges.", "Draw big doors, windows, and signs on each box.", "Arrange the boxes on the floor to make a little town.", "Pretend to visit each place and tell a story together."], "A grown-up checks boxes and removes staples, tape, and small loose parts. Do not let children climb into boxes."],
    ["paper-crown", "Fancy Paper Crown", "👑", "15 min", "Decorate a simple paper crown and wear it for pretend play.", ["Wide strip of paper", "Chunky crayons", "Large stickers", "Washable glue stick"], ["Decorate the paper strip with crayons and large stickers.", "A grown-up measures it loosely around your child's head.", "A grown-up joins the ends with tape or a stapler, keeping staples out of reach.", "Wear the crown for a royal hello, then take it off when play is done."], "A grown-up handles any stapler and checks the crown fit; never tie string around a child's neck."],
    ["paper-plate-faces", "Funny Paper Plate Faces", "😀", "15 min", "Draw silly expressions on paper plates and take turns guessing the feeling.", ["Paper plates", "Chunky crayons", "Large paper shapes", "Glue stick"], ["Draw two big eyes on a plate together.", "Add a smiling, surprised, or sleepy mouth with crayons or large paper shapes.", "Make a second face with a different expression.", "Take turns naming the feeling and making the matching face."], "Use large decorations only, and supervise glue so small pieces do not go into mouths."],
    ["texture-rubbings", "Texture Rubbing Pictures", "🍂", "15 min", "Discover patterns by gently rubbing a crayon over paper laid on a textured surface.", ["Large paper", "Chunky crayons with paper peeled off by a grown-up", "A large textured placemat or leaf"], ["Put the paper over one large, clean, flat textured surface.", "Show how to rub the side of a chunky crayon gently over the paper.", "Look together for the pattern appearing underneath.", "Move the paper to another safe texture and compare the pictures."], "A grown-up peels crayon wrappers. Use only large, clean surfaces and supervise crayons."],
    ["tape-road-art", "Colorful Tape Roads", "🛣️", "15 min", "Make a pretend road or a big geometric picture with removable paper tape.", ["Wide, low-tack painter's tape", "Large sheet of paper", "Chunky crayons or toy cars"], ["A grown-up lays a few short strips of painter's tape on paper.", "Add branches to make roads or shapes, pressing the tape down gently.", "Color the spaces between the lines or drive a large toy car along the road.", "With help, peel up the tape and admire the picture underneath."], "A grown-up places and removes the tape. Do not wrap tape around fingers, skin, or toys."],
    ["sticker-shapes", "Sticker Shape Picture", "⭐", "15 min", "Arrange big stickers to make a picture while naming their shapes and colors.", ["Large child-safe stickers", "Paper", "Chunky crayons"], ["Choose a few large stickers and name their colors or shapes.", "Peel one sticker together and press it onto the paper.", "Add more stickers to make a face, a garden, or any picture you imagine.", "Draw around the stickers or add details with crayons."], "Use only large stickers intended for young children and supervise so stickers stay out of mouths."],
    ["paper-fan", "Fold-and-Fan Art", "🌬️", "15 min", "Color a paper fan and watch it open and close with a grown-up's help.", ["Sheet of paper", "Chunky crayons", "Wide paper tape"], ["Color both sides of a sheet of paper.", "A grown-up folds the paper back and forth into wide accordion folds.", "Pinch the folds together at one end and secure the end with paper tape.", "Open the other end gently and fan the air together."], "A grown-up makes the folds and secures the handle; use paper only, with no sharp sticks or staples."],
    ["playdough-bakery", "Playdough Pretend Bakery", "🧁", "20 min", "Roll and pat pretend treats from soft, child-safe playdough.", ["Non-toxic playdough labeled for your child's age", "Large plastic playdough roller", "Tray"], ["Set out a small amount of age-appropriate playdough on a tray.", "Roll or pat it into pretend cookies, cakes, or silly shapes.", "Take turns naming your pretend bakery treats.", "Put the dough away together when the bakery closes."], "Choose non-toxic dough suitable for the child's age and supervise closely; do not eat playdough."],
    ["wrapping-paper-prints", "Wrapping Paper Prints", "🎁", "15 min", "Make a pattern by stamping broad shapes onto a long sheet of paper.", ["Large sheet of paper", "Washable non-toxic paint", "Large sponge or foam shape", "Shallow plate"], ["Roll out a long sheet of paper on a protected table.", "Dip a large sponge shape lightly in washable paint.", "Press the shape onto the paper, then lift it straight up.", "Repeat with new colors to make your own wrapping paper."], "A grown-up prepares the work area. Use washable, non-toxic paint and supervise closely."],
    ["shadow-tracing", "Shadow Shape Tracing", "🌤️", "15 min", "Trace the outline of a familiar object and turn it into a picture.", ["Paper", "Chunky crayon", "Large solid toy or book", "Sunny window or shaded outdoor spot"], ["Place paper where a grown-up can see a safe, clear shadow.", "A grown-up positions one large toy beside the paper so its shadow falls on it.", "Help your child trace the outside of the shadow with a chunky crayon.", "Color the shape and imagine what the picture could become."], "A grown-up positions objects and supervises window or outdoor play; never look directly at the sun."],
    ["big-paper-mosaic", "Big-Piece Paper Mosaic", "🟦", "20 min", "Fill a simple drawing with large paper pieces in your favorite colors.", ["Paper", "Large paper squares or strips", "Washable glue stick", "Chunky crayon"], ["A grown-up prepares large paper pieces that are easy to pick up.", "Draw a big simple shape, such as a heart or circle.", "Add glue to a small area and press a few paper pieces onto it.", "Keep filling the picture with colors and let it dry."], "Use only large paper pieces and a washable glue stick; supervise so materials stay out of mouths."],
    ["cupcake-liner-flowers", "Cupcake Liner Flowers", "🌼", "15 min", "Flatten colorful paper liners into flowers and add crayon-drawn stems.", ["Large paper cupcake liners", "Paper", "Washable glue stick", "Chunky crayons"], ["Flatten a few large paper cupcake liners together.", "Glue them onto the paper as flower heads.", "Draw stems and leaves with chunky crayons.", "Add a sun, rain, or anything else your flowers need."], "Choose paper liners, not foil ones, and supervise so liners and glue stay out of mouths."],
    ["shape-collage", "Shape House Collage", "🏠", "20 min", "Arrange simple paper shapes into a house, a person, or an imaginary place.", ["Paper", "Large pre-cut paper shapes", "Glue stick", "Chunky crayons"], ["Show a few large circles, squares, and triangles cut by a grown-up.", "Arrange the shapes on paper to make a house or a creature.", "Glue the shapes down one at a time.", "Draw a background and give your creation a name."], "A grown-up prepares large shapes with scissors. Supervise small craft pieces and glue."],
    ["name-banner", "My Name Banner", "🏷️", "20 min", "Decorate a banner together with your child's name and favorite colors.", ["Wide paper strip", "Chunky crayons", "Large stickers", "Tape for hanging"], ["A grown-up writes your child's name in large letters on a wide strip of paper.", "Color the letters together or add a favorite color around them.", "Decorate with a few large stickers.", "A grown-up hangs the finished banner somewhere it cannot be pulled down."], "A grown-up handles hanging and keeps tape, scissors, and stickers out of little mouths."],
    ["playdough-roller-patterns", "Playdough Rolling Patterns", "〰️", "15 min", "Roll soft playdough into lines and press big patterns into it.", ["Age-appropriate non-toxic playdough", "Large plastic roller", "Large plastic shape stamp"], ["Flatten a small amount of playdough on a tray.", "Roll it gently into a thick line or a flat shape.", "Press a large plastic stamp into the dough to make a pattern.", "Name the shapes or lines you see, then put the dough away."], "Use age-appropriate dough and oversized tools; supervise closely and never let children eat the dough."],
    ["watercolor-sky", "Watercolor Sky", "☁️", "15 min", "Paint a cloudy sky using a big brush and a few soft watercolor colors.", ["Washable, non-toxic watercolor paints", "Large paper", "Large paintbrush", "Cup of water held by a grown-up"], ["A grown-up sets up a small amount of water and washable paints.", "Choose one sky color and brush it across the paper.", "Add a second color or leave white spaces for pretend clouds.", "Let the painting dry flat and tell a story about the sky."], "Use non-toxic paints. A grown-up handles the water cup and supervises to prevent spills and tasting."],
  ]),
  ...makeActivities("move", [
    ["follow-the-leader", "Follow My Funny Moves", "🐾", "10 min", "Take turns leading a gentle parade of easy moves around a clear room.", ["Clear floor space", "Favorite music (optional)"], ["Move toys and furniture out of the walking path.", "A grown-up leads with easy moves like marching, waving, or stretching.", "Walk slowly in a loop and let your child copy you.", "Switch leaders and copy your child's safe moves."], "Stay together in a clear, non-slip space; avoid running, furniture, and stairs."],
    ["red-light-green-light-walk", "Red Light, Green Light Walk", "🚦", "10 min", "Practice starting and stopping with slow steps in a safe open space.", ["Clear indoor floor or flat outdoor area", "Two sheets of colored paper (optional)"], ["Choose a flat space away from stairs, roads, and furniture.", "Say green and take a few slow steps together.", "Say red and stop together, using a clear hand signal.", "Keep the pace easy and let your child be the caller too."], "Play at walking speed with an adult right beside your child, well away from roads or steps."],
    ["tape-line-walk", "Follow the Floor Line", "👣", "10 min", "Follow a simple line on the floor with careful, small steps.", ["Low-tack painter's tape", "Clear, dry, non-slip floor"], ["A grown-up places one short straight strip of tape on a clean, dry floor.", "Show how to take a few small steps alongside the line.", "Try walking next to the line or stopping at its end.", "Remove the tape together after your little walk."], "A grown-up checks that the floor is dry and the tape is secure; hold hands if needed."],
    ["stretchy-animal-yoga", "Sleepy Animal Stretches", "🐈", "10 min", "Try gentle animal-inspired stretches and finish with a quiet rest.", ["Comfortable open floor space", "Mat or carpet (optional)"], ["Find a clear, comfortable space on the floor.", "Reach up slowly like a tall giraffe, only as far as feels good.", "Curl up gently like a sleeping cat, then stretch arms forward.", "Take a calm breath and choose a favorite animal stretch to repeat."], "Keep every stretch gentle and child-led. Stop if anything feels uncomfortable; no balancing or forceful poses."],
    ["marching-band", "Little Marching Band", "🥁", "10 min", "March gently and make a beat with hands or a soft cushion.", ["Clear floor space", "Soft cushion (optional)", "Music (optional)"], ["Choose a clear space away from stairs and furniture.", "Tap a slow beat on your knees or a soft cushion.", "March gently in place together to the beat.", "Let your child choose the next slow or quick beat."], "Keep the beat quiet and movements small; stay close and use a soft cushion, never hard objects."],
    ["floor-dot-path", "Step-to-the-Color Path", "🟣", "10 min", "Walk between a few large colored papers and call out each color.", ["Three or four large sheets of paper", "Clear non-slip floor"], ["Place large sheets of paper flat on a dry floor with plenty of space between them.", "Name the color of the nearest sheet together.", "Walk together from one paper to another and say each color.", "Let your child choose which color to visit next."], "Secure the paper so it cannot slide. Stay close and keep the path away from stairs."],
    ["giant-and-mouse-walk", "Giant and Tiny Steps", "🐭", "10 min", "Switch between slow, careful giant steps and tiny mouse steps.", ["Clear floor space"], ["Stand together in a clear area.", "Take a few slow, comfortable giant steps while holding hands if needed.", "Switch to tiny steps and say, 'Now we're little mice.'", "Let your child choose which steps come next."], "Use walking steps only, without stomping, jumping, or rushing; stay close on a non-slip floor."],
    ["soft-scarf-dance", "Soft Scarf Dance", "🧣", "10 min", "Wave a lightweight scarf gently to a favorite song.", ["Lightweight scarf with no loose threads", "Favorite song (optional)", "Clear floor space"], ["Check the scarf for loose threads and clear a space to dance.", "Hold the scarf in your hand and wave it gently up, down, and side to side.", "Try moving slowly when the music is soft and pausing between waves.", "Put the scarf away together when the dance ends."], "An adult stays within arm's reach and keeps the scarf away from faces, necks, and mouths."],
    ["cushion-reach", "Stretch-and-Reach Game", "🙌", "10 min", "Reach for imaginary stars at different heights and relax between reaches.", ["Clear space to stand or sit"], ["Choose a comfortable position on a clear floor.", "Reach both hands up like you are touching a star, without stretching too far.", "Reach gently to one side, then the other, or point from a seated position.", "Lower arms and rest whenever your child is ready."], "Keep feet planted or sit on the floor; make movements gentle and stop if anything is uncomfortable."],
    ["slow-fast-parade", "Slow and Quick Parade", "🐢", "10 min", "Change a gentle walking pace together when your grown-up calls it out.", ["Clear, level path"], ["Pick a short, clear path inside or in a fenced outdoor area.", "Walk slowly together like turtles.", "Invite your child to take a few slightly quicker walking steps like a bunny, without running.", "Return to a slow pace and take a quiet rest."], "Use walking only, never running. Stay close and away from roads, stairs, and obstacles."],
    ["ball-roll-together", "Roll It Back", "⚽", "10 min", "Sit facing each other and gently roll a large soft ball back and forth.", ["Large, soft play ball", "Open floor space"], ["Sit on the floor facing each other with legs comfortably apart.", "A grown-up gently rolls the large soft ball toward your child.", "Help your child roll it back when they are ready.", "Move a little closer or farther away to change the game."], "Use a large, age-appropriate soft ball and keep the play area clear; supervise at all times."],
    ["laundry-basket-parade", "Laundry Basket Delivery", "🧺", "10 min", "Carry a few light, large soft toys to a basket and bring them back.", ["Empty laundry basket", "Two or three large stuffed toys", "Clear floor path"], ["Put an empty basket on the floor in a clear room.", "Choose one large stuffed toy and carry it together to the basket.", "Place it gently inside, then carry it back to its home.", "Repeat at a comfortable walking pace."], "Use a lightweight, empty basket and large soft toys. Do not climb on or sit in the basket."],
    ["sidewalk-color-walk", "Outdoor Color Walk", "🌿", "15 min", "Take a grown-up-led stroll and spot colors in the world around you.", ["Weather-appropriate clothes", "Safe path with a grown-up"], ["Choose a familiar, safe path and hold hands with your grown-up.", "Look for one color in flowers, signs, or other safe things you can see.", "Point and name the colors without picking up plants or objects.", "Walk home together and name your favorite thing you spotted."], "An adult holds the child's hand and chooses a safe route away from traffic; do not touch unknown plants."],
    ["sunny-shadow-walk", "Walk with Your Shadow", "🌞", "10 min", "Notice your shadows on a bright day and walk slowly beside them.", ["Safe, level outdoor area", "Sun hat"], ["A grown-up chooses a safe open area and makes sure children wear sun protection.", "Look down at the ground to notice your shadows.", "Walk slowly together and watch the shadow change shape.", "Wave to your shadows, then head back inside with your grown-up."], "An adult stays close and checks the sun and heat; never look directly at the sun."],
    ["gentle-push-the-wall", "Strong Wall Push", "🧱", "5 min", "Pretend to push a sturdy wall with gentle hands, then relax.", ["Clear spot beside a sturdy wall"], ["Stand facing a sturdy wall with feet comfortably apart.", "Place open hands gently on the wall at chest height.", "Pretend to push softly for a moment, then relax your arms.", "Repeat once if your child enjoys it, then shake hands gently."], "Use only a sturdy wall and gentle pressure; stay close and stop if your child feels uncomfortable."],
    ["animal-walk-and-pause", "Animal Walk and Pause", "🦆", "10 min", "Waddle, stretch, or tiptoe a few steps, then pause for a rest.", ["Clear, level floor space"], ["Clear a short path away from furniture and stairs.", "Choose a slow animal walk such as a penguin waddle or cat stretch.", "Move a few steps, pause, and rest together.", "Choose a different gentle animal movement or finish when ready."], "Keep movements easy and walking-speed; skip any position that is uncomfortable or unsteady."],
    ["music-pause-stretch", "Music Pause and Stretch", "🎶", "10 min", "Move gently to music, pause it, and choose a slow stretch together.", ["Clear open space", "Music player operated by a grown-up"], ["Move toys away to create a clear floor space.", "Play a short song and sway or march gently in place.", "Pause the music and choose a comfortable stretch or a quiet rest.", "Start again when your child is ready, or finish with a calm breath."], "A grown-up controls the music. Keep movement gentle and the floor clear."],
    ["big-and-small-reaches", "Reach High, Reach Low", "⬆️", "5 min", "Practice reaching up and down from a steady standing or seated position.", ["Comfortable clear space"], ["Choose to sit or stand on a clear, non-slip surface.", "Reach up gently like you are touching a cloud.", "Bring hands down to knees or lap and rest.", "Let your child choose whether to repeat or finish."], "No climbing or reaching from furniture. Keep movements comfortable and stay close."],
    ["indoor-step-count", "Count-and-Step Parade", "1️⃣", "10 min", "Count a few small steps together along a short, safe path.", ["Clear, level floor path"], ["Choose a short path away from stairs and furniture.", "Hold hands if needed and take one small step together.", "Count each step slowly up to three or five.", "Turn around carefully and walk back together."], "An adult stays beside the child and chooses a clear, non-slip path; keep the pace slow."],
    ["roll-the-scarf", "Scarf Roll and Reach", "🪁", "10 min", "Roll a soft scarf into a loose bundle and gently pass it between you.", ["Lightweight scarf", "Clear floor space"], ["Check the scarf for loose threads and sit facing each other.", "A grown-up loosely bunches the scarf so it is easy to hold.", "Gently pass or roll it along the floor to your child.", "Take turns sending it back and forth, then put it away."], "Stay within arm's reach and keep fabric away from the face and neck; never tie or wrap it."],
  ]),
  ...makeActivities("learn", [
    ["shape-hunt-at-home", "Shape Hunt at Home", "🔺", "10 min", "Look for big circles, squares, and rectangles in familiar safe objects.", ["A few large paper shape cards (optional)"], ["Choose one shape and name it together.", "Look around for a large, safe object with a similar shape.", "Point to the shape rather than picking up fragile or unsafe items.", "Pick a different shape and find one more example."], "A grown-up supervises and lets children point rather than handle small, sharp, hot, or breakable objects."],
    ["count-the-steps", "Count Our Steps", "🔢", "10 min", "Count a few slow steps together on a clear, flat path.", ["Clear floor space"], ["Choose a short, level path away from stairs.", "Hold hands if needed and take a slow step together.", "Count each step out loud to three, then try again up to five.", "Stop whenever your child is ready."], "An adult stays beside the child and keeps the activity away from stairs and roads."],
    ["letter-sound-search", "First-Sound Search", "🔤", "10 min", "Listen for the first sound in a familiar word and find another word that begins the same way.", ["A few familiar large objects in the room"], ["Choose a familiar word, like ball, and say its first sound slowly.", "Look for another safe object with a name that begins with the same sound.", "Say the two words together and listen for their beginning.", "Try another sound, keeping it light and playful."], "Let your child join by listening or pointing; there is no need to correct pronunciation."],
    ["clap-your-name", "Clap Your Name", "👏", "5 min", "Say names slowly and clap together for each beat or syllable.", ["Just your hands"], ["Say your child's name slowly together.", "Clap once for each part you hear in the name.", "Try a family member's name and compare the claps.", "Let your child clap a favorite word for you to copy."], "Keep claps gentle and comfortable; your child can tap their knees or watch instead."],
    ["large-toy-patterns", "Make a Toy Pattern", "🟡", "10 min", "Line up a few large toys in a simple repeating color or shape pattern.", ["A few large, age-safe toys with different colors"], ["Choose two or three large toys with different colors.", "Place one toy down, then another color beside it.", "Invite your child to find a toy that could come next.", "Change the order together and name the colors."], "Use only large toys without detachable small parts and supervise closely."],
    ["sort-the-socks", "Sort the Socks", "🧦", "10 min", "Match clean, colorful socks and notice which colors or patterns are alike.", ["Three or four pairs of clean socks"], ["Spread a few clean socks on the floor.", "Choose one sock and look for another with the same color or pattern.", "Put the matching pair together and name what matches.", "Put the pairs away together when you are done."], "Use clean socks on a dry floor and keep them away from stairs and walkways."],
    ["picture-story-order", "What Happened First?", "📖", "10 min", "Talk about the beginning and end of a favorite familiar story.", ["Favorite picture book"], ["Choose a familiar picture book and look at the cover together.", "Talk about what might happen at the beginning.", "Read the story, pausing to notice what happens next.", "At the end, ask which part your child remembers best."], "Follow your child's interest; looking at pictures together counts as reading."],
    ["weather-window", "Weather Watchers", "🌦️", "5 min", "Look outside together and name what the sky and weather are doing.", ["A window or safe outdoor spot"], ["Look outside from a safe place with your grown-up.", "Notice whether the sky looks sunny, cloudy, or rainy.", "Name what you might wear for that weather.", "Check again later and see whether anything changed."], "A grown-up supervises near windows and chooses suitable clothing for any outdoor time."],
    ["big-little-sort", "Big and Little Sort", "🐘", "10 min", "Compare a few familiar large toys and sort them by size.", ["Two or three pairs of large, safe toys"], ["Choose a few pairs of familiar toys in different sizes.", "Place two side by side and say which looks bigger or smaller.", "Invite your child to point to the bigger one.", "Put the toys away together and name one pair you compared."], "Choose only large, safe toys; supervise so small parts are never within reach."],
    ["where-is-teddy", "Where Is Teddy?", "🧸", "10 min", "Practice simple position words with a toy in plain sight.", ["Large stuffed animal", "Clear floor"], ["Show your child the stuffed animal and keep it in sight.", "Place it beside a cushion and say, 'Teddy is next to the cushion.'", "Move it in front of or behind the cushion where it remains visible.", "Let your child choose a safe place and describe where teddy is."], "Keep the toy in view and never hide it in enclosed spaces, near stairs, or inside furniture."],
    ["rhyming-word-play", "Silly Rhyming Words", "🎵", "5 min", "Play with simple rhyming words in a song or a made-up story.", ["A familiar nursery rhyme (optional)"], ["Say a familiar word, like cat, and think of a playful rhyming word.", "Make up a silly pair of words together, real or pretend.", "Clap or tap gently as you repeat the rhyme.", "Let your child invent a sound for you to copy."], "Keep it playful; there are no wrong answers and no need to test or correct your child."],
    ["nursery-rhyme-actions", "Rhyme and Move", "🎶", "10 min", "Sing a familiar nursery rhyme and try its gentle hand motions together.", ["A familiar nursery rhyme"], ["Choose a rhyme your child already enjoys.", "Sing or say the words slowly together.", "Add gentle motions such as waving, clapping, or pointing.", "Let your child choose another rhyme or sing the favorite one again."], "Use gentle movements and skip any action your child does not enjoy."],
    ["block-tower-count", "Build and Count", "🧱", "10 min", "Stack a few large blocks and count the levels as you build together.", ["Large age-appropriate blocks", "Flat floor"], ["Sit on a flat floor and choose a few large blocks.", "Place one block down and count it together.", "Add another block slowly and count again.", "Knock the tower down only when everyone is ready and clear of it."], "Use large blocks designed for your child's age and supervise play; keep blocks away from mouths."],
    ["draw-a-map", "Draw a Pretend Map", "🗺️", "15 min", "Draw a simple path to a pretend destination and describe where it goes.", ["Paper", "Chunky crayons"], ["Draw a big starting point and a simple winding line.", "Ask where the path could go, such as a garden or a pretend castle.", "Add a few large simple pictures along the path.", "Trace the journey together with a finger and tell a story."], "Use age-appropriate chunky crayons and supervise; drawing can be as simple or scribbly as your child likes."],
    ["listen-and-find", "Listen for a Sound", "👂", "10 min", "Pause and notice a few safe everyday sounds around the home.", ["A comfortable quiet room"], ["Sit together in a comfortable place.", "Pause and listen for a nearby sound, such as a clock or birds outside.", "Point toward the sound and name what might be making it.", "Take turns choosing a quiet sound to listen for."], "Stay in a safe place with a grown-up and avoid loud sounds or unsafe sound sources."],
    ["trace-big-shapes", "Trace Big Shapes", "⭕", "10 min", "Trace around a large shape or draw one in the air with a finger.", ["Large paper shape or simple picture book", "Paper and chunky crayon (optional)"], ["Choose a big circle or square in a picture or paper shape.", "Trace around its edge slowly with one finger.", "Try drawing the same shape in the air with a big arm movement.", "Add a crayon drawing if your child would like to."], "Choose large, smooth shapes and chunky crayons for young children; supervise all materials."],
    ["name-the-feeling", "Faces and Feelings", "🙂", "10 min", "Look at picture-book faces and name feelings with gentle, simple words.", ["Picture book with clear faces or a mirror"], ["Look at a face in a picture book or make a gentle face in a mirror.", "Name an easy feeling, such as happy, tired, or surprised.", "Ask what might help someone who feels that way.", "Share that all feelings are okay and take turns making a kind face."], "Let your child share or simply watch; avoid pressuring them to describe personal feelings."],
    ["compare-soft-and-hard", "Soft or Firm?", "🧸", "10 min", "Compare a few familiar safe objects by how they feel to the touch.", ["Large stuffed toy", "Large soft cushion", "Large smooth plastic toy"], ["Choose a few clean, familiar, large objects.", "Touch one object together and describe whether it feels soft or firm.", "Compare it with another object and notice what feels different.", "Let your child choose a safe object to describe."], "Use large, clean objects with no small parts, sharp edges, or hot surfaces."],
    ["how-many-claps", "How Many Claps?", "👏", "5 min", "Count a few gentle claps, then take turns making a short rhythm.", ["Just your hands"], ["Clap once gently and count 'one' together.", "Try two or three claps at a comfortable pace.", "Pause and invite your child to make a small number of claps.", "Copy their rhythm and count together if they would like."], "Keep sounds comfortable; a quiet hand tap or watching is fine too."],
    ["follow-a-recipe-picture", "Picture Recipe Story", "🥣", "10 min", "Talk through the pictures in a familiar recipe or food book in order.", ["A picture recipe book or a grown-up-drawn three-picture sequence"], ["Look at a picture recipe together before preparing any food.", "Point to the first picture and say what happens first.", "Find what happens next and talk about it together.", "Retell the steps in order using your own words."], "This is a pretend learning activity; a grown-up supervises any real food preparation."],
  ]),
  ...makeActivities("cook", [
    ["yogurt-swirl-cups", "Yogurt Swirl Cups", "🥄", "10 min", "Swirl two familiar flavors together for a simple, colorful snack.", ["Plain yogurt", "A spoonful of smooth fruit puree", "Small bowl", "Spoon"], ["Wash hands and check that all ingredients are familiar and safe for your child.", "A grown-up spoons yogurt into a small bowl.", "Add a little smooth fruit puree and let your child stir gently.", "Serve a small portion and enjoy it together."], "Check for allergies and use age-appropriate portions. A grown-up supervises eating and handles all food preparation."],
    ["soft-sandwich-builder", "Little Sandwich Builder", "🥪", "15 min", "Build an easy sandwich using soft bread and familiar grown-up-prepared fillings.", ["Soft bread", "A familiar allergy-safe spread or filling", "Plate"], ["Wash hands together and choose a familiar filling that is safe for your child.", "A grown-up spreads a thin, even layer on the bread.", "Help your child place the second slice on top.", "A grown-up cuts the sandwich into safe, age-appropriate pieces and serves it."], "A grown-up checks allergies, prepares the sandwich, and cuts it into safe pieces. Avoid hard or sticky fillings."],
    ["pita-pizza-helper", "Pita Pizza Helper", "🍕", "15 min", "Add familiar toppings to a pita before a grown-up warms and cools it.", ["Small pita bread", "Smooth tomato sauce", "Grated cheese or a safe alternative", "Baking tray"], ["Wash hands and spread a thin layer of sauce on the pita together.", "Sprinkle a small amount of familiar cheese on top.", "A grown-up places it on a tray and heats it until fully ready.", "A grown-up lets it cool completely, then cuts it into safe portions."], "A grown-up handles the oven and checks temperature before serving. Check allergies and supervise eating."],
    ["pancake-batter-helper", "Pancake Batter Helper", "🥞", "20 min", "Help stir a simple pancake batter while a grown-up handles the hot pan.", ["Pancake mix and ingredients listed on its label", "Large bowl", "Large spoon", "Measuring cup"], ["Wash hands and check the mix label for ingredients and allergy concerns.", "A grown-up measures the ingredients into a large bowl.", "Let your child stir slowly while a grown-up holds the bowl steady.", "A grown-up cooks pancakes fully, lets them cool, and serves safe pieces."], "Keep raw batter away from mouths. A grown-up handles measuring as needed, the stove, and hot food."],
    ["fruit-color-plate", "Fruit Color Plate", "🍇", "10 min", "Arrange grown-up-prepared familiar fruit into a colorful plate together.", ["A selection of familiar, allergy-safe fruit", "Plate"], ["Wash hands and choose a few familiar fruits together.", "A grown-up washes and prepares every fruit into pieces safe for your child.", "Arrange the prepared pieces in color groups on a plate.", "Name the colors and enjoy the snack together."], "A grown-up prepares age-safe pieces and checks allergies; supervise closely while children eat."],
    ["cool-oatmeal-mix", "Stir the Oatmeal", "🥣", "10 min", "Help stir warm-to-cool prepared oatmeal and add a familiar smooth topping.", ["Cooked oatmeal prepared by a grown-up", "Small bowl", "Spoon", "Smooth fruit puree (optional)"], ["A grown-up prepares plain oatmeal and lets it cool to a safe temperature.", "Spoon a small serving into a bowl together.", "Let your child stir slowly with a spoon.", "Add a little familiar smooth fruit puree and serve once it is comfortably cool."], "A grown-up handles all cooking and checks the temperature before serving. Check allergies and supervise eating."],
    ["tortilla-roll-up", "Soft Tortilla Roll-Up", "🌯", "10 min", "Spread a mild, familiar filling onto a soft tortilla and roll it together.", ["Soft tortilla", "Familiar allergy-safe smooth spread", "Plate"], ["Wash hands and place a soft tortilla on a plate.", "A grown-up spreads a thin, even layer of a familiar filling.", "Help your child roll the tortilla gently together.", "A grown-up cuts it into small, age-appropriate pieces and serves it."], "Check allergies and ingredient labels. A grown-up cuts the roll into safe pieces and stays close during eating."],
    ["smoothie-helper", "Blend-a-Smoothie Helper", "🥤", "10 min", "Choose familiar ingredients for a smoothie while a grown-up uses the blender.", ["Milk or familiar safe alternative", "Soft, washed fruit prepared by a grown-up", "Blender"], ["Wash hands and choose familiar ingredients together.", "A grown-up prepares the fruit and places it into the blender with the liquid.", "Let your child watch from a safe distance while a grown-up blends until smooth.", "A grown-up pours a small serving into an age-appropriate cup."], "A grown-up operates the blender, checks for allergies, and supervises drinking; keep the appliance and cords out of reach."],
    ["applesauce-cinnamon", "Applesauce Spice Stir", "🍎", "5 min", "Stir a tiny pinch of cinnamon into a bowl of familiar smooth applesauce.", ["Unsweetened smooth applesauce", "Small bowl", "Spoon", "Cinnamon (optional, grown-up measure)"], ["Wash hands and spoon a small portion of applesauce into a bowl.", "A grown-up adds a tiny pinch of cinnamon if it is already familiar and suitable.", "Let your child stir slowly with a spoon.", "Taste together and enjoy, or leave out the spice if preferred."], "Check for allergies and dietary needs. A grown-up measures ingredients and supervises eating."],
    ["decorate-cooled-muffin", "Decorate a Cooled Muffin", "🧁", "10 min", "Top a fully cooled muffin with a thin layer of a familiar soft spread.", ["Plain muffin prepared or purchased by a grown-up", "Familiar allergy-safe soft topping", "Small spoon"], ["A grown-up checks the muffin ingredients and ensures it is completely cool.", "Place a small muffin portion on a plate.", "Let your child spread a thin layer of a familiar soft topping with a spoon.", "A grown-up cuts it into a safe piece and serves it."], "A grown-up checks ingredients and allergies, prepares a safe portion, and supervises eating."],
    ["soft-cheese-cracker", "Soft Cheese Cracker Stack", "🧀", "10 min", "Spread a little familiar soft cheese on a suitable cracker with a grown-up.", ["Age-appropriate cracker", "Familiar soft cheese or a safe alternative", "Small plate"], ["Check the cracker and cheese ingredients for allergies and suitability.", "A grown-up chooses a cracker that is appropriate for the child's age.", "Let your child spread a small amount of soft cheese using a child-safe spoon.", "Serve a small piece and enjoy it together."], "A grown-up selects a safe texture and portion, checks allergies, and supervises eating closely."],
    ["wash-and-tear-greens", "Wash and Tear Greens", "🥬", "10 min", "Rinse soft leaves and tear them into a bowl together for a grown-up-made meal.", ["Fresh leafy greens", "Bowl of clean water or sink", "Large bowl"], ["Wash hands and place a few leafy greens in a clean bowl.", "A grown-up helps rinse the leaves thoroughly.", "Let your child tear a soft leaf into a few big pieces over the bowl.", "A grown-up checks and prepares the greens safely for a meal."], "An adult supervises near water, checks produce is clean, and prepares safe bite-sized servings."],
    ["soft-pasta-mix", "Stir-Together Pasta", "🍝", "10 min", "Stir fully cooked, cooled pasta with a familiar smooth sauce.", ["Fully cooked pasta cooled by a grown-up", "Familiar smooth sauce", "Large bowl", "Large spoon"], ["A grown-up cooks pasta fully and cools it to a safe temperature.", "Place a small serving of pasta into a large bowl.", "Add a little familiar sauce and let your child stir slowly.", "A grown-up checks the temperature and cuts food as needed before serving."], "A grown-up handles cooking and checks food temperature and size; supervise eating and check ingredients for allergies."],
    ["quesadilla-helper", "Cheesy Quesadilla Helper", "🧀", "15 min", "Help layer cheese inside a soft tortilla while a grown-up cooks and cools it.", ["Soft tortilla", "Grated familiar cheese or a safe alternative", "Plate"], ["Wash hands and lay a soft tortilla flat on a plate.", "Sprinkle a small amount of familiar grated cheese on one half.", "A grown-up folds and heats the tortilla until the cheese is fully melted.", "A grown-up cools it completely and cuts it into safe pieces."], "A grown-up handles all heating, checks temperature, and cuts age-safe pieces; check for allergies."],
    ["blueberry-yogurt-swirl", "Berry Yogurt Swirl", "🫐", "10 min", "Stir smooth berry puree into yogurt to make a colorful snack.", ["Plain yogurt", "Smooth berry puree", "Small bowl", "Spoon"], ["Wash hands and spoon a little familiar yogurt into a bowl.", "A grown-up adds smooth berry puree made from safely prepared fruit.", "Let your child make a few gentle swirls with a spoon.", "Serve a small portion and enjoy it together."], "A grown-up prepares berries safely and checks allergies; supervise eating and avoid whole berries for young children."],
    ["avocado-toast-helper", "Avocado Toast Helper", "🥑", "10 min", "Mash soft avocado and spread it on cool toast prepared by a grown-up.", ["Ripe avocado", "Bread", "Fork", "Small bowl"], ["A grown-up toasts bread and lets it cool completely.", "A grown-up opens the avocado and removes the pit and peel.", "Let your child gently mash some soft avocado with a fork while a grown-up holds the bowl.", "Spread a thin layer on the cool toast and have a grown-up cut a safe portion."], "A grown-up handles the toaster, knife, and pit, checks allergies, and supervises eating."],
    ["soft-pear-plate", "Pear Snack Plate", "🍐", "10 min", "Arrange soft, grown-up-prepared pear pieces into a pretend picture on a plate.", ["Ripe, washed pear", "Plate"], ["Wash hands and choose a ripe pear together.", "A grown-up washes, peels if needed, removes the core, and cuts safe pieces.", "Arrange the prepared pieces into a smile or a simple shape on a plate.", "Name your picture and enjoy the snack together."], "A grown-up prepares age-safe pieces, removes the core and seeds, and supervises eating."],
    ["mix-muffin-batter", "Mix the Muffin Batter", "🧁", "20 min", "Help stir a simple muffin batter before a grown-up bakes it completely.", ["Muffin mix and ingredients listed on its label", "Large bowl", "Large spoon"], ["Wash hands and check the mix label for allergens and directions.", "A grown-up measures the ingredients into a large bowl.", "Let your child stir slowly while a grown-up steadies the bowl.", "A grown-up fills the muffin tin, bakes the batter completely, and checks it is cool before serving."], "Never taste raw batter. A grown-up handles the oven, hot tray, and serving, and checks ingredient labels."],
    ["soft-food-color-sort", "Colorful Snack Sort", "🟠", "10 min", "Arrange familiar prepared snack pieces by color before enjoying them.", ["A few familiar allergy-safe soft foods", "Small plate"], ["Wash hands and choose familiar foods that are safe for your child.", "A grown-up washes and prepares each food into safe pieces.", "Place the pieces on a plate in simple color groups.", "Name the colors and enjoy the snack with a grown-up."], "A grown-up chooses safe textures and portions, checks allergies, and supervises eating."],
    ["frozen-yogurt-dots", "Frozen Yogurt Shapes", "❄️", "10 min + freezing", "Make smooth yogurt shapes with a grown-up and let them freeze for later.", ["Plain yogurt", "Smooth familiar fruit puree", "Freezer-safe tray", "Freezer"], ["Stir yogurt and a little familiar smooth fruit puree together.", "A grown-up spoons small, thin portions into a freezer-safe tray.", "A grown-up places the tray in the freezer until the yogurt is firm.", "A grown-up checks the texture and lets a small portion soften as needed before serving."], "A grown-up handles the freezer and checks the frozen texture is safe; supervise eating and check allergies."],
  ]),
  ...makeActivities("games", [
    ["simon-says-gentle", "Simon Says, Little Moves", "🗣️", "10 min", "Copy easy actions like waving, clapping gently, or touching your nose.", ["A clear place to sit or stand"], ["A grown-up says, 'Simon says, wave hello,' and shows the action.", "Take turns copying easy movements such as a gentle clap or a wave.", "Keep the game friendly: if someone forgets, just try again.", "Let your child pick the next safe action."], "Choose gentle movements in a clear space; never ask children to climb or touch unsafe objects."],
    ["what-changed-toys", "What Changed?", "🕵️", "10 min", "Notice when a familiar large toy has moved to a new visible place.", ["Two or three large, familiar toys"], ["Place two large toys where your child can see them.", "Ask your child to close their eyes or look away while a grown-up moves one toy to another visible place.", "Invite your child to notice what changed.", "Switch roles and keep all the toys in plain sight."], "Use only large toys and keep them visible; never hide toys in enclosed or unsafe places."],
    ["copy-my-face", "Copy My Silly Face", "😜", "5 min", "Make simple friendly expressions and take turns copying each other.", ["A mirror (optional)"], ["Make a gentle happy face and invite your child to copy it.", "Try a surprised, sleepy, or silly face.", "Let your child make a face for you to copy.", "Finish with a smile or a wave."], "Keep expressions friendly and comfortable; there is no need to pose or look in a mirror."],
    ["find-teddy", "Find the Visible Teddy", "🧸", "10 min", "Take turns finding a stuffed animal placed somewhere easy to see in the room.", ["Large stuffed animal", "Clear, familiar room"], ["Show your child the stuffed animal before play begins.", "A grown-up places it somewhere clearly visible and easy to reach in the same room.", "Give a simple clue, such as, 'Teddy is beside the chair.'", "Take turns choosing another visible, safe spot."], "Keep the toy visible and away from stairs, windows, enclosed spaces, and furniture children could climb."],
    ["soft-sock-basket", "Soft Sock Basket Toss", "🧦", "10 min", "Gently place or toss rolled-up adult-sized socks into an empty basket on the floor.", ["Clean, large adult-sized socks", "Empty laundry basket", "Clear floor"], ["Place an empty basket on the floor in a clear room.", "Roll one large clean sock into a loose ball with a grown-up.", "Try placing it into the basket from very close by.", "Take turns collecting the socks and putting them away."], "Use only clean, large socks and an empty basket on the floor; no standing on furniture or throwing at people."],
    ["name-that-sound", "Name That Everyday Sound", "👂", "10 min", "Listen together to a familiar safe sound and guess where it comes from.", ["Quiet room", "Everyday sounds nearby"], ["Sit together somewhere calm and safe.", "Listen for a quiet familiar sound such as a clock or birds outside.", "Ask what your child thinks is making the sound.", "Take turns pointing out another gentle sound."], "A grown-up chooses a safe setting; do not use loud sounds, appliances, or objects that could hurt little ears."],
    ["visible-object-hunt", "Find Something Soft", "🔍", "10 min", "Look around the room for a safe object that matches a simple clue.", ["Familiar room with safe objects"], ["Choose a simple clue like, 'Can you see something soft?'", "Look around together and point to a safe matching object.", "Name its color or shape as well.", "Try another clue and let your child choose one."], "Let children point rather than handle unfamiliar, fragile, hot, or small objects; stay together."],
    ["large-puzzle-together", "Big-Piece Puzzle Time", "🧩", "15 min", "Work together on a simple age-appropriate puzzle with large pieces.", ["Simple puzzle labeled for ages 2+", "Flat table or floor"], ["Choose a puzzle with large pieces intended for your child's age.", "Look at the picture together and find one easy piece.", "Help turn the piece until it fits without forcing it.", "Celebrate trying, then put all pieces away together."], "Use only age-appropriate puzzles with large pieces and supervise so pieces stay out of mouths."],
    ["which-one-is-gone", "Which One Is Gone?", "🔎", "10 min", "Remember a few large toys, then notice one that a grown-up moves out of view.", ["Two or three large, familiar toys"], ["Line up two or three large toys and name them together.", "Ask your child to look away while a grown-up moves one toy safely out of sight.", "Ask which toy is missing, then bring it back into view.", "Take turns naming the toys and keep the game short."], "Use only large, safe toys, and keep moved items away from the child's reach until the round ends."],
    ["blanket-texture-talk", "Cozy Texture Guess", "🧺", "10 min", "Feel a few familiar fabrics and describe whether they feel soft or smooth.", ["Two or three clean large fabric items", "A grown-up"], ["Choose large, clean fabrics such as a towel or blanket.", "Touch one fabric together and say how it feels.", "Compare it with another fabric and name what is different.", "Let your child choose the next fabric to feel."], "A grown-up stays close and keeps fabrics away from faces and necks; never cover a child's face."],
    ["high-low-voice-game", "High and Low Hello", "👋", "5 min", "Say a friendly hello in a high or low voice and take turns copying.", ["Just your voices"], ["Say hello in your regular voice.", "Try a gently high-pitched hello, then a gently low one.", "Invite your child to choose a voice for you to copy.", "Finish with a quiet hello and a wave."], "Keep voices comfortable and quiet; avoid startling or very loud sounds."],
    ["silly-story-turns", "One-Word Silly Story", "📚", "10 min", "Build a tiny pretend story by taking turns adding a word or sound.", ["A quiet, comfortable place"], ["Start a story with a simple line like, 'A little bear went…'", "Pause and invite your child to add a word, sound, or gesture.", "Add another easy sentence together.", "Retell the favorite part and end the story whenever you like."], "Let your child participate in any way they choose; there is no right answer or need to finish."],
    ["copy-a-rhythm", "Copy My Quiet Rhythm", "🥁", "5 min", "Tap a soft pattern on your knees and take turns copying it.", ["Hands or a soft cushion"], ["Sit facing each other somewhere comfortable.", "Tap a gentle, short rhythm on your knees.", "Invite your child to copy it or make their own.", "Copy your child's rhythm and finish with quiet hands."], "Keep sounds soft and use hands or a cushion only; avoid hard objects and loud noises."],
    ["pretend-grocery-shop", "Pretend Grocery Shop", "🛒", "15 min", "Take turns choosing familiar large play foods for a pretend shopping basket.", ["Large age-appropriate toy foods", "Lightweight basket"], ["Place a few large toy foods on the floor or a low stable table.", "Give your child a lightweight basket and choose one pretend item.", "Name the item and pretend to pay or bring it home.", "Switch roles and put all the toys away together."], "Use large toy foods without small detachable parts and never use real food for pretend play if it could be mouthed."],
    ["follow-the-sound", "Follow the Gentle Sound", "🔔", "10 min", "Listen and point toward a quiet sound made nearby by your grown-up.", ["Quiet room", "A grown-up's gentle voice or soft hand clap"], ["Choose a safe place and agree to stay together.", "A grown-up makes a quiet sound from nearby, such as saying the child's name.", "Invite your child to point toward where the sound came from.", "Take turns making a gentle sound while remaining in the same room."], "Keep the game close and in the same room; do not blindfold children or use loud sounds."],
    ["shadow-puppet-play", "Shadow Puppet Play", "🐰", "10 min", "Make simple hand shapes on a wall and guess the shadow together.", ["Wall", "Lamp operated and placed by a grown-up"], ["A grown-up sets up a lamp safely in a clear room.", "Stand together where a soft hand shadow falls on the wall.", "Try a simple wave or hand shape and watch the shadow move.", "Guess together what the shadow might be."], "An adult places the lamp away from children and fabrics; do not look into the light or touch a hot bulb."],
    ["story-picture-pick", "Pick a Picture, Tell a Tale", "📖", "10 min", "Choose a picture in a favorite book and invent one simple story idea together.", ["Favorite sturdy picture book"], ["Choose a familiar sturdy picture book and sit together.", "Invite your child to point to a picture they like.", "Ask a gentle question such as, 'Where might they be going?'", "Take turns adding a word, sound, or idea to a little story."], "Use a sturdy, age-appropriate book and keep the activity relaxed and child-led."],
    ["large-toy-delivery", "Toy Delivery Game", "🚚", "10 min", "Carry one large soft toy at a time to its familiar spot and back.", ["Two or three large soft toys", "Clear floor path"], ["Choose a clear, level path away from stairs.", "Pick one large soft toy and name where it belongs.", "Walk it together to its spot and return at a slow pace.", "Take turns choosing the next toy to deliver."], "Use only large soft toys; an adult stays beside the child on a clear, non-slip path."],
    ["copy-the-animal-sound", "Copy the Animal Sound", "🐸", "5 min", "Take turns making gentle familiar animal sounds and guessing the animal.", ["Just your voices", "Picture book with animals (optional)"], ["Choose a familiar animal from a book or name one together.", "A grown-up makes a quiet animal sound.", "Invite your child to guess or make a sound back.", "Switch roles and take turns with another animal."], "Keep sounds at a comfortable volume and let children participate by listening or pointing."],
    ["pick-a-color-game", "Choose a Color", "🎨", "10 min", "Pick a color and point to safe things in the room that match it.", ["A colored paper card (optional)"], ["Choose one color together.", "Look around the room and point to safe things in that color.", "Name each thing without picking up anything unsafe.", "Let your child choose the next color."], "Stay together and let children point instead of handling fragile, hot, sharp, or small objects."],
  ]),
  ...makeActivities("music", [
    ["music-stop-and-go", "Music Stop & Go", "🎵", "10 min", "Sway or march gently while music plays, then pause together when it stops.", ["A short favorite song", "Clear, non-slip floor space"], ["Move toys and furniture away from your dancing space.", "Play a short song and sway or march gently together.", "Pause the music and become still, or simply slow down.", "Start again and let your child choose a gentle way to move."], "A grown-up controls the music at a comfortable volume and stays close; keep the floor clear."],
    ["shake-the-shaker", "Shake-a-Beat Shaker", "🪇", "10 min", "Shake a child-safe musical shaker softly along with a steady beat.", ["A sealed shaker labeled for your child's age", "Favorite gentle music (optional)"], ["Choose a sealed, age-appropriate shaker with no loose or detachable parts.", "Show a slow, gentle shake while counting one, two.", "Play or tap a simple beat and invite your child to shake along.", "Take turns starting and stopping the beat."], "Use only an age-rated, sealed instrument; avoid homemade containers with loose contents and keep volume comfortable."],
    ["kitchen-band", "Kitchen-Tool Rhythm Band", "🥁", "10 min", "Tap a gentle beat on a soft cushion and take turns leading the band.", ["Soft cushion", "Clear floor space"], ["Sit together on the floor and place a cushion between you.", "Tap the cushion softly with open hands to make a quiet beat.", "Invite your child to copy the beat or make a rhythm of their own.", "Take turns being the band leader, then finish with quiet hands."], "Use only hands and a soft cushion; do not use kitchen utensils, hard objects, or loud sounds."],
    ["silly-song-sounds", "Silly Sound Song", "🎤", "5 min", "Make up a little tune using animal sounds, gentle hums, or playful words.", ["Just your voices"], ["Choose a favorite animal or familiar word.", "Make a gentle sound together and stretch it into a little tune.", "Repeat it slowly, then let your child change the sound.", "Copy your child's idea and finish with a quiet hello."], "Keep singing at a comfortable volume and let your child join in by listening or moving."],
    ["tempo-turtle-bunny", "Turtle-Slow, Bunny-Quick", "🐢", "10 min", "Sway slowly like a turtle, then try a few gentle bunny bounces or hand taps.", ["Clear floor space", "Music (optional)"], ["Clear a small, non-slip dancing space.", "Move slowly like a turtle with gentle sways or steps.", "Change to a slightly quicker beat and try small hand taps or easy steps.", "Slow down again and rest together."], "Keep movements low-impact and optional; no jumping is needed. A grown-up stays close."],
    ["ribbon-dance", "Ribbon-in-the-Air Dance", "🎀", "10 min", "Trace slow shapes in the air with a short, securely attached dance ribbon.", ["A short child-safe dance streamer with a secure handle", "Clear space"], ["Check the streamer is short, securely attached, and has no loose strings.", "Stand with plenty of space between each dancer.", "Move the streamer slowly in big circles or waves.", "Pause, rest your arms, and choose a new gentle shape."], "An adult supervises closely; keep ribbons away from faces and necks and put them away after play."],
    ["drum-the-beat", "Tap-the-Beat Parade", "🥁", "10 min", "Tap a slow beat on your knees and march gently in place.", ["Just your hands", "Clear space to stand or sit"], ["Choose a comfortable position on a clear floor.", "Tap your knees gently to make a slow beat.", "March slowly in place or sway while you tap.", "Invite your child to lead the next rhythm."], "Use hands on knees only, keep sounds soft, and offer a seated option."],
    ["echo-my-melody", "Echo My Little Tune", "🎼", "5 min", "Sing a tiny made-up melody and invite your child to echo it back.", ["Just your voices"], ["Hum or sing a short, gentle two- or three-note tune.", "Pause and give your child time to hum, sing, or make any sound back.", "Repeat your child's tune as an echo.", "Take turns inventing short tunes."], "Keep your voice comfortable and child-led; joining in is optional."],
    ["music-feelings", "How Does the Music Feel?", "💛", "10 min", "Listen to a short gentle tune and sway or rest to match its mood.", ["One or two short, age-appropriate songs"], ["Choose a short song at a comfortable volume.", "Listen together and notice whether it feels slow, lively, or calming.", "Sway gently, tap your knees, or rest quietly as you prefer.", "Ask which part your child liked, or simply listen again."], "A grown-up chooses suitable music and controls the volume; offer a quiet pause if a sound bothers your child."],
    ["sing-their-name", "Sing Your Name", "🎶", "5 min", "Make a little hello tune with your child's name and let them choose the next name.", ["Just your voices"], ["Choose a familiar hello melody or make up a simple one.", "Sing your child's name gently in the tune.", "Invite your child to sing, hum, or listen.", "Take turns adding another family member's name."], "Use your own made-up tune or a familiar traditional melody; keep volume gentle."],
    ["rhythm-name-claps", "Name-and-Clap Rhythm", "👏", "5 min", "Say each other's names and clap a gentle beat for each part.", ["Just your hands"], ["Say a name slowly together.", "Clap gently once for each part of the name you hear.", "Try another name and listen for a different rhythm.", "Let your child choose a word or name for you to clap."], "Keep claps soft; your child can tap their knees or watch instead."],
    ["quiet-loud-dance", "Soft-and-Strong Moves", "🌙", "10 min", "Switch between very gentle sways and slightly bigger, comfortable movements.", ["Clear space", "Music (optional)"], ["Move breakable objects away and make a clear space.", "Start with small, quiet movements like finger wiggles or slow sways.", "Try slightly bigger arm waves or easy steps if your child wants.", "Return to quiet sways and take a rest."], "Keep movement gentle and child-led; no jumping, loud music, or forced movements."],
    ["freeze-like-statue", "Freeze Like a Statue", "🗿", "10 min", "Dance gently and pause to make a silly still pose when the music stops.", ["Short favorite song", "Clear, non-slip floor"], ["Clear the floor and choose a song at a comfortable volume.", "Sway or march gently while the song plays.", "Pause the music and make an easy, steady pose.", "Start the music again; your child can pause or rest instead."], "A grown-up operates the music. Avoid one-legged balancing; a seated pose works too."],
    ["listen-for-instruments", "What Can You Hear?", "👂", "10 min", "Listen to a short song and notice a sound or instrument you recognize.", ["A familiar, age-appropriate song", "Music player operated by a grown-up"], ["Play a short song at a comfortable volume.", "Listen quietly together and notice one sound, like a drum or a voice.", "Invite your child to point, hum, or move when they hear it again.", "Pause the song and talk about the sound you noticed."], "A grown-up chooses and controls music; avoid headphones and keep the volume comfortable."],
    ["good-morning-song", "Make a Good-Morning Song", "☀️", "5 min", "Invent a cheerful little greeting song for the start of your day.", ["Just your voices"], ["Wave hello and choose a simple greeting together.", "Sing the greeting gently to a tune you make up.", "Add a wave, soft clap, or shoulder sway.", "Let your child choose who gets the next musical hello."], "Keep motions and volume gentle, and let your child choose whether to join."],
    ["copy-my-move", "Copy My Dance Move", "🪞", "10 min", "Take turns leading easy moves like a wave, sway, or gentle clap.", ["Clear floor space", "Music (optional)"], ["Stand or sit facing each other in a clear space.", "A grown-up leads one gentle move, such as waving both hands.", "Invite your child to copy, then copy a move they choose.", "Add quiet music if you like and take turns leading."], "Use gentle, steady movements and keep the space clear; seated moves are welcome."],
    ["slow-fast-sound", "Slow and Quick Sound Game", "⏱️", "5 min", "Make a gentle sound slowly, then a little quicker, and copy each other.", ["Hands or a soft cushion"], ["Choose a quiet sound, such as tapping your knees softly.", "Make three slow taps and pause.", "Try three slightly quicker taps while keeping the sound gentle.", "Let your child lead the next slow or quick pattern."], "Use hands on knees or a soft cushion; avoid hard objects and loud sounds."],
    ["instrument-picture-match", "Match the Instrument Picture", "🎺", "10 min", "Look at instrument pictures and make a gentle pretend sound for each one.", ["Picture book showing musical instruments"], ["Look through an age-appropriate picture book together.", "Point to an instrument and say its name if you know it.", "Make a soft pretend sound or movement that could go with it.", "Let your child choose another picture to explore."], "Use a sturdy picture book and keep pretend sounds comfortable; no instruments are required."],
    ["goodnight-lullaby", "Soft Goodnight Tune", "🌜", "5 min", "Wind down with a quiet made-up lullaby and a slow rocking sway.", ["Just your voice", "Comfortable place to sit"], ["Sit together in a comfortable place.", "Hum a soft, simple tune or make up a quiet goodnight song.", "Sway gently only if your child enjoys it.", "Finish quietly and let your child choose whether to sing again."], "Keep the child safely seated with a grown-up; avoid rocking furniture, and stop if motion is uncomfortable."],
    ["make-a-family-band", "Family Living-Room Band", "🎸", "10 min", "Make a tiny family band using voices, knee taps, and gentle dancing.", ["Voices", "Hands", "Clear floor space"], ["Choose a clear place where everyone can sit or stand comfortably.", "Pick a quiet sound for each person: humming, knee taps, or gentle sways.", "Make a short family rhythm together and pause between turns.", "Finish with a quiet wave and put any materials away."], "Keep sounds at a comfortable volume and use only bodies and voices; stay clear of furniture."],
  ]),
  ...makeActivities("imagination", [
    ["pretend-post-office", "Pretend Post Office", "📬", "15 min", "Deliver friendly pretend letters to stuffed animals around the room.", ["Large paper sheets", "Chunky crayons", "Stuffed animals", "Small tote bag"], ["Draw a few big pretend letters together using chunky crayons.", "Choose one stuffed animal to be the post office helper.", "Put the letters in a small tote and walk together to deliver them.", "Take turns being the mail carrier and the friendly recipient."], "Keep paper large and the path clear; supervise crayons and do not use small stamps, pins, or envelopes."],
    ["stuffed-animal-clinic", "Stuffed Animal Check-Up", "🧸", "15 min", "Pretend to help a stuffed animal feel better with kind words and gentle care.", ["One or two stuffed animals", "Clean washcloth", "Toy play set (optional)"], ["Choose a stuffed animal and ask how it might be feeling.", "Use kind words and gently tuck it onto a clear floor spot or bed.", "Pretend to listen or offer a clean washcloth as a cozy blanket.", "Let your child be the helper and give the animal a cheerful send-off."], "Use clean, age-appropriate toys and never give pretend medicine or real medication to children."],
    ["cardboard-rocket-trip", "Cardboard Rocket Trip", "🚀", "15 min", "Imagine flying to a friendly pretend planet using a big cardboard picture rocket.", ["Large sheet of cardboard or paper", "Chunky crayons", "Clear floor space"], ["A grown-up places a large flat piece of cardboard or paper on the floor.", "Draw a pretend rocket and let your child choose its colors.", "Sit nearby and count down from three together.", "Imagine a friendly planet and share what you might see there."], "Use flat, clean cardboard with no staples or sharp edges; children should not climb into boxes."],
    ["restaurant-pretend", "Little Pretend Restaurant", "🍽️", "15 min", "Take turns welcoming a stuffed animal to a make-believe restaurant.", ["Stuffed animal", "Toy dishes labeled for your child's age", "Play food (optional)"], ["Choose a stuffed animal to be the first guest.", "Set out a few large, age-appropriate toy dishes.", "Ask what the guest might like and pretend to serve it.", "Switch roles and thank each other for visiting."], "Use toys with no small detachable pieces; keep pretend play food away from mouths."],
    ["cloud-story-makers", "Cloud Story Makers", "☁️", "10 min", "Look at the sky together and invent a friendly story about a cloud shape.", ["Window view or safe outdoor spot", "Sun hat if outside"], ["A grown-up chooses a comfortable, safe place to look at the sky.", "Look for a cloud shape without staring toward the sun.", "Ask what the shape might remind you of.", "Take turns adding one playful idea to the cloud's story."], "An adult supervises outdoors and protects children from the sun; never look directly at it."],
    ["family-superhero", "Kindness Superheroes", "🦸", "15 min", "Pretend to be a superhero whose special power is helping someone kindly.", ["Stuffed animal or doll", "Paper cape (optional)"], ["Choose a stuffed animal who could use a little help.", "Ask your child what kind thing the superhero could do.", "Pretend to share a toy, give a friendly greeting, or offer a cozy blanket.", "Take turns being the hero and the friend."], "Keep pretend play gentle; avoid tying capes or fabric around a child's neck."],
    ["tiny-puppet-story", "Tiny Puppet Story", "🎭", "15 min", "Use a stuffed animal to make up a short story with a beginning and an ending.", ["Large stuffed animal", "Comfortable place to sit"], ["Choose a favorite stuffed animal as the story character.", "Start with a simple idea, such as, 'Bear went on a little walk.'", "Invite your child to add a sound, a word, or a new idea.", "Give the character a gentle goodnight at the end."], "Use a familiar stuffed toy without loose parts and let the child participate at their own pace."],
    ["under-the-sea-adventure", "Under-the-Sea Adventure", "🐠", "10 min", "Imagine swimming through a pretend ocean while seated safely on the floor.", ["Blue scarf or large blue cloth (optional)", "Clear floor space"], ["Sit together in a clear, comfortable place.", "Pretend to swim with gentle hand motions and imagine colorful fish.", "Ask what kind of friendly sea creature might say hello.", "Wave goodbye to the sea creatures and return to dry land."], "Play on the floor with gentle motions; keep cloth away from faces and necks and supervise closely."],
    ["pretend-camping", "Living-Room Campout", "🏕️", "20 min", "Set up a cozy pretend campsite and tell a made-up story together.", ["Blanket", "Stuffed animal", "Flashlight operated by a grown-up (optional)"], ["Choose a clear area away from stairs and furniture.", "Lay a blanket flat on the floor to be your pretend campsite.", "Invite a stuffed animal along as the camping friend.", "Make up a gentle story about what you might see on a pretend adventure."], "Do not drape blankets over furniture or children's heads; a grown-up stays with the child and handles the flashlight."],
    ["toy-train-journey", "Imaginary Train Journey", "🚂", "15 min", "Pretend to take a train ride to a make-believe place using large toy trains.", ["Large age-appropriate toy train or blocks", "Floor space"], ["Use a large toy train or arrange big blocks in a simple line.", "Choose a pretend station and say where the train is going.", "Take turns being the conductor and passenger.", "Arrive and tell one thing you discovered."], "Choose large, age-safe toys without small parts; an adult supervises play."],
    ["build-a-cozy-cave", "Cozy Reading Cave", "🏠", "15 min", "Make a small cozy spot beside a grown-up and imagine it is a friendly cave.", ["Floor cushion", "Favorite picture book", "Small blanket (optional)"], ["Place a cushion on the floor in a clear room.", "If using a blanket, lay it loosely on the floor rather than over furniture.", "Sit together and choose a favorite book for your pretend cave.", "Imagine a friendly animal visitor before heading back out."], "Keep the space open and supervised; never cover a child's face or make an enclosed blanket fort."],
    ["animal-adventure-story", "Choose-an-Animal Story", "🦊", "10 min", "Pick a favorite animal and imagine one small adventure it might have.", ["Favorite animal picture book (optional)", "Stuffed animal (optional)"], ["Choose an animal from a book or a stuffed toy.", "Decide together where it might go, such as a garden or a beach.", "Take turns adding what happens next.", "End the story with the animal safely back at home."], "Use age-appropriate books and large stuffed toys; keep the story gentle and child-led."],
    ["toy-ferry-journey", "Stuffed Animal Ferry", "⛵", "15 min", "Pretend to take stuffed animals on a gentle ferry trip across an imaginary sea.", ["Large stuffed animals", "Flat blanket to represent water"], ["Lay a blanket flat on the floor as pretend water.", "Invite one or two stuffed animals to be passengers.", "Pretend to sail slowly across the blanket to a friendly island.", "Help every passenger step off safely at the pretend dock."], "Keep the blanket flat and nonslip; never use real water or let children climb into a container."],
    ["dress-up-story", "Dress-Up Character Story", "🧢", "15 min", "Choose a comfortable pretend character and make up a little story about them.", ["Comfortable, age-appropriate dress-up clothes", "Stuffed toy (optional)"], ["Let your child choose a comfortable hat or clothing item.", "Ask who the character might be and what they like to do.", "Take turns adding one idea to a friendly story.", "Put the dress-up items away together."], "Use well-fitting clothes without cords, long scarves, or loose pieces; never cover faces."],
    ["pretend-picnic", "Stuffed Animal Picnic", "🧺", "15 min", "Set up a pretend picnic for stuffed animal friends on the floor.", ["Stuffed animals", "Toy dishes labeled for your child's age", "Blanket"], ["Lay a blanket flat on the floor in a clear space.", "Invite stuffed animal friends to sit around it.", "Use large play dishes to pretend to serve a meal.", "Say goodbye to each guest and tidy up together."], "Use age-appropriate toys only and keep small play pieces away from mouths."],
    ["make-believe-market", "Make-Believe Market", "🛍️", "15 min", "Pretend to shop at a friendly market using large toy foods or picture cards.", ["Large play foods or large picture cards", "Lightweight basket"], ["Place a few large toy foods or cards on a low, stable surface.", "Choose a friendly pretend market name together.", "Take turns choosing an item and placing it in the light basket.", "Pretend to say thank you and close the market."], "Choose large, age-safe toys or cards; do not use real small foods as play objects."],
    ["friendly-dragon-rescue", "Rescue the Stuffed Dragon", "🐉", "15 min", "Imagine helping a friendly toy dragon find its way back to its cozy home.", ["Large stuffed animal", "A clear floor space", "Pillow"], ["Choose a large stuffed animal to be the friendly dragon.", "Place a pillow on the floor nearby as its cozy home.", "Take turns suggesting kind, easy ways to help the dragon get home.", "Walk the toy gently to its pillow and say goodnight."], "Keep the route low and clear; no climbing, running, or hiding toys near stairs."],
    ["magic-color-shop", "Magic Color Shop", "🌈", "15 min", "Pretend to run a shop that sells colors, feelings, or imaginary things.", ["Chunky crayons", "Paper", "A few large familiar objects"], ["Draw a pretend shop sign together with chunky crayons.", "Choose one color or familiar object to 'sell' at the shop.", "Take turns being the shopkeeper and visitor.", "Close the shop with a friendly goodbye."], "Supervise drawing materials; use large, safe objects and keep crayons away from mouths."],
    ["make-up-a-monster", "Make a Friendly Monster", "👾", "15 min", "Invent a silly, friendly monster using words, sounds, and a drawing.", ["Paper", "Chunky crayons"], ["Draw a few big shapes together to make a pretend monster.", "Choose a friendly name and a silly sound for it.", "Decide what kind thing the monster likes to do.", "Add a smile and say goodnight to the friendly monster."], "Use chunky crayons and keep the story friendly and comfortable for your child."],
    ["pretend-bus-ride", "Family Bus Adventure", "🚌", "15 min", "Pretend to take a bus trip while sitting safely in a row of floor cushions.", ["Two or three cushions", "Stuffed animal (optional)"], ["Place cushions on the floor with a clear path between them.", "Sit together to pretend they are bus seats.", "Choose a friendly place to visit and make a quiet bus sound.", "Arrive, wave hello, and let your child pick the next stop."], "Keep cushions on the floor and supervise; do not arrange them on furniture or pretend to drive a real vehicle."],
  ]),
  ...makeActivities("nature", [
    ["backyard-bird-watch", "Backyard Bird Watch", "🐦", "10 min", "Look for birds from a safe place and notice their colors and movements.", ["Window view or safe outdoor seating", "Picture book about local birds (optional)"], ["A grown-up chooses a safe spot at a window or outside.", "Quietly look for birds without approaching nests.", "Point out colors or gentle movements you notice.", "Look together in a picture book for a bird that looks similar."], "An adult supervises outdoors, stays away from wildlife and nests, and never feeds birds by hand."],
    ["water-the-plants", "Help Water a Plant", "🪴", "10 min", "Help a grown-up give one familiar household plant a little water.", ["A familiar non-toxic plant", "Small child-size cup of water", "Tray or sink"], ["A grown-up chooses a known, non-toxic plant.", "Put a small amount of water in a child-size cup.", "With a grown-up helping, pour slowly onto the soil.", "Wipe up any drips together and put the cup away."], "Only a grown-up identifies the plant and supervises water; do not eat leaves or allow standing water."],
    ["find-a-fallen-leaf", "Find a Fallen Leaf", "🍂", "10 min", "Look for one large fallen leaf and notice its color, shape, and lines.", ["Safe outdoor path", "A grown-up"], ["Choose a familiar safe path and hold hands with a grown-up.", "Look for one large leaf that has already fallen to the ground.", "Notice its color and shape before a grown-up checks whether it is safe to touch.", "Leave it where it is or take a supervised look at home."], "An adult checks for safe, clean leaves. Do not taste unknown plants, touch mushrooms, or approach roads."],
    ["puddle-cloud-watch", "Cloud and Puddle Watch", "🌧️", "10 min", "Look for clouds or rain from a dry, safe spot and describe the weather.", ["Window view or covered outdoor spot", "Weather-appropriate clothes"], ["Find a safe window or dry covered spot with a grown-up.", "Notice whether the sky is sunny, cloudy, or rainy.", "If puddles are present, look from a safe path without stepping into traffic.", "Name what clothes might feel cozy for that kind of day."], "Stay under adult supervision and away from roads, storm drains, thunder, and lightning."],
    ["garden-color-hunt", "Garden Color Hunt", "🌷", "10 min", "Spot different colors in a garden without picking or tasting anything.", ["Safe garden or yard", "A grown-up"], ["Choose a familiar garden or yard and hold hands with a grown-up.", "Look for one color in a flower, leaf, or garden object.", "Point and name the color without picking anything.", "Choose a new color to search for together."], "An adult checks the area for safe plants and insects; do not pick or taste unknown plants."],
    ["nature-sound-listen", "Listen to Outdoor Sounds", "👂", "10 min", "Pause together and listen for gentle sounds like birds, wind, or rustling leaves.", ["Safe outdoor seating or open window", "A grown-up"], ["Find a comfortable, supervised spot away from traffic.", "Pause and listen quietly for one outdoor sound.", "Point toward it and take turns guessing what made it.", "Go inside whenever your child is ready."], "A grown-up stays close and chooses a safe place; avoid loud or hazardous outdoor areas."],
    ["look-for-shapes-outside", "Outdoor Shape Spotting", "🔎", "10 min", "Point out simple shapes on a safe walk, like round stones or square signs.", ["Familiar safe walking route", "Grown-up hand to hold"], ["Choose a familiar, level route and hold hands.", "Look for a large circle, rectangle, or other simple shape.", "Point and name the shape without picking up objects.", "Choose another shape to find before heading home."], "An adult chooses a route away from traffic; point only and don't touch signs, plants, or unknown objects."],
    ["pinecone-look", "Pinecone Nature Look", "🌰", "10 min", "Observe a large pinecone from a safe distance and describe its pattern.", ["A large pinecone seen with a grown-up", "Picture book (optional)"], ["A grown-up checks a familiar outdoor area for a safe pinecone.", "Look at its shape and overlapping pattern together.", "Point to the pattern rather than putting the pinecone in your mouth.", "Draw a large pretend pinecone pattern at home if you like."], "A grown-up checks that natural objects are clean and safe; avoid small cones, sap, unknown plants, and tasting."],
    ["shadow-nature-watch", "Watch a Tree Shadow", "🌳", "10 min", "Notice a tree's shadow and how its shape looks on the ground.", ["Safe, shaded outdoor spot", "Sun hat"], ["An adult chooses a shaded place well away from roads.", "Look at the tree's shadow from a comfortable distance.", "Notice if it looks long, short, or leafy.", "Wave hello to the tree and head inside when ready."], "Use sun protection, stay on a safe path, and never look directly at the sun or climb trees."],
    ["grow-a-bean-watch", "Watch a Bean Sprout", "🌱", "10 min", "With a grown-up, place a bean in a clear container and watch for changes over time.", ["Large clear jar", "Paper towel", "Large dry bean kept by grown-up", "Water"], ["A grown-up moistens a paper towel and places it inside a clear jar.", "The grown-up places a large bean between the towel and the jar wall.", "Set the jar where a grown-up can supervise and check it together each day.", "Notice any change and draw a simple picture of what you see."], "A grown-up handles and securely stores the bean, keeps it out of reach, and disposes of it safely; never eat a raw bean."],
    ["spot-the-bug", "Look for Bugs from Afar", "🐞", "10 min", "Notice a small insect from a safe distance without touching or disturbing it.", ["Familiar outdoor area", "A grown-up"], ["Choose a safe place with a grown-up.", "Look at the ground or plants from a comfortable distance.", "If you spot an insect, quietly watch how it moves.", "Let it carry on undisturbed and head inside when ready."], "Do not touch, capture, or feed insects; an adult watches for stings, allergies, and unsafe plants."],
    ["nature-walk-stop-and-see", "Tiny Nature Walk", "🚶", "15 min", "Take a short, hand-held walk and pause to notice one safe outdoor detail.", ["Weather-appropriate clothes", "Safe familiar path", "Grown-up hand to hold"], ["Choose a short, familiar path away from traffic and water.", "Hold hands and walk slowly with a grown-up.", "Pause at a safe spot to notice one thing, like a leaf or cloud.", "Turn back together when your child is ready."], "An adult holds the child's hand and supervises every moment; stay away from roads, water, wildlife, and unknown plants."],
    ["falling-leaf-colors", "Leaf Color Lookout", "🍁", "10 min", "Look at the colors of large fallen leaves from a safe path.", ["Safe park or yard", "Grown-up hand to hold"], ["Choose a familiar outdoor area with a grown-up.", "Look for large fallen leaves from a safe path.", "Name the colors you see without collecting unknown plants.", "Share which color is your favorite."], "An adult checks plant safety and watches for traffic, insects, and slippery ground."],
    ["listen-for-the-wind", "Where Is the Wind?", "💨", "5 min", "Notice a gentle breeze on your cheek or watch leaves sway from a safe spot.", ["Safe outdoor seating", "Weather-appropriate clothes"], ["Stand or sit with a grown-up in a safe sheltered spot.", "Notice a gentle breeze or watch leaves move.", "Point to the direction the leaves seem to sway.", "Go inside if the wind feels too strong or uncomfortable."], "A grown-up checks the weather and supervises closely; go indoors during strong winds or storms."],
    ["garden-visitor-watch", "Garden Visitor Watch", "🦋", "10 min", "Look for butterflies or other garden visitors without getting close to them.", ["Safe garden or window view", "Grown-up supervision"], ["Choose a safe, comfortable spot with a grown-up.", "Look for a butterfly or other visitor from a distance.", "Watch quietly without chasing or trying to catch it.", "Wave goodbye when it flies away."], "Do not touch wildlife or unknown plants; an adult stays close and checks for allergies or stinging insects."],
    ["cloud-shape-pictures", "Cloud Shape Pictures", "☁️", "10 min", "Find a cloud and imagine a friendly shape from a safe place.", ["Window or shaded outdoor spot", "A grown-up"], ["Sit or stand with a grown-up in a safe spot.", "Look at clouds without looking near the sun.", "Say what one cloud shape reminds you of.", "Take turns adding a kind detail to your imaginary picture."], "An adult supervises and ensures children never look directly at the sun."],
    ["seed-packet-story", "Seed Packet Picture Talk", "🌻", "10 min", "Look at a seed packet picture and imagine what the grown-up-planted flower might look like.", ["Seed packet held by a grown-up", "Picture book (optional)"], ["A grown-up holds the seed packet and shows its large picture.", "Talk together about the flower's color or shape.", "Imagine where a flower might grow in a garden.", "Draw a pretend flower or look for a similar picture in a book."], "A grown-up keeps seeds and packets out of reach; never let children taste seeds or soil."],
    ["rainy-window-watch", "Rainy Window Watch", "🌧️", "5 min", "Watch rain from safely indoors and listen to its gentle sound.", ["A closed window with a grown-up nearby"], ["Sit together at a comfortable distance from a closed window.", "Look for raindrops running down the glass.", "Listen quietly and describe whether the rain sounds soft or loud.", "Choose a cozy indoor activity for afterward."], "An adult supervises and keeps children away from open windows, balconies, and storms."],
    ["nature-picture-match", "Match Nature Pictures", "📗", "10 min", "Compare pictures of familiar nature items with what you can see nearby.", ["Nature picture book", "Safe window view or yard"], ["Look through a picture book about familiar plants or animals.", "Find a picture that looks similar to something outside or from a window.", "Point out one matching color or shape.", "Close the book and share your favorite picture."], "Use a sturdy age-appropriate book; observe wildlife and plants from a safe distance."],
    ["water-the-garden", "Water a Garden Spot", "🚿", "10 min", "Help a grown-up gently water a known garden plant using a small amount of water.", ["Known non-toxic garden plant", "Small watering cup", "Grown-up supervision"], ["An adult chooses a known, non-toxic plant in a safe area.", "Fill a small cup with just a little water together.", "With an adult's hand nearby, pour slowly onto the soil.", "Return inside together and wash hands."], "An adult identifies plants, supervises water and outdoor safety, and prevents children from tasting soil or plants."],
  ]),
  ...makeActivities("quiet", [
    ["favorite-book-cuddle", "Favorite Book Pause", "📚", "10 min", "Settle somewhere cozy and look through one favorite picture book together.", ["Favorite sturdy picture book", "Comfortable floor cushion"], ["Choose a comfortable place to sit together.", "Pick a familiar picture book and look at the cover.", "Read or talk about one page at a time, following your child's interest.", "Close the book when your child is ready and enjoy a quiet moment."], "Keep the reading spot clear and supervised; participation and sitting still are not required."],
    ["stuffed-animal-bedtime", "Tuck In a Stuffed Friend", "🧸", "10 min", "Make a cozy resting place for a stuffed friend and say a gentle goodnight.", ["Large stuffed animal", "Small blanket"], ["Choose a familiar stuffed animal and a clear spot on the floor.", "Lay the blanket flat beside the toy.", "Pretend to say goodnight with a wave or a soft song.", "Put the blanket away safely when finished."], "An adult supervises and keeps blankets away from children's faces and necks."],
    ["listen-to-soft-music", "Quiet Music Moment", "🎶", "5 min", "Listen to a short gentle tune together and sit, sway, or rest.", ["Short gentle song", "Music player operated by a grown-up"], ["Find a comfortable place where your child can sit or move freely.", "A grown-up plays one short song at a comfortable volume.", "Listen quietly, sway gently, or move to another calm activity.", "Turn off the music whenever your child is ready."], "A grown-up selects the music and controls the volume; no headphones, and stop if a sound bothers your child."],
    ["look-at-family-photos", "Look at Happy Memories", "📷", "10 min", "Choose a few familiar family photos and chat together about the people in them.", ["A small photo album or a grown-up's phone held by the grown-up"], ["Choose a few familiar, child-appropriate photos together.", "A grown-up holds the phone or album while you look at one picture.", "Name familiar people and describe a happy detail.", "Put the photos away when your child is ready."], "A grown-up handles the device and supervises; do not share, upload, or post photos during the activity."],
    ["cozy-window-watch", "Quiet Window Watching", "🪟", "5 min", "Sit with a grown-up and quietly watch leaves, clouds, or gentle rain through a closed window.", ["Closed window", "Comfortable seating"], ["Choose a comfortable place away from an open window.", "Sit beside your grown-up and notice something moving outside.", "Point or name what you see, or simply watch quietly.", "Go to a different cozy spot when your child is ready."], "Keep windows closed and supervise closely; children should not climb on furniture or window ledges."],
    ["soft-toy-story-time", "One-Page Story Break", "📖", "5 min", "Share a single favorite page from a sturdy picture book at a relaxed pace.", ["Sturdy picture book", "Comfortable seat"], ["Sit together somewhere calm and comfortable.", "Choose one favorite page in a familiar book.", "Name a picture or let your child point to something they notice.", "Close the book or continue only if your child wants."], "Use a sturdy book and let your child move or stop whenever they need."],
    ["slow-breath-with-pinwheel", "Watch the Pinwheel Turn", "🎐", "5 min", "A grown-up gently blows a pinwheel while your child watches its colors turn.", ["Large age-appropriate pinwheel with secure parts", "A grown-up"], ["A grown-up checks the pinwheel for loose parts and holds it.", "Sit together in a comfortable place.", "Watch the grown-up gently blow and notice the colors turning.", "Put the pinwheel away when your child is ready."], "A grown-up holds and handles the pinwheel, keeps it away from faces, and does not ask children to breathe in or out forcefully."],
    ["coloring-quiet-corner", "Cozy Coloring Break", "🖍️", "10 min", "Make a few gentle crayon marks in a calm, comfortable spot.", ["Large paper", "Chunky crayons", "Comfortable seat"], ["Set paper and chunky crayons on a stable table.", "Choose a favorite color together.", "Draw freely for as long as your child enjoys it.", "Put the crayons away and take a look at the picture."], "Use age-appropriate chunky crayons and supervise; avoid coloring on skin or furniture."],
    ["gentle-hand-song", "Gentle Hand Song", "👐", "5 min", "Move fingers slowly to a quiet made-up song while sitting comfortably together.", ["Just your hands and voices"], ["Sit together in a comfortable position.", "Hum a soft tune or make up a quiet song.", "Slowly open and close your hands to the beat.", "Let your child watch, join in, or rest."], "Keep movements easy and voluntary; do not hold or move the child's hands without their agreement."],
    ["cozy-pillow-rest", "Pillow Rest Break", "☁️", "5 min", "Take a short quiet pause sitting on a pillow and notice the room around you.", ["Firm floor pillow", "Calm, clear space"], ["Place a firm pillow on the floor away from stairs and walkways.", "Sit nearby with your child and take a comfortable pause.", "Notice a familiar quiet sound or a color in the room.", "Get up or change activities whenever your child is ready."], "Keep children awake and supervised; this is a brief play pause, not an unsupervised sleep space."],
    ["gentle-stretch-pause", "Easy Stretch Pause", "🌱", "5 min", "Try one or two comfortable stretches with no pressure to hold a pose.", ["Clear floor space"], ["Choose a comfortable place to sit or stand.", "Reach hands up gently only as far as feels good.", "Lower arms and rest for a moment.", "Ask if your child wants to repeat or finish."], "Keep every movement gentle and child-led; stop immediately if anything feels uncomfortable."],
    ["quiet-picture-puzzle", "Big-Piece Puzzle Pause", "🧩", "10 min", "Work quietly together on a simple puzzle with large age-appropriate pieces.", ["Simple puzzle labeled for ages 2+", "Flat floor or table"], ["Choose a puzzle with pieces large enough for your child's age.", "Look at the picture together and choose one piece.", "Try turning it gently until it fits without forcing it.", "Put pieces away together when your child is done."], "Supervise closely and use only puzzles with large pieces appropriate for young children."],
    ["watch-the-fish", "Watch Fish from the Glass", "🐠", "5 min", "Watch fish quietly from outside a properly secured aquarium with a grown-up.", ["Secure aquarium (if available)", "Grown-up supervision"], ["Stand with a grown-up at a safe distance from the tank.", "Quietly watch fish swim without tapping on the glass.", "Name a color or movement you notice.", "Walk away together whenever your child is ready."], "An adult supervises closely and makes sure the aquarium is secure; never open the tank or feed fish without permission."],
    ["soft-scarf-hold", "Quiet Scarf Colors", "🧣", "5 min", "Look at a short, lightweight scarf together and name its colors while it rests in a grown-up's hands.", ["Short, lightweight scarf held by a grown-up"], ["A grown-up checks the scarf and holds it out where your child can see.", "Name a color or pattern together.", "Let the fabric move gently in the air if your child likes.", "A grown-up folds it up and puts it away."], "An adult holds the scarf and keeps fabric away from children's faces, necks, and mouths."],
    ["look-at-a-book-of-art", "Quiet Picture Looking", "🖼️", "5 min", "Look closely at one illustration and notice a small detail together.", ["Age-appropriate picture book", "Comfortable seat"], ["Choose one colorful page in a sturdy picture book.", "Sit comfortably and look at the illustration together.", "Point out one shape or color, or let your child point.", "Turn the page or finish when your child is ready."], "Use an age-appropriate book and follow the child's interest without expecting quiet sitting."],
    ["quiet-sticker-picture", "Peaceful Sticker Picture", "⭐", "10 min", "Place a few large stickers on paper at a relaxed pace and admire your picture.", ["Large child-safe stickers", "Paper"], ["Choose a comfortable place and set out paper.", "Pick a few large stickers designed for young children.", "Place them on the paper together or watch your child arrange them.", "Put the stickers away and admire the picture."], "Use only large age-appropriate stickers and supervise so they stay away from mouths."],
    ["soft-toy-sort", "Put Stuffed Friends to Bed", "🧸", "10 min", "Arrange a few favorite stuffed animals for a quiet rest and say goodnight.", ["Two or three large stuffed animals", "Clear floor space"], ["Choose a few clean, age-appropriate stuffed animals.", "Find a clear spot on the floor where they can sit safely.", "Arrange them together and choose a quiet goodnight greeting.", "Put them back in their usual place when the game is finished."], "Use clean stuffed toys without loose parts; keep walkways and exits clear."],
    ["quiet-shape-search", "Find a Cozy Shape", "🔵", "5 min", "Relax together while pointing out one familiar shape in a picture book or room.", ["Picture book or familiar room"], ["Sit together in a comfortable, safe spot.", "Choose a simple shape such as a circle.", "Point to a safe example in a book or across the room.", "Finish or choose another shape as your child likes."], "Let your child point rather than handle unfamiliar or unsafe objects; no need to sit still."],
    ["soft-toy-listen", "Listen to a Cozy Story", "🦉", "10 min", "Read or tell a short, gentle story while a stuffed friend listens nearby.", ["Short, familiar picture book", "Large stuffed animal"], ["Choose a comfortable spot and invite a stuffed animal to listen.", "Read a short story or tell a familiar gentle tale.", "Pause whenever your child wants to look at a picture or move.", "Say goodbye to the story when your child is ready."], "Choose age-appropriate, reassuring stories and allow movement or a break at any time."],
    ["goodnight-room-check", "Goodnight to the Room", "🌙", "5 min", "Say a gentle goodnight to a few familiar objects as part of a calm transition.", ["Comfortable familiar room"], ["Sit together in a familiar, comfortable room.", "Choose a few large objects that are easy to see.", "Wave goodnight to each one using a calm voice.", "Move on to the family's usual next routine together."], "A grown-up stays with the child and follows the family's regular bedtime and safety routines."],
  ])
];

activities.push(...additionalActivities);

const activityRecipes = {
  crafts: {
    materials: ["Large paper or cardboard", "Chunky washable crayons", "Washable glue stick", "Large age-appropriate decorations (optional)"],
    steps: ["Cover a table or choose a clear floor spot, then gather the materials together.", "Describe the idea for {title} and invite your child to choose colors and decorations.", "Work on one simple part at a time; let your child draw, place, or glue while a grown-up helps as needed.", "Add a few final details, then give your creation time to dry.", "Tell each other what you like about the finished artwork and tidy up together."],
    tip: "A grown-up prepares any cut materials and supervises glue, crayons, and decorations. Use large age-appropriate pieces and keep craft supplies out of mouths."
  },
  move: {
    materials: ["Clear, level, non-slip space", "Comfortable clothes", "Large stuffed animal (optional)"],
    steps: ["Choose a level area away from stairs, roads, sharp corners, and furniture.", "Introduce {title} and show one slow, easy way to try the activity.", "Invite your child to try at their own pace; hold hands or offer a seated version if helpful.", "Take turns choosing a gentle movement and pause for a rest whenever needed.", "Finish with a calm stretch or a drink of water, then put away any props."],
    tip: "A grown-up stays within arm's reach and keeps the path clear. Avoid climbing, jumping from heights, or movements that feel uncomfortable."
  },
  learn: {
    materials: ["Large age-appropriate toys or picture cards", "Paper", "Chunky crayons (optional)", "A familiar picture book (optional)"],
    steps: ["Choose the safe objects or pictures for {title} and sit together somewhere comfortable.", "Show one example and say what you notice, such as a color, shape, sound, or number.", "Invite your child to point, match, count, name, or tell an idea in their own way.", "Take turns trying another example, offering a hint only if it helps.", "Celebrate exploring together and put the materials away."],
    tip: "A grown-up chooses large, safe objects and supervises throughout. Follow your child's interest; there is no need to test or correct them."
  },
  cook: {
    materials: ["Familiar, allergy-safe ingredients selected by a grown-up", "Small bowl", "Child-size spoon", "Small plate", "Soft accompaniments prepared safely by a grown-up (optional)"],
    steps: ["Wash hands together. A grown-up checks ingredient labels, allergies, and age-appropriate textures before starting {title}.", "A grown-up measures, washes, peels, cuts, or cooks anything that needs preparation.", "Let your child help with a safe step such as stirring slowly, arranging, or spreading with a spoon.", "A grown-up checks that every ingredient is ready and at a safe temperature, then serves a small portion.", "Enjoy the food together and help clean the table."],
    tip: "A grown-up handles knives, appliances, heat, food preparation, allergy checks, portions, and temperature. Supervise children closely while eating and follow age-appropriate choking-prevention guidance."
  },
  games: {
    materials: ["Clear, comfortable play space", "A few large, age-appropriate objects or picture cards", "A grown-up to play along"],
    steps: ["Choose a safe place and gather the materials for {title}.", "Explain the game in one simple sentence and show a friendly example.", "Take turns playing; let your child point, try, or make up a version of their own.", "Keep rounds short and celebrate trying rather than winning.", "Finish together and return the materials to their home."],
    tip: "Choose only large, age-appropriate objects, keep walkways clear, and supervise throughout. Keep play gentle and pressure-free."
  },
  music: {
    materials: ["Voices or a short favorite song", "Clear, non-slip space", "Hands or a soft cushion (optional)"],
    steps: ["Clear a small space and choose a familiar tune or make up a quiet sound for {title}.", "A grown-up demonstrates a gentle beat, sound, or movement at a comfortable volume.", "Invite your child to listen, sway, hum, tap their knees, or join in another way.", "Take turns leading and copying a sound or movement, pausing whenever anyone wants.", "Finish with a slower rhythm and put away any props."],
    tip: "A grown-up controls music and volume. Use gentle movements and safe soft props only; avoid headphones, loud noises, loose strings, and pressure to perform."
  },
  imagination: {
    materials: ["Two or three large, familiar stuffed animals or toys", "Clear floor space", "Paper and chunky crayons (optional)"],
    steps: ["Choose a favorite character or pretend place for {title}, and make sure the play area is clear.", "Start the story with one simple idea and invite your child to choose what happens next.", "Take turns adding a sound, a word, or an action while keeping the story friendly.", "Act out one small part together or draw a picture of the adventure.", "Give the characters a kind ending and put the toys away together."],
    tip: "Use familiar, age-appropriate toys with no loose small parts. Keep pretend play gentle, supervised, and free of strings around the neck or face."
  },
  nature: {
    materials: ["Weather-appropriate clothes", "A familiar, safe yard or supervised window view", "A grown-up hand to hold", "Paper and chunky crayons (optional)"],
    steps: ["A grown-up checks the weather and chooses a familiar, safe spot for {title}, away from roads and water.", "Stay together and look, listen, or notice from a comfortable distance.", "Invite your child to point out a color, shape, movement, or sound they notice.", "Share one observation each without picking or tasting plants or approaching wildlife.", "Head inside together, wash hands, and draw a favorite thing you noticed if you like."],
    tip: "An adult supervises closely, holds hands outdoors, and checks for safe plants, insects, weather, traffic, and water. Do not touch, pick, taste, or approach unknown plants or wildlife."
  },
  quiet: {
    materials: ["A comfortable, clear place to sit", "Favorite sturdy picture book or large stuffed animal", "Soft cushion (optional)"],
    steps: ["Settle together in a comfortable place for a short quiet moment with {title}.", "Offer one simple choice, such as which book, picture, or stuffed friend to include.", "Read, look, listen, or rest together at your child's pace.", "Pause if your child wants to move, talk, or switch activities; quiet participation is optional.", "Finish whenever your child is ready and put away anything you used."],
    tip: "A grown-up stays with the child. Keep pillows and blankets away from faces, supervise fabrics and toys, and let the child move or stop whenever they want."
  },
  christmas: {
    materials: ["Large paper or sturdy picture cards", "Chunky washable crayons", "Large age-appropriate Christmas decorations or toys", "A grown-up-prepared, allergy-safe snack (optional)"],
    steps: ["Choose a comfortable, clear place and gather the safe materials for {title}.", "A grown-up checks decorations, toys, food, and the space for age-appropriate safety before starting.", "Show one simple example, then let your child choose colors, characters, or what happens next.", "Enjoy the activity together at your child's pace; a grown-up handles any cutting, heat, or small decorations.", "Share your favorite part and put everything away safely when you are finished."],
    tip: "A grown-up supervises closely, checks for choking hazards and food allergies, and handles scissors, hot food, lights, and fragile decorations. Keep small ornaments, batteries, cords, and breakable items out of children's reach."
  }
};

const nextActivityIdeas = {
  crafts: [
    ["paper-plate-lion", "Paper Plate Lion", "🦁", "Draw a friendly lion face on a plate and add a large paper mane."],
    ["tissue-paper-sun-catcher", "Tissue-Paper Sun Catcher", "☀️", "Press big colorful tissue-paper pieces onto sticky paper to make a bright window picture."],
    ["big-dot-flower-garden", "Big-Dot Flower Garden", "🌼", "Use a chunky crayon to add big colorful dots and stems to a flower garden picture."],
    ["paper-bag-puppet-friends", "Paper-Bag Puppet Friends", "🦊", "Draw a friendly face on a clean paper lunch bag to make a simple puppet."],
    ["cardboard-robot-art", "Cardboard Robot Picture", "🤖", "Turn a flat piece of clean cardboard into a silly robot with drawn shapes."],
    ["rainy-day-window-picture", "Rainy-Day Window Picture", "🌧️", "Draw pretend raindrops and clouds on paper while watching weather from indoors."],
    ["pom-pom-free-coloring", "Big-Shape Color Parade", "🔵", "Fill large drawn circles, squares, and wavy lines with favorite colors."],
    ["paper-chain-rainbow", "Paper Rainbow Strips", "🌈", "Arrange wide colored paper strips into a rainbow picture and glue them down."],
    ["cardboard-stamp-shapes", "Cardboard Shape Prints", "🟦", "Press large, clean cardboard shapes into washable paint and make a print picture."],
    ["big-crayon-name-art", "Name-and-Color Picture", "✏️", "Decorate the large letters in a grown-up-written name using chunky crayons."],
    ["paper-plate-turtle", "Paper Plate Turtle", "🐢", "Draw a friendly turtle shell pattern on a paper plate and add a paper head."],
    ["wide-brush-color-waves", "Color-Wave Painting", "🌊", "Paint broad, gentle waves on paper using a large washable paintbrush."],
    ["sticker-path-picture", "Sticker Path Picture", "⭐", "Arrange large child-safe stickers into a winding path across a sheet of paper."],
    ["cardboard-doorway-art", "Draw a Tiny Door", "🚪", "Draw a pretend little door on paper and decorate the imaginary world beyond it."],
    ["paper-bowl-bird", "Paper-Bowl Bird", "🐦", "Color a paper bowl and add large paper wings to make a pretend bird picture."],
    ["fingerprint-bug-garden", "Big Fingerprint Bug Garden", "🐞", "Use washable paint and grown-up-guided fingerprints to make a bug garden."],
    ["paper-strip-sun-rays", "Sunbeam Collage", "🌞", "Glue wide paper strips around a drawn sun and color the rays."],
    ["large-shape-train-art", "Shape Train Picture", "🚂", "Arrange large paper rectangles and circles into a colorful pretend train."],
    ["crayon-resist-rain", "Rainy Crayon Resist", "☔", "Draw with chunky crayons and brush washable watercolor over the picture."],
    ["paper-plate-moon", "Paper Plate Moon", "🌙", "Color a paper plate to make a pretend moon and draw large stars around it."],
    ["wide-tape-sunrise", "Tape-Line Sunrise", "🌅", "Make broad rays with grown-up-placed paper tape and color a sunrise picture."],
    ["large-shape-butterfly", "Shape-Wing Butterfly", "🦋", "Color a big butterfly outline and decorate its wings with large paper shapes."],
    ["paper-roll-flower", "Paper-Roll Flower Prints", "🌷", "A grown-up shapes a cardboard tube so it can stamp large flower outlines in washable paint."],
    ["colorful-scribble-story", "Scribble-and-Story Art", "🖍️", "Make a few chunky-crayon marks and imagine a friendly story about the picture."],
    ["large-paper-kite-picture", "Pretend Kite Picture", "🪁", "Draw and color a large pretend kite with broad paper ribbons for a picture."],
    ["cardboard-shape-castle", "Shape Castle Picture", "🏰", "Arrange large paper shapes into a pretend castle and draw its friendly residents."]
  ],
  move: [
    ["march-to-the-window", "March to a Safe Landmark", "🚶", "March slowly along a clear indoor path to a familiar landmark and return together."],
    ["reach-for-the-rainbow", "Reach for the Rainbow", "🌈", "From a steady sitting or standing position, reach comfortably toward imaginary colors."],
    ["teddy-walk-together", "Walk Teddy Together", "🧸", "Take slow steps together while carrying one large stuffed animal along a clear floor path."],
    ["tiptoe-and-rest", "Tiptoe, Then Rest", "👣", "Try a few gentle tiptoe steps with a grown-up, then pause and relax your feet."],
    ["slow-animal-parade", "Slow Animal Parade", "🐾", "Choose a slow animal walk and travel just a few comfortable steps together."],
    ["walk-around-the-cushion", "Around-the-Cushion Walk", "🛋️", "Walk around one firm cushion lying flat on the floor, then walk back together."],
    ["sit-and-stretch-reach", "Seated Stretch and Reach", "🙌", "Sit steadily together and reach arms gently forward, up, or to the side."],
    ["follow-the-curvy-path", "Follow a Curvy Path", "〰️", "Follow a short, wide path marked by large soft toys on a level floor."],
    ["walk-and-wave-parade", "Walk and Wave", "👋", "Walk slowly in place or along a clear path while waving hello and goodbye."],
    ["slow-motion-dance", "Slow-Motion Dance", "🐢", "Move arms and take small steps as slowly as you can to a favorite song."],
    ["toe-tap-together", "Gentle Toe Taps", "🦶", "Sit comfortably and gently tap toes on the floor while a grown-up counts."],
    ["side-to-side-sway", "Side-to-Side Sway", "🌬️", "Stand with support or sit and sway gently from one side to the other."],
    ["find-the-color-walk", "Find-a-Color Walk", "🔴", "Walk slowly with a grown-up and point to safe objects in one chosen color."],
    ["march-and-count", "March and Count", "🔢", "March gently in place and count a few easy steps together."],
    ["stuffy-delivery-walk", "Stuffed Friend Delivery", "📦", "Carry one large soft toy along a clear, level path to its usual home."],
    ["gentle-knee-taps", "Knee-Tap Movement Break", "👏", "Sit comfortably and gently tap knees in a slow pattern, then rest."],
    ["walk-the-wide-circle", "Walk a Big Circle", "⭕", "Take slow steps around a wide imaginary circle on a clear floor."],
    ["reach-and-wave", "Reach and Wave", "✨", "Reach comfortably toward an imaginary star, lower your arms, and wave hello."],
    ["stuffed-animal-parade-walk", "Stuffed Animal Parade Walk", "🐻", "Hold a large stuffed animal and take a slow supervised parade around the room."],
    ["pause-at-the-pillow", "Walk and Pause", "⏸️", "Walk a few slow steps, pause beside a floor pillow, and begin again when ready."],
    ["gentle-arm-circles", "Gentle Arm Circles", "🔄", "Sit or stand steadily and make small, comfortable circles with your arms."],
    ["follow-the-grownup-walk", "Follow-the-Grown-Up Walk", "👣", "Copy a grown-up's slow, simple walking pattern along a clear path."],
    ["small-step-big-step", "Small Steps and Regular Steps", "🐜", "Switch between comfortable little steps and regular walking while holding hands."],
    ["sit-and-clap-move", "Sit, Clap, and Stretch", "🙌", "Use a gentle seated pattern of clapping softly, reaching, and resting."],
    ["walk-to-the-teddy-stop", "Walk to Teddy's Stop", "🐻", "Walk slowly to a visible stuffed animal resting on the floor and return together."],
    ["wave-the-soft-scarf", "Wave a Soft Scarf", "🧣", "Wave a short, lightweight scarf gently in a clear area while a grown-up holds it."]
  ],
  learn: [
    ["count-the-large-blocks", "Count the Big Blocks", "🧱", "Count a few large age-appropriate blocks together as a grown-up places them down."],
    ["match-the-book-colors", "Match a Book Color", "📘", "Choose one color from a picture book and find it in another picture."],
    ["name-the-big-shapes", "Name the Big Shapes", "🔷", "Point to large circles, squares, and triangles in a picture book or shape cards."],
    ["find-the-first-letter", "Find a Name Letter", "🔤", "Look at the first large letter of a family name written by a grown-up."],
    ["sort-large-toys-by-shape", "Sort Big Toys by Shape", "🧩", "Place a few large safe toys into simple groups by their visible shapes."],
    ["same-and-different-pictures", "Same or Different Pictures", "👀", "Compare two clear pictures and notice one thing that matches or changes."],
    ["count-the-picture-animals", "Count the Picture Animals", "🐘", "Count large animal pictures together while pointing to each one."],
    ["follow-a-simple-picture-sequence", "What Comes Next?", "➡️", "Look at two simple pictures from a familiar routine and talk about what happens next."],
    ["listen-for-name-sounds", "Listen for Name Sounds", "👂", "Say a familiar name slowly and listen together for its first sound."],
    ["compare-big-and-small-pictures", "Big and Small Pictures", "🐘", "Compare large clear pictures and point to the one that looks bigger."],
    ["match-familiar-object-pictures", "Match the Familiar Picture", "🖼️", "Match a picture-book image to a familiar large object you can safely see."],
    ["count-toy-animal-steps", "Count Animal Steps", "🐾", "Move a large toy animal a few slow steps while counting them together."],
    ["find-a-round-picture", "Find Something Round", "⭕", "Look for a round shape in a sturdy picture book and point to it."],
    ["tell-the-picture-story", "Tell Me About the Picture", "📖", "Choose a book illustration and invite your child to describe one thing they notice."],
    ["sort-colors-in-the-book", "Picture-Book Color Sort", "🎨", "Look through a familiar book and point out pictures that share a color."],
    ["compare-short-and-long", "Short and Long Lines", "📏", "Draw one short and one long crayon line and talk about how they look different."],
    ["count-family-photo-people", "Count the People in a Photo", "👨‍👩‍👧", "Look at a family photo together and count people while a grown-up holds it."],
    ["find-the-animal-home", "Which Home Might Fit?", "🏠", "Look at animal pictures and imagine which familiar habitat each might like."],
    ["point-to-the-same-shape", "Find That Shape Again", "🔺", "Choose one shape in a picture and point to another matching shape nearby."],
    ["talk-about-the-weather-picture", "Weather Picture Talk", "🌤️", "Compare a weather picture to the sky you can safely see from indoors."],
    ["count-the-page-turns", "Count Story Pages", "📚", "Count a few pages together while sharing a sturdy picture book."],
    ["match-large-picture-cards", "Match Two Picture Cards", "🃏", "Match a pair of large, clear picture cards with a grown-up's help."],
    ["follow-a-color-pattern", "Continue a Color Pattern", "🔵", "Lay out two large colored objects and see which color might come next."],
    ["describe-a-familiar-toy", "Tell Me About Your Toy", "🧸", "Describe the color, shape, or sound of a familiar large toy together."],
    ["notice-the-opposites", "Warm or Cool? Look and Talk", "🌡️", "Talk about warm and cool using safe everyday examples without touching hot objects."],
    ["count-gentle-claps", "Count Gentle Claps", "👏", "Clap softly a few times and count each clap together."]
  ],
  cook: [
    ["banana-yogurt-layer-cup", "Banana Yogurt Layer Cup", "🍌", "Arrange grown-up-prepared soft banana and familiar yogurt in small layers."],
    ["soft-fruit-face-toast", "Fruit-Face Toast", "🍞", "Decorate fully cooled toast with a few safe pieces of soft prepared fruit."],
    ["mix-a-cinnamon-yogurt", "Cinnamon Yogurt Stir", "🥣", "Stir a tiny grown-up-measured pinch of familiar cinnamon into plain yogurt."],
    ["pear-yogurt-dip-cup", "Pear and Yogurt Dip", "🍐", "Serve safely prepared soft pear pieces with a small bowl of familiar yogurt."],
    ["soft-pita-picture", "Pita Picture Plate", "🥙", "Arrange soft, grown-up-prepared pita pieces into a pretend picture on a plate."],
    ["stir-the-fruit-bowl", "Stir the Fruit Bowl", "🍓", "Gently stir a few familiar, safely prepared soft fruits together."],
    ["spread-the-soft-cheese", "Soft Cheese Spread", "🧀", "Use a child-size spoon to spread a thin layer of familiar soft cheese on a safe base."],
    ["yogurt-color-swirl", "Colorful Yogurt Swirl", "🫐", "Swirl smooth, familiar fruit puree into yogurt using a spoon."],
    ["make-a-soft-sandwich-face", "Sandwich Smile", "🥪", "Arrange grown-up-prepared soft sandwich pieces into a smiling face."],
    ["oatmeal-topping-choice", "Choose an Oatmeal Topping", "🥣", "Pick a familiar smooth topping to stir into oatmeal prepared and cooled by a grown-up."],
    ["toast-fruit-color-match", "Toast Color Match", "🍞", "Place safe prepared fruit on fully cooled toast and name the colors."],
    ["banana-mash-bowl", "Mash a Banana Together", "🍌", "Mash soft ripe banana in a bowl with a fork while a grown-up steadies it."],
    ["soft-snack-picture", "Make a Snack Picture", "🍎", "Arrange a few familiar soft prepared foods into a picture on a plate."],
    ["mix-a-smooth-yogurt-dip", "Stir a Smooth Dip", "🥄", "Stir a familiar smooth dip base for safely prepared soft dippers."],
    ["soft-pasta-plate-picture", "Pasta Plate Picture", "🍝", "Arrange cooked, cooled pasta into a simple picture before a grown-up serves it."],
    ["little-chef-fruit-count", "Count the Fruit Snack", "🍇", "Count a few safely prepared pieces of familiar soft fruit before eating."],
    ["stir-a-soft-berry-mix", "Berry Yogurt Mix", "🫐", "Stir smooth berry puree into yogurt with help from a grown-up."],
    ["tortilla-soft-roll", "Soft Tortilla Roll", "🌯", "Roll a soft tortilla spread with a familiar smooth filling and have a grown-up portion it."],
    ["decorated-cooled-pancake", "Decorate a Cooled Pancake", "🥞", "Add soft prepared fruit to a pancake fully cooked and cooled by a grown-up."],
    ["pick-a-smoothie-fruit", "Choose a Smoothie Fruit", "🥤", "Help pick a familiar fruit while a grown-up prepares and blends the smoothie."],
    ["soft-veggie-color-plate", "Colorful Soft-Veggie Plate", "🥕", "Arrange familiar vegetables cooked soft and safely prepared by a grown-up."],
    ["make-a-yogurt-face", "Yogurt Bowl Face", "😊", "Arrange a small amount of smooth fruit puree on yogurt to make a friendly face."],
    ["little-chef-tear-greens", "Tear Soft Greens", "🥬", "Help tear washed, soft greens into large pieces for a grown-up to prepare safely."],
    ["cool-cereal-milk-stir", "Cereal and Milk Stir", "🥛", "Stir a small amount of age-appropriate cereal into a familiar milk chosen by a grown-up."],
    ["soft-cheese-pita-helper", "Soft Cheese Pita", "🫓", "Spread familiar soft cheese on a soft pita while a grown-up watches and portions it."],
    ["apple-puree-stir-together", "Apple Puree Stir", "🍎", "Stir smooth familiar applesauce gently with a spoon and a grown-up nearby."],
    ["snack-color-count", "Count and Name Snack Colors", "🟡", "Count a few familiar prepared soft foods and name their colors together."]
  ],
  games: [
    ["copy-the-point", "Copy My Point", "👉", "Take turns pointing to a large safe picture or object for the other person to find."],
    ["which-picture-matches", "Which Picture Matches?", "🖼️", "Choose one large picture and look for another picture with the same color or shape."],
    ["stuffed-animal-name-game", "Name That Stuffed Friend", "🧸", "Take turns naming familiar stuffed animals and choosing a friendly greeting for each."],
    ["gentle-roll-to-the-cushion", "Roll to the Cushion", "⚽", "Sit on the floor and gently roll a large soft ball toward a cushion target."],
    ["find-the-picture-color", "Find the Picture Color", "🎨", "Choose a color in a book and point to another matching color on the page."],
    ["one-more-clap", "One More Clap", "👏", "Copy a gentle clap pattern and add one clap together when ready."],
    ["copy-the-wave", "Copy My Wave", "👋", "Take turns making a friendly hand wave for the other person to copy."],
    ["find-the-large-toy", "Find the Big Toy", "🔍", "Look for a familiar large toy placed in a safe and clearly visible spot."],
    ["match-the-sock-colors", "Match the Sock Colors", "🧦", "Pair clean large socks by their colors or patterns while sitting on the floor."],
    ["picture-book-i-spy", "Picture-Book I Spy", "📚", "Give a simple color clue and find the matching large picture together."],
    ["copy-the-knee-taps", "Copy the Knee Taps", "🥁", "Take turns tapping a soft, gentle rhythm on your knees."],
    ["guess-the-toy-silhouette", "Mystery Shape Guess", "🕵️", "A grown-up shows a large familiar toy behind a screen and invites children to guess from its outline."],
    ["teddy-says-hello", "Teddy Says Hello", "🐻", "Pass a large stuffed toy gently back and forth and greet it together."],
    ["choose-the-next-color", "Choose the Next Color", "🔵", "Take turns picking a color and finding a safe matching picture or object."],
    ["copy-the-animal-pose", "Copy the Animal Pose", "🐸", "Make a simple steady animal pose while sitting or standing and copy each other."],
    ["what-do-you-see-book-game", "What Do You See?", "👀", "Take turns pointing out a detail in a familiar picture book."],
    ["match-the-big-shapes-game", "Match the Big Shapes", "🔷", "Find two large matching paper shapes and put them side by side."],
    ["stuffed-animal-color-guess", "Guess Teddy's Color", "🐻", "Choose a visible toy and guess its color before looking together."],
    ["pass-the-soft-scarf", "Pass the Soft Scarf", "🧣", "Sit facing each other and gently pass a short lightweight scarf with a grown-up."],
    ["count-the-toy-taps", "Count the Toy Taps", "🔢", "Count gentle taps on a large toy's back using a grown-up's hand."],
    ["spot-the-big-picture", "Spot the Big Picture", "🔎", "Find one familiar large object in a picture book by taking turns with clues."],
    ["copy-the-smile", "Copy My Smile", "😊", "Take turns sharing a friendly smile or silly face for the other to copy."],
    ["which-one-is-bigger-game", "Which One Looks Bigger?", "🐘", "Compare two large safe toys and point to the one that looks bigger."],
    ["roll-the-soft-sock", "Roll the Soft Sock", "🧦", "Gently roll a clean large sock ball between two seated players."],
    ["find-the-matching-book-picture", "Find a Matching Picture", "📖", "Look for two similar colors or shapes together in one picture-book page."],
    ["choose-the-story-character", "Pick a Story Character", "🦊", "Point to a favorite character in a picture and take turns choosing what they do."]
  ],
  music: [
    ["quiet-hello-clap-song", "Hello-Hands Song", "👋", "Sing a made-up hello song with a gentle clap or wave between words."],
    ["tap-the-slow-beat", "Slow Knee-Tap Beat", "🥁", "Tap knees gently in a slow rhythm and invite your child to echo it."],
    ["hum-and-sway", "Hum and Sway Together", "🎶", "Hum a short familiar tune while gently swaying or sitting comfortably."],
    ["animal-sound-orchestra", "Animal Sound Orchestra", "🐸", "Take turns adding a quiet animal sound to a little family-made tune."],
    ["quiet-finger-dance", "Finger Dance", "🖐️", "Wiggle fingers slowly to a quiet tune and let your child lead the next movement."],
    ["family-name-melody", "Family Name Melody", "🎼", "Sing familiar family names gently in a short tune you make up."],
    ["slow-and-soft-song", "Slow and Soft Song", "🌙", "Choose a calm tune and sing or hum it quietly together."],
    ["listen-for-the-drum", "Listen for a Beat", "👂", "Listen to a short gentle song and tap knees when you hear its beat."],
    ["quiet-hand-shaker", "Gentle Shaker Beat", "🪇", "Use a sealed age-rated shaker to make a soft beat with a grown-up."],
    ["wave-to-the-music", "Wave to the Music", "👋", "Wave hands slowly to a familiar song and pause whenever you like."],
    ["music-and-rest", "Music, Then a Rest", "🎵", "Move gently to a short tune and relax together when it ends."],
    ["copy-a-three-beat", "Copy Three Gentle Taps", "👏", "Tap a short pattern on your knees and invite your child to copy it."],
    ["pretend-conductor", "Pretend Conductor", "🎼", "Take turns leading a family hum with gentle start and stop hand signals."],
    ["up-and-down-melody", "Up-and-Down Hum", "🎤", "Hum a tiny tune that goes a little higher and lower for your child to echo."],
    ["music-toy-parade", "Stuffed Friend Music Parade", "🐻", "Carry a large stuffed friend and walk slowly to a gentle family song."],
    ["tap-the-soft-cushion", "Soft Cushion Rhythm", "🛋️", "Tap a soft cushion lightly with open hands to make a quiet shared rhythm."],
    ["goodbye-song-for-toys", "Goodbye Song for Toys", "🧸", "Make a gentle goodbye tune while putting a few toys away together."],
    ["listen-to-the-pause", "Listen for a Music Pause", "⏸️", "Pause a short song and notice the quiet before playing it again."],
    ["sing-the-color-song", "Sing a Color Song", "🌈", "Make up a gentle tune about a favorite color and a familiar object."],
    ["soft-and-quick-claps", "Slow and Quick Claps", "👏", "Try a few soft claps slowly, then slightly faster, while seated together."],
    ["picture-book-soundtrack", "Make a Story Soundtrack", "📖", "Add a quiet hum or sound to one page of a familiar picture book."],
    ["mirror-the-gentle-move", "Mirror My Gentle Move", "🪞", "Take turns copying a slow arm wave, sway, or seated music movement."],
    ["music-for-a-stuffed-friend", "Sing to a Stuffed Friend", "🧸", "Choose a favorite stuffed animal and sing it a soft made-up tune."],
    ["tap-and-count-the-beat", "Count the Quiet Beat", "🔢", "Tap a slow knee rhythm and count each beat out loud together."],
    ["gentle-good-morning-hum", "Good-Morning Hum", "☀️", "Start the day with a quiet hummed hello and a gentle wave."],
    ["choose-the-next-song-mood", "Choose a Music Mood", "💛", "Pick a familiar calm or cheerful song and sway or listen together."],
    ["pretend-flower-dance", "Pretend Flower Dance", "🌷", "Sway slowly like a flower moving in a gentle breeze to a soft tune."],
    ["clap-a-favorite-name", "Clap a Favorite Name", "👏", "Say a familiar name and clap softly for each part you hear."],
    ["tiny-family-lullaby", "Tiny Family Lullaby", "🌜", "Make up a short, gentle family lullaby to share while seated together."],
    ["rhythm-with-open-hands", "Open-Hand Rhythm", "👐", "Pat knees softly with open hands and take turns changing the rhythm."]
  ],
  imagination: [
    ["pretend-library-visit", "Pretend Library Visit", "📚", "Choose favorite picture books for stuffed animal visitors at a make-believe library."],
    ["friendly-moon-trip", "Friendly Moon Trip", "🚀", "Imagine riding in a pretend rocket to wave hello to the friendly moon."],
    ["teddy-birthday-party", "Teddy's Pretend Birthday", "🎂", "Plan a gentle make-believe birthday greeting for a favorite stuffed friend."],
    ["pretend-flower-shop", "Little Flower Shop", "💐", "Pretend to arrange flower pictures or toys in a friendly make-believe shop."],
    ["imaginary-pet-walk", "Imaginary Pet Walk", "🐕", "Take a pretend walk around a clear room with an imaginary pet or stuffed animal."],
    ["visit-the-toy-farm", "Visit the Toy Farm", "🐄", "Choose farm-animal toys and imagine a kind visit to a pretend farm."],
    ["stuffed-animal-school", "Stuffed Animal School", "🏫", "Invite stuffed friends to a pretend school and share a favorite picture book."],
    ["little-dinosaur-expedition", "Friendly Dinosaur Visit", "🦕", "Imagine meeting a gentle dinosaur and deciding what it might like to explore."],
    ["make-believe-castle-visit", "Friendly Castle Visit", "🏰", "Pretend to visit a friendly castle and greet its stuffed animal residents."],
    ["pretend-picnic-trip", "Picnic in an Imaginary Place", "🧺", "Imagine a safe pretend picnic on a sunny hill or in a storybook garden."],
    ["pretend-firefighter-help", "Helpful Firefighter Pretend", "🚒", "Pretend to help a toy friend by calling a grown-up and sharing kind ideas."],
    ["friendly-space-friends", "Meet a Space Friend", "👽", "Invent a friendly space visitor and imagine how you could welcome them."],
    ["pretend-animal-rescue", "Help a Toy Animal", "🐻", "Make up a gentle story about helping a stuffed animal get home safely."],
    ["toy-airport-adventure", "Pretend Airport Hello", "✈️", "Imagine waving hello to a stuffed friend arriving on a pretend trip."],
    ["build-a-toy-parade-story", "Toy Parade Story", "🎉", "Choose big toys for a slow pretend parade and imagine where they are going."],
    ["make-believe-bakery-visit", "Visit the Pretend Bakery", "🧁", "Imagine visiting a toy bakery and choosing a make-believe favorite treat."],
    ["friendly-mermaid-story", "Friendly Ocean Visitor", "🧜", "Imagine meeting a kind ocean visitor and asking about their favorite sea colors."],
    ["pretend-bus-driver-story", "Pretend Bus Adventure", "🚌", "Sit safely on floor cushions and imagine taking a bus to a friendly place."],
    ["stuffed-animal-holiday", "Teddy's Pretend Holiday", "🏖️", "Help a stuffed friend imagine a cozy trip to a pretend beach or park."],
    ["make-believe-music-shop", "Pretend Music Shop", "🎸", "Set up a pretend music shop with picture cards and choose a quiet tune."],
    ["friendly-forest-visitor", "Friendly Forest Visitor", "🦊", "Imagine a gentle forest animal visiting a made-up storybook garden."],
    ["pretend-pilot-trip", "Pretend Pilot Trip", "🛩️", "Imagine flying to a friendly place while seated safely on the floor."],
    ["stuffed-friend-hotel", "Stuffed Friend Hotel", "🏨", "Welcome stuffed animal guests to a pretend hotel with a cozy place to sit."],
    ["pretend-garden-party", "Pretend Garden Party", "🌻", "Invite favorite toys to an imaginary garden party and make up a friendly greeting."],
    ["toy-submarine-journey", "Pretend Submarine Journey", "🚢", "Imagine riding in a pretend submarine and spotting friendly sea animals."],
    ["kindness-mail-delivery", "Kindness Mail Delivery", "💌", "Draw big pretend notes and deliver kind greetings to stuffed animal friends."],
    ["toy-boat-island-story", "Toy Boat Island Story", "🏝️", "Imagine a stuffed friend taking a pretend boat to a welcoming island."],
    ["pretend-tiny-museum", "Little Toy Museum", "🏛️", "Arrange a few large toys as museum visitors and tell a story about them."],
    ["imaginary-rainbow-journey", "Rainbow Journey Story", "🌈", "Imagine following a colorful rainbow to a friendly place beyond the clouds."],
    ["make-a-kindness-cafe", "Kindness Cafe", "☕", "Pretend to welcome stuffed animal guests with kind words and toy dishes."]
  ],
  nature: [
    ["notice-a-garden-breeze", "Notice a Garden Breeze", "🍃", "Watch leaves move gently from a safe, supervised outdoor spot."],
    ["look-for-bird-colors", "Look for Bird Colors", "🪶", "Observe birds from a window or safe distance and describe their colors."],
    ["watch-the-sky-change", "Watch the Sky", "🌤️", "Notice clouds or sunlight from a closed window or a shaded spot with a grown-up."],
    ["spot-a-safe-flower", "Spot a Garden Flower", "🌼", "Look at a familiar flower from a safe path without picking or tasting it."],
    ["find-a-tree-shape", "Find a Tree Shape", "🌳", "Look at the outline of a nearby tree from a safe, supervised spot."],
    ["listen-for-garden-birds", "Listen for Garden Birds", "🐦", "Pause together and listen for birds from a safe place away from traffic."],
    ["watch-the-rain-fall", "Watch the Rain", "🌧️", "Look at raindrops from safely indoors with a grown-up nearby."],
    ["notice-the-morning-light", "Notice Morning Light", "🌅", "Look at soft daylight from indoors and describe its colors together."],
    ["find-nature-colors-from-window", "Window Nature Colors", "🪟", "Point to different outdoor colors from a closed window with a grown-up."],
    ["look-for-clouds-together", "Find a Cloud", "☁️", "Watch clouds from a safe shaded spot and imagine their changing shapes."],
    ["notice-fallen-petals", "Notice Fallen Petals", "🌸", "Look at fallen petals from a safe path without touching unknown plants."],
    ["observe-a-garden-butterfly", "Watch a Butterfly from Afar", "🦋", "Quietly observe a butterfly from a safe distance without chasing or touching."],
    ["spot-a-safe-tree-shadow", "Find a Tree Shadow", "🌳", "Notice a tree shadow while staying on a safe shaded path with a grown-up."],
    ["look-for-season-colors", "Season Color Lookout", "🍂", "Name colors you notice outside from a safe, familiar spot."],
    ["listen-to-a-light-rain", "Listen to Gentle Rain", "☔", "Listen to rain from indoors and describe its sound together."],
    ["notice-the-garden-soil", "Look at Garden Soil", "🌱", "Observe soil in a grown-up-chosen planter without touching or tasting it."],
    ["watch-leaves-sway", "Watch the Leaves Sway", "🌿", "Look at leaves from a safe distance and notice how the wind moves them."],
    ["find-a-safe-nature-picture", "Find Nature in a Book", "📗", "Look for a picture-book image that matches something safely seen outdoors."],
    ["spot-the-moon-from-window", "Look for the Moon", "🌙", "Look for the moon with a grown-up from a safe window or supervised yard."],
    ["notice-cloud-light", "Sunny or Cloudy?", "🌥️", "Compare the sky from indoors and name whether it looks sunny or cloudy."],
    ["look-for-safe-bird-perch", "Look for a Bird Perch", "🐦", "Observe where birds rest from a safe window or yard without approaching them."],
    ["watch-a-plant-from-indoors", "Watch a Plant Grow", "🪴", "Look at a known houseplant with a grown-up and notice any new leaves."],
    ["observe-a-pine-tree", "Look at a Pine Tree", "🌲", "Observe a familiar tree from a safe path without collecting cones or needles."],
    ["find-a-butterfly-color", "Find a Butterfly Color", "🦋", "Look at a butterfly picture or observe one outside from far away."],
    ["notice-a-clear-night-sky", "Look at the Evening Sky", "🌌", "With a grown-up, notice the evening sky from a safe place away from roads."],
    ["listen-for-wind-in-trees", "Listen to Wind in Trees", "💨", "Notice a gentle rustling sound from a sheltered, supervised place."],
    ["look-for-a-rainbow-outside", "Rainbow Sky Watch", "🌈", "Look for a rainbow from a safe window or sheltered spot with a grown-up."],
    ["notice-a-garden-color", "One Garden Color", "🌷", "Choose one color and point to safe examples in a garden without touching them."],
    ["watch-a-bird-from-the-window", "Window Bird Watching", "🪟", "Look for birds from indoors and quietly describe one thing they do."],
    ["compare-cloud-and-sky-colors", "Sky Color Match", "🎨", "Compare the sky's colors with a color in a picture book from indoors."]
  ],
  quiet: [
    ["quiet-stuffed-animal-reading", "Read to a Stuffed Friend", "📖", "Share a short favorite book while a stuffed animal sits nearby."],
    ["look-at-a-favorite-picture", "Favorite Picture Pause", "🖼️", "Choose one favorite book picture and quietly notice its colors together."],
    ["cozy-song-listening", "Cozy Song Listening", "🎶", "Listen to a short familiar song at a comfortable volume while sitting together."],
    ["soft-toy-goodnight-wave", "Goodnight Stuffed Friend", "👋", "Choose a stuffed friend and share a gentle goodnight wave or quiet tune."],
    ["coloring-a-favorite-shape", "Color One Big Shape", "🖍️", "Sit comfortably and color a large simple shape with chunky crayons."],
    ["quiet-look-at-the-garden", "Quiet Garden Look", "🌱", "Watch a familiar plant from a safe spot and quietly notice its colors."],
    ["cozy-picture-book-page", "One Cozy Book Page", "📚", "Look at one familiar picture-book page together at your child's pace."],
    ["soft-animal-story", "Soft Animal Story", "🧸", "Share a short gentle story about a familiar stuffed animal."],
    ["quiet-puzzle-with-grownup", "Quiet Big-Piece Puzzle", "🧩", "Try one or two large age-appropriate puzzle pieces together without rushing."],
    ["slow-finger-wiggles", "Slow Finger Wiggles", "🖐️", "Sit comfortably and gently wiggle fingers slowly, then let hands rest."],
    ["look-at-a-family-picture", "Family Picture Pause", "📷", "Look at one familiar photo held by a grown-up and name someone you see."],
    ["choose-a-cozy-book", "Choose a Cozy Book", "📕", "Select one familiar sturdy book and settle somewhere comfortable to look together."],
    ["quiet-window-cloud-watch", "Quiet Cloud Watching", "☁️", "Notice clouds from a closed window with a grown-up sitting nearby."],
    ["rest-with-a-stuffed-friend", "Rest Beside a Stuffed Friend", "🐻", "Sit together for a short pause beside a familiar large stuffed toy."],
    ["soft-picture-book-count", "Count One Book Picture", "🔢", "Quietly count a few big pictures on one familiar book page."],
    ["gentle-goodnight-story", "Gentle Goodnight Story", "🌙", "Share a reassuring short story in a calm familiar place with a grown-up."],
    ["quiet-color-page", "Quiet Color Page", "🎨", "Choose a favorite color and make a few relaxed marks on a large sheet of paper."],
    ["listen-for-a-soft-sound", "Listen for One Soft Sound", "👂", "Pause together and listen for one comfortable familiar sound in the room."],
    ["cozy-stuffed-animal-sort", "Settle Stuffed Friends", "🧸", "Arrange a few large stuffed animals safely and say hello or goodnight."],
    ["quiet-book-picture-search", "Quiet Picture Search", "🔍", "Choose one familiar picture-book page and quietly find a favorite detail."],
    ["look-at-a-favorite-drawing", "Look at Your Drawing", "🖼️", "Sit together and share a quiet moment looking at a drawing your child made."],
    ["soft-song-and-wave", "Soft Song and Wave", "🎵", "Hum a gentle tune and wave slowly together while sitting comfortably."],
    ["quiet-sticker-on-paper", "One Sticker Picture", "⭐", "Place one large child-safe sticker on paper and notice its color or shape."],
    ["quiet-window-weather", "Quiet Weather Watch", "🌦️", "Look at weather through a closed window and name one thing you notice."],
    ["choose-a-stuffed-friend", "Choose a Cozy Friend", "🐰", "Choose a familiar stuffed animal and sit together for a short quiet break."],
    ["slow-page-turn", "Slow Page Turning", "📖", "Turn through a familiar sturdy picture book slowly and pause at favorite pages."],
    ["quiet-shape-picture", "Look for a Calm Shape", "⭕", "Point to a large circle or square in a picture book while sitting together."],
    ["soft-humming-break", "Quiet Humming Break", "🎤", "Hum a short familiar tune quietly or simply listen to a grown-up hum."],
    ["relax-and-notice-colors", "Notice Cozy Colors", "💛", "Choose a comfortable spot and notice a few colors in the room together."],
    ["quiet-teddy-bedtime-story", "Teddy's Quiet Story", "🧸", "Tell a short gentle story about a stuffed animal getting ready to rest."]
  ]
};

const activityMaterialMatchers = [
  [/\bpaper plate(s)?\b/, "Paper plate"],
  [/\bcardboard tube(s)?\b|\brainstick tube\b/, "Cardboard tube"],
  [/\bcardboard box(es)?\b|\bempty wrapped boxes\b|\bmailbox\b/, "Small clean cardboard box"],
  [/\bcardboard\b/, "Clean flat cardboard"],
  [/\bcupcake liner(s)?\b/, "Large paper cupcake liners"],
  [/\btissue[- ]paper\b/, "Large tissue-paper pieces"],
  [/\bsticky paper\b|\bcontact paper\b/, "Clear contact paper"],
  [/\bpaper bag(s)?\b/, "Clean paper lunch bag"],
  [/\bwrapping paper\b/, "Large wrapping or roll paper"],
  [/\bplay[- ]?dough\b/, "Age-appropriate non-toxic playdough"],
  [/\bwatercolor\b/, "Washable, non-toxic watercolor paints"],
  [/\bwashable paint\b|\bpaint(ing|s)?\b/, "Washable, non-toxic paint"],
  [/\bsponge\b/, "Clean large sponge"],
  [/\bpainter'?s tape\b|\bpaper tape\b|\bremovable tape\b/, "Low-tack painter's or paper tape"],
  [/\bglue stick\b|\bwashable glue\b|\bglue\b/, "Washable glue stick"],
  [/\bsticker(s)?\b/, "Large child-safe stickers"],
  [/\bchunky crayon(s)?\b|\bcrayon(s)?\b/, "Chunky washable crayons"],
  [/\bmarker(s)?\b/, "Washable markers"],
  [/\bpaintbrush(es)?\b|\bbroad brush\b|\bwater brush\b|\bbrush\b/, "Large paintbrush"],
  [/\bribbon(s)?\b/, "Short, wide ribbons"],
  [/\bpaper strip(s)?\b/, "Wide colored paper strips"],
  [/\bpaper square(s)?\b|\bpaper shape(s)?\b|\bfelt shape(s)?\b|\b(triangles|rectangles)\b/, "Large pre-cut paper shapes"],
  [/\bcolor card(s)?\b|\bcolored card(s)?\b|\bcolored floor paper(s)?\b/, "Large color cards or colored paper"],
  [/\bnumber card(s)?\b/, "Large number cards"],
  [/\bpicture card(s)?\b|\bweather card(s)?\b/, "Large picture cards"],
  [/\bshape card(s)?\b/, "Large shape cards"],
  [/\benvelope(s)?\b|\bpretend mail\b|\bpost office\b|\bpretend letter(s)?\b/, "Large paper and envelopes"],
  [/\bgift tag(s)?\b/, "Large paper gift tags"],
  [/\bbookmark\b/, "Wide paper strip for a bookmark"],
  [/\b(holiday|christmas|picture|number|name) card(s)?\b/, "Sturdy paper or folded cards"],
  [/\bpaper\b|\bdraw(ing|n)?\b|\bmenu\b|\bmap\b|\binvitation(s)?\b|\bsilhouette(s)?\b|\boutline\b|\bdoor art sign\b/, "Large paper"],
  [/\bsock(s)?\b/, "Clean colorful socks"],
  [/\bscarf\b|\bscarves\b/, "Lightweight scarf (grown-up supervised)"],
  [/\btowel\b/, "Large clean towel"],
  [/\bcloth\b|\bfabric\b/, "Short soft cloth"],
  [/\bblanket\b/, "Soft blanket"],
  [/\bcushion(s)?\b|\bpillow(s)?\b/, "Firm floor cushion or pillow"],
  [/\blaundry basket\b|\bbasket\b/, "Lightweight laundry basket"],
  [/\bsoft ball\b|\bplay ball\b|\bball\b/, "Large soft play ball"],
  [/\bstuffed animal(s)?\b|\bstuffed friend(s)?\b|\bstuffed toy(s)?\b|\bteddy\b|\bplush\b/, "Large stuffed animal"],
  [/\btoy car(s)?\b/, "Large toy cars"],
  [/\btoy dinosaur(s)?\b|\bwoodland toy(s)?\b|\btoy animal(s)?\b|\bsea creature(s)?\b|\btoy(s)?\b/, "Large, age-safe toys"],
  [/\bblock(s)?\b/, "Large age-appropriate blocks"],
  [/\bpuzzle\b/, "Large-piece age-appropriate puzzle"],
  [/\bpicture book(s)?\b|\bstorybook\b|\bholiday book\b|\bholiday picture\b|\bbook\b/, "Sturdy picture book"],
  [/\bmirror\b/, "Shatter-safe mirror"],
  [/\brainstick\b/, "Sealed rainstick (grown-up held)"],
  [/\bshaker\b|\bsound jar\b/, "Sealed shaker jar (grown-up held)"],
  [/\b(soft|gentle) bell\b|\bchime\b/, "Soft bell or chime (grown-up held)"],
  [/\bcontainer(s)?\b|\blid(s)?\b/, "Large clean containers with matching lids"],
  [/\bplay food\b|\btoy dish(es)?\b|\btea party\b/, "Large play food or toy dishes"],
  [/\bwatering can\b/, "Empty lightweight watering can"],
  [/\bfallen leaves\b|\bfallen leaf\b|\bleaf\b/, "Clean, safe fallen leaves"],
  [/\bfavorite song\b|\bcarol\b|\bmusic\b/, "Familiar music (optional)"],
  [/\bbubble(s)?\b/, "Bubble solution and wand (grown-up held)"],
  [/\bsnow globe\b/, "Securely sealed snow globe (grown-up held)"],
  [/\bplay ?carton(s)?\b|\bempty carton(s)?\b/, "Empty clean cartons"],
  [/\bbanana(s)?\b/, "Ripe banana"],
  [/\byogurt\b/, "Plain or favorite yogurt"],
  [/\boatmeal\b|\boats\b/, "Cooled cooked oatmeal"],
  [/\bcinnamon\b/, "Tiny pinch of cinnamon"],
  [/\bapplesauce\b/, "Unsweetened applesauce"],
  [/\bsweet potato\b/, "Fully cooked, cooled sweet potato"],
  [/\bpumpkin\b/, "Plain pumpkin puree"],
  [/\bpear(s)?\b/, "Soft ripe pear (safely cut)"],
  [/\bapple\b/, "Soft cooked or finely prepared apple"],
  [/\bpeach(es)?\b/, "Soft ripe peach (safely cut)"],
  [/\bmelon\b/, "Soft melon pieces (safely cut)"],
  [/\bmango\b/, "Smooth mango puree"],
  [/\bberr(y|ies)\b|\bblueberr(y|ies)\b|\bstrawberr(y|ies)\b/, "Soft squished berries (age-safe)"],
  [/\bavocado\b/, "Ripe mashed avocado"],
  [/\bhummus\b/, "Smooth hummus"],
  [/\bcottage cheese\b/, "Cottage cheese"],
  [/\bricotta\b/, "Ricotta cheese"],
  [/\bpancake(s)?\b/, "Cooled soft pancake"],
  [/\btoast\b|\bbread\b/, "Cooled soft toast or bread"],
  [/\bpita\b/, "Small soft pita"],
  [/\btortilla\b|\bquesadilla\b/, "Soft tortilla and shredded cheese"],
  [/\bbagel\b|\bcream cheese\b/, "Soft bagel piece and cream cheese"],
  [/\brice cake\b/, "Soft age-appropriate rice cake"],
  [/\bpasta\b/, "Cooled soft cooked pasta"],
  [/\brice\b/, "Cooled soft cooked rice"],
  [/\bpolenta\b|\bcornmeal\b/, "Cooled soft cooked polenta or cornmeal"],
  [/\blentil(s)?\b|\bbean(s)?\b/, "Well-cooked soft beans or lentils"],
  [/\bpeas\b/, "Soft fully cooked peas"],
  [/\bcarrot(s)?\b/, "Soft cooked carrots"],
  [/\bzucchini\b/, "Soft cooked zucchini"],
  [/\bbroccoli\b/, "Soft cooked broccoli"],
  [/\bsquash\b/, "Soft cooked squash"],
  [/\bbeet(s)?\b/, "Fully cooked beet mash"],
  [/\btofu\b/, "Soft tofu pieces"],
  [/\begg\b/, "Fully cooked soft egg"],
  [/\bsoup\b/, "Cooled toddler-safe soup"],
  [/\bcocoa\b/, "Small pinch of cocoa powder"],
  [/\bcheese\b|\bfestive spread\b/, "Mild shredded or soft cheese"],
  [/\bsoft fruit\b|\bfruit\b/, "Safely prepared soft fruit"],
  [/\bvegetable(s)?\b|\bveggie(s)?\b/, "Safely prepared soft vegetables"],
  [/\bsnack(?! time)\b/, "Grown-up-prepared, allergy-safe snack"],
  [/\bsun hat\b/, "Sun hat and weather-appropriate clothes"]
];

function inferActivityTime(categoryId, title, description) {
  const text = `${title} ${description}`.toLowerCase();
  if (/\b(collage|mosaic|town|cardboard|puppet|handprint|sponge[- ]print|wrapping paper|paper chain|suncatcher|bakery|playdough|play-dough|mobile|banner)\b/.test(text)) {
    return "20 min";
  }
  if (/\b(hello|goodbye|wave|clap|tick|breeze|air|mirror|breath|toe wiggle|finger-to-thumb|window|sky|cloud|frost|snowfall|sunlight|daylight|bird call|moon lookout|wall push|reach|thank a stuffed|kind word|clock|distance|shadow)\b/.test(text)) {
    return "5 min";
  }
  if (categoryId === "crafts" || categoryId === "imagination" || /\b(paint|draw|trace|fold|stamp|pretend|obstacle|trail|pancake|quesadilla|sandwich)\b/.test(text)) {
    return "15 min";
  }
  return "10 min";
}

function classifyChristmasSubcategory(title, description) {
  const text = `${title} ${description}`.toLowerCase();
  if (/\b(scent|smell|window watch|book look|lights|goodnight|memory chat|thankful|shape noticing|tree color search)\b/.test(text)) return "quiet";
  if (/\b(snack plate|oatmeal|oats|banana|yogurt|pancake|applesauce|toast|soup|pita|festive spread|fruit color cup|fruit gift)\b/.test(text)) return "cook";
  if (/\b(carol|sing|clap-along|rhythm|hum|song)\b/.test(text)) return "music";
  if (/\b(stretch|walk|sway|dance|freeze|parade|march|delivery route|moves|movement)\b/.test(text)) return "move";
  if (/\b(count|match|sort|sequence|compare|letter hunt|number|pattern|order|up and down)\b/.test(text)) return "learn";
  if (/\b(pretend|story|imagine|mail|party|train|welcome center|hotel|post office|sleigh ride|kindness mission|wish)\b/.test(text)) return "imagination";
  return "crafts";
}

function extractActivityMaterials(categoryId, title, description) {
  const text = `${title} ${description}`.toLowerCase();
  const materials = [];
  const addMaterial = item => {
    if (!materials.includes(item)) materials.push(item);
  };
  const hasSpecificPaper = () => materials.some(item => /paper|card|plate|bag|box|tube|bookmark|tag|envelope/i.test(item));
  for (const [pattern, label] of activityMaterialMatchers) {
    if (label === "Large paper" && hasSpecificPaper()) continue;
    if (pattern.test(text)) addMaterial(label);
  }
  if (/\bpuppet\b/.test(text) && !materials.includes("Clean colorful socks") && !materials.includes("Clean paper lunch bag")) {
    addMaterial("Friendly hand or sock puppet");
  }
  if (/\b(draw|drawing|color in|color the|color a|coloring|trace|tracing)\b/.test(text)) {
    if (!hasSpecificPaper()) addMaterial("Large paper");
    if (!materials.some(item => /crayon|marker|paint/i.test(item))) addMaterial("Chunky washable crayons");
  }
  if (/\b(paper chain|garland|wreath)\b/.test(text) && !materials.includes("Washable glue stick")) {
    addMaterial("Washable glue stick or paper tape");
  }
  const effectiveCategory = categoryId === "christmas" ? classifyChristmasSubcategory(title, description) : categoryId;
  if (effectiveCategory === "cook") {
    if (!materials.some(item => /plate|cup|bowl/i.test(item))) addMaterial(/\bplate\b/.test(text) ? "Small plate" : /\bcup\b/.test(text) ? "Small clear cup" : "Small bowl");
    if (!materials.some(item => /spoon|fork/i.test(item)) && /\b(stir|mash|mix|swirl|spoon|scoop)\b/.test(text)) {
      addMaterial(/\bfork\b/.test(text) ? "Child-safe fork" : "Child-size spoon");
    }
  }
  if (materials.length > 0) return materials;
  if (/\b(window|indoors)\b/.test(text)) return ["Closed window view", "Comfortable spot with a grown-up"];
  if (/\b(outdoor|outside|sky|cloud|wind|breeze|rain|bird|squirrel|snail|frog|butterfly|fallen leaf|fallen leaves|flower|puddle|shadow|evergreen|sidewalk)\b/.test(text)) {
    return ["Safe outdoor spot or closed window", "Weather-appropriate clothes"];
  }
  if (/\b(sing|hum|clap|whisper|listen|sound|rhyme|hello|goodbye|story|imagine|pretend|voice|guess|tap|air|breath|wiggle|kind word|memory|smell|scent)\b/.test(text)) {
    return ["Just you and your little one!"];
  }
  if (effectiveCategory === "move") return ["Clear, level, non-slip space"];
  if (effectiveCategory === "quiet") return ["Comfortable, clear spot to sit"];
  return [...activityRecipes[effectiveCategory].materials];
}

function createCategoryActivities(categoryId, ideas) {
  return ideas.map(([id, title, emoji, description, overrides]) => {
    const recipeKey = categoryId === "christmas" ? classifyChristmasSubcategory(title, description) : categoryId;
    const recipe = activityRecipes[recipeKey];
    const materials = overrides?.materials ? [...overrides.materials] : extractActivityMaterials(categoryId, title, description);
    const steps = (overrides?.steps || recipe.steps).map(step => step.replaceAll("{title}", title));
    return {
      id,
      category: categoryId,
      title,
      emoji,
      time: overrides?.time || inferActivityTime(categoryId, title, description),
      age: "Ages 2+",
      description,
      materials,
      steps,
      tip: overrides?.tip || (categoryId === "christmas" && recipeKey === "crafts" ? activityRecipes.christmas.tip : recipe.tip)
    };
  });
}

for (const [categoryId, ideas] of Object.entries(nextActivityIdeas)) {
  activities.push(...createCategoryActivities(categoryId, ideas));
}

const finalActivityIdeas = {
  crafts: [
    ["torn-paper-mosaic-garden", "Torn-Paper Garden Mosaic", "🌼", "Tear big pieces of colored paper and arrange them into a bright garden collage."],
    ["paper-weaving-rainbow", "Rainbow Paper Weaving", "🌈", "Slide wide paper strips over and under a simple paper loom to make a woven rainbow."],
    ["cardboard-tube-binoculars", "Cardboard Tube Lookouts", "🔭", "Decorate two large cardboard tubes and pretend to spot shapes around the room."],
    ["paper-bag-puppet-friend", "Paper Bag Puppet Friend", "🎭", "Draw a friendly face on a paper bag and bring its moving mouth to life."],
    ["watercolor-wax-resist", "Crayon-Resist Watercolor", "🖍️", "Draw bold crayon lines, then brush watery paint over the page to reveal them."],
    ["paper-chain-color-count", "Colorful Paper Chain", "🔗", "Loop wide paper strips into a bright chain while choosing a repeating color pattern."],
    ["cardboard-shape-stamps", "Cardboard Shape Stamps", "🔺", "Press large cardboard shapes into washable paint and stamp a pattern on paper."],
    ["tissue-paper-suncatcher", "Tissue-Paper Window Colors", "☀️", "Arrange large tissue-paper pieces on clear contact paper to make a sunny window picture."],
    ["paper-roll-flower-stamps", "Flower-Petal Print Garden", "🌷", "A grown-up shapes a paper roll into a broad petal stamp for making painted flowers."],
    ["sponge-painted-sky", "Sponge-Painted Sky", "☁️", "Dab soft clouds and colorful skies onto paper with a clean, large sponge."],
    ["cardboard-lacing-picture", "Big-Hole Lacing Picture", "🧵", "Thread a thick ribbon through large holes a grown-up makes around a cardboard picture."],
    ["paper-plate-animal-mask", "Paper Plate Animal Face", "🦁", "Turn a paper plate into a friendly animal face with crayons and large paper shapes."],
    ["texture-collage-board", "Touch-and-Feel Collage", "🧶", "Glue a few large, clean fabric and paper textures onto a board to explore by touch."],
    ["crayon-melt-sun-art", "Warm-Window Crayon Art", "🌞", "Color a bold picture and let sunlight through a closed window brighten its colors."],
    ["cardboard-puzzle-picture", "Make-a-Picture Puzzle", "🧩", "Draw on a large cardboard sheet, then let a grown-up cut it into a few big puzzle pieces."],
    ["paper-tube-stamp-path", "Paper Tube Circle Trail", "⭕", "Dip a paper tube rim in paint to make a playful trail of large circles."],
    ["painted-rock-pets", "Painted Garden Pebbles", "🪨", "Decorate a few large, smooth stones with washable paint to make pretend garden pets."],
    ["large-shape-sticker-scene", "Sticker Shape City", "🏙️", "Build a pretend town from large shape stickers and add roads with chunky crayons."],
    ["paper-fan-flower", "Accordion-Paper Flower", "🌺", "Color and fold wide paper pleats with a grown-up to create a cheerful flower."],
    ["cardboard-frame-collage", "Cardboard Picture Frame", "🖼️", "Decorate a large cardboard frame with drawings and broad, securely glued paper pieces."],
    ["rainy-day-window-drawing", "Rainy Window Picture", "🌧️", "Draw raindrops and clouds on paper while watching weather from indoors."],
    ["painted-paper-butterflies", "Fold-and-Print Butterflies", "🦋", "Dab paint on one side of folded paper, close it, and open a mirrored butterfly design."],
    ["paper-tube-rocket-collage", "Paper Tube Rocket Craft", "🚀", "Color a large cardboard tube and add broad paper fins to build a pretend rocket."],
    ["large-button-free-sewing-card", "Ribbon Thread Picture", "🎀", "Weave a wide ribbon through big, grown-up-made holes in a sturdy picture card."],
    ["chalk-pastel-color-rubbing", "Chunky Crayon Color Rubbing", "🎨", "Lay paper over a large safe texture and rub a chunky crayon to reveal its pattern."],
    ["paper-plate-ocean-scene", "Paper Plate Ocean", "🐟", "Paint a paper plate blue and add large paper fish swimming through the waves."],
    ["cardboard-box-mailbox-art", "Decorate a Pretend Mailbox", "📮", "Turn a small stable box into a pretend mailbox with drawn stamps and signs."],
    ["big-brush-dot-painting", "Big Brush Dot Painting", "🖌️", "Use a broad brush to paint dots, trails, and clusters in a favorite color."],
    ["paper-shape-symmetry-print", "Folded Shape Print", "🔷", "Paint one half of a folded paper shape and press it closed to make a matching print."],
    ["cardboard-tube-rainstick-art", "Decorate a Rainstick Tube", "🌧️", "Color a sealed adult-prepared tube and listen as a grown-up gently turns it."],
    ["paper-plate-clock-face", "Pretend Clock Face", "🕒", "Draw big numbers and a happy face on a paper plate to make a pretend clock."],
    ["watercolor-salt-free-sky", "Watercolor Wash Shapes", "🟦", "Brush broad bands of washable watercolor across paper and watch the colors meet."],
    ["large-leaf-outline-art", "Giant Leaf Outline", "🍃", "Trace around a large fallen leaf with a chunky crayon, then decorate its outline."],
    ["cardboard-tile-pattern-picture", "Cardboard Pattern Picture", "🟨", "Arrange large colored cardboard squares into a simple repeating pattern and glue them down."],
    ["paper-plate-snail", "Spiral Shell Snail", "🐌", "Draw a big spiral shell on a paper plate and add a broad paper snail body."],
    ["painted-paper-bag-garden", "Paper Bag Garden Puppet", "🌱", "Decorate a paper bag as a garden character and make it tell a growing story."],
    ["wide-ribbon-rainbow-collage", "Ribbon Rainbow Collage", "🎗️", "Arrange short wide ribbons into rainbow bands and glue them onto sturdy paper."],
    ["cardboard-tube-telescope", "Pretend Telescope Decor", "🔭", "Decorate a single large cardboard tube as a telescope for imaginary discoveries."],
    ["big-shape-print-path", "Shape-Print Pathway", "🟠", "Stamp large circles, squares, and triangles into a colorful path across paper."],
    ["paper-plate-hungry-caterpillar", "Paper Plate Caterpillar", "🐛", "Color large paper circles and line them up to make a cheerful caterpillar picture."],
    ["chalk-free-water-brush-art", "Water Brush Marks", "💧", "Paint water onto a dark outdoor surface with a large brush and watch it disappear."],
    ["cardboard-door-hanger-art", "Room Door Art Sign", "🚪", "Decorate a wide cardboard sign with a picture to hang on a grown-up-approved door."],
    ["paper-collage-family-house", "Our Family House Collage", "🏠", "Build a pretend home picture from large paper shapes and draw who lives inside."],
    ["folded-paper-fish", "Folded Paper Fish", "🐠", "Fold broad paper pleats into a fish body and add a large drawn eye and tail."],
    ["painted-wooden-spoon-face", "Spoon Character Portrait", "🥄", "Draw a friendly face on paper beside a grown-up-held wooden spoon character."],
    ["paper-plate-moon-phases", "Moon Shape Art", "🌙", "Paint a paper plate dark blue and add large paper moons in different shapes."],
    ["rainbow-tissue-tear-picture", "Tissue Color Landscape", "🏞️", "Layer large torn tissue-paper pieces into hills, sky, and sunshine on sticky paper."],
    ["cardboard-cutout-animal-track", "Animal Track Painting", "🐾", "Print broad animal-foot shapes from a grown-up-prepared cardboard stamp."],
    ["paper-plate-petal-spinner", "Paper Plate Color Spinner", "🌀", "Color wide wedges on a plate and watch a grown-up gently spin it on a flat table."],
    ["large-paper-shape-mobile", "Hanging Shape Picture", "🔺", "Color large paper shapes that a grown-up arranges into a safely hung wall decoration."]
  ],
  move: [
    ["color-corner-walk", "Color-Corner Walk", "🌈", "Walk together to touch or point toward safe objects of a chosen color around the room."],
    ["slow-fast-animal-path", "Slow-and-Fast Animal Walk", "🐢", "Take gentle animal steps across a clear floor, changing from slow turtle to quick bunny pace."],
    ["teddy-delivery-walk", "Teddy Delivery Route", "📦", "Carry a large stuffed friend along a short, clear route and deliver it to a cozy spot."],
    ["sit-and-reach-sky", "Reach for the Sky", "☁️", "Sit or stand and reach comfortably toward imaginary clouds, then bring arms back down."],
    ["follow-the-leader-stretches", "Copy My Gentle Moves", "🤸", "Take turns leading easy arm, shoulder, and ankle movements in a clear space."],
    ["animal-footprint-march", "Animal Footprint March", "🐾", "March with big or tiny steps along a short path while pretending to follow animal tracks."],
    ["towel-parachute-wave", "Towel Breeze Waves", "🌬️", "Hold a large towel with a grown-up and make small, gentle waves together."],
    ["balloon-free-scarf-dance", "Floating Scarf Dance", "🧣", "A grown-up holds a short scarf while children sway and follow its slow movements."],
    ["pillow-push-delivery", "Pillow Push Delivery", "🛏️", "Push one light cushion along the floor to a pretend delivery destination."],
    ["march-and-freeze", "March and Freeze", "🥁", "March gently to a grown-up's claps and pause like a statue when the claps stop."],
    ["tiptoe-and-stomp-trail", "Tiptoe-Stomp Trail", "👣", "Follow a short path by alternating quiet tiptoes and gentle elephant stomps."],
    ["reach-and-touch-shapes", "Reach for Floor Shapes", "🔺", "Place large flat paper shapes on the floor and reach or step to a named shape."],
    ["animal-stretch-story", "Stretch Like a Storybook Animal", "🦒", "Stretch gently like tall giraffes and curl small like hedgehogs while sitting or standing."],
    ["follow-the-soft-leader", "Follow the Soft Leader", "🚶", "Take turns choosing comfortable walking, waving, or clapping movements to copy."],
    ["walking-rainbow-steps", "Rainbow Step Count", "🌈", "Take a few steady steps between colored floor papers while naming each color."],
    ["teddy-blanket-tunnel-crawl", "Teddy's Low Tunnel Journey", "🐻", "Help a stuffed toy travel under a low, stable blanket tunnel while children watch or crawl beside it."],
    ["basket-toy-carry", "Toy Basket Helper", "🧺", "Carry a light basket of large toys a short distance and place each toy in its home."],
    ["big-small-movement-game", "Big and Small Moves", "🐘", "Switch between wide gentle reaches and tiny finger wiggles as a grown-up calls big or small."],
    ["side-step-ribbon-path", "Side-Step Path", "↔️", "Follow a short floor line with slow side steps while holding a grown-up's hand if needed."],
    ["seated-animal-moves", "Seated Animal Moves", "🦀", "Pretend to paddle like a duck or reach like a giraffe while seated comfortably."],
    ["soft-toy-target-place", "Teddy's Cushion Stop", "🎯", "Walk a large stuffed animal to a cushion and gently set it down at each stop."],
    ["clap-and-step-pattern", "Clap-Step Pattern", "👏", "Copy a simple grown-up pattern of one clap and one careful step."],
    ["follow-the-shadow-walk", "Follow Your Shadow", "🌤️", "Outside with a grown-up, walk on a flat safe path and notice your shadow move."],
    ["gentle-knee-lift-march", "Gentle Marching Knees", "🚶", "March in place with small comfortable knee lifts or move arms while seated."],
    ["paper-plate-stepping-stones", "Flat Paper Stepping Spots", "🟣", "Step between large flat paper circles laid close together on a non-slip floor."],
    ["reach-across-color-game", "Reach Across for a Color", "🟡", "Reach across the body toward a large colored card while sitting or standing steadily."],
    ["slow-motion-superheroes", "Slow-Motion Heroes", "🦸", "Pretend to fly, wave, and land in slow motion with both feet safely on the floor."],
    ["teddy-pushcart-walk", "Teddy Stroller Walk", "🧸", "Push a stable toy stroller or large toy along a short, uncluttered indoor route."],
    ["soft-ball-roll-back", "Roll-and-Return Ball", "⚽", "Sit facing each other and roll a large soft ball back and forth along the floor."],
    ["animal-tail-follow", "Follow the Animal Tail", "🦊", "Follow a grown-up-held short fabric tail as it moves slowly around a clear space."],
    ["walk-the-curvy-line", "Curvy Floor Line Walk", "〰️", "Follow a wide line made with paper strips by walking beside it at a comfortable pace."],
    ["high-low-reach-dance", "High-and-Low Reach Dance", "🙌", "Reach up high and down low to gentle music while staying balanced and comfortable."],
    ["gentle-spin-and-stop", "Turn and Find a Color", "🟢", "Make one slow turn with a grown-up nearby, then point to a color in the room."],
    ["heel-toe-family-walk", "Heel-and-Toe Family Walk", "👟", "Walk a few ordinary steps together and notice how feet touch the floor."],
    ["toss-large-scarf-basket", "Scarf Into the Basket", "🧺", "Gently place or toss a large lightweight scarf into a nearby open basket."],
    ["follow-the-clap-route", "Clap-to-the-Spot Walk", "👏", "Walk toward a grown-up's gentle claps, stopping when the claps pause."],
    ["animal-sound-movement-match", "Move to an Animal Sound", "🐸", "Match a quiet grown-up-made animal sound with one easy movement."],
    ["garden-water-can-walk", "Empty Watering Can Walk", "🌱", "Carry a lightweight empty watering can along a flat path and pretend to water plants."],
    ["cushion-around-the-world", "Cushion Around-the-Room Tour", "🛋️", "Walk around one floor cushion in different directions without climbing or jumping."],
    ["marching-name-beats", "March Your Name", "🔤", "Say each child's name in a rhythm and take one steady step for each sound."],
    ["reach-for-floating-bubbles", "Reach-and-Point Bubbles", "🫧", "A grown-up blows a few bubbles and children point or reach from a clear flat spot."],
    ["gentle-animal-movement-parade", "Gentle Animal Movement Parade", "🐘", "Choose one animal movement at a time and take a slow turn leading a family parade."],
    ["sitting-foot-taps", "Seated Toe Taps", "🦶", "Tap toes gently to a steady beat while sitting securely in a sturdy chair."],
    ["toy-town-hello-route", "Toy Town Hello Route", "👋", "Carry a large toy along a short route and stop at pretend houses to say hello."],
    ["wide-and-narrow-walk", "Wide and Narrow Steps", "👣", "Try comfortable wide steps and then feet-together steps on a clear, level path."],
    ["soft-scarf-follow-the-leader", "Follow the Rainbow Scarf", "🌈", "Follow a grown-up's slow scarf movements by walking, waving, or watching."],
    ["teddy-up-and-down-cushion", "Teddy's Floor-Level Cushion", "🧸", "Help a toy step onto and off a firm cushion placed directly on the floor."],
    ["family-mirror-moves", "Family Mirror Moves", "🪞", "Face one another and copy gentle hand waves, reaches, or shoulder rolls."],
    ["walk-to-the-window-and-back", "Window-and-Back Walk", "🪟", "Take a short supervised walk to a closed window and return to your starting spot."],
    ["stop-go-color-cards", "Color Card Stop and Go", "🟥", "Walk slowly when shown green and pause when shown red, using large cards."]
  ],
  learn: [
    ["match-the-shadow-shapes", "Match the Shape Shadows", "🔺", "Match large paper shapes to their outlines drawn on another sheet."],
    ["name-sound-first-letter", "Name-and-Letter Sounds", "🔤", "Choose familiar names and listen together for their first letter sounds."],
    ["sort-toys-by-one-feature", "One-Way Toy Sort", "🧸", "Sort a few large toys by just one feature, such as color or what they do."],
    ["picture-book-predict-next", "What Happens Next?", "📖", "Pause on a familiar picture-book page and guess what a character might do next."],
    ["count-stair-free-steps", "Count Our Walking Steps", "🔢", "Count a few ordinary steps together on a flat, safe route."],
    ["find-the-matching-color", "Find a Color Match", "🎨", "Pick one color card and find a safe object in the room that matches it."],
    ["big-and-small-object-pair", "Big and Small Pairs", "📏", "Compare two familiar objects and point out which one is bigger or smaller."],
    ["sound-match-household", "Match the Familiar Sounds", "👂", "Listen to a grown-up make quiet familiar sounds and choose a matching picture."],
    ["picture-sequence-two-steps", "First and Then Pictures", "➡️", "Put two large picture cards in order to show a simple familiar routine."],
    ["count-the-book-animals", "Count Book Animals", "🐾", "Count the large animals on one picture-book page using fingers or pointing."],
    ["find-circles-in-the-room", "Circle Search", "⭕", "Look together for safe objects with a round shape in the room."],
    ["opposite-words-play", "Opposite Word Pairs", "↕️", "Explore simple opposites such as up and down using gentle movements."],
    ["family-name-letter-trace", "Trace a Big Name Letter", "✍️", "Trace one large letter from a familiar name with a finger or chunky crayon."],
    ["picture-detail-comparison", "Spot the Picture Detail", "👀", "Look at two familiar pictures and find one small detail that appears in both."],
    ["toy-animal-habitat-match", "Where Does It Belong?", "🦆", "Match familiar animal pictures to simple home scenes such as pond or farm."],
    ["sort-socks-by-pair", "Find the Matching Socks", "🧦", "Pair clean large socks by color or pattern and name what matches."],
    ["day-night-picture-sort", "Day or Night?", "🌞", "Sort large familiar picture cards into things seen in daytime or nighttime."],
    ["compare-full-and-empty", "Full and Empty Cups", "🥛", "Compare a grown-up-held empty cup and a cup with a little water without tasting."],
    ["count-finger-taps", "Count Gentle Taps", "☝️", "Count a few gentle taps on a table, then pause and count again."],
    ["find-the-missing-picture", "What's Missing?", "🧠", "Look at three large picture cards, cover one, and guess which familiar picture is hidden."],
    ["weather-picture-match", "Match Today's Weather", "🌦️", "Choose a picture for the weather seen through a closed window."],
    ["shape-build-from-blocks", "Build a Picture Shape", "🧱", "Arrange a few large blocks into a simple square, tower, or pretend house."],
    ["listen-for-name-syllables", "Clap a Name's Beats", "👏", "Say a familiar name slowly and clap its beats together."],
    ["opposite-texture-noticing", "Smooth and Bumpy", "🖐️", "With safe familiar objects, notice which surface feels smooth and which feels bumpy."],
    ["sort-pretend-food-colors", "Colorful Food Sort", "🍎", "Sort large play-food pieces or picture cards by color and name each group."],
    ["number-card-toy-match", "Number and Toy Match", "🔢", "Match a large number card to that many large toys, counting together up to three."],
    ["picture-book-emotion-faces", "Story Feeling Faces", "😊", "Look at a story character and name or copy a simple feeling expression."],
    ["follow-a-two-part-direction", "Two Little Directions", "👉", "Try a playful two-part direction, such as touch a book then wave hello."],
    ["long-and-short-ribbons", "Long and Short Lines", "📏", "Compare two drawn lines or broad ribbons and notice which is longer."],
    ["animal-movement-classify", "How Does It Move?", "🐢", "Sort familiar animal pictures by flying, swimming, or walking."],
    ["count-snack-free-objects", "Count the Color Cards", "🟦", "Place a few large colored cards in a row and count each one together."],
    ["where-is-the-toy", "Toy Position Words", "📍", "Place a large toy on, beside, or under a table and name where it is."],
    ["match-sounds-to-instruments", "Match a Sound Picture", "🎵", "Hear a gentle instrument sound and match it to a large instrument picture."],
    ["compare-heavy-light-safe", "Heavy or Light?", "⚖️", "With two safe, easy-to-hold objects, notice which feels heavier."],
    ["pattern-clap-repeat", "Copy a Clap Pattern", "👏", "Copy a simple clap-pause-clap pattern at a comfortable pace."],
    ["letter-hunt-in-family-book", "Letter Hunt in a Book", "🔍", "Find one familiar large letter on a page of a sturdy picture book."],
    ["match-animal-baby-pictures", "Animal Family Match", "🐣", "Match familiar adult and baby animal pictures and name the pair."],
    ["which-one-does-not-belong", "Find the Different Picture", "🧩", "Look at a small group of familiar picture cards and notice one that is different."],
    ["count-the-window-clouds", "Cloud Counting Watch", "☁️", "From indoors with a grown-up, count a few clouds or point to one in the sky."],
    ["sort-large-blocks-by-shape", "Block Shape Sort", "🟧", "Group large blocks by shape and use each group to build something simple."],
    ["picture-card-story-order", "Put the Story in Order", "📚", "Arrange three simple familiar picture cards from beginning to end."],
    ["compare-warm-cool-colors", "Warm or Cool Colors", "🔵", "Group large color cards into warm-looking and cool-looking colors."],
    ["follow-the-sound-direction", "Which Way Is the Sound?", "👂", "A grown-up makes a quiet sound nearby and invites children to point toward it."],
    ["match-toy-lids-and-containers", "Match Big Containers", "🫙", "Match large safe containers with their correct lids without forcing them."],
    ["count-toy-wheel-turns", "Count the Toy Turns", "🚗", "Turn a large toy wheel slowly a few times and count the turns together."],
    ["describe-a-favorite-object", "Tell Me About It", "💬", "Choose a familiar object and describe its color, shape, and what it is used for."],
    ["sort-picture-cards-indoors-outdoors", "Inside or Outside?", "🏠", "Sort familiar picture cards by whether you usually see them indoors or outdoors."],
    ["trace-shapes-with-finger", "Finger-Trace Big Shapes", "✍️", "Trace large drawn circles and lines with a finger before trying a chunky crayon."],
    ["count-the-family-waves", "Count Hello Waves", "👋", "Wave hello to a few family members or toys and count each friendly wave."],
    ["trace-a-big-number", "Trace a Big Number", "🔢", "Trace one large number with a finger, then try drawing it with a chunky crayon."]
  ],
  cook: [
    ["banana-yogurt-swirl-cups", "Banana Yogurt Swirl", "🍌", "Mash ripe banana and swirl it into plain yogurt for a soft, grown-up-checked snack."],
    ["cucumber-free-veggie-rainbow", "Veggie Rainbow Plate", "🥕", "Arrange safely prepared soft vegetables into a rainbow on a plate."],
    ["oatmeal-face-bowls", "Oatmeal Smile Bowl", "🥣", "Top cooled oatmeal with soft fruit arranged into a simple smile."],
    ["applesauce-cinnamon-stir", "Cinnamon Applesauce Stir", "🍎", "Stir a tiny pinch of cinnamon into a serving of unsweetened applesauce."],
    ["soft-pea-cheese-spoon-bowl", "Pea and Cheese Spoon Bowl", "🟢", "Stir soft, fully cooked peas with a little cheese in a small bowl after cooling."],
    ["berry-yogurt-color-cups", "Berry Yogurt Color Cups", "🫐", "Layer yogurt and safely prepared soft berries in a small clear cup."],
    ["pita-pocket-soft-fill", "Soft Pita Pocket Helper", "🥙", "Help fill a small soft pita with grown-up-prepared, age-safe ingredients."],
    ["sweet-potato-mash-mix", "Sweet Potato Mash", "🍠", "Mash fully cooked, cooled sweet potato with a spoon until soft."],
    ["pear-cottage-cheese-bowl", "Pear and Cottage Cheese Bowl", "🍐", "Arrange safely cut ripe pear beside cottage cheese for a simple snack."],
    ["mini-pancake-face", "Pancake Breakfast Face", "🥞", "Decorate a cooled age-appropriate pancake with soft fruit pieces placed by a grown-up."],
    ["soft-avocado-toast-spread", "Avocado Toast Spreader", "🥑", "Mash ripe avocado and spread a thin layer on soft toast prepared safely."],
    ["pumpkin-yogurt-stir", "Pumpkin Yogurt Swirl", "🎃", "Stir a spoonful of plain pumpkin puree into yogurt and taste if ingredients are safe."],
    ["cooked-pasta-color-sort", "Pasta Shape Sorting Snack", "🍝", "Sort large, soft cooked pasta shapes before a grown-up serves a safe portion."],
    ["soft-peach-oat-cup", "Peachy Oat Cup", "🍑", "Mix soft, safely cut peach into cooled oatmeal and stir together."],
    ["hummus-spread-helper", "Hummus Spreading Practice", "🫘", "Spread a thin layer of smooth hummus on a soft, age-appropriate base."],
    ["warm-milk-free-cocoa-smell", "Cocoa Smell-and-Stir", "🥄", "Stir a little cocoa powder into a grown-up-prepared cool snack mixture and notice its smell."],
    ["soft-egg-mash-toast", "Soft Egg Mash", "🥚", "A grown-up prepares egg fully; help mash and spread a small portion safely."],
    ["melon-yogurt-spoon-cup", "Melon Yogurt Spoon Cup", "🍈", "Top yogurt with melon cut into safe pieces by a grown-up."],
    ["mini-cheese-quesadilla-helper", "Cheese Quesadilla Helper", "🫓", "Help sprinkle cheese on a tortilla before a grown-up heats and safely cuts it."],
    ["blueberry-oat-mash", "Blueberry Oat Mash", "🫐", "Stir safely prepared, squished blueberries into soft cooled oatmeal."],
    ["soft-tofu-veggie-bowl", "Tofu and Veggie Bowl", "🥗", "Arrange soft tofu and fully cooked vegetables cut to safe sizes by an adult."],
    ["pear-cinnamon-oatmeal", "Pear-Cinnamon Oats", "🍐", "Stir soft pear and a little cinnamon into cooled oatmeal."],
    ["soft-rice-squash-bowl", "Rice and Squash Bowl", "🍚", "Stir soft cooked rice with fully cooked squash cut to a safe texture by a grown-up."],
    ["banana-oat-mash-cups", "Banana Oat Mash Cups", "🧁", "Mash ripe banana into cooked oats and spoon the soft mixture into small cups."],
    ["soft-bean-mash-spread", "Bean Mash Spreader", "🫘", "Mash well-cooked beans until smooth and spread a thin layer on a safe base."],
    ["yogurt-herb-dip-stir", "Gentle Yogurt Dip", "🥣", "Stir a little mild herb into plain yogurt and pair with safely prepared vegetables."],
    ["cooked-carrot-mash-bowl", "Carrot Mash Bowl", "🥕", "Mash fully cooked cooled carrots with a fork until soft and easy to eat."],
    ["strawberry-free-fruit-skewers", "Soft Fruit Pattern Plate", "🍇", "Arrange safely cut soft fruit into a pattern without using skewers."],
    ["mini-rice-cake-spread", "Rice Cake Spreader", "🍘", "Spread a thin layer of a familiar safe topping on an age-appropriate soft rice cake."],
    ["cottage-cheese-herb-stir", "Cottage Cheese Garden Bowl", "🌿", "Stir a tiny amount of mild chopped herb into cottage cheese."],
    ["soft-polenta-cheese-stir", "Polenta Cheese Stir", "🧀", "Stir a little cheese into warm, cooled-to-safe-temperature soft polenta."],
    ["apple-oat-yogurt-bowl", "Apple Oat Yogurt Bowl", "🍏", "Mix unsweetened applesauce into yogurt and sprinkle on softened oats."],
    ["mini-bagel-cream-cheese", "Bagel Spread Helper", "🥯", "Spread a thin layer of cream cheese on a soft bagel piece prepared by an adult."],
    ["cooked-pea-mash-taste", "Pea Mash Taste Test", "🟢", "Mash fully cooked peas until smooth and explore their color before tasting."],
    ["soft-cornmeal-stir", "Cornmeal Spoon Stir", "🥄", "Help stir cooled, soft cooked cornmeal with a sturdy spoon."],
    ["mango-yogurt-marble", "Mango Yogurt Marble", "🥭", "Swirl smooth mango puree into yogurt and watch the colors mix."],
    ["mini-tofu-sandwich-shapes", "Tofu Sandwich Shapes", "🍞", "Layer soft tofu on bread and let a grown-up cut it into safe, easy-to-hold shapes."],
    ["soft-broccoli-cheese-mash", "Broccoli Cheese Mash", "🥦", "Mash fully cooked soft broccoli with a little cheese after an adult checks temperature."],
    ["pumpkin-oat-spoon-mix", "Pumpkin Oat Stir", "🎃", "Mix smooth pumpkin puree into softened oats and stir until evenly combined."],
    ["fruit-compote-yogurt-spoon", "Warm Fruit Swirl", "🍑", "A grown-up softens fruit, cools it fully, and lets children swirl it into yogurt."],
    ["soft-lentil-mash-bowl", "Lentil Mash Bowl", "🥣", "Mash well-cooked lentils until soft and mix with a familiar mild puree."],
    ["cheese-free-avocado-pita", "Avocado Pita Spread", "🥑", "Spread mashed avocado inside a small soft pita with adult-prepared ingredients."],
    ["soft-cooked-zucchini-taste", "Zucchini Tasting Plate", "🥒", "Arrange cooled, fully cooked soft zucchini pieces for a supervised taste and color chat."],
    ["cinnamon-banana-oat-stir", "Banana Cinnamon Oats", "🍌", "Stir mashed banana and a small pinch of cinnamon into cooled soft oats."],
    ["mini-pasta-sauce-stir", "Pasta Sauce Stirrer", "🍝", "Stir a little familiar sauce into soft cooked pasta after an adult checks it is cool."],
    ["soft-mashed-beet-color-bowl", "Pink Beet Mash", "🩷", "Explore the color of fully cooked beet mash and stir a little into a soft grain."],
    ["ricotta-peach-spread", "Ricotta and Peach Spread", "🍑", "Spread ricotta thinly on a soft base and top with safely prepared peach."],
    ["soft-polenta-herb-bowl", "Soft Polenta Herb Bowl", "🥣", "Stir a little mild herb into soft cooked polenta after a grown-up cools it safely."],
    ["pumpkin-pancake-mix-stir", "Pumpkin Pancake Stir", "🥞", "Help stir a grown-up-measured pancake batter with pumpkin puree before adult cooking."],
    ["soft-lentil-tomato-bowl", "Lentil and Tomato Bowl", "🍅", "Stir soft, fully cooked lentils with a little smooth tomato sauce after an adult cools it."]
  ],
  games: [
    ["picture-card-hide-and-find", "Picture Card Hide-and-Find", "🔎", "Hide one large familiar picture card in plain sight and take turns finding it."],
    ["teddy-color-basket", "Teddy's Color Basket", "🧺", "Place large toys into a basket that matches the color a grown-up names."],
    ["mirror-the-toy-pose", "Copy the Toy's Pose", "🪞", "Pose a large stuffed animal sitting or lying down and take turns copying its position."],
    ["quiet-animal-guess", "Guess That Animal Sound", "🐮", "A grown-up makes a quiet animal sound and children guess which familiar animal it is."],
    ["sock-pairing-race-free", "Find the Sock Pair", "🧦", "Match a few clean large socks by color without racing or rushing."],
    ["which-toy-moved", "Which Toy Moved?", "🧸", "Look at three large toys, close eyes, and guess which one the grown-up moved."],
    ["tape-free-floor-shape-hop", "Step to the Shape", "🔵", "Place large flat shapes on the floor and take turns stepping or pointing to one named."],
    ["story-character-guess", "Who Is in the Story?", "📖", "Describe a familiar book character and let children find its picture on the page."],
    ["teddy-does-what", "Teddy Says", "🐻", "Give a stuffed toy simple gentle actions and copy them together."],
    ["sort-and-find-toy", "Find the Odd Toy", "🧩", "Choose three familiar toys and find the one that is different in size, color, or kind."],
    ["rolling-soft-ball-name", "Roll to a Name", "⚽", "Roll a large soft ball gently to a family member whose name is called."],
    ["picture-card-memory-two", "Two-Card Memory Match", "🃏", "Turn over two matching large picture cards and celebrate each pair found."],
    ["pretend-store-shopper", "Pretend Store Basket", "🛒", "Take turns choosing large play foods for a pretend shopping basket."],
    ["quiet-color-i-spy", "Color I Spy", "👀", "Give a simple color clue and look together for a safe matching object."],
    ["teddy-bowling-roll", "Roll-to-the-Pins", "🎳", "Set up a few large empty cartons and roll a soft ball from nearby to gently tip them."],
    ["copy-the-clap", "Copy My Claps", "👏", "Take turns clapping a short easy pattern for the other person to copy."],
    ["big-small-toy-guess", "Big Toy, Little Toy", "📏", "Pick two familiar toys and guess which is bigger before comparing them."],
    ["animal-home-picture-game", "Find the Animal Home", "🏡", "Match large animal pictures to familiar home scenes in a picture book."],
    ["which-hand-holds-the-toy", "Which Hand Has Teddy?", "✋", "Hide a large stuffed toy behind a grown-up's hands and guess where it is."],
    ["basketball-soft-scarf-toss", "Scarf Basket Toss", "🧣", "Gently place a large scarf into a nearby laundry basket from a seated spot."],
    ["family-photo-who-is-it", "Who Is in the Photo?", "📷", "Look at a grown-up-held familiar family picture and name someone you recognize."],
    ["follow-the-leader-wave", "Wave-and-Copy Game", "👋", "Take turns leading a wave, nod, or gentle arm movement for others to copy."],
    ["toy-car-garage-match", "Park the Toy Cars", "🚗", "Park large toy cars in matching drawn color spaces on a sheet of paper."],
    ["picture-book-find-it", "Book Page Find-It", "🔍", "Take turns finding a named familiar object on one picture-book page."],
    ["teddy-picnic-choice", "Teddy's Picnic Choices", "🧸", "Offer two large pretend foods and let teddy choose which one to pack."],
    ["soft-ball-color-roll", "Roll to the Color", "🟡", "Roll a soft ball toward one of a few large color cards placed close by."],
    ["match-the-lid-game", "Container Lid Match", "🥣", "Match a few large safe containers with their correct lids without forcing them."],
    ["gentle-animal-parade-game", "Animal Parade Guess", "🐘", "Move gently like an animal while others guess which familiar animal you chose."],
    ["teddy-bedtime-order-game", "Teddy's Bedtime Order", "🌙", "Put a toy through a simple pretend bedtime routine in the order you choose."],
    ["find-two-things-that-match", "Find Two That Match", "🔗", "Look around for two safe objects that share a color, shape, or purpose."],
    ["large-block-tower-take-turns", "Take-Turns Tower", "🧱", "Take turns adding one large block to a low, stable tower, then rebuild it."],
    ["animal-picture-silhouette", "Match the Animal Shape", "🐢", "Match large animal pictures to simple drawn silhouettes."],
    ["guess-the-hidden-sound", "What Made That Sound?", "🔔", "A grown-up makes a soft familiar sound out of view and children guess its source."],
    ["pretend-mail-delivery-game", "Toy Mail Delivery", "✉️", "Deliver large pretend paper notes to stuffed animals around one clear room."],
    ["same-color-toy-search", "Find a Toy Color", "🔴", "Choose a color and find one large toy of that color together."],
    ["picture-card-weather-match", "Match the Weather Picture", "🖼️", "Choose a weather card that matches what you see through a closed window."],
    ["count-the-toy-parade", "Count the Toy Parade", "🚂", "Line up a few large toys and count them as they pass a pretend parade spot."],
    ["teddy-chooses-a-book", "Teddy Picks a Book", "📚", "Offer two sturdy books and let a stuffed friend choose the next story."],
    ["soft-ring-place-game", "Place the Big Rings", "⭕", "Place large age-appropriate rings onto a stable floor peg with an adult nearby."],
    ["guess-the-object-touch", "Feel and Guess", "🖐️", "Feel one familiar large object in a bag held by a grown-up and guess what it is."],
    ["toy-animal-sleeping-game", "Wake the Sleeping Animals", "🦁", "Pretend large toy animals are asleep and gently greet each one awake."],
    ["family-name-ball-roll", "Roll and Say Hello", "⚽", "Roll a soft ball to a family member and say their name together."],
    ["find-the-book-color", "Find That Book Color", "📕", "Find a book with a named cover color while keeping shelves and stacks stable."],
    ["teddy-picnic-place-setting", "Set Teddy's Place", "🍽️", "Set one pretend place with large toy dishes for a stuffed animal picnic."],
    ["match-the-animal-call", "Animal Call Match", "🐸", "Match a quiet animal call to one of a few large animal picture cards."],
    ["paper-plate-stop-go", "Show Me Stop and Go", "🟢", "Respond to large green and red cards by walking slowly or pausing."],
    ["toy-sort-mystery-bag", "Mystery Toy Sort", "🎒", "Pull familiar large toys from a bag and group them by one simple feature."],
    ["picture-puzzle-take-turns", "Puzzle Piece Turn-Taking", "🧩", "Take turns adding one large age-appropriate puzzle piece to its place."],
    ["what-belongs-at-the-table", "What Goes at the Table?", "🍴", "Choose familiar large play objects and decide which belong at a pretend meal."],
    ["toy-picture-clue-guess", "Guess the Picture Clue", "🖼️", "Give a simple clue about a familiar large picture card and let your child find it."]
  ],
  music: [
    ["kitchen-spoon-free-drum", "Hand-Clap Echo Song", "👏", "Make a gentle rhythm with claps and let children echo it back."],
    ["rainstick-listening-song", "Rainstick Listening Pause", "🌧️", "A grown-up slowly turns a sealed age-appropriate rainstick while children listen."],
    ["name-beat-sing-along", "Sing a Name Beat", "🎤", "Sing each family member's name to a simple steady rhythm."],
    ["slow-fast-music-moves", "Slow and Quick Song Moves", "🎶", "Move gently to music and change pace when the grown-up sings slow or quick."],
    ["animal-sound-band", "Animal Sound Band", "🐸", "Take turns making quiet animal sounds that become a friendly pretend band."],
    ["humming-high-low", "High and Low Humming", "🎵", "Hum comfortable high and low notes together without straining voices."],
    ["knee-tap-rhythm-copy", "Copy the Knee-Tap Beat", "🪘", "Tap knees softly in a simple pattern and take turns leading the beat."],
    ["favorite-song-freeze-pose", "Favorite Song Freeze Pose", "🧊", "Pause a familiar song and hold a comfortable still pose until it starts again."],
    ["paper-fan-breeze-dance", "Paper Fan Breeze Dance", "🌬️", "Wave a sturdy paper fan slowly while swaying to soft music."],
    ["quiet-loud-soft-song", "Soft and Strong Singing", "🎼", "Sing one familiar tune softly, then a little stronger at a comfortable volume."],
    ["clap-the-syllables-song", "Clap the Song Words", "👏", "Clap the beats in familiar song words at an easy unhurried pace."],
    ["follow-the-gentle-beat", "Follow the Gentle Beat", "🥁", "Listen to slow taps from a grown-up and sway or tap along."],
    ["musical-toy-parade", "Stuffed Animal Music Parade", "🎺", "Carry a large stuffed friend in a gentle parade while humming a tune."],
    ["sing-a-weather-song", "Make a Weather Song", "☀️", "Make up a short song about the weather seen through a closed window."],
    ["echo-a-familiar-tune", "Tune Echo Game", "🎹", "A grown-up hums a tiny familiar tune and children hum it back."],
    ["quiet-bell-listening", "Listen for a Gentle Bell", "🔔", "A grown-up rings a soft bell once and everyone notices how the sound fades."],
    ["dance-like-a-cloud", "Cloud-Slow Dance", "☁️", "Float arms gently like clouds moving across the sky to a calm tune."],
    ["family-name-rhythm-chain", "Family Rhythm Chain", "👨‍👧", "Each person adds one gentle clap or tap to a growing family rhythm."],
    ["march-to-a-soft-song", "March to a Soft Song", "🚶", "March carefully in place to a familiar song at a comfortable volume."],
    ["sing-the-color-scale", "Color Note Sing-Along", "🎨", "Sing a different comfortable note for each color card shown."],
    ["scarf-sway-lullaby", "Scarf Sway Lullaby", "🧣", "Sway a short scarf slowly while humming a quiet familiar tune."],
    ["animal-movement-song-lead", "Lead an Animal Song", "🦆", "Choose an animal and add a gentle movement to a familiar animal song."],
    ["music-start-stop-waves", "Start-and-Stop Waves", "🌊", "Wave hands gently while music plays and rest them when it pauses."],
    ["tap-the-table-pattern", "Tabletop Rhythm Copy", "🪵", "Tap a sturdy table softly in an easy pattern for others to echo."],
    ["quiet-song-story", "Sing a Story Scene", "📖", "Add a short gentle tune to one favorite scene from a picture book."],
    ["listen-for-the-ending-note", "Wait for the Last Note", "🎶", "Listen to a grown-up sing a short tune and notice when the final note ends."],
    ["hand-motion-rhyme-time", "Hand-Motion Rhyme", "👐", "Add comfortable hand motions to a simple familiar rhyme."],
    ["pretend-orchestra-conductor", "Little Song Conductor", "🎼", "Take turns leading a quiet family hum with slow hand motions."],
    ["high-low-animal-song", "High and Low Animal Song", "🐦", "Sing animal sounds at comfortable high or low pitches without pushing voices."],
    ["count-to-four-music", "Four-Beat Music", "4️⃣", "Clap four gentle beats together, pause, and begin another short turn."],
    ["soft-shaker-rhythm", "Shake a Sealed Sound Jar", "🫙", "A grown-up safely prepares and holds a sealed shaker for a soft rhythm game."],
    ["mirror-the-dance-move", "Mirror My Dance Move", "🪞", "Copy one slow dance movement at a time, then swap the leader."],
    ["sing-a-good-morning-song", "Good Morning Family Song", "🌞", "Make up a cheerful greeting song for everyone in the family."],
    ["crescendo-whisper-song", "Quiet-to-Quiet Song", "🤫", "Sing a familiar tune gently, growing only a little louder before softening again."],
    ["follow-the-music-direction", "Music Direction Game", "⬆️", "Move hands up, down, or side to side as a grown-up sings each direction."],
    ["story-sound-effects-band", "Story Sound Effects", "📚", "Add gentle humming, claps, or animal sounds to a grown-up's short story."],
    ["resting-listen-for-rhythm", "Listen for the Beat", "💓", "Sit comfortably and listen for the steady beat in a calm familiar song."],
    ["two-note-answer-song", "Two-Note Answer Song", "🎹", "A grown-up sings two comfortable notes and children answer with their own two."],
    ["walk-and-hum-parade", "Hum-and-Walk Parade", "🎵", "Walk a short clear route together while humming a familiar tune."],
    ["favorite-song-hand-shapes", "Song Shape Hands", "✋", "Make large hand shapes in time with a familiar song."],
    ["soft-drum-heartbeat", "Soft Heartbeat Taps", "🥁", "Tap a cushion gently with open hands to make a slow steady beat."],
    ["dance-through-seasons", "Seasonal Movement Song", "🍂", "Move gently like spring rain, summer sunshine, falling leaves, or snow."],
    ["sing-the-last-word", "Finish the Song Word", "🎤", "Pause before a familiar song's last word and let children fill it in if they want."],
    ["music-mood-face-match", "Music Mood Faces", "😊", "Listen to a short gentle tune and choose a face that matches its feeling."],
    ["sway-with-family-names", "Sway and Say Hello", "👋", "Sway gently while singing a hello to each family member."],
    ["quiet-finger-tap-melody", "Finger-Tap Melody", "☝️", "Tap fingers softly on a cushion to follow a simple humming melody."],
    ["copy-the-singing-animal", "Copy the Singing Animal", "🐦", "Hum a simple animal song and take turns choosing the next animal sound."],
    ["goodbye-song-with-wave", "Wave-Along Goodbye Song", "👋", "Sing a short goodbye tune and wave slowly to each toy or family member."],
    ["music-and-rest-alternation", "Move and Rest Music", "🌙", "Alternate a few gentle movements with quiet listening during a familiar song."],
    ["sing-a-family-routine-song", "Sing a Routine Song", "🎵", "Make up a short gentle tune about a familiar routine such as putting toys away."]
  ],
  imagination: [
    ["pretend-cloud-post-office", "Cloud Post Office", "☁️", "Imagine clouds delivering kind pretend letters between stuffed animal friends."],
    ["undersea-library-adventure", "Undersea Story Library", "🐠", "Pretend to browse an underwater library where friendly fish recommend picture books."],
    ["tiny-toy-train-station", "Toy Train Station", "🚉", "Set up a pretend station and imagine where a stuffed passenger wants to travel."],
    ["moonlight-bakery-pretend", "Moonlight Pretend Bakery", "🌙", "Open a pretend bakery for moon visitors and invent a name for each imaginary treat."],
    ["friendly-dragon-garden", "Dragon's Gentle Garden", "🐉", "Imagine a friendly dragon carefully helping flowers grow in a make-believe garden."],
    ["stuffed-animal-weather-report", "Teddy's Weather Report", "🌦️", "Have a stuffed friend describe imaginary weather for a pretend town."],
    ["pretend-antique-treasure-map", "Living Room Treasure Map", "🗺️", "Draw a simple map to a pretend treasure hidden in a grown-up-approved room."],
    ["make-believe-ice-cream-planet", "Ice Cream Planet Visit", "🍦", "Travel in imagination to a planet where everyone chooses a favorite pretend flavor."],
    ["toy-boat-lighthouse-rescue", "Lighthouse Helper Story", "🗼", "Imagine guiding toy boats safely to shore with a friendly pretend lighthouse."],
    ["stuffed-animal-hair-salon", "Teddy's Pretend Hair Salon", "💇", "Offer a stuffed animal a pretend hairstyle using hands only, with no small tools."],
    ["dinosaur-museum-tour-guide", "Dinosaur Museum Guide", "🦕", "Lead a pretend museum tour and invent a kind story about each toy dinosaur."],
    ["pretend-bus-route-neighborhood", "Make-Believe Bus Ride", "🚌", "Arrange chairs safely as a pretend bus and choose friendly neighborhood stops."],
    ["tiny-forest-cafe", "Forest Friends Café", "🌳", "Serve imaginary snacks to woodland toys and ask each guest what they enjoy."],
    ["rainbow-bridge-fairy-mail", "Rainbow Bridge Mail Carrier", "🌈", "Imagine carrying large pretend letters across a rainbow bridge to fairy friends."],
    ["deep-sea-submarine-captain", "Submarine Captain Story", "🚢", "Pretend to explore a friendly ocean from a safe, imaginary submarine."],
    ["toy-hospital-kindness-checkup", "Stuffed Friend Checkup", "🩺", "Help a toy feel better with a kind pretend checkup using only gentle words."],
    ["cloud-castle-room-designer", "Cloud Castle Designer", "🏰", "Describe and draw a cozy room in an imaginary castle floating above the clouds."],
    ["pretend-moon-rock-collector", "Moon Rock Explorer", "🌕", "Imagine collecting colorful moon rocks and bringing them home in a pretend pouch."],
    ["animal-rescue-kindness-center", "Animal Helper Station", "🐶", "Create a pretend welcome center for toy animals that need a safe place to rest."],
    ["under-the-table-cave-story", "Cozy Cave Adventure", "🪨", "Imagine a gentle cave adventure while sitting beside a grown-up in a clear room."],
    ["toy-restaurant-menu-drawing", "Stuffed Friends Restaurant", "🍽️", "Draw a pretend menu and invite toys to order their favorite imaginary dishes."],
    ["pretend-space-gardener", "Space Garden Keeper", "🪐", "Imagine planting colorful flowers on a friendly planet with pretend stardust."],
    ["kindness-superhero-helper", "Kindness Hero Mission", "🦸", "Invent a gentle superhero whose special power is helping friends feel welcome."],
    ["pretend-puppet-weather-station", "Puppet Weather Station", "🎭", "Let a puppet describe a pretend forecast and choose clothes for its day."],
    ["toy-airport-welcome-desk", "Toy Airport Welcome Desk", "✈️", "Welcome toy travelers to an imaginary airport and ask where they came from."],
    ["make-believe-underwater-tea-party", "Underwater Tea Party", "🫖", "Host a pretend tea party for friendly sea creatures using empty toy dishes."],
    ["friendly-robot-helper-story", "Robot Helper's Day", "🤖", "Imagine a friendly robot helping tidy toys and greeting neighbors."],
    ["pretend-train-to-the-mountains", "Train Ride to the Mountains", "🚂", "Imagine a train journey and point out pretend mountains along the way."],
    ["stuffed-animal-talent-show-host", "Teddy Talent Show Host", "🎤", "Introduce a friendly pretend talent show where each toy can share a favorite thing."],
    ["rainy-day-puddle-jump-story", "Imaginary Puddle Walk", "☔", "Imagine carefully walking around make-believe puddles while staying indoors and dry."],
    ["pretend-fairy-door-greeting", "Fairy Door Welcome", "🧚", "Draw a pretend fairy door and imagine who might come by for a friendly hello."],
    ["toy-farmers-market-stand", "Stuffed Animal Market", "🥕", "Arrange play foods at a pretend market and let toys choose what to bring home."],
    ["friendly-sea-monster-story", "The Gentle Sea Monster", "🐙", "Invent a story about a shy sea monster who wants to make a new friend."],
    ["pretend-library-librarian", "Little Library Helper", "📚", "Pretend to recommend favorite books to stuffed animal visitors."],
    ["toy-camping-story-under-stars", "Pretend Camp Under Stars", "⛺", "Imagine a cozy pretend camping trip and name the stars from a safe indoor spot."],
    ["make-believe-polar-expedition", "Friendly Polar Explorer", "🐧", "Imagine meeting penguins on a warm, friendly polar expedition."],
    ["toy-mailbox-wish-delivery", "Mailbox of Kind Wishes", "💌", "Draw simple pretend wishes and deliver them to toy friends around the room."],
    ["pretend-jungle-ranger", "Jungle Animal Ranger", "🦒", "Imagine helping friendly jungle animals find their way to a shady resting place."],
    ["toy-hotel-night-manager", "Stuffed Friend Sleepover Hotel", "🏨", "Welcome stuffed guests to a pretend hotel and show each one a resting spot."],
    ["imaginary-butterfly-airline", "Butterfly Sky Tour", "🦋", "Imagine taking a gentle sky tour with a butterfly guide who points out colors."],
    ["pretend-fossil-discovery-story", "Dinosaur Fossil Finder", "🦴", "Imagine discovering a pretend fossil and telling a friendly story about its owner."],
    ["toy-garden-party-invitation", "Garden Party Invitations", "💐", "Draw pretend invitations and invite toys to a make-believe flower party."],
    ["friendly-giant-tea-helper", "A Gentle Giant Visits", "🧌", "Imagine a kind giant visiting and learning how to be careful with tiny things."],
    ["pretend-lighthouse-keeper-night", "Lighthouse Night Helper", "🌊", "Imagine helping a lighthouse keeper send a gentle light across a calm sea."],
    ["toy-space-delivery-route", "Space Package Delivery", "📦", "Deliver pretend packages to friendly planets and make up a greeting for each one."],
    ["make-believe-pet-parade-judge", "Pet Parade Announcer", "🐕", "Announce a pretend parade of stuffed pets and describe something special about each."],
    ["pretend-forest-treehouse-host", "Treehouse Welcome Party", "🌲", "Imagine welcoming forest friends to a pretend treehouse with a safe floor-level setup."],
    ["toy-mountain-rescue-helper", "Mountain Kindness Rescue", "🏔️", "Invent a gentle rescue story where toy friends help one another reach a cozy cabin."],
    ["pretend-snowflake-dance-party", "Snowflake Party Indoors", "❄️", "Imagine dancing snowflakes and choose a gentle twirl or hand wave for each."],
    ["friendly-monster-bedtime-visit", "Friendly Monster Goodnight", "👾", "Make up a reassuring story about a little monster getting ready for a peaceful night."]
  ],
  nature: [
    ["listen-for-two-bird-calls", "Listen for Bird Calls", "🐦", "From a safe outdoor spot or closed window, pause and listen for birds."],
    ["window-cloud-shape-watch", "Cloud Shape Watch", "☁️", "Watch clouds from indoors or a safe ground-level outdoor place and imagine their shapes."],
    ["find-three-leaf-colors", "Three Leaf Colors", "🍃", "Notice three colors among fallen leaves without picking or tasting plants."],
    ["wind-on-the-cheeks-notice", "Notice a Gentle Breeze", "🌬️", "With a grown-up, notice whether a mild breeze moves hair, clothing, or leaves."],
    ["watch-the-sunlight-move", "Sunlight Patch Watch", "☀️", "From a comfortable indoor spot, notice how sunlight falls on a wall or floor."],
    ["spot-a-safe-garden-bug", "Look for Garden Visitors", "🐞", "Observe insects from a comfortable distance without touching or disturbing them."],
    ["count-the-tree-branches-view", "Count Branches from Afar", "🌳", "Look at a tree from a safe distance and count a few large visible branches."],
    ["listen-to-rain-under-shelter", "Rain Listening Moment", "🌧️", "Listen to rain from indoors or under a grown-up-approved sheltered spot."],
    ["notice-shadows-outside", "Outdoor Shadow Shapes", "🌤️", "Notice your grown-up's and your own shadows on a flat, safe path."],
    ["find-a-round-natural-shape", "Round Shapes Outdoors", "⭕", "Look for round shapes in nature without picking up unknown objects."],
    ["watch-leaves-blow-ground", "Watch Leaves Travel", "🍂", "Observe fallen leaves moving in a gentle breeze from a safe distance."],
    ["compare-tree-bark-colors", "Tree Color Noticing", "🪵", "Look closely at tree colors from the path without touching or peeling bark."],
    ["follow-a-sidewalk-crack-line", "Follow a Sidewalk Line", "〰️", "Walk beside a safe, level sidewalk line while holding a grown-up's hand."],
    ["notice-the-air-temperature", "Warm or Cool Air?", "🌡️", "Notice whether the air feels warm or cool and dress comfortably with a grown-up."],
    ["spot-a-distant-cloud", "Find the Fluffiest Cloud", "🌥️", "Choose a cloud to watch from a safe ground-level place, never looking at the sun."],
    ["watch-water-from-far-side", "Watch Water from a Safe Spot", "💧", "From well back with a grown-up, observe moving water without approaching its edge."],
    ["find-a-safe-flower-color", "Flower Colors from the Path", "🌷", "Notice flower colors while staying on the path and leaving plants untouched."],
    ["listen-to-wind-in-trees", "Listen in the Trees", "🌲", "Pause with a grown-up and listen for leaves rustling in the trees."],
    ["find-animal-tracks-on-picture", "Look for Animal Tracks", "🐾", "Look for tracks in a book or from a safe path without approaching wildlife."],
    ["watch-a-squirrel-from-distance", "Distant Squirrel Watch", "🐿️", "If one appears, watch a squirrel from far away without feeding or following it."],
    ["notice-morning-evening-sky", "Morning or Evening Sky", "🌅", "Look at the sky from a safe place and describe its colors with a grown-up."],
    ["compare-smooth-rough-rocks-view", "Rock Shapes from the Path", "🪨", "Notice large rock shapes from a safe path without picking up or tasting them."],
    ["find-a-nature-color-match", "Nature Color Match", "🎨", "Match a color card to something visible outdoors without touching plants."],
    ["listen-for-a-distant-plane", "Sky Sounds", "✈️", "Listen for a distant plane or bird while remaining with a grown-up."],
    ["watch-frost-through-window", "Look at Frost from Indoors", "❄️", "Observe frost through a closed window and describe the patterns you notice."],
    ["follow-a-safe-garden-path", "Garden Path Explorer", "🌱", "Walk a familiar level path together and notice what grows nearby."],
    ["notice-a-plant-growing-up", "Which Way Does It Grow?", "🌿", "Look at a plant from a safe distance and notice which way its leaves point."],
    ["spot-a-butterfly-with-space", "Butterfly from Afar", "🦋", "Watch a butterfly only if one is nearby, giving it space and never chasing it."],
    ["observe-a-puddle-reflection", "Puddle Reflection Watch", "🪞", "Look at a small puddle from a dry, stable place with a grown-up holding hands."],
    ["count-safe-visible-evergreens", "Count Green Trees", "🌲", "Count trees visible from a safe path without leaving the grown-up's side."],
    ["notice-the-moon-from-window", "Moon Lookout", "🌙", "Look for the moon through a closed window or from a safe grown-up-held spot."],
    ["watch-garden-plants-in-wind", "Plants Swaying in the Breeze", "🌾", "Notice how plants move in a mild breeze without touching or picking them."],
    ["find-a-safe-nature-sound", "Choose a Nature Sound", "👂", "Listen outdoors and choose one gentle sound to describe together."],
    ["cloud-cover-sunlight-change", "Sun Behind a Cloud", "⛅", "From indoors, notice how the light changes when clouds pass in front of the sun."],
    ["spot-colors-on-a-bird", "Bird Color Lookout", "🦜", "Notice bird colors from far away without approaching nests or feeding birds."],
    ["sheltered-after-rain-sky-colors", "After-Rain Sky Colors", "🌦️", "From indoors or shelter, notice how the sky colors look after rain without looking at the sun."],
    ["notice-different-leaf-sizes", "Big and Small Leaves", "🍁", "Compare leaf sizes while they remain on the tree or safely on the ground."],
    ["watch-a-cloud-shadow", "Cloud Shadow Watch", "☁️", "From a safe spot, notice how a cloud shadow changes the ground's brightness."],
    ["listen-to-gentle-outdoor-water", "Outdoor Water Sounds", "🌊", "Listen to distant water from a safe, well-back location with an adult."],
    ["spot-a-safe-nest-picture", "Find a Nest in a Book", "🪺", "Look at a picture of a bird nest and talk about how birds build homes."],
    ["notice-the-seasonal-ground", "Seasonal Ground Colors", "🍂", "Notice changing ground colors from a path without touching unknown plants or mushrooms."],
    ["watch-a-snail-from-distance", "Snail Observation", "🐌", "If a snail is visible, watch from a distance and leave it and its habitat undisturbed."],
    ["find-a-safe-shadow-to-rest", "Find a Shady Spot", "🌳", "With a grown-up, choose a comfortable shady resting place away from hazards."],
    ["listen-for-frogs-at-a-distance", "Frog Sound Listening", "🐸", "Listen to frog sounds from a safe distance and never approach pond edges."],
    ["watch-snow-from-window", "Snowfall Window Watch", "🌨️", "Watch falling snow through a closed window and name its slow or fast movement."],
    ["notice-the-cloudy-sky-color", "Sky Color Noticing", "🌌", "Describe the sky's colors together from a sheltered, safe spot."],
    ["find-a-safe-fallen-twig-shape", "Twig Shapes from the Ground", "🪵", "Notice the shape of fallen branches without picking them up or putting them near faces."],
    ["watch-daylight-through-seasons", "Daylight Watch", "🌞", "Compare the light at two familiar times by looking from indoors."],
    ["look-for-animal-homes-in-book", "Nature Homes Picture Hunt", "🦫", "Find nests, burrows, or dens in a picture book and talk about animal homes."],
    ["choose-a-nature-view-and-draw", "Draw a Window Nature View", "🖍️", "Look outside from a closed window and draw one safe thing you notice."]
  ],
  quiet: [
    ["quiet-finger-paint-air", "Air-Drawing Shapes", "✍️", "Draw a slow circle or line in the air with one finger while sitting comfortably."],
    ["listen-to-a-familiar-story-voice", "Familiar Story Listening", "📖", "Listen together as a grown-up reads a favorite short passage in a calm voice."],
    ["soft-toy-color-naming", "Stuffed Friend Color Look", "🧸", "Sit with one familiar stuffed animal and quietly notice its colors."],
    ["quiet-count-the-breathing-room", "Quiet Room Noticing", "👀", "Notice three familiar things in the room while sitting comfortably together."],
    ["slow-paper-page-turning", "Slow Book Page Turns", "📚", "Turn the pages of a sturdy picture book slowly and pause at favorite pictures."],
    ["quiet-look-at-a-family-drawing", "Family Drawing Look", "🖼️", "Sit together and quietly notice colors and shapes in a family drawing."],
    ["soft-hands-open-close", "Slow Open-and-Close Hands", "👐", "Open and close hands gently while sitting in a comfortable place."],
    ["quiet-listen-to-clock-tick", "Listen for a Gentle Tick", "⏰", "If a quiet clock is nearby, listen together without touching it."],
    ["cozy-bookmark-picture", "Choose a Book Picture", "📖", "Choose one favorite book illustration and quietly point out a small detail."],
    ["quiet-soft-color-match", "Calm Color Pair", "🟦", "Choose two large color cards and sit together noticing how they look."],
    ["resting-toy-bed-making", "Make Teddy a Resting Spot", "🧸", "Set a stuffed animal on a clear floor spot and tuck a small cloth below it."],
    ["gentle-story-ending-choice", "Choose the Story Ending", "🌙", "For a familiar gentle story, imagine a peaceful ending together."],
    ["quiet-window-light-watch", "Watch the Window Light", "🪟", "Rest together and notice a patch of daylight through a closed window."],
    ["soft-song-humming-turns", "Take Turns Humming", "🎵", "Hum a familiar tune softly and pause to let your child join or listen."],
    ["quiet-picture-find-a-circle", "Find a Circle in a Book", "⭕", "Look for one large circle in a favorite picture book while sitting comfortably."],
    ["comfortable-seated-toe-wiggles", "Seated Toe Wiggles", "🦶", "Wiggle toes gently while sitting securely, then let feet rest."],
    ["quiet-soft-fabric-notice", "Notice a Soft Fabric", "🧣", "With a grown-up holding it, notice the color and feel of a short soft fabric."],
    ["slow-look-at-a-plant-picture", "Quiet Plant Picture", "🌿", "Look at a plant illustration and notice one leaf shape or color."],
    ["quiet-family-name-whisper", "Soft Family Hello", "👋", "Say or whisper a gentle hello to each family member or stuffed friend."],
    ["resting-cloud-picture", "Cloud Picture Pause", "☁️", "Look at a cloud picture or through a closed window and relax together."],
    ["quiet-large-shape-tracing", "Trace a Big Shape", "🔵", "Trace a large paper shape slowly with a finger while seated."],
    ["soft-picture-card-story", "One Picture, One Story", "🖼️", "Choose one familiar picture card and tell a short quiet story about it."],
    ["calm-listen-for-faraway-sound", "Listen for a Distant Sound", "👂", "Pause together and notice one gentle sound from another room or outside."],
    ["quiet-stuffed-animal-greeting", "Good Morning, Teddy", "🐻", "Greet a stuffed animal softly and let your child choose its quiet reply."],
    ["slow-draw-a-wavy-line", "Slow Wavy Crayon Line", "〰️", "Draw one slow wavy line with a chunky crayon on a large sheet of paper."],
    ["quiet-book-cover-noticing", "Look at a Book Cover", "📘", "Notice the colors and main picture on a familiar book cover."],
    ["resting-hands-on-cushion", "Hands on a Cushion", "☁️", "Rest hands on a firm cushion and sit comfortably for a short pause."],
    ["quiet-match-two-pictures", "Match Two Calm Pictures", "🧩", "Match two large familiar picture cards while seated together."],
    ["soft-count-the-window-drops", "Count Rain on the Window", "🌧️", "When it rains, count a few visible drops from indoors without opening the window."],
    ["quiet-gentle-face-mirror", "Gentle Mirror Faces", "🪞", "Make a relaxed smile or sleepy face in a mirror and let your child copy if they like."],
    ["still-life-look-at-a-fruit", "Look Closely at a Fruit", "🍐", "Notice a whole piece of fruit's color and shape before a grown-up prepares it safely."],
    ["quiet-finger-to-thumb-touch", "Finger-to-Thumb Touches", "👌", "Touch each fingertip gently to the thumb while resting comfortably."],
    ["slow-scarf-folding-together", "Fold a Small Soft Cloth", "🧣", "With supervision, fold a short soft cloth together and notice its colors."],
    ["quiet-goodnight-to-the-room", "Goodnight, Cozy Room", "🌙", "Say a gentle goodnight to a few familiar room objects with a grown-up."],
    ["restful-watch-a-picture-mobile", "Watch a Wall Picture", "🖼️", "Sit comfortably and quietly look at one familiar wall picture."],
    ["quiet-count-book-pages", "Count a Few Book Pages", "🔢", "Count a few pages as you slowly turn a sturdy book together."],
    ["soft-song-with-one-hand-wave", "Wave to a Soft Song", "👋", "Listen to a gentle tune and wave one hand slowly if it feels comfortable."],
    ["quiet-see-the-color-change", "Notice Light and Color", "🌈", "Look at a colorful picture and notice how it looks in the room's light."],
    ["calm-watch-a-snow-globe-adult", "Watch a Grown-Up's Snow Globe", "❄️", "A grown-up handles a securely sealed snow globe while children watch it settle."],
    ["quiet-sit-and-look-at-toys", "Choose One Toy to Notice", "🧸", "Sit with a few familiar toys and quietly choose one to look at together."],
    ["slow-picture-book-pointing", "Point to a Favorite Picture", "👉", "Let your child point to one favorite picture in a sturdy book."],
    ["quiet-repeat-a-kind-word", "Say a Kind Word", "💛", "Choose a gentle word like kind or cozy and say it softly together."],
    ["restful-listen-to-soft-rain", "Listen to Rain Sounds", "🌧️", "Listen to real rain from indoors or a quiet rain sound at a low grown-up-controlled volume."],
    ["quiet-draw-a-cozy-room", "Draw a Cozy Room", "🖍️", "Draw a favorite quiet place with a chunky crayon, adding any calm details you like."],
    ["soft-breath-noticing-feather-free", "Notice Calm Indoor Air", "🌬️", "Sit comfortably and notice that the room feels still, without directing air at faces."],
    ["quiet-talk-about-a-favorite-place", "Remember a Cozy Place", "🏡", "Talk softly about a favorite safe place, real or imagined."],
    ["still-listen-to-a-soft-chime", "Listen to a Soft Chime", "🎐", "A grown-up makes one quiet chime sound and you listen as it fades away."],
    ["quiet-picture-book-goodbye", "Close the Story Together", "📕", "Finish a familiar book by choosing a favorite page and closing it gently together."],
    ["rest-and-notice-hand-warmth", "Notice Warm Hands", "🤲", "Rest hands together and notice how they feel, without asking for special breathing."],
    ["quiet-stuffed-animal-thank-you", "Thank a Stuffed Friend", "🧸", "Share one kind thank-you with a stuffed friend before putting it away."]
  ]
};

finalActivityIdeas.christmas = [
  ["christmas-paper-chain", "Christmas Paper Chain", "🔗", "Loop wide red, green, and colorful paper strips into a festive chain with a grown-up."],
  ["christmas-tree-shape-collage", "Christmas Tree Shape Collage", "🎄", "Arrange large paper triangles and circles into a bright holiday tree picture."],
  ["christmas-card-for-family", "A Christmas Card for Family", "💌", "Draw a cheerful holiday picture for someone your family cares about."],
  ["paper-plate-snowman", "Paper Plate Snow Friend", "⛄", "Decorate large paper circles to make a smiling snow friend."],
  ["christmas-window-picture", "Christmas Window Picture", "🪟", "Draw festive shapes on paper to display near a window."],
  ["paper-star-garland", "Paper Star Garland", "⭐", "Color large paper stars while a grown-up helps arrange them for display."],
  ["holiday-wrapping-paper-stamps", "Holiday Wrapping Paper Prints", "🎁", "Stamp broad shapes onto paper to make your own festive wrapping paper."],
  ["christmas-sock-puppet", "Christmas Sock Puppet", "🧦", "Turn a clean sock into a friendly holiday character using large decorations."],
  ["holiday-color-mixing", "Holiday Color Mixing", "🎨", "Explore what happens when washable red, green, and white paint meet on paper."],
  ["paper-bag-reindeer", "Paper Bag Reindeer Friend", "🦌", "Draw a reindeer face on a paper bag and give it a friendly name."],
  ["christmas-tree-fingerprint-art", "Christmas Tree Dot Art", "🌲", "Make a tree picture using big crayon dots or grown-up-supervised washable paint."],
  ["holiday-shape-suncatcher", "Holiday Shape Suncatcher", "☀️", "Arrange large tissue-paper shapes on clear contact paper for a window decoration."],
  ["paper-snowflake-coloring", "Colorful Paper Snowflakes", "❄️", "Color large snowflake shapes that a grown-up has prepared ahead of time."],
  ["christmas-bookmark-craft", "Christmas Book Bookmark", "📚", "Decorate a wide paper bookmark with festive colors and large drawings."],
  ["holiday-gift-tag-art", "Holiday Gift Tag Art", "🏷️", "Draw pictures on large gift tags while a grown-up handles any cutting."],
  ["christmas-lights-drawing", "Draw a String of Lights", "💡", "Draw a curvy line and add big colorful circles as pretend holiday lights."],
  ["reindeer-antler-handprint", "Reindeer Antler Picture", "🦌", "Trace a grown-up-guided hand shape on paper and turn it into reindeer antlers."],
  ["paper-cup-free-bell-collage", "Holiday Bell Picture", "🔔", "Make a bell picture from large paper shapes and chunky crayons."],
  ["christmas-tree-texture-collage", "Textured Tree Picture", "🌟", "Add large paper and fabric textures to a tree drawing with washable glue."],
  ["holiday-family-portrait", "Festive Family Portrait", "👨‍👩‍👧", "Draw your family celebrating together and choose a favorite color for each person."],
  ["christmas-story-stone-painting", "Paint a Story Picture", "🖌️", "Paint a holiday picture on paper while a grown-up keeps small stones safely out of reach."],
  ["paper-tube-candy-cane-art", "Candy Cane Paper Craft", "🍬", "Color a large candy-cane outline with broad red and white stripes."],
  ["holiday-paper-fan-tree", "Folded Paper Tree", "🎄", "Color and fold wide paper pleats with a grown-up to form a festive tree."],
  ["christmas-sponge-stamp-cards", "Holiday Sponge-Print Cards", "🧽", "Use a large sponge shape to print simple holiday pictures on cards."],
  ["paper-wreath-color-collage", "Paper Wreath Collage", "💚", "Glue large green paper shapes in a circle to make a cheerful wreath picture."],
  ["christmas-picture-puzzle", "Christmas Picture Puzzle", "🧩", "Draw a holiday picture and ask a grown-up to turn it into a few large puzzle pieces."],
  ["holiday-tree-branch-drawing", "Draw a Decorated Tree", "🖍️", "Draw a Christmas tree and add large drawn ornaments in favorite colors."],
  ["paper-gingerbread-house", "Paper Gingerbread House", "🏠", "Draw and decorate a pretend gingerbread house without using small candies."],
  ["christmas-paper-chain-pattern", "Holiday Chain Color Pattern", "🔴", "Build a paper chain that repeats a simple red, green, and another-color pattern."],
  ["holiday-card-sticker-scene", "Holiday Sticker Scene", "⭐", "Arrange large child-safe stickers into a winter or Christmas scene."],
  ["christmas-tree-counting", "Count the Tree Decorations", "🔢", "Count large drawn circles on a paper Christmas tree together."],
  ["match-holiday-color-cards", "Match Christmas Colors", "🟥", "Match large red, green, gold, and other color cards to safe objects nearby."],
  ["holiday-picture-book-search", "Christmas Book Picture Hunt", "📖", "Find familiar holiday pictures together in a sturdy storybook."],
  ["count-the-paper-snowflakes", "Count the Snowflakes", "❄️", "Count a few large paper snowflakes while pointing to each one."],
  ["christmas-shape-sort", "Sort the Holiday Shapes", "🔺", "Sort large paper trees, stars, circles, and gift shapes into groups."],
  ["reindeer-number-match", "Reindeer Number Match", "🦌", "Match a large number card to that many drawn reindeer noses."],
  ["holiday-first-letter-hunt", "Holiday Letter Hunt", "🔤", "Find a familiar letter in a Christmas card or picture book."],
  ["christmas-story-sequence", "Put the Holiday Story in Order", "📚", "Arrange three simple holiday picture cards from beginning to end."],
  ["big-small-gift-compare", "Big Gift, Little Gift", "🎁", "Compare two empty wrapped boxes with a grown-up and decide which is bigger."],
  ["holiday-sound-listening", "Listen for Holiday Sounds", "👂", "Listen for gentle seasonal sounds and describe what you hear."],
  ["christmas-tree-counting-walk", "Count Trees on a Walk", "🌲", "With a grown-up, count Christmas trees or evergreen shapes seen from a safe path."],
  ["holiday-cookie-shape-talk", "Cookie Shape Match", "🍪", "Match large paper cookie shapes by shape and color before snack time."],
  ["christmas-greeting-name-practice", "Practice a Holiday Greeting", "👋", "Say or sign a friendly holiday hello to a family member or stuffed friend."],
  ["holiday-light-pattern-match", "Holiday Light Patterns", "💡", "Copy a simple color pattern using large paper circles instead of real lights."],
  ["santa-sleigh-counting", "Count the Sleigh Gifts", "🛷", "Count large drawn presents in a pretend sleigh picture."],
  ["christmas-tree-shape-build", "Build a Tree from Shapes", "🔺", "Arrange large triangles and rectangles to build a Christmas tree picture."],
  ["holiday-animal-home-match", "Match Holiday Animals to Homes", "🐧", "Match familiar winter animal pictures to places where they might live."],
  ["christmas-name-card-tracing", "Trace a Name on a Card", "✍️", "Trace a large first letter or name on a holiday card with a chunky crayon."],
  ["holiday-up-down-directions", "Holiday Up and Down", "⬆️", "Place a large paper star above or below a tree picture and name its position."],
  ["count-the-family-holiday-waves", "Count Holiday Waves", "👋", "Wave hello to family members or toys and count each friendly wave."],
  ["decorate-a-soft-snack-plate", "Decorate a Snack Plate", "🍽️", "Arrange a grown-up-prepared, allergy-safe snack into a simple festive picture."],
  ["stir-cool-holiday-oatmeal", "Stir Cozy Holiday Oats", "🥣", "Stir a little cinnamon into cooled oatmeal after a grown-up checks ingredients."],
  ["banana-snowman-snack-plate", "Banana Snow Friend Plate", "🍌", "Arrange safely prepared banana pieces into a snow-friend picture on a plate."],
  ["christmas-yogurt-color-swirl", "Holiday Yogurt Swirl", "🥄", "Swirl smooth fruit puree into yogurt and notice the festive colors."],
  ["soft-gingerbread-play-dough", "Pretend Gingerbread Bakery", "🧁", "Shape age-appropriate playdough into pretend holiday treats; do not eat it."],
  ["decorate-a-cooled-pancake-tree", "Pancake Tree Snack", "🥞", "Decorate a cooled age-appropriate pancake with soft fruit prepared by a grown-up."],
  ["holiday-fruit-color-cup", "Holiday Fruit Color Cup", "🍓", "Layer safely prepared soft fruit in a cup with a grown-up's help."],
  ["stir-cinnamon-applesauce", "Applesauce Spice Swirl", "🍎", "Stir a tiny pinch of cinnamon into a familiar serving of applesauce."],
  ["soft-cheese-star-toast", "Star Toast Snack", "⭐", "A grown-up prepares soft toast in a safe shape and helps spread a familiar topping."],
  ["christmas-soup-spoon-helper", "Cozy Soup Spoon Helper", "🥣", "Help stir soup after a grown-up has cooked it and cooled it to a safe temperature."],
  ["holiday-pita-tree-snack", "Pita Tree Snack", "🌲", "Arrange soft, safely prepared toppings on a pita to make a tree-shaped snack."],
  ["christmas-cookie-scent-noticing", "Holiday Baking Smells", "👃", "From a safe distance, notice the smell while a grown-up prepares holiday baking."],
  ["soft-fruit-gift-box-snack", "Fruit Gift Box Plate", "🎁", "Arrange safely cut soft fruit into a pretend present shape on a plate."],
  ["holiday-color-soft-cheese-spread", "Festive Spread Helper", "🥄", "Spread a thin layer of a familiar safe topping on an age-appropriate soft base."],
  ["christmas-carol-clap-along", "Christmas Carol Clap-Along", "👏", "Clap gently to a familiar holiday tune at a comfortable volume."],
  ["reindeer-antler-stretch", "Reindeer Reach and Stretch", "🦌", "Reach gently like reindeer antlers while standing or sitting comfortably."],
  ["sleigh-delivery-walk", "Sleigh Delivery Walk", "🛷", "Carry a large stuffed animal along a short, clear route for pretend delivery."],
  ["snowflake-sway-dance", "Snowflake Sway Dance", "❄️", "Sway gently like falling snow to a calm seasonal song."],
  ["freeze-like-a-snowman", "Freeze Like a Snow Friend", "⛄", "Dance gently and pause in a comfortable still pose when the music stops."],
  ["holiday-scarf-parade", "Holiday Scarf Parade", "🧣", "Follow a grown-up-held short scarf in a slow, safe family parade."],
  ["teddy-gift-delivery-route", "Teddy's Present Delivery", "📦", "Walk a toy along a clear path and deliver large pretend presents to other toys."],
  ["bells-free-rhythm-tapping", "Quiet Holiday Rhythm Taps", "🥁", "Tap a soft cushion gently to make a calm festive beat."],
  ["reindeer-copy-my-moves", "Copy the Reindeer", "🦌", "Take turns choosing gentle reindeer movements for the other person to copy."],
  ["holiday-color-card-march", "March to a Holiday Color", "🎨", "Walk carefully in place when a grown-up shows a chosen festive color card."],
  ["family-christmas-name-song", "Sing a Family Holiday Hello", "🎶", "Make up a short gentle holiday greeting song using family members' names."],
  ["christmas-tree-teddy-story", "Teddy Visits the Christmas Tree", "🧸", "Invent a gentle story about a stuffed friend admiring a tree from a safe distance."],
  ["santa-helper-pretend-mail", "Pretend North Pole Mail", "✉️", "Draw a pretend letter and deliver it to a toy mailbox with a grown-up."],
  ["holiday-stuffed-animal-party", "Stuffed Friends' Holiday Party", "🎉", "Invite favorite toys to a pretend party and let each choose a friendly greeting."],
  ["christmas-train-to-grandmas", "Make-Believe Holiday Train", "🚂", "Pretend to ride a train to visit a loved one and name the stops along the way."],
  ["reindeer-kindness-helper", "Reindeer Kindness Mission", "💛", "Imagine helping a reindeer friend deliver a kind message to someone."],
  ["winter-animal-welcome-center", "Winter Animal Welcome Center", "🐧", "Set up a pretend cozy place where toy animals can rest from snowy weather."],
  ["holiday-bakery-pretend-menu", "Pretend Holiday Bakery Menu", "🍪", "Draw a menu of imaginary treats for a friendly pretend bakery."],
  ["christmas-star-wish-story", "A Star's Kind Wish", "🌟", "Make up a gentle story about a star helping someone feel welcome."],
  ["toy-sleigh-ride-story", "Stuffed Friend Sleigh Ride", "🛷", "Take toys on an imaginary sleigh ride while staying safely on the floor."],
  ["holiday-hotel-for-toys", "Holiday Toy Hotel", "🏨", "Welcome stuffed guests to a pretend holiday hotel with cozy floor-level resting spots."],
  ["gingerbread-house-story-drawing", "Draw a Gingerbread House", "🏠", "Draw a pretend gingerbread house and imagine who might live there."],
  ["north-pole-animal-post-office", "North Pole Animal Post Office", "📮", "Pretend to sort large paper letters for friendly toy animals."],
  ["christmas-tree-light-imagination", "Imagine the Tree Lights", "✨", "Imagine what colors a tree might glow without touching real lights or cords."],
  ["holiday-present-for-a-toy", "Choose a Toy's Pretend Gift", "🎁", "Draw a pretend present for a stuffed friend and tell why it suits them."],
  ["friendly-snowman-neighbor-story", "The Snow Friend Next Door", "☃️", "Invent a kind story about a snow friend meeting a new neighbor."],
  ["christmas-wish-picture", "Draw a Kind Holiday Wish", "💌", "Draw a kind wish for someone you care about; sharing it is optional."],
  ["quiet-holiday-book-look", "Quiet Holiday Book Look", "📖", "Choose one favorite picture in a holiday book and enjoy a calm moment together."],
  ["soft-christmas-song-listening", "Listen to a Gentle Carol", "🎵", "Listen to a short familiar holiday song at a comfortable grown-up-controlled volume."],
  ["watch-safe-holiday-lights", "Look at Holiday Lights", "💡", "Admire decorations from a safe distance with a grown-up; do not touch cords or bulbs."],
  ["cozy-snowy-window-watch", "Snowy Window Watch", "🪟", "Watch winter weather through a closed window while sitting comfortably with a grown-up."],
  ["quiet-count-tree-colors", "Quiet Tree Color Search", "🎄", "Look at a safely placed tree and count colors in large decorations from a grown-up's lap or nearby seat."],
  ["holiday-thankful-picture", "Draw Someone You're Thankful For", "💛", "Draw a person or pet you appreciate and share your picture if you want."],
  ["soft-toy-goodnight-carol", "Teddy's Goodnight Carol", "🌙", "Hum a gentle holiday tune and say goodnight to a stuffed friend."],
  ["quiet-holiday-shape-noticing", "Find a Holiday Shape", "⭐", "Notice one large star, circle, or tree shape in a holiday picture."],
  ["family-holiday-memory-chat", "Share a Cozy Holiday Memory", "🗣️", "Talk about a favorite family tradition or imagine a new cozy one together."],
];

for (const [categoryId, ideas] of Object.entries(finalActivityIdeas)) {
  activities.push(...createCategoryActivities(categoryId, ideas));
}

const emojiGroups = [
  { id: "faces", name: "Faces", emoji: "😀 😃 😄 😁 😆 😅 😂 🙂 🙃 😉 😊 😇 🥰 😍 🤩 😘 😋 😛 😜 🤪 😎 🤓 🧐 🤗 🤭 🤫 🤔 🫡 🤐 🤨 😐 😑 😶 😏 😒 🙄 😬 😮‍💨 😌 😔 😪 🤤 😴 😷 🤒 🤕 🤢 🤮 🥵 🥶 🥳 🥺 😭 😢 😤 😠 😡 🤯 😳 🫣 🫢 🤭 🤠 🥸 👻 💩 👽 🤖 🎃" },
  { id: "people", name: "People", emoji: "👶 🧒 👧 👦 👩 👨 🧑 👵 👴 🧓 👩‍👧 👨‍👧 👩‍👦 👨‍👦 👩‍👩‍👧 👨‍👩‍👧 👩‍👩‍👦 👨‍👨‍👧 👋 🤚 🖐️ ✋ 🖖 👌 🤏 ✌️ 🤞 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 👐 🤲 🙏 💪 🦾 🫶 👀 👁️ 👄 👅 🧠 🦷 🦴 👂 👃" },
  { id: "animals", name: "Animals", emoji: "🐵 🐒 🦍 🦧 🐶 🐕 🦮 🐕‍🦺 🐩 🐺 🦊 🦝 🐱 🐈 🐈‍⬛ 🦁 🐯 🐅 🐆 🐴 🫎 🫏 🐎 🦄 🦓 🦌 🦬 🐮 🐂 🐃 🐄 🐷 🐖 🐗 🐽 🐏 🐑 🐐 🐪 🐫 🦙 🦒 🐘 🦣 🦏 🦛 🐭 🐁 🐀 🐹 🐰 🐇 🐿️ 🦫 🦔 🦇 🐻 🐻‍❄️ 🐨 🐼 🦥 🦦 🦨 🦘 🦡 🐾 🦃 🐔 🐓 🐣 🐤 🐥 🐦 🐧 🕊️ 🦅 🦆 🦢 🦉 🦩 🦚 🦜 🪽 🐸 🐊 🐢 🦎 🐍 🐲 🐉 🦕 🦖 🐳 🐋 🐬 🦭 🐟 🐠 🐡 🦈 🐙 🐚 🪸 🦀 🦞 🦐 🦑 🪼 🐌 🦋 🐛 🐜 🐝 🪲 🐞 🦗 🪳 🕷️ 🕸️ 🦂 🦟 🪰 🪱" },
  { id: "nature", name: "Nature", emoji: "🌵 🎄 🌲 🌳 🌴 🪵 🌱 🌿 ☘️ 🍀 🎍 🪴 🎋 🍃 🍂 🍁 🪺 🪹 🍄 🪷 🌾 💐 🌷 🌹 🥀 🪻 🌺 🌸 🌼 🌻 🌞 🌝 🌛 🌜 🌚 🌕 🌖 🌗 🌘 🌑 🌒 🌓 🌔 🌙 🌎 🌍 🌏 🪐 💫 ⭐ 🌟 ✨ ⚡ ☄️ 💥 🔥 🌈 ☀️ 🌤️ ⛅ 🌥️ ☁️ 🌦️ 🌧️ ⛈️ 🌩️ 🌨️ ❄️ ☃️ ⛄ 🌬️ 💨 🌪️ 🌫️ 🌊 💧 💦 ☔ ☂️ 🌂 🌡️ 🌀" },
  { id: "food", name: "Food", emoji: "🍏 🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🫒 🥑 🍆 🥔 🥕 🌽 🌶️ 🫑 🥒 🥬 🥦 🧄 🧅 🍄 🥜 🌰 🫘 🍞 🥐 🥖 🫓 🥨 🥯 🥞 🧇 🧀 🍖 🍗 🥩 🥓 🍔 🍟 🍕 🌭 🥪 🌮 🌯 🫔 🥙 🧆 🥚 🍳 🥘 🍲 🫕 🥣 🥗 🍿 🧈 🧂 🥫 🍱 🍘 🍙 🍚 🍛 🍜 🍝 🍠 🍢 🍣 🍤 🍥 🥮 🍡 🥟 🥠 🥡 🦪 🍦 🍧 🍨 🍩 🍪 🎂 🍰 🧁 🥧 🍫 🍬 🍭 🍮 🍯 🍼 🥛 ☕ 🫖 🍵 🧃 🥤 🧋 🧉 🍶 🍺 🍻 🥂 🍷 🥃 🧊" },
  { id: "activities", name: "Activities", emoji: "⚽ 🏀 🏈 ⚾ 🥎 🎾 🏐 🏉 🥏 🎱 🪀 🏓 🏸 🏒 🏑 🥍 🏏 🪃 🥅 ⛳ 🪁 🏹 🎣 🤿 🥊 🥋 🎽 🛹 🛼 🛷 ⛸️ 🥌 🎿 ⛷️ 🏂 🪂 🏋️ 🤸 🤼 🤽 🤾 🧘 🛀 🛌 🏃 🚶 🕺 💃 🕴️ 👯 🧖 🎪 🎨 🖌️ 🖍️ 🧵 🪡 🧶 🪢 🎭 🩰 🎤 🎧 🎼 🎹 🥁 🪘 🪇 🎷 🎺 🪗 🎸 🪕 🎻 🪈 🎲 ♟️ 🎯 🎳 🎮 🕹️ 🎰 🧩 🧸 🪅 🪩 🎟️ 🎫 🎉 🎊 🎈 🎀 🪄 🎁 🏆 🥇 🥈 🥉 🏅 🏵️ 🎖️" },
  { id: "travel", name: "Travel", emoji: "🚗 🚕 🚙 🚌 🚎 🏎️ 🚓 🚑 🚒 🚐 🛻 🚚 🚛 🚜 🛵 🏍️ 🛺 🚲 🛴 🛹 🛼 🚏 🛣️ 🛤️ ⛽ 🛞 🚨 🚥 🚦 🚧 ⚓ 🛟 ⛵ 🛶 🚤 🛳️ ⛴️ 🚢 ✈️ 🛩️ 🛫 🛬 🪂 💺 🚁 🚟 🚠 🚡 🛰️ 🚀 🛸 🏠 🏡 🏘️ 🏚️ 🏢 🏬 🏫 🏥 🏦 🏛️ 🏟️ 🏰 🏯 🗼 🗽 ⛪ 🕌 🛕 🕍 ⛩️ 🕋 🌋 🗻 🏕️ 🏖️ 🏜️ 🏝️ 🏞️ 🌅 🌄 🌠 🎇 🎆 🌇 🌆 🏙️ 🌃 🌉 🌌" },
  { id: "objects", name: "Objects", emoji: "⌚ 📱 📲 💻 ⌨️ 🖥️ 🖨️ 🖱️ 🖲️ 🕹️ 💽 💾 💿 📀 📼 📷 📸 📹 🎥 📽️ 🎞️ 📞 ☎️ 📟 📠 📺 📻 🎙️ 🎚️ 🎛️ 🧭 ⏱️ ⏲️ ⏰ 🕰️ ⌛ ⏳ 📡 🔋 🪫 🔌 💡 🔦 🕯️ 🪔 🧯 🛢️ 💸 💵 💴 💶 💷 🪙 💰 💳 💎 ⚖️ 🪜 🧰 🪛 🔧 🔨 ⚒️ 🛠️ ⛏️ 🪚 🔩 ⚙️ 🪝 🧲 🪜 🧪 🧫 🧬 🔬 🔭 📡 💊 🩹 🩺 🩻 🩼 🚪 🪞 🪟 🛏️ 🛋️ 🪑 🚽 🪠 🚿 🛁 🪤 🪒 🧴 🧷 🧹 🧺 🧻 🪣 🧼 🫧 🪥 🧽 🧯 🛒 🚬 🪦 🪧" },
  { id: "symbols", name: "Symbols", emoji: "❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 🩷 🩵 🩶 💔 ❤️‍🔥 ❤️‍🩹 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 ☮️ ✝️ ☪️ 🕉️ ☸️ ✡️ 🔯 🕎 ☯️ ☦️ 🛐 ⛎ ♈ ♉ ♊ ♋ ♌ ♍ ♎ ♏ ♐ ♑ ♒ ♓ 🆔 ⚛️ 🪯 ☢️ ☣️ 📴 📳 🈶 🉐 🈹 🈚 🈲 🅰️ 🅱️ 🆎 🅾️ 🆑 🆘 ❌ ⭕ 🛑 ⛔ 📛 🚫 💯 💢 ♨️ 🚷 🚯 🚳 🚱 🔞 📵 🚭 ❗ ❕ ❓ ❔ ‼️ ⁉️ 🔅 🔆 🔱 ⚜️ 🔰 ♻️ ✅ ☑️ ✔️ ❎ 🌐 💠 🔘 🔴 🟠 🟡 🟢 🔵 🟣 ⚫ ⚪ 🟤 🔺 🔻 🔸 🔹 🔶 🔷 🔳 🔲 ⭐ 🌟 ✨ 🎵 🎶 🔔 🔕" },
  { id: "in-app", name: "In this app", emoji: [...new Set([...categories.map(category => category.emoji), ...activities.map(activity => activity.emoji)])].join(" ") }
];

let selectedAvatar = "🌟";
let selectedEmoji = "🌟";
let selectedEmojiGroup = "all";
let emojiSearchQuery = "";

function getAvailableEmojis() {
  return [...new Set(emojiGroups.flatMap(group => group.emoji.split(" ")))];
}

function updateAvatarDisplay() {
  document.getElementById("home-avatar").textContent = selectedAvatar;
  document.getElementById("current-avatar").textContent = selectedAvatar;
}

function saveAvatar(emoji) {
  selectedAvatar = emoji;
  selectEmoji(emoji);
  updateAvatarDisplay();
  try {
    localStorage.setItem("littleDayMakersAvatar", emoji);
    document.getElementById("settings-status").textContent = "Avatar saved on this device.";
  } catch (error) {
    document.getElementById("settings-status").textContent = "Avatar changed for now, but couldn't be saved on this device.";
    console.error("Could not save the selected avatar.", error);
  }
}

function renderEmojiFilters() {
  const groups = [{ id: "all", name: "All" }, ...emojiGroups.map(group => ({ id: group.id, name: group.name }))];
  document.getElementById("emoji-filters").innerHTML = groups.map(group =>
    `<button class="emoji-filter ${selectedEmojiGroup === group.id ? "active" : ""}" type="button" data-emoji-group="${group.id}" aria-pressed="${selectedEmojiGroup === group.id}">${group.name}</button>`
  ).join("");
}

function renderEmojiGrid() {
  const query = emojiSearchQuery.trim().toLocaleLowerCase();
  const groups = emojiGroups.map(group => ({ ...group, emojis: group.emoji.split(" ") }));
  let matches = groups
    .filter(group => selectedEmojiGroup === "all" || group.id === selectedEmojiGroup)
    .flatMap(group => group.emojis.map(emoji => ({ emoji, group: group.name })));
  matches = [...new Map(matches.map(item => [item.emoji, item])).values()];
  if (query) {
    matches = matches.filter(({ emoji, group }) => {
      const activityNames = activities.filter(activity => activity.emoji === emoji).map(activity => activity.title);
      const categoryNames = categories.filter(category => category.emoji === emoji).map(category => category.name);
      return `${emoji} ${group} ${activityNames.join(" ")} ${categoryNames.join(" ")}`.toLocaleLowerCase().includes(query);
    });
  }
  document.getElementById("emoji-count").textContent = `${matches.length} ${matches.length === 1 ? "emoji" : "emojis"}`;
  document.getElementById("emoji-grid").innerHTML = matches.map(({ emoji, group }) =>
    `<button class="emoji-option ${selectedEmoji === emoji ? "selected" : ""}" type="button" data-emoji="${emoji}" aria-label="Choose ${emoji} as family avatar" aria-pressed="${selectedEmoji === emoji}" title="${group}">${emoji}</button>`
  ).join("");
  document.getElementById("emoji-grid").classList.toggle("empty", matches.length === 0);
  if (matches.length === 0) document.getElementById("emoji-grid").innerHTML = `<p class="emoji-empty">No emojis found. Try another search.</p>`;
}

function selectEmoji(emoji) {
  selectedEmoji = emoji;
  document.getElementById("emoji-preview").textContent = emoji;
  document.getElementById("emoji-selection-label").textContent = `${emoji} selected`;
  document.getElementById("copy-emoji-button").disabled = false;
  document.getElementById("use-avatar-button").disabled = false;
  renderEmojiGrid();
}

function initializeSettings() {
  try {
    const savedAvatar = localStorage.getItem("littleDayMakersAvatar");
    if (savedAvatar && getAvailableEmojis().includes(savedAvatar)) {
      selectedAvatar = savedAvatar;
    }
  } catch (error) {
    document.getElementById("settings-status").textContent = "Saved settings aren't available in this browser; you can still choose an avatar for this visit.";
    console.error("Could not load the saved avatar.", error);
  }
  try {
    const savedBlocks = localStorage.getItem("littleDayMakersActivityBlocks");
    if (savedBlocks) {
      const parsedBlocks = JSON.parse(savedBlocks);
      if (!Array.isArray(parsedBlocks.categories) || !Array.isArray(parsedBlocks.activities)) {
        throw new Error("Saved activity blocks have an invalid format.");
      }
      blockedCategories = new Set(parsedBlocks.categories.filter(categoryId => categoryById[categoryId]));
      const activityIds = new Set(activities.map(activity => activity.id));
      blockedActivities = new Set(parsedBlocks.activities.filter(activityId => activityIds.has(activityId)));
    }
  } catch (error) {
    document.getElementById("settings-status").textContent = "Couldn't load saved activity blocks; you can still manage them for this visit.";
    console.error("Could not load saved activity blocks.", error);
  }
  try {
    const savedActivityState = localStorage.getItem("littleDayMakersActivityState");
    if (savedActivityState) {
      const parsedState = JSON.parse(savedActivityState);
      if (!Array.isArray(parsedState.favorites) || !Array.isArray(parsedState.done)) {
        throw new Error("Saved activity status has an invalid format.");
      }
      const activityIds = new Set(activities.map(activity => activity.id));
      favoriteActivities = new Set(parsedState.favorites.filter(activityId => activityIds.has(activityId)));
      completedActivities = new Set(parsedState.done.filter(activityId => activityIds.has(activityId)));
    }
  } catch (error) {
    document.getElementById("settings-status").textContent = "Couldn't load saved favorites and activity history; you can still update them for this visit.";
    console.error("Could not load saved activity status.", error);
  }
  try {
    const savedWheelPrefs = localStorage.getItem("littleDayMakersWheelPrefs");
    if (savedWheelPrefs) {
      const parsedPrefs = JSON.parse(savedWheelPrefs);
      if (typeof parsedPrefs.sound === "boolean") wheelSoundEnabled = parsedPrefs.sound;
      if (typeof parsedPrefs.celebration === "boolean") wheelCelebrationEnabled = parsedPrefs.celebration;
      if (typeof parsedPrefs.skipDone === "boolean") wheelSkipDone = parsedPrefs.skipDone;
      if (typeof parsedPrefs.noSuppliesOnly === "boolean") wheelNoSuppliesOnly = parsedPrefs.noSuppliesOnly;
    }
  } catch (error) {
    console.error("Could not load saved wheel preferences.", error);
  }
  selectedEmoji = selectedAvatar;
  syncWheelPrefControls();
  updateAvatarDisplay();
  renderEmojiFilters();
  renderEmojiGrid();
  selectEmoji(selectedEmoji);
  renderBlockedCategories();
  renderBlockedActivityCategoryOptions();
  renderBlockedActivityOptions();
  drawWheel();
  renderFilters();
  renderActivities();
}

const categoryById = Object.fromEntries(categories.map(category => [category.id, category]));
for (const activity of activities) {
  const categoryName = categoryById[activity.category].name;
  activity._searchText = [activity.title, activity.description, ...activity.materials, ...activity.steps, categoryName].join(" ").toLowerCase();
  activity._blockSearchText = [activity.title, activity.description, ...activity.materials, categoryName].join(" ").toLowerCase();
}
const wheel = document.getElementById("wheel");
const context = wheel.getContext("2d");
const spinButton = document.getElementById("spin-button");
const spinStatus = document.getElementById("spin-status");
const homeCategories = document.getElementById("home-categories");
const filterContainer = document.getElementById("category-filters");
const searchInput = document.getElementById("activity-search");
let selectedCategory = "all";
const activeQuickFilters = new Set();
const libraryPageSize = 36;
let libraryRenderLimit = libraryPageSize;
let currentActivity = null;
let wheelRotation = 0;
let spinning = false;
let wheelSoundEnabled = true;
let wheelCelebrationEnabled = true;
let wheelSkipDone = false;
let wheelNoSuppliesOnly = false;
const recentSpunIds = [];
let wheelAudioContext = null;
let spinTickFrame = null;
let celebrationCleanupTimer = null;
let blockedCategories = new Set();
let blockedActivities = new Set();
let favoriteActivities = new Set();
let completedActivities = new Set();
const favoritesFilter = "favorites";

function isQuickActivity(activity) {
  return Number.parseInt(activity.time, 10) <= 10;
}

function isNoSuppliesActivity(activity) {
  return activity.materials.every(item => {
    const text = item.toLowerCase();
    return text.includes("(optional)") || /\b(just your hands|just your voices|just you and your little one|clear.*space|comfortable.*space|comfortable.*spot|open.*space|space to move|space to stretch|clear.*path|familiar.*room|window|weather-appropriate|safe path|safe outdoor|sturdy wall|everyday sounds)\b/.test(text);
  });
}

function isActivityBlocked(activity) {
  return blockedCategories.has(activity.category) || blockedActivities.has(activity.id);
}

function getAvailableActivities() {
  return activities.filter(activity => !isActivityBlocked(activity));
}

function getWheelActivities() {
  return getAvailableActivities().filter(activity => {
    if (wheelSkipDone && completedActivities.has(activity.id)) return false;
    if (wheelNoSuppliesOnly && !isNoSuppliesActivity(activity)) return false;
    return true;
  });
}

function saveActivityState() {
  try {
    localStorage.setItem("littleDayMakersActivityState", JSON.stringify({
      favorites: [...favoriteActivities],
      done: [...completedActivities]
    }));
  } catch (error) {
    document.getElementById("settings-status").textContent = "Activity status changed for now, but couldn't be saved on this device.";
    console.error("Could not save favorites and activity history.", error);
  }
}

function getActivityStateBadges(activity) {
  const badges = [];
  if (favoriteActivities.has(activity.id)) badges.push('<span class="activity-state-badge favorite-badge" title="Favorite" aria-label="Favorite">♥</span>');
  if (completedActivities.has(activity.id)) badges.push('<span class="activity-state-badge done-badge" title="Done before" aria-label="Done before">✓</span>');
  return badges.join("");
}

function updateResultActivityState() {
  if (!currentActivity) return;
  document.getElementById("result-state-indicators").innerHTML = getActivityStateBadges(currentActivity);
}

function toggleActivityState(activityId, state) {
  const stateSet = state === "favorite" ? favoriteActivities : completedActivities;
  if (stateSet.has(activityId)) stateSet.delete(activityId);
  else stateSet.add(activityId);
  saveActivityState();
  renderFilters();
  renderActivities({ resetLimit: false });
  updateResultActivityState();
  updateActivityDialogState(activityId);
  if (state === "done" && wheelSkipDone) {
    drawWheel();
    updateSpinAvailability();
  }
}

function updateActivityDialogState(activityId) {
  const favoriteButton = document.querySelector(`[data-activity-state="favorite"][data-activity-id="${activityId}"]`);
  const doneButton = document.querySelector(`[data-activity-state="done"][data-activity-id="${activityId}"]`);
  const isFavorite = favoriteActivities.has(activityId);
  const isDone = completedActivities.has(activityId);
  if (favoriteButton) {
    favoriteButton.classList.toggle("active", isFavorite);
    favoriteButton.setAttribute("aria-pressed", String(isFavorite));
    favoriteButton.setAttribute("aria-label", isFavorite ? "Remove from favorites" : "Add to favorites");
    favoriteButton.title = isFavorite ? "Favorited" : "Add to favorites";
    favoriteButton.innerHTML = isFavorite ? "&#9829;" : "&#9825;";
  }
  if (doneButton) {
    doneButton.classList.toggle("active", isDone);
    doneButton.setAttribute("aria-pressed", String(isDone));
    doneButton.setAttribute("aria-label", isDone ? "Mark as not done" : "Mark as done");
    doneButton.title = isDone ? "Done before" : "Mark as done";
    doneButton.innerHTML = "&#10003;";
  }
}

function renderBlockedCategories() {
  document.getElementById("blocked-categories").innerHTML = categories.map(category => {
    const count = activities.filter(activity => activity.category === category.id).length;
    const isBlocked = blockedCategories.has(category.id);
    return `<label class="blocked-category"><input type="checkbox" data-block-category="${category.id}" ${isBlocked ? "checked" : ""}><span><b>${category.emoji} ${category.name}</b><small>${isBlocked ? `All ${count} activities blocked` : `Block all ${count} activities`}</small></span></label>`;
  }).join("");
}

function renderBlockedActivityCategoryOptions() {
  const select = document.getElementById("block-activity-category");
  select.innerHTML = `<option value="all">All categories</option>` + categories.map(category =>
    `<option value="${category.id}">${category.emoji} ${category.name}</option>`
  ).join("");
}

function renderBlockedActivityOptions() {
  const query = document.getElementById("block-activity-search").value.trim().toLowerCase();
  const categoryId = document.getElementById("block-activity-category").value;
  const hint = document.getElementById("blocked-activity-hint");
  const results = document.getElementById("blocked-activity-results");
  if (categoryId === "all" && query.length < 2) {
    hint.textContent = "Choose a category or type at least 2 letters to find activities.";
    results.innerHTML = "";
    return;
  }
  const matches = activities.filter(activity => {
    if (categoryId !== "all" && activity.category !== categoryId) return false;
    return !query || activity._blockSearchText.includes(query);
  });
  const shown = matches.slice(0, 60);
  hint.textContent = matches.length > 60
    ? `Showing 60 of ${matches.length} matches. Add a search term to narrow the list.`
    : `${matches.length} ${matches.length === 1 ? "activity" : "activities"} found. Check an activity to block it.`;
  results.innerHTML = shown.map(activity => {
    const category = categoryById[activity.category];
    const categoryBlocked = blockedCategories.has(activity.category);
    return `<label class="blocked-activity"><input type="checkbox" data-block-activity="${activity.id}" ${blockedActivities.has(activity.id) ? "checked" : ""}><span><b>${activity.emoji} ${activity.title}</b><small>${category.name}${categoryBlocked ? " · category is blocked too" : ` · ${activity.materials.length} supplies`}</small></span></label>`;
  }).join("");
}

function updateSpinAvailability() {
  const hasAvailableActivity = getAvailableActivities().length > 0;
  const hasWheelActivity = getWheelActivities().length > 0;
  spinButton.disabled = spinning || !hasWheelActivity;
  if (!hasAvailableActivity && !spinning) {
    spinStatus.textContent = "All activities are blocked. Change your activity settings to spin again.";
  } else if (!hasWheelActivity && !spinning) {
    spinStatus.textContent = "No ideas match your wheel filters in Settings. Adjust them to spin again.";
  } else if (hasWheelActivity && (spinStatus.textContent.startsWith("All activities are blocked.") || spinStatus.textContent.startsWith("No ideas match your wheel filters"))) {
    spinStatus.textContent = "A fun surprise is just a spin away!";
  }
}

function saveActivityBlocks() {
  try {
    localStorage.setItem("littleDayMakersActivityBlocks", JSON.stringify({
      categories: [...blockedCategories],
      activities: [...blockedActivities]
    }));
    document.getElementById("settings-status").textContent = "Activity blocks saved on this device.";
  } catch (error) {
    document.getElementById("settings-status").textContent = "Blocks changed for now, but couldn't be saved on this device.";
    console.error("Could not save activity blocks.", error);
  }
  if (currentActivity && isActivityBlocked(currentActivity)) {
    currentActivity = null;
    document.getElementById("idea-result").classList.add("hidden");
    document.getElementById("idea-empty").classList.remove("hidden");
    document.getElementById("idea-empty").querySelector("p").textContent = "That idea is now blocked. Spin again to find another adventure.";
  }
  if (selectedCategory !== "all" && selectedCategory !== favoritesFilter && blockedCategories.has(selectedCategory)) {
    selectedCategory = "all";
  }
  renderCategories();
  renderFilters();
  renderActivities();
  renderBlockedCategories();
  renderBlockedActivityOptions();
  drawWheel();
  updateSpinAvailability();
}

function drawWheel() {
  const size = wheel.width;
  const center = size / 2;
  const radius = size / 2 - 12;
  const wheelActivities = getWheelActivities();
  const wheelCategories = categories.filter(category =>
    wheelActivities.some(activity => activity.category === category.id)
  );
  const slice = wheelCategories.length ? (Math.PI * 2) / wheelCategories.length : 0;
  context.clearRect(0, 0, size, size);
  wheel.setAttribute(
    "aria-label",
    wheelCategories.length
      ? `Wheel with ${wheelCategories.length} available ${wheelCategories.length === 1 ? "activity category" : "activity categories"}: ${wheelCategories.map(category => category.name).join(", ")}.`
      : "The activity wheel has no available categories. Change activity settings to add adventures."
  );
  if (!wheelCategories.length) {
    context.beginPath();
    context.arc(center, center, radius, 0, Math.PI * 2);
    context.strokeStyle = "#e9e1d7";
    context.lineWidth = 5;
    context.stroke();
    context.fillStyle = "#8d7a70";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "600 19px 'DM Sans', 'Segoe UI', sans-serif";
    context.fillText("No adventures", center, center - 10);
    context.font = "14px 'DM Sans', 'Segoe UI', sans-serif";
    context.fillText("available", center, center + 16);
    return;
  }
  wheelCategories.forEach((category, index) => {
    const start = -Math.PI / 2 + index * slice;
    const end = start + slice;
    context.beginPath();
    if (wheelCategories.length === 1) {
      context.arc(center, center, radius, 0, Math.PI * 2);
    } else {
      context.moveTo(center, center);
      context.arc(center, center, radius, start, end);
      context.closePath();
    }
    context.fillStyle = category.wheelColor;
    context.fill();
    if (wheelCategories.length > 1) {
      context.strokeStyle = "#fffdf9";
      context.lineWidth = 5;
      context.stroke();
    }
    const mid = wheelCategories.length === 1 ? -Math.PI / 2 : start + slice / 2;
    context.save();
    context.translate(center + Math.cos(mid) * radius * (wheelCategories.length === 1 ? .6 : .68), center + Math.sin(mid) * radius * (wheelCategories.length === 1 ? .6 : .68));
    context.rotate(mid + Math.PI / 2);
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = `${wheelCategories.length > 6 ? 23 : 30}px 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif`;
    context.fillText(category.emoji, 0, -13);
    context.fillStyle = category.text;
    context.font = wheelCategories.length > 6 ? "700 10px 'DM Sans', 'Segoe UI', sans-serif" : "700 13px 'DM Sans', 'Segoe UI', sans-serif";
    const wheelLabels = {
      crafts: ["ARTS", "& CRAFTS"],
      move: ["PHYSICAL", "PLAY"],
      learn: ["LITTLE", "LEARNERS"],
      cook: ["LITTLE", "CHEFS"],
      games: ["GAMES", "TOGETHER"],
      music: ["MUSIC", "& DANCE"],
      imagination: ["IMAGI-", "NATION"],
      nature: ["NATURE", "& OUT-", "DOORS"],
      quiet: ["QUIET", "TIME"],
      christmas: ["MERRY", "MAKING"]
    };
    const labelLines = wheelLabels[category.id];
    labelLines.forEach((line, lineIndex) => context.fillText(line, 0, 9 + lineIndex * (wheelCategories.length > 6 ? 12 : 15)));
    context.restore();
  });
  context.beginPath();
  context.arc(center, center, radius, 0, Math.PI * 2);
  context.strokeStyle = "#fffdf9";
  context.lineWidth = 7;
  context.stroke();
}

function renderCategories() {
  homeCategories.innerHTML = categories.map(category => {
    const count = getAvailableActivities().filter(activity => activity.category === category.id).length;
    const status = count ? `${count} available ideas` : "Blocked in settings";
    return `<button type="button" class="category-card" data-category="${category.id}" style="background:${category.color};border-color:${category.color}"><span class="category-emoji" aria-hidden="true">${category.emoji}</span><strong>${category.name}</strong><small>${status} · ${category.description}</small></button>`;
  }).join("");
}

function renderFilters() {
  const availableActivities = getAvailableActivities();
  const allCount = availableActivities.length;
  const favoriteCount = availableActivities.filter(activity => favoriteActivities.has(activity.id)).length;
  filterContainer.innerHTML = `<button type="button" class="filter-chip ${selectedCategory === "all" ? "active" : ""}" data-filter="all">All ideas <span>(${allCount})</span></button><button type="button" class="filter-chip ${selectedCategory === favoritesFilter ? "active" : ""}" data-filter="${favoritesFilter}">♥ Favorites <span>(${favoriteCount})</span></button>` +
    categories.map(category => {
      const count = availableActivities.filter(activity => activity.category === category.id).length;
      return `<button type="button" class="filter-chip ${selectedCategory === category.id ? "active" : ""}" data-filter="${category.id}">${category.emoji} ${category.shortName} <span>(${count})</span></button>`;
    }).join("");
  const mobileCategorySelect = document.getElementById("mobile-category-filter");
  if (mobileCategorySelect) {
    mobileCategorySelect.innerHTML = `<option value="all">All ideas (${allCount})</option><option value="${favoritesFilter}">♥ Favorites (${favoriteCount})</option>` +
      categories.map(category => {
        const count = availableActivities.filter(activity => activity.category === category.id).length;
        return `<option value="${category.id}">${category.emoji} ${category.name} (${count})</option>`;
      }).join("");
    mobileCategorySelect.value = selectedCategory;
  }
}

function renderQuickFilters() {
  document.querySelectorAll("[data-quick-filter]").forEach(button => {
    button.setAttribute("aria-pressed", String(activeQuickFilters.has(button.dataset.quickFilter)));
  });
  const hasActiveFilters = selectedCategory !== "all" || activeQuickFilters.size > 0 || searchInput.value.trim().length > 0;
  document.getElementById("clear-filters-button")?.classList.toggle("hidden", !hasActiveFilters);
}

function debounce(fn, wait = 140) {
  let timerId = null;
  return (...args) => {
    if (timerId) clearTimeout(timerId);
    timerId = window.setTimeout(() => fn(...args), wait);
  };
}

function renderActivities({ resetLimit = true } = {}) {
  if (resetLimit) libraryRenderLimit = libraryPageSize;
  const query = searchInput.value.trim().toLowerCase();
  const filtered = getAvailableActivities().filter(activity => {
    const matchesCategory = selectedCategory === "all"
      || (selectedCategory === favoritesFilter ? favoriteActivities.has(activity.id) : activity.category === selectedCategory);
    const matchesQuick = (!activeQuickFilters.has("not-done") || !completedActivities.has(activity.id))
      && (!activeQuickFilters.has("quick") || isQuickActivity(activity))
      && (!activeQuickFilters.has("no-supplies") || isNoSuppliesActivity(activity));
    return matchesCategory && matchesQuick && (!query || activity._searchText.includes(query));
  });
  const shown = filtered.slice(0, libraryRenderLimit);
  const remaining = filtered.length - shown.length;
  renderQuickFilters();
  document.getElementById("library-count").textContent = remaining > 0
    ? `Showing ${shown.length} of ${filtered.length} little adventures`
    : `${filtered.length} ${filtered.length === 1 ? "little adventure" : "little adventures"}`;
  document.getElementById("no-results").classList.toggle("hidden", filtered.length > 0);
  document.querySelector("#no-results p").textContent = selectedCategory === favoritesFilter && !query && activeQuickFilters.size === 0
    ? "Tap the heart on an activity to save it here."
    : "Try another search, clear a quick filter, or choose a different category.";
  document.getElementById("activity-grid").classList.toggle("hidden", filtered.length === 0);
  const moreContainer = document.getElementById("library-more");
  const loadMoreButton = document.getElementById("load-more-button");
  if (moreContainer && loadMoreButton) {
    moreContainer.classList.toggle("hidden", remaining <= 0);
    if (remaining > 0) {
      const nextBatch = Math.min(libraryPageSize, remaining);
      loadMoreButton.textContent = `Show ${nextBatch} more (${remaining} remaining)`;
    }
  }
  document.getElementById("activity-grid").innerHTML = shown.map(activity => {
    const category = categoryById[activity.category];
    const stateBadges = getActivityStateBadges(activity);
    const stateSummary = [favoriteActivities.has(activity.id) ? "favorite" : "", completedActivities.has(activity.id) ? "done before" : ""].filter(Boolean).join(", ");
    return `<article class="activity-card" tabindex="0" role="button" data-activity="${activity.id}" aria-label="Open ${activity.title} activity${stateSummary ? `, ${stateSummary}` : ""}"><div class="card-art" style="background:${category.color}" aria-hidden="true">${activity.emoji}<span class="activity-state-indicators">${stateBadges}</span></div><div class="card-content"><span class="category-pill" style="background:${category.color}">${category.emoji} ${category.name}</span><h3>${activity.title}</h3><p>${activity.description}</p><div class="card-meta"><span>◷ ${activity.time}</span><span>${activity.age} · grown-up nearby</span></div></div></article>`;
  }).join("");
}

function showView(name) {
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === `${name}-view`));
  document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.view === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openLibrary(category = "all", query = "") {
  selectedCategory = category;
  searchInput.value = query;
  renderFilters();
  renderActivities();
  showView("library");
}

function renderIdea(activity) {
  currentActivity = activity;
  const category = categoryById[activity.category];
  document.getElementById("idea-empty").classList.add("hidden");
  document.getElementById("idea-result").classList.remove("hidden");
  const pill = document.getElementById("result-category");
  pill.textContent = `${category.emoji} ${category.name}`;
  pill.style.background = category.color;
  document.getElementById("result-art").textContent = activity.emoji;
  document.getElementById("result-art").style.background = category.color;
  document.getElementById("result-title").textContent = activity.title;
  document.getElementById("result-description").textContent = activity.description;
  document.getElementById("result-time").textContent = `◷ ${activity.time}`;
  document.getElementById("result-age").textContent = `♡ ${activity.age}`;
  document.getElementById("result-grownup").textContent = "☀ Grown-up nearby";
  updateResultActivityState();
  spinStatus.textContent = `Your ${category.name.toLowerCase()} adventure is ready!`;
}

function syncWheelPrefControls() {
  const quickToggle = document.getElementById("wheel-sound-toggle");
  const soundCheckbox = document.getElementById("pref-wheel-sound");
  const celebrationCheckbox = document.getElementById("pref-wheel-celebration");
  const skipDoneCheckbox = document.getElementById("pref-wheel-skip-done");
  const noSuppliesCheckbox = document.getElementById("pref-wheel-no-supplies");
  if (quickToggle) {
    const label = wheelSoundEnabled ? "Mute wheel sound" : "Unmute wheel sound";
    const title = wheelSoundEnabled ? "Wheel sound on (click to mute)" : "Wheel sound off (click to unmute)";
    quickToggle.setAttribute("aria-pressed", String(wheelSoundEnabled));
    quickToggle.setAttribute("aria-label", label);
    quickToggle.setAttribute("title", title);
  }
  if (soundCheckbox) soundCheckbox.checked = wheelSoundEnabled;
  if (celebrationCheckbox) celebrationCheckbox.checked = wheelCelebrationEnabled;
  if (skipDoneCheckbox) skipDoneCheckbox.checked = wheelSkipDone;
  if (noSuppliesCheckbox) noSuppliesCheckbox.checked = wheelNoSuppliesOnly;
}

function saveWheelPrefs(showStatus = true) {
  syncWheelPrefControls();
  try {
    localStorage.setItem("littleDayMakersWheelPrefs", JSON.stringify({
      sound: wheelSoundEnabled,
      celebration: wheelCelebrationEnabled,
      skipDone: wheelSkipDone,
      noSuppliesOnly: wheelNoSuppliesOnly
    }));
    if (showStatus) {
      document.getElementById("settings-status").textContent = "Wheel preferences saved on this device.";
    }
  } catch (error) {
    if (showStatus) {
      document.getElementById("settings-status").textContent = "Preferences updated for now, but couldn't be saved on this device.";
    }
    console.error("Could not save wheel preferences.", error);
  }
}

function getWheelAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  try {
    // Apply a playback session only after the user explicitly starts or enables sound.
    // This lets iOS play effects while Silent Mode is on.
    if (navigator.audioSession && navigator.audioSession.type !== "playback") {
      try { navigator.audioSession.type = "playback"; } catch (error) { /* Browser does not allow changing the session type. */ }
    }
    if (!wheelAudioContext || wheelAudioContext.state === "closed") wheelAudioContext = new AudioCtx();
    if (wheelAudioContext.state !== "running") {
      wheelAudioContext.resume().catch(error => console.warn("Could not resume sound playback.", error));
    }
    return wheelAudioContext;
  } catch (error) {
    console.error("Audio playback isn't available in this browser.", error);
    return null;
  }
}

function playWheelTick() {
  if (!wheelSoundEnabled) return;
  const audioCtx = getWheelAudioContext();
  if (!audioCtx) return;
  try {
    const now = audioCtx.currentTime;
    const oscillator = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(700, now);
    oscillator.frequency.exponentialRampToValueAtTime(300, now + 0.028);
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    oscillator.connect(gain);
    gain.connect(audioCtx.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.075);
  } catch (error) {
    console.error("Could not play wheel tick.", error);
  }
}

const categoryMelodies = {
  crafts: { type: "sine", gain: 0.055, notes: [[523.25, 0, 0.28], [659.25, 0.08, 0.28], [783.99, 0.16, 0.3], [880, 0.24, 0.36]] },
  move: { type: "triangle", gain: 0.05, notes: [[392, 0, 0.14], [523.25, 0.09, 0.14], [659.25, 0.18, 0.16], [783.99, 0.27, 0.3]] },
  learn: { type: "sine", gain: 0.055, notes: [[587.33, 0, 0.22], [739.99, 0.09, 0.22], [880, 0.18, 0.38]] },
  cook: { type: "sine", gain: 0.055, notes: [[440, 0, 0.11, 560], [523.25, 0.11, 0.11, 660], [1046.5, 0.23, 0.38]] },
  games: { type: "triangle", gain: 0.05, notes: [[523.25, 0, 0.14], [659.25, 0.08, 0.14], [587.33, 0.16, 0.14], [783.99, 0.24, 0.36]] },
  music: { type: "sine", gain: 0.055, notes: [[523.25, 0, 0.15], [587.33, 0.075, 0.15], [659.25, 0.15, 0.15], [783.99, 0.225, 0.18], [1046.5, 0.31, 0.38]] },
  imagination: { type: "sine", gain: 0.05, notes: [[659.25, 0, 0.34], [783.99, 0.08, 0.36], [987.77, 0.16, 0.38], [1318.51, 0.24, 0.45]] },
  nature: { type: "sine", gain: 0.05, notes: [[987.77, 0, 0.13, 1318.51], [1174.66, 0.15, 0.18, 1567.98], [1046.5, 0.34, 0.3]] },
  quiet: { type: "sine", gain: 0.038, notes: [[440, 0, 0.42], [392, 0.22, 0.45], [329.63, 0.44, 0.55]] },
  christmas: { type: "sine", gain: 0.055, notes: [[659.25, 0, 0.16], [659.25, 0.13, 0.16], [659.25, 0.26, 0.26], [783.99, 0.48, 0.18], [1046.5, 0.62, 0.38]] }
};

function playCelebrationChime(categoryId) {
  if (!wheelSoundEnabled) return;
  const audioCtx = getWheelAudioContext();
  if (!audioCtx) return;
  try {
    const melody = categoryMelodies[categoryId] || categoryMelodies.crafts;
    const startTime = audioCtx.currentTime;
    melody.notes.forEach(([frequency, offset, duration, slideTo]) => {
      const noteStart = startTime + offset;
      const oscillator = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      oscillator.type = melody.type;
      oscillator.frequency.setValueAtTime(frequency, noteStart);
      if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, noteStart + duration * 0.85);
      gain.gain.setValueAtTime(0.0001, noteStart);
      gain.gain.linearRampToValueAtTime(Math.min(melody.gain * 2.2, 0.14), noteStart + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + duration);
      oscillator.connect(gain);
      gain.connect(audioCtx.destination);
      oscillator.start(noteStart);
      oscillator.stop(noteStart + duration + 0.02);
    });
  } catch (error) {
    console.error("Could not play celebration chime.", error);
  }
}

function getCurrentWheelDegrees() {
  const transform = getComputedStyle(wheel).transform;
  if (!transform || transform === "none") return 0;
  try {
    const matrix = new DOMMatrix(transform);
    return Math.atan2(matrix.b, matrix.a) * (180 / Math.PI);
  } catch (error) {
    return 0;
  }
}

function trackSpinTicks(sliceDegrees, startRotation) {
  if (spinTickFrame) cancelAnimationFrame(spinTickFrame);
  let lastRaw = getCurrentWheelDegrees();
  let trackedRotation = startRotation;
  let lastTickIndex = Math.floor(trackedRotation / sliceDegrees);
  function step() {
    if (!spinning) return;
    const raw = getCurrentWheelDegrees();
    const delta = ((raw - lastRaw + 540) % 360) - 180;
    if (delta > 0) trackedRotation += delta;
    lastRaw = raw;
    const tickIndex = Math.floor(trackedRotation / sliceDegrees);
    if (tickIndex > lastTickIndex) {
      lastTickIndex = tickIndex;
      playWheelTick();
    }
    spinTickFrame = requestAnimationFrame(step);
  }
  spinTickFrame = requestAnimationFrame(step);
}

function triggerCelebration() {
  const layer = document.getElementById("celebration-layer");
  const result = document.getElementById("idea-result");
  if (!layer || !result) return;
  if (celebrationCleanupTimer) clearTimeout(celebrationCleanupTimer);
  layer.innerHTML = "";
  result.classList.remove("celebrating");
  if (!wheelCelebrationEnabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  void result.offsetWidth;
  result.classList.add("celebrating");
  const colors = ["#ff806d", "#ffd879", "#a7d8c2", "#a8c9ec", "#c8b3e8", "#f9b9be"];
  const shapes = ["dot", "ribbon", "spark"];
  const sparks = ["✦", "✿", "♡"];
  const pieces = [];
  for (let i = 0; i < 24; i++) {
    const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.25;
    const distance = 75 + Math.random() * 115;
    const tx = Math.round(Math.cos(angle) * distance);
    const ty = Math.round(Math.sin(angle) * distance - 18);
    const rot = Math.round((Math.random() - 0.5) * 420);
    const delay = Math.round(Math.random() * 140);
    const duration = Math.round(950 + Math.random() * 400);
    const color = colors[i % colors.length];
    const shape = shapes[i % shapes.length];
    const style = `--tx:${tx}px;--ty:${ty}px;--rot:${rot}deg;--delay:${delay}ms;--duration:${duration}ms;${shape === "spark" ? `color:${color}` : `background:${color}`}`;
    const symbol = shape === "spark" ? sparks[i % sparks.length] : "";
    pieces.push(`<span class="confetti-piece confetti-${shape}" style="${style}">${symbol}</span>`);
  }
  layer.innerHTML = pieces.join("");
  celebrationCleanupTimer = window.setTimeout(() => {
    layer.innerHTML = "";
    result.classList.remove("celebrating");
  }, 1500);
}

function spinWheel() {
  if (spinning) return;
  const wheelActivities = getWheelActivities();
  const availableCategories = categories.filter(category =>
    wheelActivities.some(activity => activity.category === category.id)
  );
  if (!availableCategories.length) {
    updateSpinAvailability();
    return;
  }
  spinning = true;
  spinButton.disabled = true;
  spinStatus.textContent = "Spinning up a little adventure…";
  if (wheelSoundEnabled) {
    getWheelAudioContext();
    playWheelTick();
  }
  const category = availableCategories[Math.floor(Math.random() * availableCategories.length)];
  const categoryIndex = availableCategories.indexOf(category);
  const categoryOptions = wheelActivities.filter(activity => activity.category === category.id);
  const freshOptions = categoryOptions.filter(activity => !recentSpunIds.includes(activity.id));
  const options = freshOptions.length ? freshOptions : categoryOptions;
  const activity = options[Math.floor(Math.random() * options.length)];
  recentSpunIds.push(activity.id);
  if (recentSpunIds.length > 8) recentSpunIds.shift();
  const sliceDegrees = 360 / availableCategories.length;
  const targetDegrees = availableCategories.length === 1 ? 0 : 360 - (categoryIndex + .5) * sliceDegrees;
  const currentDegrees = ((wheelRotation % 360) + 360) % 360;
  const extraDegrees = 360 * (5 + Math.floor(Math.random() * 3));
  const startRotation = wheelRotation;
  wheelRotation += extraDegrees + ((targetDegrees - currentDegrees + 360) % 360);
  wheel.style.transform = `rotate(${wheelRotation}deg)`;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion) trackSpinTicks(sliceDegrees, startRotation);
  window.setTimeout(() => {
    if (spinTickFrame) {
      cancelAnimationFrame(spinTickFrame);
      spinTickFrame = null;
    }
    renderIdea(activity);
    spinning = false;
    drawWheel();
    updateSpinAvailability();
    playCelebrationChime(activity.category);
    triggerCelebration();
  }, prefersReducedMotion ? 60 : 4450);
}

function showActivity(activityId) {
  clearInterval(timerInterval); timerInterval = null; timerRemaining = 300;
  const activity = activities.find(item => item.id === activityId);
  if (!activity) return;
  const category = categoryById[activity.category];
  const content = document.getElementById("dialog-content");
  content.innerHTML = `<div class="dialog-art" style="background:${category.color}" aria-hidden="true">${activity.emoji}</div><div class="dialog-category-row"><span class="category-pill" style="background:${category.color}">${category.emoji} ${category.name}</span><div class="activity-state-controls"><button type="button" class="activity-state-button state-icon-button favorite-icon-button" data-activity-state="favorite" data-activity-id="${activity.id}" aria-pressed="false"></button><button type="button" class="activity-state-button state-icon-button done-icon-button" data-activity-state="done" data-activity-id="${activity.id}" aria-pressed="false"></button></div></div><h2 id="dialog-title">${activity.title}</h2><p class="dialog-description">${activity.description}</p><div class="dialog-meta"><span>◷ ${activity.time}</span><span>♡ ${activity.age}</span><span>☀ Grown-up nearby</span></div><h3>What you'll need</h3><ul class="materials-list">${activity.materials.map(item => `<li>${item}</li>`).join("")}</ul><h3>Let's do it together</h3><ol class="steps-list">${activity.steps.map(step => `<li>${step}</li>`).join("")}</ol><div class="grownup-tip"><strong>Grown-up note:</strong> ${activity.tip}</div><section class="activity-timer" aria-label="Activity timer"><div class="timer-heading"><div><span class="mini-label">READY, SET, PLAY!</span><p>Set a little playtime timer</p></div><strong class="timer-display" id="timer-display" aria-live="polite">05:00</strong></div><div class="timer-presets" aria-label="Timer length"><button type="button" data-timer-minutes="5" class="active">5 min</button><button type="button" data-timer-minutes="10">10 min</button><button type="button" data-timer-minutes="15">15 min</button></div><div class="timer-actions"><button type="button" class="primary-button" id="timer-start">Start timer</button><button type="button" class="activity-state-button" id="timer-reset">Reset</button><button type="button" class="sound-toggle-button timer-chime-toggle" id="timer-chime-toggle" aria-pressed="true" aria-label="Mute activity timer chime" title="Activity timer chime on (click to mute)"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" stroke="none"/><path class="speaker-waves" d="M15.5 8.8a4.5 4.5 0 0 1 0 6.4M18.3 6.2a8 8 0 0 1 0 11.6"/><g class="mute-mark" stroke="#dc4c4c" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><line x1="5" y1="5" x2="19" y2="19"/></g></svg></button></div><p class="timer-status" id="timer-status" aria-live="polite">A little countdown makes playtime extra fun!</p></section>`;
  updateActivityDialogState(activity.id);
  renderTimer();
  const dialogTitle = content.querySelector("#dialog-title");
  if (dialogTitle) dialogTitle.tabIndex = -1;
  document.getElementById("activity-dialog").showModal();
  dialogTitle?.focus({ preventScroll: true });
}

let timerRemaining = 300;
let timerInterval = null;
let timerChimeEnabled = localStorage.getItem("littleDayMakersTimerChime") !== "false";
function renderTimer() {
  const display = document.getElementById("timer-display");
  if (!display) return;
  display.textContent = `${String(Math.floor(timerRemaining / 60)).padStart(2, "0")}:${String(timerRemaining % 60).padStart(2, "0")}`;
  const start = document.getElementById("timer-start");
  if (start) start.textContent = timerInterval ? "Pause timer" : "Start timer";
  const chime = document.getElementById("timer-chime-toggle");
  if (chime) { const label = timerChimeEnabled ? "Mute activity timer chime" : "Unmute activity timer chime"; chime.setAttribute("aria-pressed", String(timerChimeEnabled)); chime.setAttribute("aria-label", label); chime.setAttribute("title", timerChimeEnabled ? "Activity timer chime on (click to mute)" : "Activity timer chime off (click to unmute)"); }
}
function playTimerChime() {
  if (!timerChimeEnabled) return;
  try {
    const audio = new (window.AudioContext || window.webkitAudioContext)();
    [659.25, 783.99, 987.77].forEach((frequency, index) => {
      const oscillator = audio.createOscillator(); const gain = audio.createGain();
      oscillator.type = "sine"; oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, audio.currentTime + index * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.18, audio.currentTime + index * 0.18 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + index * 0.18 + 0.55);
      oscillator.connect(gain); gain.connect(audio.destination);
      oscillator.start(audio.currentTime + index * 0.18); oscillator.stop(audio.currentTime + index * 0.18 + 0.58);
    });
    window.setTimeout(() => audio.close(), 1100);
  } catch (error) { /* Audio may be unavailable; the visual timer still works. */ }
}
const shortcutHint = document.getElementById("search-shortcut-hint");
if (shortcutHint && !/(Mac|iPhone|iPad|iPod)/i.test(navigator.platform || navigator.userAgent)) {
  shortcutHint.textContent = "Ctrl K";
}
renderCategories();
initializeSettings();
updateSpinAvailability();

document.querySelectorAll(".nav-link").forEach(button => button.addEventListener("click", () => {
  if (button.dataset.view === "library") openLibrary();
  else showView("home");
}));
document.querySelectorAll("[data-view='library'].subtle-link").forEach(button => button.addEventListener("click", () => openLibrary()));
homeCategories.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (button) openLibrary(button.dataset.category);
});
filterContainer.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  selectedCategory = button.dataset.filter;
  renderFilters();
  renderActivities();
});
document.getElementById("mobile-category-filter").addEventListener("change", event => {
  selectedCategory = event.target.value;
  renderFilters();
  renderActivities();
});
document.getElementById("quick-filters").addEventListener("click", event => {
  const quickButton = event.target.closest("[data-quick-filter]");
  if (quickButton) {
    const key = quickButton.dataset.quickFilter;
    if (activeQuickFilters.has(key)) activeQuickFilters.delete(key);
    else activeQuickFilters.add(key);
    renderActivities();
    return;
  }
  if (event.target.closest("#clear-filters-button")) {
    selectedCategory = "all";
    activeQuickFilters.clear();
    searchInput.value = "";
    renderFilters();
    renderActivities();
  }
});
const debouncedRenderActivities = debounce(() => renderActivities(), 140);
searchInput.addEventListener("input", debouncedRenderActivities);
document.getElementById("load-more-button").addEventListener("click", () => {
  libraryRenderLimit += libraryPageSize;
  renderActivities({ resetLimit: false });
});
document.getElementById("activity-grid").addEventListener("click", event => {
  const card = event.target.closest("[data-activity]");
  if (card) showActivity(card.dataset.activity);
});
document.getElementById("activity-grid").addEventListener("keydown", event => {
  const card = event.target.closest("[data-activity]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    showActivity(card.dataset.activity);
  }
});
document.getElementById("dialog-content").addEventListener("click", event => {
  const preset = event.target.closest("[data-timer-minutes]");
  if (preset) {
    clearInterval(timerInterval); timerInterval = null; timerRemaining = Number(preset.dataset.timerMinutes) * 60;
    document.querySelectorAll("[data-timer-minutes]").forEach(button => button.classList.toggle("active", button === preset));
    document.getElementById("timer-status").textContent = "Ready for a little adventure!"; renderTimer(); return;
  }
  if (event.target.closest("#timer-start")) {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    else if (timerRemaining > 0) {
      timerInterval = window.setInterval(() => {
        timerRemaining -= 1; renderTimer();
        if (timerRemaining <= 0) { clearInterval(timerInterval); timerInterval = null; timerRemaining = 0; renderTimer(); document.getElementById("timer-status").textContent = "Time's up! You made some lovely memories! ??"; playTimerChime(); }
      }, 1000);
      document.getElementById("timer-status").textContent = "Your playtime countdown is on!";
    }
    renderTimer(); return;
  }
  if (event.target.closest("#timer-reset")) {
    clearInterval(timerInterval); timerInterval = null; timerRemaining = Number(document.querySelector("[data-timer-minutes].active")?.dataset.timerMinutes || 5) * 60;
    document.getElementById("timer-status").textContent = "A little countdown makes playtime extra fun!"; renderTimer(); return;
  }
  if (event.target.closest("#timer-chime-toggle")) {
    timerChimeEnabled = !timerChimeEnabled; localStorage.setItem("littleDayMakersTimerChime", String(timerChimeEnabled));
    const setting = document.getElementById("pref-timer-chime"); if (setting) setting.checked = timerChimeEnabled; renderTimer(); return;
  }
  const button = event.target.closest("[data-activity-state]");
  if (!button) return;
  toggleActivityState(button.dataset.activityId, button.dataset.activityState);
});
spinButton.addEventListener("click", spinWheel);
document.getElementById("another-button").addEventListener("click", spinWheel);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && wheelSoundEnabled && wheelAudioContext && wheelAudioContext.state !== "running") {
    getWheelAudioContext();
  }
});
document.getElementById("wheel-sound-toggle").addEventListener("click", () => {
  wheelSoundEnabled = !wheelSoundEnabled;
  saveWheelPrefs(false);
  if (wheelSoundEnabled) playWheelTick();
});
document.getElementById("pref-timer-chime").checked = timerChimeEnabled;
document.getElementById("pref-timer-chime").addEventListener("change", event => {
  timerChimeEnabled = event.target.checked; localStorage.setItem("littleDayMakersTimerChime", String(timerChimeEnabled)); renderTimer();
});
document.getElementById("pref-wheel-sound").addEventListener("change", event => {
  wheelSoundEnabled = event.target.checked;
  saveWheelPrefs();
  if (wheelSoundEnabled) playWheelTick();
});
document.getElementById("pref-wheel-celebration").addEventListener("change", event => {
  wheelCelebrationEnabled = event.target.checked;
  saveWheelPrefs();
});
document.getElementById("pref-wheel-skip-done").addEventListener("change", event => {
  wheelSkipDone = event.target.checked;
  saveWheelPrefs();
  drawWheel();
  updateSpinAvailability();
});
document.getElementById("pref-wheel-no-supplies").addEventListener("change", event => {
  wheelNoSuppliesOnly = event.target.checked;
  saveWheelPrefs();
  drawWheel();
  updateSpinAvailability();
});
document.getElementById("open-result-button").addEventListener("click", () => currentActivity && showActivity(currentActivity.id));
document.getElementById("dialog-close").addEventListener("click", () => document.getElementById("activity-dialog").close());
document.getElementById("activity-dialog").addEventListener("close", () => { clearInterval(timerInterval); timerInterval = null; });
document.getElementById("activity-dialog").addEventListener("click", event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
const settingsDialog = document.getElementById("settings-dialog");
document.getElementById("settings-button").addEventListener("click", () => settingsDialog.showModal());
document.getElementById("settings-close").addEventListener("click", () => settingsDialog.close());
settingsDialog.addEventListener("click", event => {
  if (event.target === settingsDialog) settingsDialog.close();
});
document.getElementById("blocked-categories").addEventListener("change", event => {
  const checkbox = event.target.closest("[data-block-category]");
  if (!checkbox) return;
  if (checkbox.checked) blockedCategories.add(checkbox.dataset.blockCategory);
  else blockedCategories.delete(checkbox.dataset.blockCategory);
  saveActivityBlocks();
});
const debouncedRenderBlockedOptions = debounce(renderBlockedActivityOptions, 120);
document.getElementById("block-activity-search").addEventListener("input", debouncedRenderBlockedOptions);
document.getElementById("block-activity-category").addEventListener("change", renderBlockedActivityOptions);
document.getElementById("blocked-activity-results").addEventListener("change", event => {
  const checkbox = event.target.closest("[data-block-activity]");
  if (!checkbox) return;
  if (checkbox.checked) blockedActivities.add(checkbox.dataset.blockActivity);
  else blockedActivities.delete(checkbox.dataset.blockActivity);
  saveActivityBlocks();
});
document.getElementById("emoji-filters").addEventListener("click", event => {
  const button = event.target.closest("[data-emoji-group]");
  if (!button) return;
  selectedEmojiGroup = button.dataset.emojiGroup;
  renderEmojiFilters();
  renderEmojiGrid();
});
document.getElementById("emoji-grid").addEventListener("click", event => {
  const option = event.target.closest("[data-emoji]");
  if (option) selectEmoji(option.dataset.emoji);
});
const debouncedRenderEmojiGrid = debounce(renderEmojiGrid, 100);
document.getElementById("emoji-search").addEventListener("input", event => {
  emojiSearchQuery = event.target.value;
  debouncedRenderEmojiGrid();
});
document.getElementById("use-avatar-button").addEventListener("click", () => saveAvatar(selectedEmoji));
document.getElementById("copy-emoji-button").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(selectedEmoji);
    document.getElementById("settings-status").textContent = `${selectedEmoji} copied to your clipboard.`;
  } catch (error) {
    document.getElementById("settings-status").textContent = "Copy isn't available in this browser. You can still use this emoji as your avatar.";
    console.error("Could not copy the selected emoji.", error);
  }
});
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    if (settingsDialog.open || document.getElementById("activity-dialog").open) return;
    event.preventDefault();
    openLibrary("all");
    searchInput.focus();
  }
});
