import Head from "next/head";
import Image from "next/image";
import "@/styles/login.css";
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
        
      <section className="credentialsBox">
            <div className="container">
                <div className="logo">TrafficMatrics</div>
                <h2>Log in to TrafficMatrics</h2>

                    <div className="google-btn">
                        <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google logo" />
                        Continue with Google
                    </div>

                    <div className="divider"><span>OR</span></div>

                    <div className="form-box">
                        <input type="email" placeholder="Email" />
                        <div className="password-box">
                        <input type="password" placeholder="Password" />
                        <span className="toggle-eye">👁</span>
                        </div>
                        <div className="remember-forgot">
                        <label><input type="checkbox" /> Remember me</label>
                        <a href="#">Forgot Password</a>
                        </div>
                        <button className="login-btn">Log In</button>
                    </div>

                    <div className="register">
                        Don’t have an account? <a href="register">Register here</a>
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
