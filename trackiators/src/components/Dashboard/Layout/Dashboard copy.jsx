import { useEffect, useState } from "react";
import { Box, Flex, Stack, Tabs, Text, Spinner } from "@chakra-ui/react";
import { MdOutlineDashboard, MdAddchart } from "react-icons/md";
import { FaRegCalendarCheck, FaRegCalendarAlt } from "react-icons/fa";
import { FcHeatMap } from "react-icons/fc";
 
// ================================
// Helper Functions
// ================================
function formatTime(isoString) {
  if (!isoString) return "00:00";
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return "00:00";
  return `${date.getHours().toString().padStart(2, "0")}:${date
    .getMinutes()
    .toString()
    .padStart(2, "0")}`;
}
 
function formatDuration(ms) {
  if (!ms || ms <= 0) return "00:00";
  const totalMinutes = Math.floor(ms / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours.toString().padStart(2, "0")}h ${minutes
    .toString()
    .padStart(2, "0")}m`;
}
 
// ================================
// Dashboard Tab Content (Today)
// ================================
// function DashboardTabContent({ selectedUser }) {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
 
//   useEffect(() => {
//     if (!selectedUser) return;
 
//     const fetchActivities = async () => {
//       setLoading(true);
//       try {
//         const res = await fetch(
//           `http://localhost:5000/api/activities?userId=${selectedUser.name}`
//         );
//         const result = await res.json();
 
//         if (!result?.data?.length) {
//           setData([{ title: "No Data", value: "00:00" }]);
//           return;
//         }
 
//         // Filter for today
//         const today = new Date().toDateString();
//         const activities = result.data.filter(
//           (a) => new Date(a.startTime).toDateString() === today
//         );
 
//         if (!activities.length) {
//           setData([{ title: "No Data", value: "00:00" }]);
//           return;
//         }
 
//         const first = activities[0];
//         const last = activities[activities.length - 1];
//         const totalTime = activities.reduce((sum, a) => sum + (a.spentTime || 0), 0);
 
//         // Classification
//         const productiveTime = totalTime * 0.7;
//         const nonProductiveTime = totalTime * 0.2;
//         const neutralTime = totalTime * 0.1;
//         const awayTime = totalTime - (productiveTime + nonProductiveTime + neutralTime);
 
//         setData([
//           { title: "Start Time", value: formatTime(first.startTime) },
//           { title: "Working Time", value: formatDuration(totalTime) },
//           { title: "Last Seen", value: formatTime(last.endTime) },
//           { title: "Productive Time", value: formatDuration(productiveTime) },
//           { title: "Non-Productive Time", value: formatDuration(nonProductiveTime) },
//           { title: "Neutral Time", value: formatDuration(neutralTime) },
//           { title: "Away Time", value: formatDuration(awayTime) },
//         ]);
//       } catch (err) {
//         console.error(err);
//         setData([{ title: "Error", value: "Fetch failed" }]);
//       } finally {
//         setLoading(false);
//       }
//     };
 
//     fetchActivities();
//   }, [selectedUser]);
 
//   if (!selectedUser) return <Text>Select a user to see Dashboard</Text>;
 
//   return (
//     <Flex gap={2} wrap="wrap">
//       {loading ? (
//         <Spinner />
//       ) : (
//         data.map((item) => (
//           <Box
//             key={item.title}
//             p={5}
//             border="1px solid #ddd"
//             borderRadius="md"
//             mb={3}
//             textAlign="center"
//             _hover={{ boxShadow: "md", transform: "translateY(-2px)" }}
//             transition="all 0.15s"
//             minW="120px"
//           >
//             <Text fontSize="12px" fontWeight="600">{item.title}</Text>
//             <Text>{item.value}</Text>
//           </Box>
//         ))
//       )}
//     </Flex>
//   );
// }
 
function DashboardTabContent({ selectedUser }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedUser) return;

    const fetchActivities = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `http://localhost:5000/api/activities?userId=${selectedUser.name}`
        );
        const result = await res.json();

        if (!result?.data?.length) {
          setData([{ title: "No Data", value: "00:00" }]);
          return;
        }

        // Filter activities for today and sort by start time
        const today = new Date().toDateString();
        const activities = result.data
          .filter(a => new Date(a.startTime).toDateString() === today)
          .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

        if (!activities.length) {
          setData([{ title: "No Data", value: "00:00" }]);
          return;
        }

        const first = activities[0];
        const last = activities[activities.length - 1];

        // Total timeline in minutes
        const timelineMinutes =
          (new Date(last.endTime) - new Date(first.startTime)) / 1000 / 60;

        // Total spent time = sum of activity durations
        let totalSpent = activities.reduce((sum, a) => {
          const start = new Date(a.startTime);
          const end = new Date(a.endTime);
          const duration = (end - start) / 1000 / 60; // minutes
          return sum + duration;
        }, 0);

        // Cap totalSpent by timeline
        totalSpent = Math.min(totalSpent, timelineMinutes);

        // Away time = sum of gaps between activities
        let awayTime = 0;
        for (let i = 1; i < activities.length; i++) {
          const prevEnd = new Date(activities[i - 1].endTime);
          const currStart = new Date(activities[i].startTime);
          const gap = (currStart - prevEnd) / 1000 / 60;
          if (gap > 0) awayTime += gap;
        }

        // Productive / Idle split (for now 75% productive, 25% idle)
        const productiveTime = totalSpent * 0.75;
        const idleTime = totalSpent - productiveTime;

        setData([
          { title: "Start Time", value: formatTime(first.startTime) },
          { title: "Total Spent Time", value: formatDuration(totalSpent * 60000) },
          { title: "Last Seen", value: formatTime(last.endTime) },
          { title: "Productive Time", value: formatDuration(productiveTime * 60000) },
          { title: "Idle Time", value: formatDuration(idleTime * 60000) },
          { title: "Away Time", value: formatDuration(awayTime * 60000) },
        ]);
      } catch (err) {
        console.error(err);
        setData([{ title: "Error", value: "Fetch failed" }]);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, [selectedUser]);

  if (!selectedUser) return <Text>Select a user to see Dashboard</Text>;

  return (
    <Flex gap={2} wrap="wrap">
      {loading ? (
        <Spinner />
      ) : (
        data.map((item) => (
          <Box
            key={item.title}
            p={5}
            border="1px solid #ddd"
            borderRadius="md"
            mb={3}
            textAlign="center"
            _hover={{ boxShadow: "md", transform: "translateY(-2px)" }}
            transition="all 0.15s"
            minW="120px"
          >
            <Text fontSize="12px" fontWeight="600">{item.title}</Text>
            <Text>{item.value}</Text>
          </Box>
        ))
      )}
    </Flex>
  );
}

