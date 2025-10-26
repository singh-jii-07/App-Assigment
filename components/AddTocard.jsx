import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity } from "react-native";
import React, { useState } from "react";

const BRANDS = [
  {
    id: "1",
    name: "iPhone 15 Pro",
    image:
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-max-1.jpg",
    price: "$1199",
  },
  {
    id: "2",
    name: "Samsung Galaxy S23",
    image:
      "https://imgs.search.brave.com/FZCgD1eoFbAAJq-qSbRMzQtG33kVA8_aekz-IQtCm-U/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3RhdGljLXNyYy5j/b20vd2Nzc3RvcmUv/SW5kcmFwcmFzdGhh/L2ltYWdlcy9jYXRh/bG9nL21lZGl1bS8v/Y2F0YWxvZy1pbWFn/ZS85NS9NVEEtMTE1/MjQzNTM4L3NhbXN1/bmdfc2Ftc3VuZ19n/YWxheHlfczIzX3Vs/dHJhXzVnX2Z1bGww/MV9mampyb3ZsZS5q/cGc",
    price: "$899",
  },
  {
    id: "3",
    name: "OnePlus 12R",
    image: "https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-12r-1.jpg",
    price: "$699",
  },
  {
    id: "4",
    name: "Xiaomi 14 Ultra",
    image: "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-14-ultra-1.jpg",
    price: "$799",
  },
];

const AddTocard = () => {
  const [quantities, setQuantities] = useState(
    BRANDS.reduce((acc, item) => {
      acc[item.id] = 0;
      return acc;
    }, {})
  );

  const increment = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const decrement = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: prev[id] > 0 ? prev[id] - 1 : 0,
    }));
  };

  return (
    <View>
      <Text
        style={{
          color: "white",
          fontSize: 18,
          paddingHorizontal: 12,
          paddingVertical: 5,
          fontWeight: "black",
        }}
      >
        Add To Card
      </Text>

      <FlatList
        data={BRANDS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 10, gap: 10 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.details}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price}</Text>

              <View style={styles.counterContainer}>
                <TouchableOpacity
                  onPress={() => decrement(item.id)}
                  style={styles.counterButton}
                >
                  <Text style={styles.counterText}>-</Text>
                </TouchableOpacity>

                <Text style={styles.quantity}>{quantities[item.id]}</Text>

                <TouchableOpacity
                  onPress={() => increment(item.id)}
                  style={styles.counterButton}
                >
                  <Text style={styles.counterText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />
<TouchableOpacity style={styles.payButton}>
        <Text style={styles.payText}>Pay All </Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddTocard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  image: {
    backgroundColor: "#fff",
    padding: 10,
    width: 100,
    height: 100,
    resizeMode: "contain",
    borderRadius: 10,
  },
  details: {
    backgroundColor: "#fff",
    padding: 20,
    flex: 1,
    marginLeft: 15,
    borderRadius: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  price: {
    fontSize: 14,
    color: "#27ae60",
    marginTop: 5,
  },
  counterContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  counterButton: {
    backgroundColor: "#27ae60",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  counterText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  quantity: {
    marginHorizontal: 10,
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  payButton: {
    backgroundColor: "#27ae60",
    paddingVertical: 15,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  payText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
