import { useEffect, useState } from "react";
import { Box, Flex, Stack, Tabs, Text, Spinner } from "@chakra-ui/react";
import { MdOutlineDashboard, MdAddchart } from "react-icons/md";
import { FaRegCalendarCheck, FaRegCalendarAlt } from "react-icons/fa";
import { FcHeatMap } from "react-icons/fc";
import { useDateContext } from "../../../context/DateContext";
 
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

function DashboardTabContent({ selectedUser }) {
  const { dateFilter } = useDateContext(); // ✅ get current filter (type, value, range)
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const selectedDate = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    if (!selectedUser) return;
console.log(dateFilter,"date-filter")
    // Build query params based on dateFilter.type
    let url = `http://localhost:5000/api/dailysummaries?userId=${selectedUser.name}`;
    if (dateFilter.type === "day") {
      const selectedDate = new Date(dateFilter.value).toISOString().slice(0, 10);
      url += `&date=${selectedDate}`;
    } else if (dateFilter.type === "week") {
      url += `&week=${new Date(dateFilter.value).toISOString()}`;
    } else if (dateFilter.type === "month") {
      url += `&month=${new Date(dateFilter.value).getMonth() + 1}`;
    } else if (dateFilter.type === "range" && dateFilter.range) {
      const [start, end] = dateFilter.range;
      url += `&start=${start.toISOString()}&end=${end.toISOString()}`;
    }

    async function fetchData() {
      try {
        const res = await fetch(url);
        const result = await res.json();
        setData(result.data || []);
      } catch (err) {
        console.error("Error fetching:", err);
      }
    }

    fetchData();
  }, [selectedUser, dateFilter]); // ✅ whenever dateFilter changes, re-fetch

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

 
function AttendanceTabContent({ selectedUser }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const selectedDate = new Date().toISOString().slice(0, 10);

   useEffect(() => {
    if (!selectedUser) return;

    const fetchDailysummaries = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `http://localhost:5000/api/dailysummaries?userId=${selectedUser.name}&date=${selectedDate}`
        );
        const result = await res.json();
        console.log(result,"result---2")

        if (!result?.data?.length) {
          setData([{ title: "No Data", value: "00:00" }]);
          return;
        }

        // setData(result.data[0])
const apiData= result.data[0]
        setData([
          // { title: "Total Working Time", value: formatDuration(apiData.totalWorkingMinutes * 60000) },
          { title: "Time Spent", value: formatDuration(apiData.totalWorkingMinutes * 60000) },
          { title: "Productive Time", value: formatDuration(apiData.productiveMinutes * 60000) },
          { title: "Idle Time", value: formatDuration(apiData.idleMinutes * 60000) },
          { title: "Away Time", value: formatDuration(apiData.awayMinutes * 60000) },
        ]);
        
      } catch (err) {
        console.error(err);
        setData([{ title: "Error", value: "Fetch failed" }]);
      } finally {
        setLoading(false);
      }
    };

    fetchDailysummaries();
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