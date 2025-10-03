import Head from "next/head";
import Image from "next/image";
import "@/styles/home.css";
import Link from "next/link";
import moment from "moment";
import { NextSeo } from 'next-seo';

export default function Home({ categories, stores, blogs }) {
  // Helper function to validate image URLs
  const validImageSrc = (image) =>
    image && (image.startsWith("/") || image.startsWith("http"));

  return (
    <>
      <NextSeo
        title="Traffic Matrics"
        description="Powerful SEO tools for keyword research, backlink tracking, and traffic analytics"
      />
        
        <section className="hero">
          <div className="container">
            <div className="row align-items-center">
              
              {/* Left Column: Text */}
              <div className="col-lg-7">
                <span className="badge">Trusted by 5K+ Businesses</span>
                <h1>Grow Traffic.  Rank Higher  <br/> Stay Ahead 🚀</h1>
                <p>Powerful SEO tools for keyword research, backlink tracking, and traffic analytics. Gain insights, beat the competition, and maximize your online visibility.</p>
                <div className="heroBtnSet">
                  <a href="#get-started" className="btn primaryBtn">Get Started</a>
                  <a href="#services" className="btn secondaryBtn">View Services</a>
                </div>
                <div className="d-flex stats">
                  <div>
                    <h4>10K+</h4>
                    <p>Audits Completed</p>
                  </div>
                  <div>
                    <h4>24/7</h4>
                    <p>Expert Support</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Illustration */}
              <div className="col-lg-5 text-center">
                <img src="/images/hero-image.webp" alt="SEO Analytics Illustration" className="hero-img"/>
              </div>
            </div>
          </div>
        </section>
        <section className="featureSec">
            <div className="container">
                <h2>Supercharge your website</h2>
                <div className="header">
                    Our powerful algorithm analyzes your site and provides personalized optimization strategies, helping you climb the search engine rankings and attract more traffic.
                </div>
                <div className="row row-cols row-cols-lg-3 row-cols-md-2 row-cols-1 cardcontainer">
                   <div className="col mb-5">
                        <div className="section">
                        <span className="step">01</span>
                        <h2>Comprehensive SEO Dashboard</h2>
                       <Image
                         src={'/images/seo-dash.webp'}
                         width={300}
                         height={200}
                       />
                      </div>
                    </div>
                    <div className="col mb-5">
                      <div className="section">
                        <span className="step">02</span>
                        <h2>Visitor Traffic & Rankings</h2>
                        <Image
                         src={'/images/visitor-traffic.webp'}
                         width={300}
                         height={200}
                       />
                      </div>
                    </div>
                    <div className="col mb-5">
                        <div className="section">
                        <span className="step">03</span>
                        <h2>SEO Issues & Technical Problems</h2>
                        <Image
                         src={'/images/technical-seo.webp'}
                         width={300}
                         height={200}
                       />
                      </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  );
}

export async function getStaticProps() {
  try {
    const [categoriesRes, storesRes, blogsRes] = await Promise.all([
      fetch(`https://backend.Coupon.Template.com/categories?ordering=title`),
      fetch(`https://backend.Coupon.Template.com/stores?ordering=title`),
      fetch(`https://backend.Coupon.Template.com/posts?ordering=-updated_at`),
    ]);

    const [categories, stores, blogs] = await Promise.all([
      categoriesRes.json(),
      storesRes.json(),
      blogsRes.json(),
    ]);

    return {
      props: { categories, stores, blogs },
      revalidate: 10,
    };
  } catch (error) {
    console.error("Error fetching data:", error);
    return { props: { categories: [], stores: [], blogs: [] }, revalidate: 10 };
  }
}
