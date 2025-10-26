import { View, ScrollView } from "react-native";
import Header from "../components/Header";
import Phones from "../components/Phones";
import Item from "../components/Item";
import Otherbuy from '../components/Otherbuy'
import AddTocard from '../components/AddTocard'
export default function Index() {
  return (
    <View style={{ flex: 1, backgroundColor: "#0b1220" }}>
      <ScrollView>
        <Header />
        <Phones />
        <Item />
        <Otherbuy/>
        <Item />
        <AddTocard/>
      </ScrollView>
    </View>
  );
}
