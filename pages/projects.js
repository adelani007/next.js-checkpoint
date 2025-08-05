import Header from '../components/Header'

export default function Projects() {
  const projects = [
    { title: 'Todo App', description: 'A simple task management tool built with MERN stack.' },
    { title: 'E-commerce Site', description: 'An online store with cart and payment integration.' }
  ]

  return (
    <>
      <Header />
      <main className="p-4 text-center">
        <h1 className="text-3xl font-semibold mb-4">Projects</h1>
        {projects.map((project, index) => (
          <div key={index} className="mb-4">
            <h2 className="text-xl font-bold">{project.title}</h2>
            <p className="text-gray-600">{project.description}</p>
          </div>
        ))}
      </main>
    </>
  )
}