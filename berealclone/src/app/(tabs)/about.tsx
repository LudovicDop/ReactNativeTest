import { View, StyleSheet } from "react-native";
import { Image } from "expo-image"

export default function About() {
  return (
    <View style={styles.container}>
      <Image 
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/2496/2496110.png"
        }}
        style={styles.image}
      /> 
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width:200,
    height: 200,
  }
});
