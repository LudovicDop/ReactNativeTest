import { View, StyleSheet, ActivityIndicator, Text as RNText} from "react-native";
import { Link, useRouter } from "expo-router";
import { Button, Host, Text } from "@expo/ui/jetpack-compose";

//TEST

export default function Index() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <RNText style={styles.myTitle}>Edit src/app/index.tsx to edit this screen.</RNText>
      <Link href="/about">Go to About Screen</Link> 
      <ActivityIndicator size={"large"} />
      <Text> Ceci est un bouton de test:</Text>
      <Host matchContents>
       <Button onClick={() => router.push("/about")}>
        <Text> Navigation </Text>
      </Button>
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
  myTitle: {
    color: "white",
    backgroundColor: "#3498db"
  },
  image: {
    width:200,
    height: 200,
  }
});
