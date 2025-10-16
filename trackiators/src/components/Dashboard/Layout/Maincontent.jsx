import { useEffect, useState } from "react";
import { Box, Flex, Text, Tabs, Link, Spinner, useSelect } from "@chakra-ui/react";
import Dashboard from "./Dashboard"; // ✅ Merged Dashboard component
import ReusableDatePicker from "../ReusableItems/ReusableDatePicker";
import { useDateContext } from "../../../context/DateContext";

// -------------------------------
// Configuration for date tabs
// -------------------------------
const dateTabs = [
  { value: "datebyday", label: "Day", type: "day" },
  { value: "datebyweek", label: "Week", type: "week" },
  { value: "datebymonth", label: "Month", type: "month" },
  { value: "datebyrange", label: "Range", type: "range" },
];

// -------------------------------
// Reusable Employee List Component
// -------------------------------
function EmployeeList({ employees, onSelect }) {
  return (
    <Box>
      {employees.map((e) => (
        <Text
          key={e.name}
          cursor="pointer"
          py={1}
          _hover={{ bg: "gray.100" }}
          onClick={() => onSelect(e)}
        >
          {e.name}
        </Text>
      ))}
    </Box>
  );
}

// -------------------------------
// Left Panel: Employee & Team Selection
// -------------------------------
function LeftPanel({ setSelectedUser }) {
  const [teamAllotedToMe, setTeamAllotedToMe] = useState("Developement");
  const [employeeData, setEmployeeData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("http://localhost:5000/api/auth/user", {
          credentials: "include",
        });
        const data = await res.json();
        if (data.success && data.data) {
          setEmployeeData(
            data.data.map((u) => ({
              name: u.username,
              email: u.email || "",
              team: u.team || "Developement",
            }))
          );
        }
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  if (loading) return <Spinner />;

  // Group employees by team
  const teamMembers = employeeData.reduce((acc, e) => {
    if (!acc[e.team]) acc[e.team] = [];
    acc[e.team].push(e);
    return acc;
  }, {});
  const filteredTeamMembers = teamMembers[teamAllotedToMe] || [];

  return (
    <Tabs.Root defaultValue="allmembers">
      <Tabs.List>
        <Tabs.Trigger value="allmembers" asChild>
          <Link unstyled href="#allmembers">Employees</Link>
        </Tabs.Trigger>
        <Tabs.Trigger value="teammembers" asChild>
          <Link unstyled href="#teammembers">Team</Link>
        </Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content value="allmembers">
        <EmployeeList employees={employeeData} onSelect={setSelectedUser} />
      </Tabs.Content>
      <Tabs.Content value="teammembers">
        <EmployeeList employees={filteredTeamMembers} onSelect={setSelectedUser} />
      </Tabs.Content>
    </Tabs.Root>
  );
}

// -------------------------------
// Right Panel: Dashboard & Date Picker
// -------------------------------
function RightPanel({ selectedUser,selectedDate }) {

  const {dateFilter} = useDateContext();
  let desiredDate 
  if(dateFilter.type == "day"){
 const date = new Date(dateFilter.value);

// Convert to ISO string and slice to get YYYY-MM-DD
 desiredDate = date.toISOString().slice(0, 10);
  }

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        console.log(desiredDate,"sec")
        const res = await fetch(`http://localhost:5000/api/dailysummaries?userId=${selectedUser.name}&date=${desiredDate}`);
        const resjson = await res.json();
        console.log(resjson, "user");
      } catch (error) {
        console.error(error);
      }
    };
    fetchUserData();
  }, [selectedUser,dateFilter]);

  return (
    <Box>
      <Flex
        align="center"
        justify="space-between"
        borderBottom="1px solid"
        borderColor="gray.200"
        gap={4}
        mb={4}
      >
        {/* Selected user's name */}
        <Text fontWeight="600">
          {selectedUser ? selectedUser.name : "Select a user"}
        </Text>

        {/* Date picker tabs */}
        <Tabs.Root defaultValue="datebyday" style={{ flex: 1 }}>
          <Flex align="center" justify="space-between" gap={4}>
            <Flex align="center">
              {dateTabs.map((tab) => (
                <Tabs.Content key={tab.value} value={tab.value} style={{ padding: 0 }}>
                  <ReusableDatePicker type={tab.type} />
                </Tabs.Content>
              ))}
            </Flex>

            <Flex align="center">
              <Tabs.List style={{ display: "flex", gap: 8, fontSize: 12 }}>
                {dateTabs.map((tab) => (
                  <Tabs.Trigger key={tab.value} value={tab.value}>{tab.label}</Tabs.Trigger>
                ))}
              </Tabs.List>
            </Flex>
          </Flex>
        </Tabs.Root>
      </Flex>

      {/* Dashboard */}
      <Dashboard selectedUser={selectedUser} />
    </Box>
  );
}

// -------------------------------
// MainContent Component
// -------------------------------
export default function MainContent() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <Box w="85%" p={4}>
      <Flex gap={4} w="100%">
        <Box w="20%">
          <LeftPanel setSelectedUser={setSelectedUser} />
        </Box>
        <Box w="80%">
          <RightPanel selectedUser={selectedUser} />
        </Box>
      </Flex>
    </Box>
  );
}
