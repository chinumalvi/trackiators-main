import React, { useEffect, useState } from 'react';
import { Spinner } from '@chakra-ui/react';
import { fetchDailystate } from '../services/api';

function DailystateList() {
  const [dailystate, setDailystate] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDailystate() {
      try {
        const data = await fetchDailystate();
        setDailystate(data);
        console.log(data,"Dailystate")
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadDailystate();
  }, []);

  if (loading) return <Spinner />;

  return (
    <ul>
      {dailystateList.map((a) => (
        <li key={a._id.$oid}>
          User: {a.userId} <br />
          Date: {a.productiveMs} <br />
          productiveMs: {a.productiveMs} <br />
        </li>
      ))}
    </ul>
  );
}

export default DailystateList;
