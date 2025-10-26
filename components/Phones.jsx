import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";

const BRANDS = [
  {
    id: "1",
    name: "Apple",
    image:
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-max-1.jpg",
  },
  {
    id: "2",
    name: "Huawei",
    image:
      "https://imgs.search.brave.com/xx7rdfJY_LkjbLP9b3765GFvtB_4iVA8x4JQEHKObK0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/cHJpY2VydW5uZXIu/Y29tL3Byb2R1Y3Qv/MzAwODM0NjU1OC9I/dWF3ZWktTWF0ZS01/MC1Qcm8tMjU2R0Iu/anBn",
  },
  {
    id: "3",
    name: "Samsung",
    image:
      "https://imgs.search.brave.com/Dlb9kyQ-BhkTqZa7BKe54NKYDQXhbJhy6RqPsTaDFl4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTU3/ODQ1NjMxMy9waG90/by9zYW1zdW5nLXMy/My11bHRyYS1tb2Jp/bGUtcGhvbmUtcG9z/aXRpb25lZC1vbi1i/cm93bi1sZWF0aGVy/LXN1cmZhY2Utc2Vs/ZWN0aXZlLWZvY3Vz/LmpwZz9zPTYxMng2/MTImdz0wJms9MjAm/Yz00cVlKWU80aWU3/eFRSak5MN09WM01v/azBtQUgxcXlIam82/MURJLTl3VHU4PQ",
  },
  {
    id: "4",
    name: "Nokia",
    image:
      "https://imgs.search.brave.com/9FFWVKU1gYlFSDlEvwuc1Bk3MiGVkhN-tyE4gNos5g4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNTE3/MzM1NzcyL3Bob3Rv/L25va2lhLTMzMTAt/bW9iaWxlLXBob25l/LmpwZz9zPTYxMng2/MTImdz0wJms9MjAm/Yz1fakdvM0w1SnRD/d3pqT0JFSm1QTkFC/TVFKUU1rWmhQY25n/XzE4bDE5SHlzPQ",
  },
  {
    id: "5",
    name: "OnePlus",
    image: "https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-12r-1.jpg",
  },
  {
    id: "6",
    name: "Xiaomi",
    image: "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-14-ultra-1.jpg",
  },
];

const Phones = () => {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        horizontal
        data={BRANDS}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.brandItem}>
            <View style={styles.storyRing}>
              <Image
                source={{ uri: item.image }}
                style={styles.brandCircle}
                resizeMode="cover"
              />
            </View>
            <Text style={styles.brandName}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default Phones;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#0b1220",
    paddingVertical: 16,
  },
  listContainer: {
    paddingLeft: 16,
    paddingRight: 16,
  },
  brandItem: {
    alignItems: "center",
    marginRight: 20,
  },
  storyRing: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: "#27ae60",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#27ae60",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 5,
    backgroundColor: "#0b1220",
  },
  brandCircle: {
    width: 82,
    height: 82,
    borderRadius: 41,
  },
  brandName: {
    color: "#e6eef8",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 8,
    textAlign: "center",
  },
});
