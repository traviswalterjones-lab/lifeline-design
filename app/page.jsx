import Landing from "@/components/Landing";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import LivesLost from "@/components/LivesLost";
import VideoWall from "@/components/VideoWall";
import AuthorIntro from "@/components/AuthorIntro";
import Praise from "@/components/Praise";
// Tour section hidden until more upcoming events are announced.
// import Events from "@/components/Events";
import VideoFeature from "@/components/VideoFeature";
import VideoEmbed from "@/components/VideoEmbed";
import Reviews from "@/components/Reviews";
import Media from "@/components/Media";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="page">
      <Landing />
      <Nav />
      <main>
        <Hero />
        <VideoEmbed />
        <VideoFeature />
        {/* <Events /> — tour section hidden temporarily */}
        <Reviews />
        <Media />
        <LivesLost />
        <VideoWall />
        <Story />
        <AuthorIntro />
        <Praise />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
