import bcrypt from "bcrypt";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Sequelize, DataTypes } from "sequelize";

// Keep the DB in the backend folder no matter where the script is run from.
const backendDir = path.dirname(fileURLToPath(import.meta.url));

// These model definitions mirror backend/db.js. They are repeated here so the
// seed script can run independently of the running API.
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: path.join(backendDir, "ride-share.db"),
  logging: false,
});

const User = sequelize.define(
  "user",
  {
    username: { type: DataTypes.STRING, allowNull: false, unique: true },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    passwordHash: { type: DataTypes.STRING, allowNull: false },
  },
  { tableName: "users", timestamps: true },
);

const Post = sequelize.define(
  "posts",
  {
    start_location: { type: DataTypes.STRING, allowNull: false },
    end_location: { type: DataTypes.STRING, allowNull: false },
    body: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  },
  { tableName: "posts", timestamps: true },
);

const Comment = sequelize.define(
  "comments",
  { body: { type: DataTypes.STRING, allowNull: false } },
  { tableName: "comments", timestamps: true },
);

User.hasMany(Post, { foreignKey: { name: "userId", allowNull: false }, as: "posts" });
Post.belongsTo(User, { foreignKey: { name: "userId", allowNull: false }, as: "user" });
Post.hasMany(Comment, { foreignKey: { name: "postId", allowNull: false }, as: "comments" });
Comment.belongsTo(Post, { foreignKey: { name: "postId", allowNull: false }, as: "post" });
User.hasMany(Comment, { foreignKey: { name: "userId", allowNull: false }, as: "comments" });
Comment.belongsTo(User, { foreignKey: { name: "userId", allowNull: false }, as: "user" });

const SEED_PASSWORD = "ride1234";
const wantsReset = process.argv.includes("--reset");

async function existingUserCount() {
  try {
    const [rows] = await sequelize.query("SELECT COUNT(*) AS count FROM users");
    return Number(rows[0]?.count ?? 0);
  } catch {
    return 0;
  }
}

if ((await existingUserCount()) > 0 && !wantsReset) {
  console.error(
    "The database already contains users. Run `node seed.mjs --reset` to wipe and reseed.",
  );
  await sequelize.close();
  process.exit(1);
}

await sequelize.sync({ force: true });

const passwordHash = await bcrypt.hash(SEED_PASSWORD, 10);

const userSeeds = [
  { username: "sam_rivera", email: "sam.rivera@example.com" },
  { username: "maya_chen", email: "maya.chen@example.com" },
  { username: "jordan_lee", email: "jordan.lee@example.com" },
  { username: "priya_patel", email: "priya.patel@example.com" },
  { username: "diego_martinez", email: "diego.martinez@example.com" },
  { username: "taylor_brooks", email: "taylor.brooks@example.com" },
];

const postSeeds = [
  {
    author: "sam_rivera",
    start: "USF Library",
    end: "Tampa International Airport",
    body: "Leaving at 4:30 PM today, aiming to be at TPA by 5:10. One seat left, split gas. Text 555-0142 or IG @sam_rivera.",
  },
  {
    author: "maya_chen",
    start: "Riverview Apartments",
    end: "Downtown Tampa",
    body: "Rolling out at 8:15 AM Monday. Quiet ride, one bag max. Call or text 555-0188, or IG @maya_chen if you want the seat.",
  },
  {
    author: "jordan_lee",
    start: "Campus Rec Center",
    end: "Ybor City",
    body: "Leaving at 9:00 PM Friday. Parking is $10 split. Text 555-0127 or DM @jordan_lee. Meet by the rec center entrance.",
    status: true,
  },
  {
    author: "priya_patel",
    start: "Tampa General Hospital",
    end: "Brandon Mall",
    body: "Shift ends at 6:45 PM, leaving by 7:00. Text 555-0163 if you need a ride. IG @priya_patel. Can drop off along I-4.",
  },
  {
    author: "diego_martinez",
    start: "Busch Gardens",
    end: "St. Pete Beach",
    body: "Leaving at 10:30 AM Saturday. Three seats, $5 each for gas. Text 555-0194 or IG @diego_martinez. Bring a towel!",
  },
  {
    author: "taylor_brooks",
    start: "USF Engineering",
    end: "Walmart on Fletcher",
    body: "Quick grocery run at 5:45 PM, back by 7:00. Text 555-0110 or IG @taylor_brooks. Trunk space available.",
  },
  {
    author: "sam_rivera",
    start: "Sarasota",
    end: "Tampa",
    body: "Leaving Sarasota at 3:00 PM Sunday. Can pick up along I-75 near Ruskin. Text 555-0176 or IG @sam_rivera.",
  },
  {
    author: "maya_chen",
    start: "Downtown Tampa",
    end: "Orlando International Airport",
    body: "Leaving at 5:00 AM Thursday for an early flight. $15 gas, one carry-on only. Call 555-0133 or IG @maya_chen.",
    status: true,
  },
  {
    author: "jordan_lee",
    start: "USF Library",
    end: "Clearwater Beach",
    body: "Beach day! Leaving at 11:00 AM Saturday. Bring a towel and snacks, gas split. Text 555-0159 or IG @jordan_lee.",
  },
  {
    author: "priya_patel",
    start: "Brandon",
    end: "Tampa International Airport",
    body: "Flight at 7:20 PM, leaving Brandon at 5:15. One carry-on only. Text 555-0148 or IG @priya_patel.",
  },
  {
    author: "diego_martinez",
    start: "Ybor City",
    end: "USF Campus",
    body: "Leaving Ybor at 1:30 AM Saturday. Sober driver, $5. Text 555-0182 or IG @diego_martinez. No stops unless needed.",
    status: true,
  },
  {
    author: "taylor_brooks",
    start: "St. Pete Beach",
    end: "USF Campus",
    body: "Leaving the beach at 6:30 PM Sunday. Traffic buffer built in. Text 555-0121 or IG @taylor_brooks. Two seats.",
  },
  {
    author: "sam_rivera",
    start: "Tampa International Airport",
    end: "USF Library",
    body: "Landed at 2:10 PM, curbside pickup by 2:40. Text 555-0197 or IG @sam_rivera. Blue Honda Civic.",
    status: true,
  },
  {
    author: "maya_chen",
    start: "Wesley Chapel",
    end: "Downtown Tampa",
    body: "Weekday carpool leaving at 7:10 AM. Monthly riders welcome. Text 555-0105 or IG @maya_chen. Coffee stop optional.",
  },
  {
    author: "jordan_lee",
    start: "USF Library",
    end: "Lakeland",
    body: "Leaving at 1:00 PM Friday. One seat, $8 gas. Text 555-0168 or IG @jordan_lee. Small backpack only.",
  },
  {
    author: "priya_patel",
    start: "International Plaza",
    end: "Riverview",
    body: "Leaving the mall at 8:45 PM. Trunk space for shopping bags. Text 555-0139 or IG @priya_patel. Can drop near I-75.",
  },
];

