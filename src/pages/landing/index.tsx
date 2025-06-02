import Cases from '../../components/landing/cases'
import Faq from '../../components/landing/faq'
import Footer from '../../components/landing/footer'
import Hero from '../../components/landing/hero'
import Introduction from '../../components/landing/introduction'
import Works from '../../components/landing/works'

export default function Landing() {
  return (
    <>
      <Hero />
      <Introduction />
      <Cases />
      <Works />
      <Faq />
      <Footer />
    </>
  )
}
