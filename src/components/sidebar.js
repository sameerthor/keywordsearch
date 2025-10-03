'use client';
import Image from "next/image";
import ResponsiveRender from '@/components/ResponsiveRender';
import CountrySelect from '@/components/CountrySelect';
import LanguageSelect from '@/components/LanguageSelect';
import { useEffect, useState } from 'react';
import Link from "next/link";
import axios from 'axios';
import ReactSearchBox from "react-search-box";
import { useRouter } from 'next/router';

export default function Header() {
    const router = useRouter();
    const [postCategories, setPostCategories] = useState([]);
    useEffect(() => {
        axios.get('https://backend.supercosts.com/post-categories')
            .then(function (response) {
                // handle success
                console.log(response.data)
                setPostCategories(response.data);
            })
            .catch(function (error) {
                // handle error
                console.log(error);
            })
    }, []);

    const [filterdata, setFilterdata] = useState([]);
    function fetchData() {
        axios.get('https://backend.supercosts.com/store-search/')
            .then(function (response) {
                var d = response.data.map(item => { return { key: item.slug, value: item.title } })
                setFilterdata(d);
            })
            .catch(function (error) {
                // handle error
                console.log(error);
            })
    }
    return (
        <> 
            <ResponsiveRender
                mobile={
                <>

                </>
                }
                desktop={
                <>
                     <aside className="dashbaordSideBar">
                        <div className="add-project" data-bs-toggle="modal" data-bs-target="#websiteModal">+ Add Project</div>
                        <div className="menuBox">
                            <ul className="menu">
                                <li><a href="#">Dashboard</a></li>
                                <li> <a href="#">AI Search Visibility</a> <span class="new-badge">NEW!</span></li>
                                <li> <a href="#">Site Audit</a></li>
                                <li><a href="#">SEO Opportunities</a></li>
                                <li> <a href="#">Rank Tracking</a></li>
                                <li> <a href="#">Competitor Analysis</a></li>
                            
                            </ul>
                            <div className="divider">
                                <span><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="tabler-icon tabler-icon-list-search "><path d="M15 15m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"></path><path d="M18.5 18.5l2.5 2.5"></path><path d="M4 6h16"></path><path d="M4 12h4"></path><path d="M4 18h4"></path></svg></span>
                                <span>Keyword Research</span>
                            </div>
                            <ul class="menu">
                                <li> <a href="#">Keyword Overview</a></li>
                                <li> <a href="#">Bulk Analysis</a></li>
                                <li> <a href="#">Keywords Generator</a></li>
                                <li> <a href="#">Keyword Lists</a></li>
                                <li> <a href="#">Keyword Visualization</a></li>
                            </ul>
                            <div className="divider">
                                <span>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="tabler-icon tabler-icon-activity"
                                        >
                                        <path d="M3 12h4l3 8l4 -16l3 8h4" />
                                    </svg>
                                </span>
                                <span>Competitive Research</span>
                            </div>
                            <ul className="menu">
                                <li className="active"> <a href="#">Traffic Overview</a></li>
                                <li> <a href="#">Bulk Analysis</a></li>
                            </ul>
                        </div>
                        <div className="trial-box">
                            <h3>Free trial available</h3>
                        <ul>
                            <li>Track more keywords</li>
                            <li>Increase daily limits</li>
                            <li>Get more search results</li>
                        </ul>
                        <button className="trial-btn">Start a 7-Day Trial</button>
                        </div>
                    </aside>
                    {/* Add website Modal */}
                    <div className="modal fade customeModal" id="websiteModal" tabIndex="-1" aria-hidden="true">
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content">
                            <div className="modal-header">
                                <div>
                                <h5 className="modal-title">Add your website</h5>
                                <div className="modal-subtitle">Add website and select where do you want to rank</div>
                                </div>
                            
                            </div>

                            <div className="modal-body">
                                <input type="text" className="form-control" placeholder="Website URL" />

                                <div className="lang-box">
                                <div className="lang-text">
                                    <Image
                                        src={'/images/us.svg'} 
                                        width={24}
                                        height={24}
                                        alt="flag" 
                                    />
                                    English <span>(United States)</span>
                                </div>
                                <div className="lang-action" data-bs-toggle="modal" data-bs-target="#langAndLocation">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width={16}>     
                                        <path d="M416.9 85.2L372 130.1L509.9 268L554.8 223.1C568.4 209.6 576 191.2 576 172C576 152.8 568.4 134.4 554.8 120.9L519.1 85.2C505.6 71.6 487.2 64 468 64C448.8 64 430.4 71.6 416.9 85.2zM338.1 164L122.9 379.1C112.2 389.8 104.4 403.2 100.3 417.8L64.9 545.6C62.6 553.9 64.9 562.9 71.1 569C77.3 575.1 86.2 577.5 94.5 575.2L222.3 539.7C236.9 535.6 250.2 527.9 261 517.1L476 301.9L338.1 164z" />
                                    </svg>
                                </div>
                                </div>

                                <div className="free-trial">
                                <a href="#">Start 7-day free trial</a> to add 2 or more locations.
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button type="button" className="btn-cancel" data-bs-dismiss="modal">Cancel</button>
                                <button type="button" className="btn-submit">Add Website</button>
                            </div>
                            </div>
                        </div>
                    </div>
                    {/* Language and Location */}
                    <div className="modal fade customeModal" id="langAndLocation" tabIndex="-1" aria-hidden="true">
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content">
                            <div className="modal-header">
                                <div>
                                    <h5 className="modal-title">Language and location</h5>
                                    <button className="dismissModal" data-bs-dismiss="modal">X</button>
                                    
                                </div>
                            
                            </div>

                            <div className="modal-body">
                                <div className="row align-items-center">
                                    <div className="col-md-5">
                                        <LanguageSelect/>
                                    </div>
                                    <div className="col-md-5">
                                        <CountrySelect/>
                                    </div>
                                     <div className="col-md-2">
                                        <button className="addLang">+ ADD</button>
                                    </div>
                                </div>
                                <div className="lang-box">
                                    <div className="lang-text">
                                        <Image
                                            src={'/images/us.svg'} 
                                            width={24}
                                            height={24}
                                            alt="flag" 
                                        />
                                        English <span>(United States)</span>
                                    </div>
                                    <div className="lang-action" title="delete">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width={16} fill={'#ff0000'}>
                                            <path d="M232.7 69.9L224 96L128 96C110.3 96 96 110.3 96 128C96 145.7 110.3 160 128 160L512 160C529.7 160 544 145.7 544 128C544 110.3 529.7 96 512 96L416 96L407.3 69.9C402.9 56.8 390.7 48 376.9 48L263.1 48C249.3 48 237.1 56.8 232.7 69.9zM512 208L128 208L149.1 531.1C150.7 556.4 171.7 576 197 576L443 576C468.3 576 489.3 556.4 490.9 531.1L512 208z" />
                                        </svg>
                                    </div>
                                </div>

                                <div className="free-trial">
                                <a href="#">Start 7-day free trial</a> to add 2 or more locations.
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button type="button" className="btn-cancel" data-bs-toggle="modal" data-bs-target="#websiteModal">Cancel</button>
                                <button type="button" className="btn-submit" data-bs-toggle="modal" data-bs-target="#websiteModal">Update</button>
                            </div>
                            </div>
                        </div>
                    </div>
                </>
                }
            />

        </>
    )

}
