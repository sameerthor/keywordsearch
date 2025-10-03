import Head from "next/head";
import Sidebar from "@/components/sidebar";
import CustomSelect from '@/components/CountrySelect';
import DomainSelect from '@/components/DomainSelect';
import RegionSelect from '@/components/RegionSelect';
// charts
import TrafficDonutChart from "@/components/TrafficDonutChart";
import OrganicTrafficLineChart from "@/components/OrganicTrafficLineChart";
import DomainAuthority from "@/components/DomainAuthority";
import BacklinksChart from "@/components/BacklinksChart";
import SeoKeywordsColumnChart from "@/components/SeoKeywordsColumnChart";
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
          <form className="searchBox row">
              <div className="col-lg-5">
                  <div className="inputset">
                    <input type="text" className="form-control" placeholder="Enter a domain or URL (ie. hello.com or hello.com/blogs ) " />
                  </div>
              </div>
              <div className="col-lg-2">
                  <div className="inputset">
                     <DomainSelect/>
                  </div>
              </div>
             <div className="col-lg-3">
                  <div className="inputset">
                   <CustomSelect />
                  </div>
             </div>
              <div className="col-lg-2">
                  <div className="inputset">
                      <button type="submit">Search</button>
                  </div>
              </div>
          </form>
          {/*  */}
          <div className="notSubscribed">
              <div className="one">
                    You're using a free version of Ubersuggest.
              </div>
              <span>|</span>
              <div className="two">
                  <strong>2 </strong>out of <strong>3</strong> free daily searches available
              </div>
              <div className="three">
                  <button>UPGRADE</button>
              </div>
          </div>
          {/*  */}
          <div className="h1Box">
            <h1><strong>Traffic Overview:</strong>https://mn-nice-ethnobotanicals.com/</h1>
            <div className="dnwlFeedback">
               <a href="#"> 
                  <Image
                  src={'/images/feedback.svg'}
                  width={24}
                  height={24}
                  alt="feedback"
                />
               </a>
               <a href="">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="tabler-icon tabler-icon-download tw-text-orange-500 tw-size-6"
                      >
                        <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
                        <path d="M7 11l5 5l5 -5" />
                        <path d="M12 4l0 12" />
                      </svg> 
               </a>
            </div>
          </div>
          {/*  */}
          <div className="traffixCardBox">
            <div className="row row-cols row-cols-md-2 row-cols-1">
            
              <div className="col mb-4 mobilePadZero">
                <div className="trafficCard">
                  <div className="mb-4">
                    <div className="key">Traffic</div>
                    <h2>0</h2>
                  </div>
                  <div className="mb-4">
                      <div className="key">Organic </div>
                      <h2>0</h2>
                  </div>
                  <div className="mb-4">
                      <div className="key">Paid </div>
                      <h2>1,253</h2>
                  </div>
                </div>
              </div>
              <div className="col mb-4 mobilePadZero">
                <div className="trafficCard">
                    <TrafficDonutChart />
                </div>
              </div>
              {/* Organic Keywords */}
              <div className="col mb-4 mobilePadZero">
                <div className="trafficCard">
                  <div className="key">ORGANIC KEYWORDS</div>
                  <h2>1,253</h2>
                </div>
              </div>

              {/* Domain Authority */}
              <div className="col mb-4 mobilePadZero">
                <div className="trafficCard">
                  <div className="key">DOMAIN AUTHORITY</div>
                  <h2>17</h2>
                </div>
              </div>

              {/* Paid Keywords */}
              <div className="col mb-4 mobilePadZero">
                <div className="trafficCard">
                  <div className="key">PAID KEYWORDS</div>
                  <h2>0</h2>
                </div>
              </div>

              {/* Backlinks */}
              <div className="col mb-4 mobilePadZero">
                <div className="trafficCard">
                  <div className="key">BACKLINKS</div>
                  <h2>
                    11,208 <span className="cardBadge success-badge">GOOD</span>
                  </h2>
                  <small>NoFollow: 7,013</small>
                </div>
              </div>
            </div>
          </div>
          {/* multi graphs */}
          <div className="chartTabwrapper mb-3">
              <div className="flexHeader">
                  <h2 className="sectionHeading">BACKLINKS OVER TIME</h2>
              </div>

              {/* <!-- Nav Tabs --> */}
              <ul className="nav nav-tabs border-0" id="chartTabs" role="tablist">
                <li className="nav-item" role="presentation">
                  <button className="nav-link active" id="traffic-tab" data-bs-toggle="tab" data-bs-target="#traffic" type="button" role="tab">
                    ORGANIC TRAFFIC
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button className="nav-link" id="authority-tab" data-bs-toggle="tab" data-bs-target="#authority" type="button" role="tab">
                    DOMAIN AUTHORITY
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button className="nav-link" id="backlinks-tab" data-bs-toggle="tab" data-bs-target="#backlinks" type="button" role="tab">
                    BACKLINKS
                  </button>
                </li>
              </ul>

              {/* <!-- Tab Content --> */}
              <div className="tab-content mt-3">
                <div className="tab-pane fade show active" id="traffic" role="tabpanel">
                   <div className="text-right flexSqBox">
                      <div className="flexSq"><span></span>Organic Traffic</div>
                      <button>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="tabler-icon tabler-icon-download tw-text-orange-500 tw-size-6"
                            >
                              <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
                              <path d="M7 11l5 5l5 -5" />
                              <path d="M12 4l0 12" />
                            </svg> 
                      </button>
                   </div>
                   <OrganicTrafficLineChart />
                </div>
                <div className="tab-pane fade" id="authority" role="tabpanel">
                    <div className="text-right flexSqBox">
                      <div className="flexSq"><span style={{backgroundColor: "#8cb6e0"}}></span>Organic Traffic</div>
                        <button>
                              <svg
                              
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="tabler-icon tabler-icon-download tw-text-orange-500 tw-size-6"
                              >
                                <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
                                <path d="M7 11l5 5l5 -5" />
                                <path d="M12 4l0 12" />
                              </svg> 
                        </button>
                    </div>
                    <DomainAuthority />
                </div>
                <div className="tab-pane fade" id="backlinks" role="tabpanel">
                    <div className="text-right flexSqBox">
                      <div className="flexSq"><span style={{backgroundColor: "#f5e368"}}></span>Organic Traffic</div>
                      <button>
                            <svg
                            
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="tabler-icon tabler-icon-download tw-text-orange-500 tw-size-6"
                            >
                              <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
                              <path d="M7 11l5 5l5 -5" />
                              <path d="M12 4l0 12" />
                            </svg> 
                      </button>
                    </div>
                    <BacklinksChart />
                </div>
              </div>
          </div>
          {/* keywords */}
          <div className="chartTabwrapper mb-3">
              <div className="flexHeader">
                  <h2 className="sectionHeading">SEO KEYWORDS RANKING</h2>
                   <div className="text-right flexSqBox">
                      <div className="flexSq">1,253 Keywords</div>
                      <button>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="tabler-icon tabler-icon-download tw-text-orange-500 tw-size-6"
                            >
                              <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
                              <path d="M7 11l5 5l5 -5" />
                              <path d="M12 4l0 12" />
                            </svg> 
                      </button>
                   </div>
              </div>
               <SeoKeywordsColumnChart />
          </div>
          {/* SEO Pages */}
          <div className="chartTabwrapper mb-3">
              <div className="flexHeader">
                  <h2 className="sectionHeading">Top SEO Pages</h2>
              </div>
              <div className="selctRegion">
                 <div className="title">Top Pages By Country</div>
                 <div className="wrapSelect">
                    <RegionSelect/>
                 </div>
              </div>
              <div className="tableContainer">
                  <table>
                    <thead>
                      <tr>
                        <th>SEO TITLE<br />URL</th>
                        <th>EST.<br />VISITS</th>
                        <th>BACKLINKS</th>
                        <th className="social facebook">
                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                <path d="M240 363.3L240 576L356 576L356 363.3L442.5 363.3L460.5 265.5L356 265.5L356 230.9C356 179.2 376.3 159.4 428.7 159.4C445 159.4 458.1 159.8 465.7 160.6L465.7 71.9C451.4 68 416.4 64 396.2 64C289.3 64 240 114.5 240 223.4L240 265.5L174 265.5L174 363.3L240 363.3z" />
                              </svg>
                        </th>
                        <th className="social pinterest">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                              <path d="M568 320C568 457 457 568 320 568C294.4 568 269.8 564.1 246.6 556.9C256.7 540.4 271.8 513.4 277.4 491.9C280.4 480.3 292.8 432.9 292.8 432.9C300.9 448.3 324.5 461.4 349.6 461.4C424.4 461.4 478.3 392.6 478.3 307.1C478.3 225.2 411.4 163.9 325.4 163.9C218.4 163.9 161.5 235.7 161.5 314C161.5 350.4 180.9 395.7 211.8 410.1C216.5 412.3 219 411.3 220.1 406.8C220.9 403.4 225.1 386.5 227 378.7C227.6 376.2 227.3 374 225.3 371.6C215.2 359.1 207 336.3 207 315C207 260.3 248.4 207.4 319 207.4C379.9 207.4 422.6 248.9 422.6 308.3C422.6 375.4 388.7 421.9 344.6 421.9C320.3 421.9 302 401.8 307.9 377.1C314.9 347.6 328.4 315.8 328.4 294.5C328.4 275.5 318.2 259.6 297 259.6C272.1 259.6 252.1 285.3 252.1 319.8C252.1 341.8 259.5 356.6 259.5 356.6C259.5 356.6 235 460.4 230.5 479.8C225.5 501.2 227.5 531.4 229.6 551C137.4 514.9 72 425.1 72 320C72 183 183 72 320 72C457 72 568 183 568 320z" />
                            </svg>
                        </th>
                        <th className="social reddit">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                              <path d="M437 202.6C411.8 202.6 390.7 185.1 385.1 161.6C354.5 165.9 330.9 192.3 330.9 224L330.9 224.2C378.3 226 421.5 239.3 455.8 260.5C468.4 250.8 484.2 245 501.3 245C542.6 245 576 278.4 576 319.7C576 349.5 558.6 375.2 533.3 387.2C530.9 474 436.3 543.8 320.1 543.8C203.9 543.8 109.5 474.1 107 387.4C81.6 375.5 64 349.7 64 319.7C64 278.4 97.4 245 138.7 245C155.9 245 171.7 250.8 184.4 260.6C218.4 239.5 261.2 226.2 308.1 224.2L308.1 223.9C308.1 179.6 341.8 143 384.9 138.4C389.8 114.2 411.2 96 437 96C466.4 96 490.3 119.9 490.3 149.3C490.3 178.7 466.4 202.6 437 202.6zM221.5 319.3C200.6 319.3 182.6 340.1 181.3 367.2C180 394.3 198.4 405.3 219.3 405.3C240.2 405.3 255.9 395.5 257.1 368.4C258.3 341.3 242.4 319.3 221.4 319.3L221.5 319.3zM459 367.1C457.8 340 439.8 319.2 418.8 319.2C397.8 319.2 381.9 341.2 383.1 368.3C384.3 395.4 400 405.2 420.9 405.2C441.8 405.2 460.2 394.2 458.9 367.1L459 367.1zM398.9 437.9C400.4 434.3 397.9 430.2 394 429.8C371 427.5 346.1 426.2 320.2 426.2C294.3 426.2 269.4 427.5 246.4 429.8C242.5 430.2 240 434.3 241.5 437.9C254.4 468.7 284.8 490.3 320.2 490.3C355.6 490.3 386 468.7 398.9 437.9z" />
                            </svg>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <a href="#">Premium Ethnobotanicals for Sale | Free Gifts $100+</a>
                          <br />
                          mn-nice-ethnobotanicals.com/
                        </td>
                        <td>893</td>
                        <td>2,596</td>
                        <td className="facebook">1</td>
                        <td className="pinterest">2</td>
                        <td className="reddit">0</td>
                      </tr>
                      <tr>
                        <td>
                          <a href="#">Buy Amanita Muscaria Mushrooms Online | Free Gifts $100+</a>
                          <br />
                          mn-nice-ethnobotanicals.com/collections/buy-amanita-muscaria
                        </td>
                        <td>247</td>
                        <td>2</td>
                        <td className="facebook">0</td>
                        <td className="pinterest">0</td>
                        <td className="reddit">0</td>
                      </tr>
                      <tr>
                        <td>
                          <a href="#">Buy Blue Lotus Products | Free Gifts $100+ | Fast Delivery</a>
                          <br />
                          mn-nice-ethnobotanicals.com/collections/buy-blue-lotus
                        </td>
                        <td>67</td>
                        <td>1</td>
                        <td className="facebook">0</td>
                        <td className="pinterest">0</td>
                        <td className="reddit">0</td>
                      </tr>
                      <tr>
                        <td>
                          <a href="#">Amanita Regalis vs Amanita Pantherina Differences?</a>
                          <br />
                          mn-nice-ethnobotanicals.com/pages/amanita-regalis-vs-amanita-pantherina-differences
                        </td>
                        <td>64</td>
                        <td>0</td>
                        <td className="facebook">0</td>
                        <td className="pinterest">0</td>
                        <td className="reddit">0</td>
                      </tr>
                    </tbody>
                  </table>
              </div>
          </div>
          {/* SEO Keywords */}
          <div className="chartTabwrapper mb-3">
              <div className="flexHeader">
                  <h2 className="sectionHeading">SEO Keywords</h2>
              </div>
              <div className="selctRegion">
                 <div className="title">Top Keywords By Country</div>
                 <div className="wrapSelect">
                    <RegionSelect/>
                 </div>
              </div>
              <div className="tableContainer">
                  <table>
                    <thead>
                      <tr>
                        <th>SEO Keywords</th>
                        <th>Volume</th>
                        <th>POSITION</th>
                        <th>Est. Visits</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <a href="#"> mn-nice</a>
                          
                        </td>
                        <td>13000</td>
                        <td>1</td>
                        <td>2424</td>
                      </tr>
                      <tr>
                        <td>
                          <a href="#"> mn-nice</a>
                          
                        </td>
                        <td>13000</td>
                        <td>1</td>
                        <td>2424</td>
                      </tr>
                      <tr>
                        <td>
                          <a href="#"> mn-nice</a>
                          
                        </td>
                        <td>13000</td>
                        <td>1</td>
                        <td>2424</td>
                      </tr>
                      <tr>
                        <td>
                          <a href="#"> mn-nice</a>
                          
                        </td>
                        <td>13000</td>
                        <td>1</td>
                        <td>2424</td>
                      </tr>
                      
                    </tbody>
                  </table>
              </div>
          </div>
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