const commentSeeds = [
  { postIndex: 0, author: "maya_chen", body: "If the seat is still open, I can be at the library by 4:15." },
  { postIndex: 0, author: "jordan_lee", body: "I have one carry-on and can split gas." },
  { postIndex: 1, author: "priya_patel", body: "Do you have room for a backpack?" },
  { postIndex: 2, author: "diego_martinez", body: "Count me in for Ybor. I'll chip in for parking." },
  { postIndex: 3, author: "jordan_lee", body: "I get off at 6:30. Can you wait until 7:00?" },
  { postIndex: 4, author: "taylor_brooks", body: "Beach day sounds great. I'll bring snacks." },
  { postIndex: 5, author: "sam_rivera", body: "I need a few things too. Can I join?" },
  { postIndex: 6, author: "maya_chen", body: "What time are you passing through Ruskin?" },
  { postIndex: 8, author: "maya_chen", body: "Can I bring a small cooler?" },
  { postIndex: 9, author: "jordan_lee", body: "My flight is at 7:45, so 5:15 works perfectly." },
  { postIndex: 10, author: "priya_patel", body: "Thanks for being a sober driver. I'll bring cash." },
  { postIndex: 12, author: "maya_chen", body: "Landed early. Could you pick me up at 2:20?" },
  { postIndex: 13, author: "diego_martinez", body: "Interested in the weekday carpool. Can we chat?" },
  { postIndex: 15, author: "taylor_brooks", body: "Do you have room for two shopping bags?" },
];

await sequelize.transaction(async (transaction) => {
  const users = {};
  for (const seed of userSeeds) {
    users[seed.username] = await User.create(
      { username: seed.username, email: seed.email, passwordHash },
      { transaction },
    );
  }

  const posts = [];
  for (const [index, seed] of postSeeds.entries()) {
    const post = await Post.create(
      {
        start_location: seed.start,
        end_location: seed.end,
        body: seed.body,
        status: seed.status ?? false,
        userId: users[seed.author].id,
      },
      { transaction },
    );

    // Stagger creation times so an ordered feed has a realistic timeline.
    const createdAt = new Date(Date.now() - (postSeeds.length - index) * 7 * 60 * 60 * 1000);
    post.setDataValue("createdAt", createdAt);
    post.changed("createdAt", true);
    await post.save({ silent: true, transaction });

    posts.push(post);
  }

  for (const [index, seed] of commentSeeds.entries()) {
    const post = posts[seed.postIndex];
    const comment = await Comment.create(
      {
        body: seed.body,
        postId: post.id,
        userId: users[seed.author].id,
      },
      { transaction },
    );

    // Comments land shortly after their post was created.
    const createdAt = new Date(
      new Date(post.createdAt).getTime() + (index + 1) * 20 * 60 * 1000,
    );
    comment.setDataValue("createdAt", createdAt);
    comment.changed("createdAt", true);
    await comment.save({ silent: true, transaction });
  }
});

const [counts] = await sequelize.query(`
  SELECT 'users' AS table_name, COUNT(*) AS rows FROM users
  UNION ALL SELECT 'posts', COUNT(*) FROM posts
  UNION ALL SELECT 'comments', COUNT(*) FROM comments
`);

console.log("Seeded database:", counts);
console.log(`Seeded users all use the password: ${SEED_PASSWORD}`);
console.log("Usernames:", userSeeds.map((user) => user.username).join(", "));

const preview = await Post.findAll({ order: [["createdAt", "DESC"]], limit: 3 });
console.log("Newest posts:");
console.log(JSON.stringify(preview.map((post) => post.toJSON()), null, 2));

await sequelize.close();
