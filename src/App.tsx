import EcosystemAndEvidence from './components/EcosystemAndEvidence'
import Footer from './components/Footer'
import Header from './components/Header'
import HeroNetwork from './components/HeroNetwork'
import HowItWorks from './components/HowItWorks'
import LiveJourney from './components/LiveJourney'
import MarketAndFuture from './components/MarketAndFuture'
import PassportAndMvp from './components/PassportAndMvp'
import ProblemStory from './components/ProblemStory'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <HeroNetwork />
        <ProblemStory />
        <HowItWorks />
        <LiveJourney />
        <PassportAndMvp />
        <EcosystemAndEvidence />
        <MarketAndFuture />
      </main>
      <Footer />
    </>
  )
}
