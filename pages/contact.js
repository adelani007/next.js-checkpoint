import Header from "../components/Header";

export default function Contact() {
  return (
    <>
      <Header />
      <main className="max-w-xl p-4 mx-auto text-center">
        <h1 className="mb-4 text-3xl font-semibold">Contact</h1>
        <p className="mb-6 text-gray-700">
          You can reach me via email at:{" "}
          <a
            href="mailto:hammedafolabi017@gmail.com"
            className="text-blue-600 underline"
          >
            hammedafolabi017@gmail.com
          </a>
        </p>

        <h2 className="mb-2 text-2xl font-semibold">Resume</h2>
        <p className="mb-4">
          View my GitHub profile here:{" "}
          <a
            href="https://github.com/adelani007"
            target="_blank"
            className="text-blue-600 underline"
          >
            github.com/adelani007
          </a>
        </p>
        <a
          href="/Afolabi_Hammed_Amazon_Tech_Resume(1).pdf"
          download
          className="inline-block px-4 py-2 mb-8 text-white bg-green-600 rounded hover:bg-green-700"
        >
          Download My Resume (PDF)
        </a>

        <h2 className="mb-4 text-2xl font-semibold">Contact Form</h2>
        <form
          action="https://formspree.io/f/xgvznzgn"
          method="POST"
          className="flex flex-col gap-4 text-left"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="p-2 border rounded"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="p-2 border rounded"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            className="h-32 p-2 border rounded"
            required
          ></textarea>
          <button
            type="submit"
            className="p-2 text-white bg-blue-600 rounded hover:bg-blue-700"
          >
            Send Message
          </button>
        </form>
      </main>
    </>
  );
}
