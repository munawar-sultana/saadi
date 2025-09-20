export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
      <img
        src="/home-decor.jpg"
        alt="Home Decoration"
        className="w-full max-w-lg rounded-2xl shadow-lg mb-6"
      />
      <h1 className="text-4xl font-bold text-green-700 mb-4">
        Welcome to Home Decoration
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl">
        Transform your living space into something beautiful and elegant. Explore
        modern and classic decoration ideas with us.
      </p>
    </section>
  );
}
import "./globals.css";