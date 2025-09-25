import React from 'react';
import { useSelector } from 'react-redux';
import { Avatar, AvatarImage } from '../ui/avatar';
import { Eye } from 'lucide-react';

const ApplicantsTable = () => {
  const { applicants } = useSelector(store => store.application);

  return (
    <div className="applicants-container">
      <table className="applicants-table">
        <thead>
          <tr>
            <th>Avatar</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Resume</th>
            <th className="text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {applicants?.applications?.length > 0 ? (
            applicants.applications.map((app, index) => (
              <tr key={index}>
                <td>
                  <Avatar className="avatar">
                    <AvatarImage src={app?.user?.profile?.profilePhoto} alt={app?.user?.fullname} />
                  </Avatar>
                </td>
                <td>{app?.user?.fullname}</td>
                <td>{app?.user?.email}</td>
                <td>
                  {app?.resume ? (
                    <a href={app.resume} target="_blank" rel="noopener noreferrer" className="action-btn">
                      View Resume
                    </a>
                  ) : (
                    <span className="text-gray-400">Not uploaded</span>
                  )}
                </td>
                <td className="text-right">
                  <button className="action-btn">
                    <Eye className="w-4 h-4 inline-block mr-1" />
                    View
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center text-gray-400">
                No applicants found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicantsTable;
