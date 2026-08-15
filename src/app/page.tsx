import {
  Navigation,
  Hero,
  Live,
  About,
  Music,
  Reach,
  Booking,
  Footer,
} from "@/components";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Live />
        <About />
        <Music />
        <Reach />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
