import Header from '../components/Header'

export default function About() {
  return (
    <>
      <Header />
      <main className="p-4 text-center">
        <h1 className="text-3xl font-semibold mb-4">About Me</h1>
        <p className="text-gray-700">I'm a full stack developer with experience in React, Node.js, and more.</p>
      </main>
    </>
  )
}