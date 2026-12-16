import '@/styles/cambridge-exam-options.css';

const groups = [
  { title: 'Young Learners English', exams: [
    { name: 'Starters', level: 'Pre A1', description: 'Primii pași în limba engleză' },
    { name: 'Movers', level: 'A1', description: 'Nivel introductiv sau de descoperire' },
    { name: 'Flyers', level: 'A2', description: 'Nivel elementar sau de supraviețuire' },
  ] },
  { title: 'General English and for Schools', exams: [
    { name: 'Key', fullName: 'Key / Key for Schools (anterior KET)', level: 'A2', description: 'Nivel elementar sau de supraviețuire' },
    { name: 'Preliminary', fullName: 'Preliminary / Preliminary for Schools (anterior PET)', level: 'B1', description: 'Nivel intermediar' },
    { name: 'First', fullName: 'First / First for Schools (anterior FCE)', level: 'B2', description: 'Nivel independent sau intermediar superior' },
  ] },
  { title: 'Academic and Professional English', exams: [
    { name: 'Advanced', fullName: 'Cambridge English (anterior CAE)', level: 'C1', description: 'Nivel avansat' },
    { name: 'Proficiency', fullName: 'Cambridge English (anterior CPE)', level: 'C2', description: 'Nivel experimentat sau expert' },
  ] },
];

export default function CambridgeExamOptions() {
  return <div className="cambridge-exam-options">
    {groups.map(group => <section key={group.title} className="cambridge-exam-group" aria-label={group.title}>
      <h3>{group.title}</h3>
      <dl>
        {group.exams.map(exam => <div key={exam.name} className="cambridge-exam-row">
          <dt><strong>{exam.name}</strong>{'fullName' in exam && <span>{exam.fullName}</span>}</dt>
          <dd><span className="cambridge-exam-level" aria-label={`Nivel ${exam.level}`}>{exam.level}</span><span>{exam.description}</span></dd>
        </div>)}
      </dl>
    </section>)}
  </div>;
}
