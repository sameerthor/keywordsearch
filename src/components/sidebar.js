'use client';
import Image from "next/image";
import ResponsiveRender from '@/components/ResponsiveRender';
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
                        <div className="add-project">+ Add Project</div>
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
                </>
                }
            />

        </>
    )

}
