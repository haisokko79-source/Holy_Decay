import { Hero } from '../components/home/Hero'
import { Collections } from '../components/home/Collections'
import { Featured } from '../components/home/Featured'
import { Contact } from '../components/home/Contact'

export function HomePage() {
  return (
    <>
      <Hero />
      <Collections />
      <Featured />
      <Contact />
    </>
  )
}
