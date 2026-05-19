const mysql = require('mysql2/promise');
require('dotenv').config();

async function importData() {
  try {
    // Connect to database
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: 'rwanda_history'
    });

    console.log('✅ Connected to database\n');

    // Check if lessons already exist
    const [existing] = await connection.execute('SELECT COUNT(*) as count FROM lessons');
    if (existing[0].count > 0) {
      console.log('⚠️  Lessons already exist. Skipping import.');
      console.log('   To re-import, delete existing data first.\n');
      await connection.end();
      return;
    }

    console.log('📚 Importing 6 History Lessons...\n');

    // Insert Lessons
    const lessons = [
      {
        title: 'The Origins of Rwanda',
        content: `🏔️ Rwanda, known as the "Land of a Thousand Hills," has a rich history dating back thousands of years.

📜 The earliest inhabitants were the **Twa**, a pygmy hunter-gatherer people who settled in the region around 1000 BCE. They were later joined by **Hutu** agriculturalists and **Tutsi** pastoralists who migrated to the area.

👑 The Kingdom of Rwanda emerged around the **15th century**, with a sophisticated political system centered around the King (Mwami). The monarchy was highly organized with a complex hierarchy of chiefs.

🤝 Traditional society used a system called **"ubuhake"** - a form of clientage where Tutsi patrons provided cattle to Hutu clients in exchange for labor and loyalty.

🎭 The pre-colonial period saw Rwanda develop unique cultural practices:
• Oral traditions and poetry
• The famous Intore dance
• Impressive iron-working skills
• Advanced agricultural techniques`,
        topic: 'pre-colonial',
        lesson_order: 1,
        image_url: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80',
        learning_objective: 'Understand the early origins and social structure of pre-colonial Rwanda',
        xp_reward: 15
      },
      {
        title: 'The Rwandan Kingdom',
        content: `⚔️ By the 19th century, the Kingdom of Rwanda reached its peak under **King Rwabugiri** (1867-1895).

👑 **King Rwabugiri's Reforms:**
• Created a standing army for defense
• Established clear provincial boundaries
• Developed a tax system based on cattle and crops
• Codified traditional laws and customs

🏛️ **Administrative Structure:**
The kingdom was divided into provinces, each overseen by a chief appointed by the Mwami.

⚖️ **Social Mobility:**
Individual Hutu could gain prominence through wealth accumulation, service to the crown, marriage alliances, and military achievements.

🌍 **Regional Power:**
The kingdom controlled significant territory and maintained diplomatic relations with neighboring states.`,
        topic: 'pre-colonial',
        lesson_order: 2,
        image_url: 'https://images.unsplash.com/photo-1605548230624-8d2d639e7021?w=800&q=80',
        learning_objective: 'Learn about the structure and governance of the traditional Rwandan kingdom',
        xp_reward: 15
      },
      {
        title: 'Arrival of Europeans',
        content: `🚢 The late 19th century marked the beginning of European contact with Rwanda.

📅 **Key Dates:**
• **1890**: Rwanda becomes part of German East Africa
• **1880s**: Catholic missionaries (White Fathers) arrive
• **1894**: First European explorers document the kingdom

⛪ **Missionary Impact:**
The White Fathers introduced Christianity, Catholic schools, Western education, written language, and first written records of Rwandan history.

🇩🇪 **German Rule (1890-1916):**
• Indirect rule through the monarchy
• Interest in resources over administration
• Minimal interference in local customs

📚 **Cultural Documentation:**
Missionaries began recording oral histories, traditional customs, Kinyarwanda language, and Rwandan art and music.`,
        topic: 'colonial',
        lesson_order: 1,
        image_url: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800&q=80',
        learning_objective: 'Understand how European contact began to transform Rwandan society',
        xp_reward: 15
      },
      {
        title: 'Belgian Colonial Rule',
        content: `🇧🇪 After WWI, Rwanda came under Belgian control (1916-1962).

🏗️ **Belgian Changes:**
• Expanded education system
• Built infrastructure (roads, hospitals)
• Introduced cash crops (coffee, tea)
• Modernized administration

⚠️ **Harmful Policies:**
The Belgians made catastrophic decisions:
• **1933**: Introduced rigid ethnic identity cards
• Classified every Rwandan as Hutu (85%), Tutsi (14%), or Twa (1%)
• Replaced fluid social categories with fixed ethnic labels

🎓 **Educational Favoritism:**
• Tutsi favored for administrative jobs
• Believed Tutsi were more "European"
• Created resentment among Hutu majority

💥 **Lasting Damage:**
These policies hardened ethnic divisions, created lasting inequalities, and destroyed traditional social flexibility.`,
        topic: 'colonial',
        lesson_order: 2,
        image_url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
        learning_objective: 'Learn about Belgian colonial policies and their devastating impact on Rwandan society',
        xp_reward: 15
      },
      {
        title: 'The Path to Independence',
        content: `✊ After WWII, independence movements swept across Africa.

🏛️ **Political Parties Emerge:**
• **PARMEHUTU** (Party of the Hutu Emancipation Movement)
  - Led by Grégoire Kayibanda
  - Represented Hutu majority interests

• **UNAR** (National Union of Rwandan People)
  - Tutsi-dominated
  - Favored monarchy continuation

🔥 **Rising Tensions (1950s):**
• 1959: Violent ethnic clashes
• Hutu majority demanded political power
• Belgian authorities struggled to maintain order

🗳️ **1959 Referendum:**
• Monarchy abolished
• Republic established

🎉 **July 1, 1962:**
• Rwanda gains independence!
• Grégoire Kayibanda becomes first president`,
        topic: 'independence',
        lesson_order: 1,
        image_url: 'https://images.unsplash.com/photo-1529245019870-59b249281fd3?w=800&q=80',
        learning_objective: 'Understand the events that led to Rwandan independence',
        xp_reward: 20
      },
      {
        title: 'Post-Independence Challenges',
        content: `🏛️ The First Republic (1962-1973) faced enormous challenges.

👨‍💼 **Kayibanda Era:**
• Established one-party state
• Centralized power among Hutu elite
• Discrimination against Tutsi continued

⚡ **1973 Coup:**
• Major General Juvénal Habyarimana seizes power
• Promised national unity
• Established Second Republic

📉 **1980s Economic Crisis:**
• Coffee prices collapsed worldwide
• Foreign debt increased dramatically
• Economic hardship for citizens

🌍 **Regional Context:**
• Rwandan refugees in neighboring countries
• Tutsi exiles formed rebel groups
• Cold War politics influenced region

⏰ **Buildup to Crisis:**
By the late 1980s, the stage was set for the dramatic events of the 1990s.`,
        topic: 'independence',
        lesson_order: 2,
        image_url: 'https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?w=800&q=80',
        learning_objective: 'Learn about the challenges Rwanda faced in its first decades of independence',
        xp_reward: 20
      }
    ];

    for (const lesson of lessons) {
      const [result] = await connection.execute(
        `INSERT INTO lessons (title, content, topic, lesson_order, image_url, learning_objective, xp_reward) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [lesson.title, lesson.content, lesson.topic, lesson.lesson_order, 
         lesson.image_url, lesson.learning_objective, lesson.xp_reward]
      );
      console.log(`   ✅ ${lesson.title}`);
    }

    console.log('\n📝 Importing Quiz Questions...\n');

    // Insert Questions and Answers for Lesson 1
    const quizData = [
      // Lesson 1 Questions
      { lesson_id: 1, question: 'Who were the earliest inhabitants of Rwanda?', 
        type: 'multiple_choice', order: 1,
        answers: [
          { text: 'The Twa', correct: true },
          { text: 'The Hutu', correct: false },
          { text: 'The Tutsi', correct: false }
        ]
      },
      { lesson_id: 1, question: 'When did the Kingdom of Rwanda emerge?', 
        type: 'multiple_choice', order: 2,
        answers: [
          { text: 'Around the 15th century', correct: true },
          { text: 'Around the 10th century', correct: false },
          { text: 'Around the 20th century', correct: false }
        ]
      },
      { lesson_id: 1, question: 'What was the system of clientage called?', 
        type: 'multiple_choice', order: 3,
        answers: [
          { text: 'Ubuhake', correct: true },
          { text: 'Umwami', correct: false },
          { text: 'Intore', correct: false }
        ]
      },
      // Lesson 2 Questions
      { lesson_id: 2, question: 'Who was the powerful 19th century king?', 
        type: 'multiple_choice', order: 1,
        answers: [
          { text: 'King Rwabugiri', correct: true },
          { text: 'King Kigeli', correct: false },
          { text: 'President Kayibanda', correct: false }
        ]
      },
      { lesson_id: 2, question: 'What did King Rwabugiri create?', 
        type: 'multiple_choice', order: 2,
        answers: [
          { text: 'A standing army', correct: true },
          { text: 'A parliament', correct: false },
          { text: 'A university', correct: false }
        ]
      },
      { lesson_id: 2, question: 'Could Hutu gain prominence in society?', 
        type: 'true_false', order: 3,
        answers: [
          { text: 'True', correct: true },
          { text: 'False', correct: false }
        ]
      },
      // Lesson 3 Questions
      { lesson_id: 3, question: 'When did Rwanda become part of German East Africa?', 
        type: 'multiple_choice', order: 1,
        answers: [
          { text: '1890', correct: true },
          { text: '1900', correct: false },
          { text: '1880', correct: false }
        ]
      },
      { lesson_id: 3, question: 'Who were the Catholic missionaries that arrived?', 
        type: 'multiple_choice', order: 2,
        answers: [
          { text: 'White Fathers', correct: true },
          { text: 'Jesuits', correct: false },
          { text: 'Benedictines', correct: false }
        ]
      },
      { lesson_id: 3, question: 'Did Germany use direct or indirect rule?', 
        type: 'multiple_choice', order: 3,
        answers: [
          { text: 'Indirect rule', correct: true },
          { text: 'Direct rule', correct: false },
          { text: 'Military occupation', correct: false }
        ]
      },
      // Lesson 4 Questions
      { lesson_id: 4, question: 'When did Belgium take control of Rwanda?', 
        type: 'multiple_choice', order: 1,
        answers: [
          { text: '1916', correct: true },
          { text: '1908', correct: false },
          { text: '1922', correct: false }
        ]
      },
      { lesson_id: 4, question: 'What harmful policy did Belgium introduce in 1933?', 
        type: 'multiple_choice', order: 2,
        answers: [
          { text: 'Ethnic identity cards', correct: true },
          { text: 'Voting rights', correct: false },
          { text: 'Land redistribution', correct: false }
        ]
      },
      { lesson_id: 4, question: 'Did Belgium favor Hutu or Tutsi for administration?', 
        type: 'multiple_choice', order: 3,
        answers: [
          { text: 'Tutsi', correct: true },
          { text: 'Hutu', correct: false },
          { text: 'Neither', correct: false }
        ]
      },
      // Lesson 5 Questions
      { lesson_id: 5, question: 'When did Rwanda gain independence?', 
        type: 'multiple_choice', order: 1,
        answers: [
          { text: 'July 1, 1962', correct: true },
          { text: 'January 1, 1960', correct: false },
          { text: 'December 31, 1963', correct: false }
        ]
      },
      { lesson_id: 5, question: 'Who became the first president?', 
        type: 'multiple_choice', order: 2,
        answers: [
          { text: 'Grégoire Kayibanda', correct: true },
          { text: 'Juvénal Habyarimana', correct: false },
          { text: 'King Kigeli', correct: false }
        ]
      },
      { lesson_id: 5, question: 'Was the monarchy abolished before independence?', 
        type: 'true_false', order: 3,
        answers: [
          { text: 'True', correct: true },
          { text: 'False', correct: false }
        ]
      },
      // Lesson 6 Questions
      { lesson_id: 6, question: 'Who led the 1973 coup?', 
        type: 'multiple_choice', order: 1,
        answers: [
          { text: 'Juvénal Habyarimana', correct: true },
          { text: 'Grégoire Kayibanda', correct: false },
          { text: 'Paul Kagame', correct: false }
        ]
      },
      { lesson_id: 6, question: 'What caused the economic crisis in the 1980s?', 
        type: 'multiple_choice', order: 2,
        answers: [
          { text: 'Coffee price collapse', correct: true },
          { text: 'War', correct: false },
          { text: 'Drought', correct: false }
        ]
      },
      { lesson_id: 6, question: 'Was the First Republic democratic?', 
        type: 'true_false', order: 3,
        answers: [
          { text: 'False', correct: true },
          { text: 'True', correct: false }
        ]
      }
    ];

    for (const quiz of quizData) {
      const [qResult] = await connection.execute(
        `INSERT INTO questions (lesson_id, question_text, question_type, question_order) 
         VALUES (?, ?, ?, ?)`,
        [quiz.lesson_id, quiz.question, quiz.type, quiz.order]
      );
      
      const questionId = qResult.insertId;
      
      for (const answer of quiz.answers) {
        await connection.execute(
          `INSERT INTO answers (question_id, answer_text, is_correct) VALUES (?, ?, ?)`,
          [questionId, answer.text, answer.correct]
        );
      }
    }
    console.log(`   ✅ 18 quiz questions imported\n`);

    await connection.end();
    
    console.log('🎉 ============================================');
    console.log('✅ ALL DATA IMPORTED SUCCESSFULLY!');
    console.log('🎉 ============================================');
    console.log('\n📚 6 History Lessons');
    console.log('📝 18 Quiz Questions');
    console.log('🖼️  6 Images');
    console.log('\n👉 Now refresh your browser to see everything!');
    console.log('👉 Visit: http://localhost:5173/dashboard\n');
    
  } catch (error) {
    console.error('\n❌ Import failed:', error.message);
    console.log('\n💡 Make sure:');
    console.log('   1. MySQL is running');
    console.log('   2. Database "rwanda_history" exists');
    console.log('   3. Tables are created (run database.sql first)');
  }
}

importData();
