import { useState } from "react";
import { DatePicker, DateRangePicker, Stack } from "rsuite";
import { Flex } from "@chakra-ui/react";
import { differenceInCalendarWeeks, startOfMonth, addDays } from "date-fns";
import { useDateContext } from "../../../context/DateContext";
//import { useDateContext } from "../context/DateContext"; // ✅ import context

const ReusableDatePicker = ({ type = "day", size = "sm" }) => {
  const today = new Date();
  const { setDateFilter } = useDateContext(); // ✅ get context updater

  const [weekNumber, setWeekNumber] = useState(() => {
    if (type === "week") {
      const startMonth = startOfMonth(today);
      return differenceInCalendarWeeks(today, startMonth, { weekStartsOn: 1 }) + 1;
    }
    return null;
  });

  // Function to calculate week number
  const getWeekOfMonth = (date) => {
    const startMonth = startOfMonth(date);
    return differenceInCalendarWeeks(date, startMonth, { weekStartsOn: 1 }) + 1;
  };

  const predefinedRanges = [
    { label: "Today", value: [new Date(), new Date()], placement: "left" },
    { label: "Yesterday", value: [addDays(new Date(), -1), addDays(new Date(), -1)], placement: "left" },
    { label: "Last 7 Days", value: [addDays(new Date(), -7), new Date()], placement: "left" },
    { label: "Last 30 Days", value: [addDays(new Date(), -30), new Date()], placement: "left" },
  ];

  // ✅ Handle changes for all picker types and update global context
 // Called whenever user picks a new date, week, month, or range
const handleChange = (value) => {
  setDateFilter({
    type,  // "day", "week", "month", or "range"
    value, // the selected date (or end date if range)
    range: type === "range" ? value : null, // if range, store both start/end
  });
};

  const handleWeekChange = (date) => {
    if (date) {
      const week = getWeekOfMonth(date);
      setWeekNumber(week);
      handleChange(date);
    }
  };

  return (
    <Flex>
      <Stack spacing={2} direction="row" alignItems="flex-end">
        {type === "day" && (
          <DatePicker
            size={size}
            defaultValue={today}
            format="dd MMM yyyy"
            onChange={handleChange}
          />
        )}
        {type === "month" && (
          <DatePicker
            size={size}
            defaultValue={today}
            format="MMM yyyy"
            onChange={handleChange}
          />
        )}
        {type === "week" && (
          <>
            <DatePicker
              size={size}
              defaultValue={today}
              format="MMM yyyy"
              oneTap
              onChange={handleWeekChange}
              placeholder="Select Week"
            />
            <span style={{ fontSize: 14, fontWeight: 500, color: "gray" }}>
              Week {weekNumber}
            </span>
          </>
        )}
        {type === "range" && (
          <DateRangePicker
            showOneCalendar
            ranges={predefinedRanges}
            size={size}
            format="dd MMM yyyy"
            onChange={handleChange}
          />
        )}
      </Stack>
    </Flex>
  );
};

export default ReusableDatePicker;
