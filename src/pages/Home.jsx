import ImageCarousel from '../components/ImageCarousel';
import './Home.css';

export default function Home() {
  return (
    <div className="home-page">
      <ImageCarousel />

      <section className="about-section">
        <p>
          Wick &amp; Bloom began in 2014 in a small kitchen, where our founder started
          hand-pouring candles as gifts for friends and family. What started as a hobby
          quickly grew into a business built on one simple idea: candles should be made
          with care, from real ingredients, by real hands. Every candle we sell is still
          made in small batches today, using a soy wax blend, cotton and wood wicks, and
          fragrance oils chosen for how they actually smell in a room &mdash; not just on
          paper.
        </p>
        <p>
          We never cut corners on quality. Our ingredients are sourced with sustainability
          in mind, our jars are reusable, and every label is printed and applied by hand
          in our workshop. Over the years, we've been fortunate enough to earn a loyal
          following, with thousands of five-star reviews praising our scent throw, clean
          burn, and the little handwritten notes that come in every order. What keeps us
          going is simple: we love what we make, and we love that our customers can tell
          the difference between a candle made with intention and one made on an assembly
          line.
        </p>
        <p>
          Today, Wick &amp; Bloom offers both ready-made candles and a fully customizable
          build-your-own experience, so you can create something that's entirely yours
          &mdash; your scent combination, your jar, your label, your stickers. Whether
          you're shopping for yourself or building a gift for someone else, we're glad
          you're here.
        </p>
      </section>
    </div>
  );
}