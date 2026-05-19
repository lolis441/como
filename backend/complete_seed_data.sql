-- COMPLETE SEED DATA FOR RWANDA HISTORY LEARNING APP
-- Run this file after creating the database and tables

USE rwanda_history;

-- =====================================================
-- INSERT 6 HISTORY LESSONS WITH IMAGES AND CONTENT
-- =====================================================

INSERT INTO lessons (title, content, topic, lesson_order, image_url, learning_objective, xp_reward) VALUES
('The Origins of Rwanda', 
'🏔️ Rwanda, known as the "Land of a Thousand Hills," has a rich history dating back thousands of years.

📜 The earliest inhabitants were the **Twa**, a pygmy hunter-gatherer people who settled in the region around 1000 BCE. They were later joined by **Hutu** agriculturalists and **Tutsi** pastoralists who migrated to the area.

👑 The Kingdom of Rwanda emerged around the **15th century**, with a sophisticated political system centered around the King (Mwami). The monarchy was highly organized with a complex hierarchy of chiefs.

🤝 Traditional society used a system called **"ubuhake"** - a form of clientage where Tutsi patrons provided cattle to Hutu clients in exchange for labor and loyalty. This maintained social cohesion.

🎭 The pre-colonial period saw Rwanda develop unique cultural practices, including:
- Oral traditions and poetry
- The famous Intore dance
- Impressive iron-working skills
- Advanced agricultural techniques

Rwanda thrived in the mountainous terrain, developing a distinct identity that would endure for centuries.', 
'pre-colonial', 1, 
'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80', 
'Understand the early origins and social structure of pre-colonial Rwanda\'s', 15),

('The Rwandan Kingdom', 
'⚔️ By the 19th century, the Kingdom of Rwanda reached its peak under **King Rwabugiri** (1867-1895).

👑 **King Rwabugiri''s Reforms:**
- Created a standing army for defense
- Established clear provincial boundaries
- Developed a tax system based on cattle and crops
- Codified traditional laws and customs

🏛️ **Administrative Structure:**
The kingdom was divided into provinces, each overseen by a chief appointed by the Mwami. These chiefs collected taxes, maintained order, and organized labor for royal projects.

⚖️ **Social Mobility:**
While stratified, Rwandan society was flexible. Individual Hutu could gain prominence through:
- Wealth accumulation
- Service to the crown
- Marriage alliances
- Military achievements

🌍 **Regional Power:**
The kingdom controlled significant territory and maintained diplomatic relations with neighboring states. It was known for its military prowess and administrative efficiency.', 
'pre-colonial', 2, 
'https://images.unsplash.com/photo-1605548230624-8d2d639e7021?w=800&q=80',
'Learn about the structure and governance of the traditional Rwandan kingdom', 15),

('Arrival of Europeans', 
'🚢 The late 19th century marked the beginning of European contact with Rwanda.

📅 **Key Dates:**
- **1890**: Rwanda becomes part of German East Africa
- **1880s**: Catholic missionaries (White Fathers) arrive
- **1894**: First European explorers document the kingdom

⛪ **Missionary Impact:**
The White Fathers introduced:
- Christianity and Catholic schools
- Western education systems
- Written language (Latin script)
- First written records of Rwandan history

🇩🇪 **German Rule (1890-1916):**
- Indirect rule through the monarchy
- Interest in resources over administration
- Minimal interference in local customs
- Established first colonial stations

📚 **Cultural Documentation:**
Missionaries began recording:
- Oral histories and genealogies
- Traditional customs and laws
- Kinyarwanda language
- Rwandan art and music

This period began significant transformations that would reshape Rwandan society.', 
'colonial', 1, 
'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800&q=80',
'Understand how European contact began to transform Rwandan society', 15),