// ================================
// Attendance Tab Content (Today Totals)
// ================================
// function AttendanceTabContent({ selectedUser }) {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
 
//   useEffect(() => {
//     if (!selectedUser) return;
 
//     const fetchActivities = async () => {
//       setLoading(true);
//       try {
//         const res = await fetch(
//           `http://localhost:5000/api/activities?userId=${selectedUser.name}`
//         );
//         const result = await res.json();
 
//         if (!result?.data?.length) {
//           setData([{ title: "No Data", value: "00:00" }]);
//           return;
//         }
 
//         // Filter for today
//         const today = new Date().toDateString();
//         const activities = result.data.filter(
//           (a) => new Date(a.startTime).toDateString() === today
//         );
 
//         if (!activities.length) {
//           setData([{ title: "No Data", value: "00:00" }]);
//           return;
//         }
 
//         const totalTime = activities.reduce((sum, a) => sum + (a.spentTime || 0), 0);
//         const productiveTime = totalTime * 0.7;
//         const idleTime = totalTime * 0.2;
//         const awayTime = totalTime - (productiveTime + idleTime);
 
//         setData([
//           { title: "Total Working Time", value: formatDuration(totalTime) },
//           { title: "Time Spent", value: formatDuration(totalTime) },
//           { title: "Productive Time", value: formatDuration(productiveTime) },
//           { title: "Idle Time", value: formatDuration(idleTime) },
//           { title: "Away Time", value: formatDuration(awayTime) },
//         ]);
//       } catch (err) {
//         console.error(err);
//         setData([{ title: "Error", value: "Fetch failed" }]);
//       } finally {
//         setLoading(false);
//       }
//     };
 
//     fetchActivities();
//   }, [selectedUser]);
 
//   if (!selectedUser) return <Text>Select a user to see Attendance</Text>;
 
//   return (
//     <Flex gap={2} wrap="wrap">
//       {loading ? (
//         <Spinner />
//       ) : (
//         data.map((item) => (
//           <Box
//             key={item.title}
//             p={5}
//             border="1px solid #ddd"
//             borderRadius="md"
//             mb={3}
//             textAlign="center"
//             _hover={{ boxShadow: "md", transform: "translateY(-2px)" }}
//             transition="all 0.15s"
//             minW="120px"
//           >
//             <Text fontSize="12px" fontWeight="600">{item.title}</Text>
//             <Text>{item.value}</Text>
//           </Box>
//         ))
//       )}
//     </Flex>
//   );
// }
 
