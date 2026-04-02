import React, { useState } from 'react';
import { Button } from './ui/button';
import { Search } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';
import './App.css';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <div className="hero-section">
            <div className="hero-badge">No. 1 Job Hunt Website</div>
            <h1 className="hero-title">
                Search, Apply & <br />
                Get Your <span>Dream Jobs</span>
            </h1>
            <p className="hero-desc">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid aspernatur temporibus nihil tempora dolor!
            </p>
            <div className="hero-search-container">
                <input
                    type="text"
                    placeholder="Find your dream jobs"
                    onChange={(e) => setQuery(e.target.value)}
                />
                <Button onClick={searchJobHandler} className="hero-search-btn">
                    <Search className="h-5 w-5" />
                </Button>
            </div>
        </div>
    );
}

export default HeroSection;
