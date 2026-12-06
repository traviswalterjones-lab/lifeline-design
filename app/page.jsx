import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import LivesLost from "@/components/LivesLost";
import VideoWall from "@/components/VideoWall";
import AuthorIntro from "@/components/AuthorIntro";
import Praise from "@/components/Praise";
import Events from "@/components/Events";
import VideoFeature from "@/components/VideoFeature";
import Reviews from "@/components/Reviews";
import Media from "@/components/Media";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="page">
      <Nav />
      <main>
        <Hero />
        <VideoFeature />
        <Events />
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
