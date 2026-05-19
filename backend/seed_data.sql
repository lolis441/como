USE rwanda_history;

-- Insert sample lessons
INSERT INTO lessons (title, content, topic, lesson_order, learning_objective, xp_reward) VALUES
('The Origins of Rwanda', 
'Rwanda, known as the "Land of a Thousand Hills," has a rich history dating back to the pre-colonial era. The earliest inhabitants were the Twa, a pygmy hunter-gatherer people who settled in the region around 1000 BCE. Later, the Hutu agriculturalists and Tutsi pastoralists migrated to the area, establishing the foundations of Rwandan society.

The Kingdom of Rwanda emerged around the 15th century, with a sophisticated political system centered around the King (Mwami). The monarchy was highly organized, with a complex hierarchy of chiefs and administrators who helped govern the territory.

Traditional Rwandan society was characterized by a system of clientage known as "ubuhake," where Tutsi patrons provided cattle to Hutu clients in exchange for labor and loyalty. This system, while hierarchical, maintained social cohesion and interdependence between the groups.

The pre-colonial period saw Rwanda develop unique cultural practices, including oral traditions, poetry, and the famous Intore dance. The kingdom also developed impressive iron-working skills and agricultural techniques that allowed it to thrive in the mountainous terrain.', 
'pre-colonial', 1, 
'Understand the early origins and social structure of pre-colonial Rwanda', 15),

('The Rwandan Kingdom', 
'By the 19th century, the Kingdom of Rwanda had reached its zenith under rulers like King Rwabugiri (1867-1895). The kingdom expanded its territory and established a highly centralized administrative system.

King Rwabugiri implemented significant reforms that strengthened the monarchy. He created a standing army, established provincial boundaries, and developed a tax system based on cattle and agricultural produce. His reign also saw the codification of many traditional laws and customs.

The kingdom was divided into provinces, each overseen by a chief appointed by the Mwami. These chiefs were responsible for collecting taxes, maintaining order, and organizing labor for royal projects. The administrative system was remarkably efficient for its time.

Rwandan society during this period was highly stratified but also flexible. While the Tutsi generally held political power, individual Hutu could gain prominence through wealth or service to the crown. The boundaries between ethnic groups were more porous than they would later become.', 
'pre-colonial', 2, 
'Learn about the structure and governance of the traditional Rwandan kingdom', 15),

('Arrival of Europeans', 
'The late 19th century marked the beginning of European contact with Rwanda. The first Europeans to explore the region were German explorers, followed by Catholic missionaries who arrived in the 1880s.

The missionaries, particularly the White Fathers, had a profound impact on Rwandan society. They introduced Christianity, Western education, and written language. They also began to document Rwandan history and customs, creating some of the first written records of the kingdom.

In 1890, Rwanda became part of German East Africa following the Berlin Conference. However, German control was initially indirect, ruling through the existing monarchy. The Germans were more interested in Rwanda as a potential source of resources than in direct administration.

This period saw the beginning of significant changes to Rwandan society. Western education created new opportunities for some Rwandans, while Christianity began to challenge traditional beliefs and practices.', 
'colonial', 1, 
'Understand how European contact began to transform Rwandan society', 15),

('Belgian Colonial Rule', 
'After World War I, Rwanda came under Belgian control as part of the League of Nations mandate system. Belgian rule was more direct and interventionist than German administration had been.

The Belgians introduced significant changes to Rwandan society. They expanded the education system, improved infrastructure, and introduced cash crops like coffee. However, they also implemented policies that would have lasting consequences.

Most notably, the Belgians institutionalized ethnic divisions. In 1933, they introduced identity cards that classified every Rwandan as Hutu, Tutsi, or Twa. This rigid classification system replaced the more fluid social categories that had previously existed.

The Belgians favored the Tutsi for administrative positions, believing them to be more "European" and capable. This policy created resentment among the Hutu majority and hardened ethnic divisions that would later contribute to conflict.', 
'colonial', 2, 
'Learn about Belgian colonial policies and their impact on Rwandan society', 15),

('The Path to Independence', 
'After World War II, calls for independence grew throughout Africa, and Rwanda was no exception. The 1950s saw the emergence of political movements advocating for self-rule.

Two main political parties emerged: PARMEHUTU, led by Grégoire Kayibanda, which represented Hutu interests, and UNAR, which was more Tutsi-dominated and favored a continuation of the monarchy.

The period leading to independence was marked by increasing ethnic tensions. The Hutu majority, frustrated with Tutsi dominance and Belgian favoritism, began demanding greater political power. This led to violent clashes, particularly in 1959.

In 1961, a referendum abolished the monarchy and established a republic. Rwanda gained independence on July 1, 1962, with Grégoire Kayibanda as its first president. However, the ethnic tensions that had emerged during the colonial period would continue to shape the nation''s future.', 
'independence', 1, 
'Understand the events that led to Rwandan independence', 20),

('Post-Independence Challenges', 
'The first years of independence were challenging for Rwanda. The new government faced the task of building a nation from scratch, with limited resources and deep ethnic divisions.

President Kayibanda established a one-party state dominated by Hutu from the central region. This led to resentment among other groups, particularly Tutsi who faced discrimination in employment and education.

In 1973, Major General Juvénal Habyarimana seized power in a bloodless coup. He initially promised national unity and reconciliation, establishing MRND as the sole political party. However, ethnic tensions continued to simmer beneath the surface.

The 1980s brought economic challenges as coffee prices fell on world markets. This economic pressure, combined with political repression, created conditions that would eventually lead to crisis.', 
'independence', 2, 
'Learn about the challenges Rwanda faced after gaining independence', 20);

