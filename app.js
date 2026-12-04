const categories = [
  { id: "crafts", name: "Arts & crafts", shortName: "Arts & crafts", emoji: "🎨", color: "#ffe0d2", wheelColor: "#f7a58f", text: "#6d4543", description: "Make something magical" },
  { id: "move", name: "Physical activities", shortName: "Physical activities", emoji: "🌈", color: "#e5ddf6", wheelColor: "#bfa9e3", text: "#514769", description: "Wiggle, dance, and go" },
  { id: "learn", name: "Learning", shortName: "Learning", emoji: "🔎", color: "#dcecfb", wheelColor: "#9bc8e9", text: "#3d586b", description: "Curious minds welcome" },
  { id: "cook", name: "Cooking", shortName: "Cooking", emoji: "🥣", color: "#ffedbf", wheelColor: "#f3ce77", text: "#68552f", description: "Mix up some yum" },
  { id: "games", name: "Games", shortName: "Games", emoji: "🧩", color: "#dcefe1", wheelColor: "#9fd2b2", text: "#405a49", description: "Play a game together" }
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

const categoryById = Object.fromEntries(categories.map(category => [category.id, category]));
const wheel = document.getElementById("wheel");
const context = wheel.getContext("2d");
const spinButton = document.getElementById("spin-button");
const spinStatus = document.getElementById("spin-status");
const homeCategories = document.getElementById("home-categories");
const filterContainer = document.getElementById("category-filters");
const searchInput = document.getElementById("activity-search");
let selectedCategory = "all";
let currentActivity = null;
let wheelRotation = 0;
let spinning = false;

function drawWheel() {
  const size = wheel.width;
  const center = size / 2;
  const radius = size / 2 - 12;
  const slice = (Math.PI * 2) / categories.length;
  context.clearRect(0, 0, size, size);
  categories.forEach((category, index) => {
    const start = -Math.PI / 2 + index * slice;
    const end = start + slice;
    context.beginPath();
    context.moveTo(center, center);
    context.arc(center, center, radius, start, end);
    context.closePath();
    context.fillStyle = category.wheelColor;
    context.fill();
    context.strokeStyle = "#fffdf9";
    context.lineWidth = 5;
    context.stroke();
    const mid = start + slice / 2;
    context.save();
    context.translate(center + Math.cos(mid) * radius * .68, center + Math.sin(mid) * radius * .68);
    context.rotate(mid + Math.PI / 2);
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "30px 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif";
    context.fillText(category.emoji, 0, -13);
    context.fillStyle = category.text;
    context.font = "700 13px 'DM Sans', 'Segoe UI', sans-serif";
    const labelLines = category.id === "learn" ? ["LITTLE", "LEARNERS"] : category.id === "cook" ? ["LITTLE", "CHEFS"] : category.id === "games" ? ["GAMES", "TOGETHER"] : category.id === "move" ? ["PHYSICAL", "PLAY"] : ["ARTS", "& CRAFTS"];
    labelLines.forEach((line, lineIndex) => context.fillText(line, 0, 9 + lineIndex * 15));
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
    const count = activities.filter(activity => activity.category === category.id).length;
    return `<button type="button" class="category-card" data-category="${category.id}" style="background:${category.color};border-color:${category.color}"><span class="category-emoji" aria-hidden="true">${category.emoji}</span><strong>${category.name}</strong><small>${count} little ideas · ${category.description}</small></button>`;
  }).join("");
}

function renderFilters() {
  const allCount = activities.length;
  filterContainer.innerHTML = `<button type="button" class="filter-chip ${selectedCategory === "all" ? "active" : ""}" data-filter="all">All ideas <span>(${allCount})</span></button>` +
    categories.map(category => {
      const count = activities.filter(activity => activity.category === category.id).length;
      return `<button type="button" class="filter-chip ${selectedCategory === category.id ? "active" : ""}" data-filter="${category.id}">${category.emoji} ${category.shortName} <span>(${count})</span></button>`;
    }).join("");
}

function renderActivities() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = activities.filter(activity => {
    const matchesCategory = selectedCategory === "all" || activity.category === selectedCategory;
    const searchable = [activity.title, activity.description, ...activity.materials, ...activity.steps, categoryById[activity.category].name].join(" ").toLowerCase();
    return matchesCategory && (!query || searchable.includes(query));
  });
  document.getElementById("library-count").textContent = `${filtered.length} ${filtered.length === 1 ? "little adventure" : "little adventures"}`;
  document.getElementById("no-results").classList.toggle("hidden", filtered.length > 0);
  document.getElementById("activity-grid").classList.toggle("hidden", filtered.length === 0);
  document.getElementById("activity-grid").innerHTML = filtered.map(activity => {
    const category = categoryById[activity.category];
    return `<article class="activity-card" tabindex="0" role="button" data-activity="${activity.id}" aria-label="Open ${activity.title} activity"><div class="card-art" style="background:${category.color}" aria-hidden="true">${activity.emoji}</div><div class="card-content"><span class="category-pill" style="background:${category.color}">${category.emoji} ${category.name}</span><h3>${activity.title}</h3><p>${activity.description}</p><div class="card-meta"><span>◷ ${activity.time}</span><span>${activity.age} · grown-up nearby</span></div></div></article>`;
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
  spinStatus.textContent = `Your ${category.name.toLowerCase()} adventure is ready!`;
}

function spinWheel() {
  if (spinning) return;
  spinning = true;
  spinButton.disabled = true;
  spinStatus.textContent = "Spinning up a little adventure…";
  const categoryIndex = Math.floor(Math.random() * categories.length);
  const category = categories[categoryIndex];
  const options = activities.filter(activity => activity.category === category.id);
  const activity = options[Math.floor(Math.random() * options.length)];
  const sliceDegrees = 360 / categories.length;
  const targetDegrees = 360 - (categoryIndex + .5) * sliceDegrees;
  const currentDegrees = ((wheelRotation % 360) + 360) % 360;
  const extraDegrees = 360 * (5 + Math.floor(Math.random() * 3));
  wheelRotation += extraDegrees + ((targetDegrees - currentDegrees + 360) % 360);
  wheel.style.transform = `rotate(${wheelRotation}deg)`;
  window.setTimeout(() => {
    renderIdea(activity);
    spinning = false;
    spinButton.disabled = false;
  }, 4450);
}

function showActivity(activityId) {
  const activity = activities.find(item => item.id === activityId);
  if (!activity) return;
  const category = categoryById[activity.category];
  const content = document.getElementById("dialog-content");
  content.innerHTML = `<div class="dialog-art" style="background:${category.color}" aria-hidden="true">${activity.emoji}</div><span class="category-pill" style="background:${category.color}">${category.emoji} ${category.name}</span><h2 id="dialog-title">${activity.title}</h2><p class="dialog-description">${activity.description}</p><div class="dialog-meta"><span>◷ ${activity.time}</span><span>♡ ${activity.age}</span><span>☀ Grown-up nearby</span></div><h3>What you'll need</h3><ul class="materials-list">${activity.materials.map(item => `<li>${item}</li>`).join("")}</ul><h3>Let's do it together</h3><ol class="steps-list">${activity.steps.map(step => `<li>${step}</li>`).join("")}</ol><div class="grownup-tip"><strong>Grown-up note:</strong> ${activity.tip}</div>`;
  const dialogTitle = content.querySelector("#dialog-title");
  if (dialogTitle) dialogTitle.tabIndex = -1;
  document.getElementById("activity-dialog").showModal();
  dialogTitle?.focus({ preventScroll: true });
}

drawWheel();
renderCategories();
renderFilters();
renderActivities();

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
searchInput.addEventListener("input", renderActivities);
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
spinButton.addEventListener("click", spinWheel);
document.getElementById("another-button").addEventListener("click", spinWheel);
document.getElementById("open-result-button").addEventListener("click", () => currentActivity && showActivity(currentActivity.id));
document.getElementById("dialog-close").addEventListener("click", () => document.getElementById("activity-dialog").close());
document.getElementById("activity-dialog").addEventListener("click", event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openLibrary("all");
    searchInput.focus();
  }
  if (event.key === "Escape") document.getElementById("activity-dialog").close();
});