('Belgian Colonial Rule', 
'🇧🇪 After WWI, Rwanda came under Belgian control (1916-1962).

🏗️ **Belgian Changes:**
- Expanded education system
- Built infrastructure (roads, hospitals)
- Introduced cash crops (coffee, tea)
- Modernized administration

⚠️ **Harmful Policies:**
The Belgians made catastrophic decisions:
- **1933**: Introduced rigid ethnic identity cards
- Classified every Rwandan as Hutu (85%), Tutsi (14%), or Twa (1%)
- Replaced fluid social categories with fixed ethnic labels

🎓 **Educational Favoritism:**
- Tutsi favored for administrative jobs
- Believed Tutsi were more "European"
- Created resentment among Hutu majority
- Limited Hutu access to higher education

💥 **Lasting Damage:**
These policies:
- Hardened ethnic divisions
- Created lasting inequalities
- Set stage for future conflict
- Destroyed traditional social flexibility

The Belgian era left deep scars on Rwandan society.', 
'colonial', 2, 
'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
'Learn about Belgian colonial policies and their devastating impact on Rwandan society', 15),

('The Path to Independence', 
'✊ After WWII, independence movements swept across Africa.

🏛️ **Political Parties Emerge:**
- **PARMEHUTU** (Party of the Hutu Emancipation Movement)
  - Led by Grégoire Kayibanda
  - Represented Hutu majority interests
  - Advocated for democratic rights
  
- **UNAR** (National Union of Rwandan People)
  - Tutsi-dominated
  - Favored monarchy continuation
  - Wanted gradual reform

🔥 **Rising Tensions (1950s):**
- 1959: Violent ethnic clashes
- Hutu majority demanded political power
- Tutsi feared loss of privileges
- Belgian authorities struggled to maintain order

🗳️ **1959 Referendum:**
- Monarchy abolished
- Republic established
- Democratic elections promised

🎉 **July 1, 1962:**
- Rwanda gains independence!
- Grégoire Kayibanda becomes first president
- New constitution adopted
- Hope for peaceful future

However, deep ethnic divisions remained unresolved.', 
'independence', 1, 
'https://images.unsplash.com/photo-1529245019870-59b249281fd3?w=800&q=80',
'Understand the events that led to Rwandan independence', 20),

('Post-Independence Challenges', 
'🏛️ The First Republic (1962-1973) faced enormous challenges.

👨‍💼 **Kayibanda Era:**
- Established one-party state
- MRND (National Republican Movement)
- Centralized power among Hutu elite
- Discrimination against Tutsi continued

⚡ **1973 Coup:**
- Major General Juvénal Habyarimana seizes power
- Promised national unity
- Established Second Republic
- Maintained authoritarian rule

📉 **1980s Economic Crisis:**
- Coffee prices collapsed worldwide
- Foreign debt increased dramatically
- Economic hardship for citizens
- Political repression continued

🌍 **Regional Context:**
- Rwandan refugees in neighboring countries
- Tutsi exiles formed rebel groups
- Cold War politics influenced region
- International pressure for reform

⏰ **Buildup to Crisis:**
By the late 1980s:
- Economy in shambles
- Political opposition growing
- Regional tensions escalating
- International community watching

The stage was set for the dramatic events of the 1990s.', 
'independence', 2, 
'https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?w=800&q=80',
'Learn about the challenges Rwanda faced in its first decades of independence', 20);

-- =====================================================
-- QUIZ QUESTIONS AND ANSWERS FOR LESSON 1: ORIGINS
-- =====================================================

INSERT INTO questions (lesson_id, question_text, question_type, question_order) VALUES
(1, 'Who were the earliest inhabitants of Rwanda?', 'multiple_choice', 1),
(1, 'When did the Kingdom of Rwanda emerge?', 'multiple_choice', 2),
(1, 'What was the system of clientage called?', 'multiple_choice', 3);

INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(1, 'The Twa', 1),
(1, 'The Hutu', 0),
(1, 'The Tutsi', 0),

(2, 'Around the 15th century', 1),
(2, 'Around the 10th century', 0),
(2, 'Around the 20th century', 0),

(3, 'Ubuhake', 1),
(3, 'Umwami', 0),
(3, 'Intore', 0);

-- =====================================================
-- QUIZ QUESTIONS AND ANSWERS FOR LESSON 2: KINGDOM
-- =====================================================

