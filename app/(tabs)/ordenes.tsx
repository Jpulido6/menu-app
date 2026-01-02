// import { StyleSheet } from "react-native";

// import EditScreenInfo from "@/components/EditScreenInfo";
// import { Text, View } from "@/components/Themed";

// export default function TabOrdenesScreen() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Tab Ordenes</Text>
//       <View
//         style={styles.separator}
//         lightColor="#eee"
//         darkColor="rgba(255,255,255,0.1)"
//       />
//       <EditScreenInfo path="app/(tabs)/ordenes.tsx" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: "bold",
//   },
//   separator: {
//     marginVertical: 30,
//     height: 1,
//     width: "80%",
//   },
// });
import { Text, View } from "react-native";
export default function Orders() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Orders</Text>
    </View>
  );
}
