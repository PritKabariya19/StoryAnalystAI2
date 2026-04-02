import React from 'react'
import { useSelector } from 'react-redux'
import './App.css'; // import css

const AppliedJobTable = () => {
    const { allAppliedJobs } = useSelector(store => store.job);

    return (
        <div>
            <table className="applied-job-table">
                <caption>A list of your applied jobs</caption>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Job Role</th>
                        <th>Company</th>
                        <th className="text-right">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {allAppliedJobs.length <= 0 ? (
                        <tr>
                            <td colSpan="4" className="no-applied-jobs">You haven't applied any job yet.</td>
                        </tr>
                    ) : allAppliedJobs.map((appliedJob) => (
                        <tr key={appliedJob._id}>
                            <td>{appliedJob?.createdAt?.split("T")[0]}</td>
                            <td>{appliedJob.job?.title}</td>
                            <td>{appliedJob.job?.company?.name}</td>
                            <td className="text-right">
                                <span className={`badge ${appliedJob.status}`}>{appliedJob.status.toUpperCase()}</span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default AppliedJobTable;
