import Header from '../components/Header'

export default function Contact() {
  return (
    <>
      <Header />
      <main className="p-4 text-center max-w-xl mx-auto">
        <h1 className="text-3xl font-semibold mb-4">Contact</h1>
        <p className="text-gray-700 mb-6">
          You can reach me via email at: <a href="mailto:hammedafolabi017@gmail.com" className="text-blue-600 underline">hammedafolabi017@gmail.com</a>
        </p>

        <h2 className="text-2xl font-semibold mb-2">Resume</h2>
        <p className="mb-4">
          View my GitHub profile here: <a href="https://github.com/adelani007" target="_blank" className="text-blue-600 underline">github.com/adelani007</a>
        </p>
        <a href="/resume.pdf" download className="text-white bg-green-600 px-4 py-2 rounded hover:bg-green-700 inline-block mb-8">
          Download My Resume (PDF)
        </a>

        <h2 className="text-2xl font-semibold mb-4">Contact Form</h2>
        <form 
          action="https://formspree.io/f/mayvlrkl" 
          method="POST"
          className="flex flex-col gap-4 text-left"
        >
          <input type="text" name="name" placeholder="Your Name" className="p-2 border rounded" required />
          <input type="email" name="email" placeholder="Your Email" className="p-2 border rounded" required />
          <textarea name="message" placeholder="Your Message" className="p-2 border rounded h-32" required></textarea>
          <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Send Message</button>
        </form>
      </main>
    </>
  )
}