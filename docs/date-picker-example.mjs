export const datePickerArgs = {
  label: 'Date',
  placeholder: 'Pick a date',
  disabled: false,
};

export const datePickerExample = `import { useState } from "react";
import { DatePicker } from "@tverderesi/tessellate/date-picker";
import "@tverderesi/tessellate/styles/button.css";
import "@tverderesi/tessellate/styles/calendar.css";
import "@tverderesi/tessellate/styles/date-picker.css";

export function DatePickerExample() {
  const [value, setValue] = useState("");
  return <DatePicker
    label="${datePickerArgs.label}"
    placeholder="${datePickerArgs.placeholder}"
    value={value}
    onValueChange={setValue}
  />;
}`;
