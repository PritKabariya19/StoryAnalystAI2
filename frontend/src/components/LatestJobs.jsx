import React from 'react';
import LatestJobCards from './LatestJobCards';
import { useSelector } from 'react-redux';
import './App.css';

const LatestJobs = () => {
    const { allJobs } = useSelector(store => store.job);

    return (
        <div className="latest-jobs-container">
            <h1 className="latest-jobs-title">
                <span>Latest & Top </span> Job Openings
            </h1>
            <div className="latest-jobs-grid">
                {
                    allJobs.length <= 0 
                        ? <span>No Job Available</span> 
                        : allJobs.slice(0, 6).map(job => (
                            <LatestJobCards key={job._id} job={job} />
                        ))
                }
            </div>
        </div>
    )
}

export default LatestJobs;
