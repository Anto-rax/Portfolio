export default function Skills() {
  const skills = ['C#','ASP.NET Core','Web API','MongoDB','SQL Server','Flutter','Azure'];
  return (
    <section className="p-10">
      <h2 className="text-3xl font-bold mb-4">Skills</h2>
      <div className="flex flex-wrap gap-3">
        {skills.map(s => (
          <span key={s} className="px-4 py-2 bg-sky-500 rounded-xl">{s}</span>
        ))}
      </div>
    </section>
  );
}