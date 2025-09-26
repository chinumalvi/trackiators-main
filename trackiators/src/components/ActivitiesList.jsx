import React, { useEffect, useState } from 'react';
import { Spinner } from '@chakra-ui/react';
import { fetchActivities } from '../services/api';

function ActivitiesList() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadActivities() {
      try {
        const data = await fetchActivities();
        setActivities(data);
        console.log(data,"Activity")
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadActivities();
  }, []);

  if (loading) return <Spinner />;

  return (
    <ul>
      {activities.map((a) => (
        <li key={a._id.$oid}>
          User: {a.userId} <br />
          Activity Status: {a.userActivityStatus} <br />
          Working Status: {a.workingStatus} <br />
          Reason: {a.reasonStatus} <br />
          Start Time: {a.startTime.$date} <br />
          End Time: {a.endTime.$date}
        </li>
      ))}
    </ul>
  );
}

export default ActivitiesList;
