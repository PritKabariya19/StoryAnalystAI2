import React from 'react';
import { Badge } from './ui/badge';
import { useNavigate } from 'react-router-dom';
import './App.css';

const LatestJobCards = ({ job }) => {
    const navigate = useNavigate();
    return (
        <div
            onClick={() => navigate(`/description/${job._id}`)}
            className="latest-job-card"
        >
            <div className="latest-job-card-header">
                <h1>{job?.company?.name}</h1>
                <p>India</p>
            </div>
            <div className="latest-job-card-body">
                <h1>{job?.title}</h1>
                <p>{job?.description}</p>
            </div>
            <div className="latest-job-card-badges">
                <Badge className={'text-blue-700 font-bold'} variant="ghost">{job?.position} Positions</Badge>
                <Badge className={'text-[#F83002] font-bold'} variant="ghost">{job?.jobType}</Badge>
                <Badge className={'text-[#7209b7] font-bold'} variant="ghost">{job?.salary}LPA</Badge>
            </div>
        </div>
    );
}

export default LatestJobCards;
