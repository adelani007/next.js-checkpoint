import Head from 'next/head'
import Image from 'next/image'
import Header from '../components/Header'

export default function Home() {
  return (
    <>
      <Head>
        <title>Hammed Afolabi | Full Stack Developer</title>
      </Head>
      <Header />
      <main className="flex flex-col items-center justify-center min-h-screen p-4 text-center bg-gray-100">
        <Image src="/images/ala.jpg" alt="Hammed Afolabi" width={150} height={150} className="rounded-full" />
        <h1 className="mt-4 text-4xl font-bold">Hi, I'm Hammed Afolabi</h1>
        <p className="mt-2 text-xl text-gray-700">Full Stack Software Developer</p>
        <p className="max-w-xl mt-4 text-gray-600">Welcome to my portfolio website. Explore my work, skills, and contact information.</p>
      </main>
    </>
  )
}