INSERT INTO questions (lesson_id, question_text, question_type, question_order) VALUES
(2, 'Who was the powerful 19th century king?', 'multiple_choice', 1),
(2, 'What did King Rwabugiri create?', 'multiple_choice', 2),
(2, 'Could Hutu gain prominence in society?', 'true_false', 3);

INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(4, 'King Rwabugiri', 1),
(4, 'King Kigeli', 0),
(4, 'President Kayibanda', 0),

(5, 'A standing army', 1),
(5, 'A parliament', 0),
(5, 'A university', 0),

(6, 'True', 1),
(6, 'False', 0);

-- =====================================================
-- QUIZ QUESTIONS AND ANSWERS FOR LESSON 3: EUROPEANS
-- =====================================================

INSERT INTO questions (lesson_id, question_text, question_type, question_order) VALUES
(3, 'When did Rwanda become part of German East Africa?', 'multiple_choice', 1),
(3, 'Who were the Catholic missionaries that arrived?', 'multiple_choice', 2),
(3, 'Did Germany use direct or indirect rule?', 'multiple_choice', 3);

INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(7, '1890', 1),
(7, '1900', 0),
(7, '1880', 0),

(8, 'White Fathers', 1),
(8, 'Jesuits', 0),
(8, 'Benedictines', 0),

(9, 'Indirect rule', 1),
(9, 'Direct rule', 0),
(9, 'Military occupation', 0);

-- =====================================================
-- QUIZ QUESTIONS AND ANSWERS FOR LESSON 4: BELGIANS
-- =====================================================

INSERT INTO questions (lesson_id, question_text, question_type, question_order) VALUES
(4, 'When did Belgium take control of Rwanda?', 'multiple_choice', 1),
(4, 'What harmful policy did Belgium introduce in 1933?', 'multiple_choice', 2),
(4, 'Did Belgium favor Hutu or Tutsi for administration?', 'multiple_choice', 3);

INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(10, '1916', 1),
(10, '1908', 0),
(10, '1922', 0),

(11, 'Ethnic identity cards', 1),
(11, 'Voting rights', 0),
(11, 'Land redistribution', 0),

(12, 'Tutsi', 1),
(12, 'Hutu', 0),
(12, 'Neither', 0);

-- =====================================================
-- QUIZ QUESTIONS AND ANSWERS FOR LESSON 5: INDEPENDENCE
-- =====================================================

INSERT INTO questions (lesson_id, question_text, question_type, question_order) VALUES
(5, 'When did Rwanda gain independence?', 'multiple_choice', 1),
(5, 'Who became the first president?', 'multiple_choice', 2),
(5, 'Was the monarchy abolished before independence?', 'true_false', 3);

INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(13, 'July 1, 1962', 1),
(13, 'January 1, 1960', 0),
(13, 'December 31, 1963', 0),

(14, 'Grégoire Kayibanda', 1),
(14, 'Juvénal Habyarimana', 0),
(14, 'King Kigeli', 0),

(15, 'True', 1),
(15, 'False', 0);

-- =====================================================
-- QUIZ QUESTIONS AND ANSWERS FOR LESSON 6: POST-INDEPENDENCE
-- =====================================================

INSERT INTO questions (lesson_id, question_text, question_type, question_order) VALUES
(6, 'Who led the 1973 coup?', 'multiple_choice', 1),
(6, 'What caused the economic crisis in the 1980s?', 'multiple_choice', 2),
(6, 'Was the First Republic democratic?', 'true_false', 3);

INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(16, 'Juvénal Habyarimana', 1),
(16, 'Grégoire Kayibanda', 0),
(16, 'Paul Kagame', 0),

(17, 'Coffee price collapse', 1),
(17, 'War', 0),
(17, 'Drought', 0),

(18, 'False', 1),
(18, 'True', 0);

-- =====================================================
-- DATA IMPORT COMPLETE!
-- Now refresh your browser to see all lessons and quizzes
-- =====================================================