function AttendanceTabContent({ selectedUser }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedUser) return;

    const fetchActivities = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `http://localhost:5000/api/activities?userId=${selectedUser.name}`
        );
        const result = await res.json();

        if (!result?.data?.length) {
          setData([{ title: "No Data", value: "00:00" }]);
          return;
        }

        // Filter activities for today and sort by start time
        const today = new Date().toDateString();
        const activities = result.data
          .filter(a => new Date(a.startTime).toDateString() === today)
          .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

        if (!activities.length) {
          setData([{ title: "No Data", value: "00:00" }]);
          return;
        }

        const first = activities[0];
        const last = activities[activities.length - 1];

        // Total timeline in minutes
        const timelineMinutes =
          (new Date(last.endTime) - new Date(first.startTime)) / 1000 / 60;

        // Total spent time = sum of activity durations
        let totalSpent = activities.reduce((sum, a) => {
          const start = new Date(a.startTime);
          const end = new Date(a.endTime);
          const duration = (end - start) / 1000 / 60; // minutes
          return sum + duration;
        }, 0);

        // Cap totalSpent by timeline
        totalSpent = Math.min(totalSpent, timelineMinutes);

        // Away time = sum of gaps between activities
        let awayTime = 0;
        for (let i = 1; i < activities.length; i++) {
          const prevEnd = new Date(activities[i - 1].endTime);
          const currStart = new Date(activities[i].startTime);
          const gap = (currStart - prevEnd) / 1000 / 60;
          if (gap > 0) awayTime += gap;
        }

        // Productive / Idle split (for now 75% productive, 25% idle)
        const productiveTime = totalSpent * 0.75;
        const idleTime = totalSpent - productiveTime;

        setData([
          { title: "Total Working Time", value: formatDuration(totalSpent * 60000) },
          { title: "Time Spent", value: formatDuration(totalSpent * 60000) },
          { title: "Productive Time", value: formatDuration(productiveTime * 60000) },
          { title: "Idle Time", value: formatDuration(idleTime * 60000) },
          { title: "Away Time", value: formatDuration(awayTime * 60000) },
        ]);
      } catch (err) {
        console.error(err);
        setData([{ title: "Error", value: "Fetch failed" }]);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, [selectedUser]);

  if (!selectedUser) return <Text>Select a user to see Attendance</Text>;

  return (
    <Flex gap={2} wrap="wrap">
      {loading ? (
        <Spinner />
      ) : (
        data.map((item) => (
          <Box
            key={item.title}
            p={5}
            border="1px solid #ddd"
            borderRadius="md"
            mb={3}
            textAlign="center"
            _hover={{ boxShadow: "md", transform: "translateY(-2px)" }}
            transition="all 0.15s"
            minW="120px"
          >
            <Text fontSize="12px" fontWeight="600">{item.title}</Text>
            <Text>{item.value}</Text>
          </Box>
        ))
      )}
    </Flex>
  );
}
// ================================
// Main Dashboard Component
// ================================
export default function Dashboard({ selectedUser }) {
  const tabsData = [
    {
      value: "dashboard",
      label: "Dashboard",
      icon: MdOutlineDashboard,
      content: <DashboardTabContent selectedUser={selectedUser} />,
    },
    {
      value: "attendance",
      label: "Attendance",
      icon: FaRegCalendarAlt,
      content: <AttendanceTabContent selectedUser={selectedUser} />,
    },
    { value: "time-claim", label: "Time Claim", icon: FaRegCalendarCheck, content: <Text>Time Claim Content</Text> },
    { value: "heat-maps", label: "Heat Maps", icon: FcHeatMap, content: <Text>Heat Maps Content</Text> },
    { value: "chart", label: "Chart", icon: MdAddchart, content: <Text>Chart Content</Text> },
  ];
 
  return (
    <Stack>
      <Tabs.Root defaultValue="dashboard">
        <Tabs.List>
          {tabsData.map(({ value, label, icon: Icon }) => (
            <Tabs.Trigger key={value} value={value}>
              <Icon style={{ marginRight: 6 }} />
              {label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
 
        {tabsData.map(({ value, content }) => (
          <Tabs.Content key={value} value={value}>
            {content}
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </Stack>
  );
}