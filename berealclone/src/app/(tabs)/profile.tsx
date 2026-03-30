import { View, StyleSheet, Platform } from "react-native";
import { ModalBottomSheet, Button, Host, Column, Text} from "@expo/ui/jetpack-compose";
import { useState } from "react";
import DatePickerAndroid from "@/components/date-picker.android"


export default function Profile() {
  const [isOpened, setIsOpened] = useState(false)  
  const [count, setCount] = useState(0)
  return (
    <View style={styles.container}>
      <Text>Profile Screen</Text>
      
      <Host matchContents>
        <Column>

          <Button onClick={() => setIsOpened(true)}>
            <Text>Clique ici</Text>
          </Button>

          <Button onClick={() => { 
            if (count <= 42)
              setCount(count + 1)
            else if (count == 43)
              setCount(-42)
            else
              setCount(0)
          } }>
            <Text>Incrémente</Text>
          </Button>
          <Text>Vous avez cliqué {count} fois sur ce bouton</Text>
          {Platform.OS === "android" && <DatePickerAndroid />}
          {isOpened && (
            <ModalBottomSheet onDismissRequest={() => setIsOpened(false)}>
              <Text>Hello</Text>
            </ModalBottomSheet>
          )}
        </Column>
      </Host>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  });
