import Link from 'next/link'

export default function Header() {
  return (
    <nav className="w-full p-4 bg-white shadow-md flex justify-center gap-6">
      <Link href="/" className="text-blue-600 hover:underline">Home</Link>
      <Link href="/about" className="text-blue-600 hover:underline">About</Link>
      <Link href="/projects" className="text-blue-600 hover:underline">Projects</Link>
      <Link href="/contact" className="text-blue-600 hover:underline">Contact</Link>
    </nav>
  )
}