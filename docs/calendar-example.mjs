export const calendarArgs = {
  captionLayout: 'dropdown',
  showOutsideDays: true,
  showWeekNumber: false,
};
export const calendarExample = `import { useState } from "react";
import { Calendar } from "@tverderesi/tessellate/calendar";
import "@tverderesi/tessellate/styles/calendar.css";

export function CalendarExample() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 11, 15));
  return <Calendar
    className="ds-calendar-bordered"
    mode="single"
    defaultMonth={new Date(2026, 11, 1)}
    startMonth={new Date(2026, 0)}
    endMonth={new Date(2026, 11)}
    selected={date}
    onSelect={setDate}
    captionLayout="${calendarArgs.captionLayout}"
  />;
}`;