-- Insert questions for each lesson
-- Lesson 1 Questions
INSERT INTO questions (lesson_id, question_text, question_type, question_order) VALUES
(1, 'Who were the earliest inhabitants of Rwanda?', 'multiple_choice', 1),
(1, 'What was the system of clientage called in traditional Rwandan society?', 'multiple_choice', 2),
(1, 'When did the Kingdom of Rwanda emerge?', 'multiple_choice', 3);

INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(1, 'The Twa', 1),
(1, 'The Hutu', 0),
(1, 'The Tutsi', 0),
(1, 'The Europeans', 0),
(2, 'Ubuhake', 1),
(2, 'Umwami', 0),
(2, 'Intore', 0),
(2, 'Gacaca', 0),
(3, 'Around the 15th century', 1),
(3, 'Around the 10th century', 0),
(3, 'Around the 18th century', 0),
(3, 'Around the 20th century', 0);

-- Lesson 2 Questions
INSERT INTO questions (lesson_id, question_text, question_type, question_order) VALUES
(2, 'Who was King Rwabugiri?', 'multiple_choice', 1),
(2, 'What administrative system did the kingdom use?', 'multiple_choice', 2),
(2, 'True or False: Rwandan society was completely rigid with no social mobility', 'true_false', 3);

INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(4, 'A powerful 19th century king who expanded the kingdom', 1),
(4, 'The first European explorer in Rwanda', 0),
(4, 'The leader of the independence movement', 0),
(4, 'The first president of independent Rwanda', 0),
(5, 'Provinces overseen by chiefs appointed by the Mwami', 1),
(5, 'Direct democratic elections', 0),
(5, 'Tribal councils with equal representation', 0),
(5, 'Military governors controlling each region', 0),
(6, 'False', 1),
(6, 'True', 0);

-- Lesson 3 Questions
INSERT INTO questions (lesson_id, question_text, question_type, question_order) VALUES
(3, 'Who were the first European missionaries in Rwanda?', 'multiple_choice', 1),
(3, 'What did Rwanda become part of in 1890?', 'multiple_choice', 2),
(3, 'What did the missionaries introduce to Rwanda?', 'multiple_choice', 3);

INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(7, 'The White Fathers (Catholic missionaries)', 1),
(7, 'Anglican missionaries from England', 0),
(7, 'Dutch Reformed Church missionaries', 0),
(7, 'American Baptist missionaries', 0),
(8, 'German East Africa', 1),
(8, 'British East Africa', 0),
(8, 'French Congo', 0),
(8, 'Belgian Congo', 0),
(9, 'Christianity, Western education, and written language', 1),
(9, 'Industrial machinery and factories', 0),
(9, 'Railway systems and steam engines', 0),
(9, 'Modern banking and currency', 0);

-- Lesson 4 Questions
INSERT INTO questions (lesson_id, question_text, question_type, question_order) VALUES
(4, 'When did Belgium gain control of Rwanda?', 'multiple_choice', 1),
(4, 'What did the Belgians introduce in 1933?', 'multiple_choice', 2),
(4, 'Which group did the Belgians favor for administrative positions?', 'multiple_choice', 3);

INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(10, 'After World War I', 1),
(10, 'After World War II', 0),
(10, 'During the Berlin Conference', 0),
(10, 'Before World War I', 0),
(11, 'Identity cards classifying people as Hutu, Tutsi, or Twa', 1),
(11, 'Universal voting rights for all citizens', 0),
(11, 'Free education for all children', 0),
(11, 'Industrial development programs', 0),
(12, 'The Tutsi', 1),
(12, 'The Hutu', 0),
(12, 'The Twa', 0),
(12, 'All ethnic groups equally', 0);

-- Lesson 5 Questions
INSERT INTO questions (lesson_id, question_text, question_type, question_order) VALUES
(5, 'Who led the PARMEHUTU party?', 'multiple_choice', 1),
(5, 'What happened in 1959?', 'multiple_choice', 2),
(5, 'When did Rwanda gain independence?', 'multiple_choice', 3);

INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(13, 'Grégoire Kayibanda', 1),
(13, 'Juvénal Habyarimana', 0),
(13, 'Paul Kagame', 0),
(13, 'King Kigeli V', 0),
(14, 'Violent ethnic clashes and political unrest', 1),
(14, 'A peaceful transition to democracy', 0),
(14, 'Economic prosperity and growth', 0),
(14, 'The establishment of a monarchy', 0),
(15, 'July 1, 1962', 1),
(15, 'January 1, 1960', 0),
(15, 'December 25, 1961', 0),
(15, 'June 30, 1963', 0);

-- Lesson 6 Questions
INSERT INTO questions (lesson_id, question_text, question_type, question_order) VALUES
(6, 'Who seized power in 1973?', 'multiple_choice', 1),
(6, 'What challenges did Rwanda face in the 1980s?', 'multiple_choice', 2),
(6, 'True or False: The first years of independence were peaceful and prosperous', 'true_false', 3);

INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(16, 'Major General Juvénal Habyarimana', 1),
(16, 'Grégoire Kayibanda', 0),
(16, 'Paul Kagame', 0),
(16, 'King Kigeli V', 0),
(17, 'Falling coffee prices and economic pressure', 1),
(17, 'Industrial growth and prosperity', 0),
(17, 'Agricultural surplus and wealth', 0),
(17, 'Tourism boom and development', 0),
(18, 'False', 1),
(18, 'True', 0);
