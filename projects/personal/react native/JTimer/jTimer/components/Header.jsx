import * as React from "react";
import { Appbar } from "react-native-paper";

// Heading of the application
const MyHeader = () => (
  <Appbar.Header style={{ backgroundColor: "black" }}>
    <Appbar.Content
      title="JTimer"
      titleStyle={{ textAlign: "center", color: "white" }}
    />
  </Appbar.Header>
);

export default MyHeader;
