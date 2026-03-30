import { Host, Column, DateTimePicker } from "@expo/ui/jetpack-compose";
import { useState } from "react";
import { View } from "react-native";


export default function DatePickerAndroid() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  return (
    <View>
      <Column> 
        <Host matchContents>
          <DateTimePicker
            onDateSelected={date => {
              setSelectedDate(date);
            }}
            displayedComponents="date"
            initialDate={selectedDate.toISOString()}
            variant="picker"
          />
        </Host>
      </Column>
    </View>
  );
}

