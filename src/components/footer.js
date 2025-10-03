import Link from "next/link";
import Image from "next/image";


export default function Footer() {


    return (
        <>
            <>
                <footer id="footer">
                    <div className="footer-container">
                        {/* <!-- Left Section --> */}
                        <div className="footer-brand">
                            <div className="footer-logo">
                                     <svg
                        width="240"
                        height="40"
                        viewBox="0 0 350 60"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                    <style>
                    {`
                        .brand { font: bold 32px sans-serif; fill: #FF5E29;}
                        .by { font: 16px sans-serif; fill: #000; }
                        .labsBox { font: bold 16px sans-serif; fill: #FF5E29; }
                        .labsText { font: 16px sans-serif; fill: #000; }
                    `}
                    </style>

                    {/* Brand Name */}
                    <text x="0" y="40" className="brand">
                    TrafficMatrics
                    </text>

                    {/* "by" */}
                    <text x="220" y="40" className="by">
                    by
                    </text>

                    {/* SR Labs boxed */}
                    <rect x="260" y="20" width="35" height="25" rx="2" ry="2" stroke="#FF5E29" fill="none" strokeWidth="2" />
                    <text x="268" y="38" className="labsBox">
                    SR
                    </text>
                    <text x="315" y="40" className="labsText">
                    Labs
                    </text>
                </svg>
                            </div>
                            <p>
                                Unlock the full potential of your website with our comprehensive SEO Portal, designed to empower businesses and marketers with cutting-edge tools for keyword research, backlink tracking, and traffic analytics.
                            </p>
                            {/* <div className="footer-social">
                                <a href="#"><i className="fab fa-facebook-f"></i></a>
                                <a href="#"><i className="fab fa-x-twitter"></i></a>
                                <a href="#"><i className="fab fa-youtube"></i></a>
                                <a href="#"><i className="fab fa-linkedin-in"></i></a>
                                <a href="#"><i className="fab fa-wordpress"></i></a>
                            </div> */}
                    
                        </div>

                        {/* <!-- Right Section (Links) --> */}
                        <div className="footer-links">
                            <div>
                                <h4>Shop</h4>
                                <a href="#">Medicines & Essentials</a>
                                <a href="#">Wellness Products</a>
                                <a href="#">Personal Care</a>
                                <a href="#">Fitness & Nutrition</a>
                            </div>
                            <div>
                                <h4>Services</h4>
                                <a href="#">Health Checkup Packages</a>
                                <a href="#">Doctor Consultations</a>
                                <a href="#">Lab Tests</a>
                                <a href="#">Pharmacy Offers</a>
                            </div>
                            <div>
                                <h4>Support</h4>
                                
                                <a href="#">FAQs</a>
                                <a href="#">Blog</a>
                                <a href="#">Contact</a>
                            </div>
                            <div>
                                <h4>Company</h4>
                                <a href="#">About Us</a>
                                <a href="#">Terms & Conditions</a>
                                <a href="#">Privacy Policy</a>
                                <a href="#">Cookie Policy</a>
                            </div>
                        </div>
                    </div>
                    <div className="copybox">
                        <p className="copyright text-center">© 2025 TrafficMatrics All rights reserved.</p>
                    </div>
                </footer>
            </>

        </>
    )

}
