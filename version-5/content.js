// Shared site content, taken from the brochure and the Google reviews it shows.
window.SITE = {
  approach: [
    ["Guaranteed success", "We have helped students achieve multiple 7s and A*s at schools across the world."],
    ["Unmatched experience", "With over 21 years of teaching experience, we bring clarity and understanding to every lesson."],
    ["Multi-curricula expertise", "Specialised instruction for IB, A level, MYP and IGCSE, aimed at the best possible academic performance."],
    ["Extensive resource bank", "Personally curated resources make sure each student's needs are met at every step of learning."],
    ["Comprehensive preparation", "Thorough, all-round preparation for every part of a student's academic journey, from exams to the IA and more."],
    ["Engaging instruction", "Our teaching style makes complex concepts accessible and enjoyable in any maths course."],
    ["Mastery over memorisation", "We build a deep understanding of mathematical concepts, preparing students for exams and for solving real-world problems."],
    ["Global community", "Students from over 30 countries, including India, the UAE, Switzerland, Hong Kong, Singapore, Myanmar, the UK and the US."],
    ["Interpersonal relationships", "We build meaningful relationships with students, offering a supportive and personalised learning experience."],
    ["Goal-focused approach", "Our guidance has helped students meet their targets and reach their dream universities."]
  ],
  curricula: [
    ["IB", "International Baccalaureate Diploma"],
    ["A level", "Mathematics and Further Mathematics"],
    ["MYP", "IB Middle Years Programme"],
    ["IGCSE", "International GCSE"]
  ],
  unis: ["Harvard University", "Stanford University", "Brown University", "Columbia University", "Emory University", "University of Oxford", "London School of Economics", "London Business School", "University of Toronto", "Nanyang Technological University, Singapore"],
  quotes: [
    ["Pariyat Santani", "Best math teacher for the IB you could go to! It's a very welcoming environment for all students who go to him and his teaching style is certain to get you the grades you want!"],
    ["Anshul Srivastava", "I am delighted to share my heartfelt appreciation for Mr. Karnik, my son's Math AA HL teacher. Under his guidance, my son has truly excelled in mathematics. Mr. Karnik is undoubtedly one of the finest Math IB teachers we have met!"],
    ["Vidyadhar Sawant", "Experience from my Son's Tuition class for Maths, 11th & 12th standard - Found Prof. Karnik highly effective in confidence building, making a good understanding of the subject and the result. Thanks."],
    ["Vasudev Pandey", "Professor Karnik's instruction is one of the finest across Mumbai. As a teacher, he is extremely methodical, organised, and kind."],
    ["vedaa", "Learning math with Karnik Sir has been an awesome experience. His classes are super fun, and he has a great way of making tough stuff seem easy. He's always enthusiastic and makes sure everyone gets the hang of things."],
    ["Rahin NOOR", "Excellent tutorials and guidance. Organised study timetable and great motivator! Highly recommend the services Prof Karnik's Pvt tuition."],
    ["A Z", "Great teacher! Helping me to achieve a high grade in further maths. Explains concepts very well. Recommend!"],
    ["Arash Barve", "Loved learning form karnik sir, helped improve my grades by alot, from failing to securing good marks."],
    ["Ranbir Upadhyay", "Engaging in the artistry of mathematics under Professor Karnik's guidance has been truly revelatory."]
  ]
};
window.esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
window.fill = (id, list, tpl) => { const el = document.getElementById(id); if (el) el.innerHTML = list.map(tpl).join(""); };
