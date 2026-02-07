import Button from "@/components/button";
import ImageViewer from "@/components/imageViewer";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const placeholderImage = require("../../assets/images/select.jpg");

export default function Index() {
  const [text, setText] = useState<string>("");
  return (
    <View style={styles.container}>
      {/* <View>
        <Text style={styles.text}>Enter text below</Text>
        <TextInput
          placeholder="Write here any alphabet to show pizza"
          value={text}
          onChangeText={setText}
          style={{
            height: 40,
            padding: 5,
            marginHorizontal: 8,
            borderWidth: 1,
            color: "#000",
            backgroundColor: "#fff",
            marginTop: 20,
          }}
        />
        <Text>
          {text
            .split("") // Split the text into individual characters
            .map((word) => word && "🍕") // Map each character to a pizza emoji
            .join("")}
        </Text>
      </View> */}
      <View style={styles.imageContainer}>
        <ImageViewer imgSource={placeholderImage} />
      </View>
      <View style={styles.footerContainer}>
        <Button label="Choose a photo" />
        <Button label="use default" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#fff",
  },
  button: {
    fontSize: 20,
    textDecorationLine: "underline",
    color: "#fff",
  },
  imageContainer: {
    flex: 1,
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: "center",
  },
});
