import Head from "next/head";
import Sidebar from "@/components/sidebar";
import Image from "next/image";
import "@/styles/dashboard.css";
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
        
      <Sidebar />
      <div className="dashboardContent">
          <section className="dashboardSearch">
              <div className="dashboardHome">
                  <div className="badge">Dashboard</div>
                  <h1>Add your domain to<br/>start growing your traffic</h1>
                  <p>Stop Guessing. Grow your traffic today.</p>

                    <div className="form-wrapper">
                      <div className="startBox">
                          <span className="start-here">START HERE!</span>
                           <svg className="tw-ml-12" width="55" height="21" viewBox="0 0 55 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                            d="M1.50008 2.50021C7.5 15.0002 40.8161 16.378 51.0063 10.8953"
                            stroke="#FF5E29"
                            strokeWidth="2"
                            strokeLinecap="round"
                            />
                            <path
                            d="M43.0421 7.43279C46.4885 9.46115 47.1187 10.2375 53.2657 10.965"
                            stroke="#FF5E29"
                            strokeWidth="2"
                            strokeLinecap="round"
                            />
                            <path
                            d="M45.7605 19.2146C47.9816 15.3067 49.5344 14.0462 53.2651 10.9648"
                            stroke="#FF5E29"
                            strokeWidth="2"
                            strokeLinecap="round"
                            />
                            </svg>
                      </div>
                      <input type="text" className="form-control" placeholder="Enter your website"/>
                      <button className="btn">Add Website</button>
                   </div>
              </div>
              <div className="container searchProcess">
                <div className="row">
                  {/* <!-- Left Section --> */}
                  <div className="col-md-5">
                    <div className="step">
                      <div className="stepBox">
                          <div className="number">1</div>
                          <div className="stepContent">
                                <h2>Add your website</h2>
                                <p className="desc">Unlock free SEO tips and quick wins to rank-up</p>
                          </div>
                      </div>
                      <svg className="tw-w-full" width="100%" preserveAspectRatio="none" height="25" viewBox="0 0 300 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path opacity="0.3" d="M0 0.25L150 23.25L300 0.25V1.25L150 24.25L0 1.25V0.25Z" fill="#FF5E29" />
                      </svg>
                    </div>
                    <div className="step">
                      <div className="stepBox">
                          <div className="number">2</div>
                          <div>
                                <h2>Add keywords</h2>
                                <p className="desc">Upload in bulk and track what’s working</p>
                          </div>
                      </div>
                      <svg className="tw-w-full" width="100%" preserveAspectRatio="none" height="25" viewBox="0 0 300 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path opacity="0.3" d="M0 0.25L150 23.25L300 0.25V1.25L150 24.25L0 1.25V0.25Z" fill="#FF5E29" />
                      </svg>
                    </div>
                    <div className="step">
                      <div className="stepBox">
                            <div className="number">3</div>
                            <div>
                                <h2>Add competitors</h2>
                                <p className="desc">Spy and rank higher than them on Google</p>
                            </div>
                      </div>
                    </div>
                  </div>

                  {/* <!-- Right Section --> */}
                  <div className="col-md-7">
                    <Image
                          src={'/images/dashboard-preview.png'} 
                          alt="Dashboard Screenshot" 
                          width={400}
                          height={300}
                    />
                  </div>
                </div>
              </div>
          </section>
          <section className="subscribeBox">
            <h2>Add SEO power to your website today</h2>
            <p>Unlock free SEO tips and quick wins to rank-up</p>
            <div className="formBox">
              <input type="text" placeholder="Enter your website" />
              <button>Add Website</button>
            </div>
          </section>
      </div>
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
